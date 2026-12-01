import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import vm from 'node:vm';
import {answerCustomer} from '../api/src/lib/customer-llm.js';

const api=new URL('../api/',import.meta.url);
const dashboardScript=await fs.readFile(new URL('../app/agent-tools.js',import.meta.url),'utf8');
const inventory={records:[{id:'r1',title:'Energy exports',summary:'Canadian energy exports',url:'https://www150.statcan.gc.ca/'}]};
const example={provider:'openai',model:'example-model',apiKey:'fixture-key-only',question:'Explain energy exports',recordIds:['r1']};

test('all deployed function entry points load together and register distinct names and routes',async t=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'dashboard-functions-'));
 t.after(()=>fs.rm(dir,{recursive:true,force:true}));
 await fs.cp(new URL('src',api),path.join(dir,'src'),{recursive:true});
 const pkg=JSON.parse(await fs.readFile(new URL('package.json',api),'utf8'));
 await fs.writeFile(path.join(dir,'package.json'),JSON.stringify(pkg));
 await fs.writeFile(path.join(dir,'master-data.json'),JSON.stringify(inventory));
 await fs.writeFile(path.join(dir,'evidence-records.json'),'{"records":[]}');
 const sdk=path.join(dir,'node_modules','@azure','functions');
 await fs.mkdir(sdk,{recursive:true});
 await fs.writeFile(path.join(sdk,'package.json'),'{"type":"module","exports":"./index.js"}');
 await fs.writeFile(path.join(sdk,'index.js'),"export const routes = new Map(); export const app = {http(name, options){if(routes.has(name))throw Error('Duplicate function '+name);routes.set(name,options);}};");
 for(const file of await fs.readdir(path.join(dir,path.dirname(pkg.main)))){
  if(file.endsWith('.js'))await import(pathToFileURL(path.join(dir,path.dirname(pkg.main),file)));
 }
 const {routes}=await import(pathToFileURL(path.join(sdk,'index.js')));
 assert.equal(new Set([...routes.values()].map(r=>r.route)).size,routes.size);
 assert((await routes.get('health').handler()).jsonBody.ok);
 const handler=routes.get('customerLLM').handler;
 const url='https://internal.test/api/llm';
 const request=(headers={},body=null)=>new Request(url,{method:'POST',headers:{'content-type':'application/json',origin:'https://policyintelligence.nordivara.ca',...headers},body:JSON.stringify(body)});
 assert.equal((await handler(request())).status,401);
 const auth={'x-ms-client-principal':Buffer.from(JSON.stringify({userId:'fixture',userRoles:['authenticated']})).toString('base64')};
 assert.equal((await handler(request({...auth,origin:'https://outside.test'}))).status,403);
 const malformed=await handler(request(auth));
 assert.equal(malformed.status,400);
 assert.equal(malformed.jsonBody.error,'Invalid request.');
 const invalidModel=await handler(request(auth,{...example,model:'proj_example'}));
 assert.equal(invalidModel.status,400);
 assert.match(invalidModel.jsonBody.error,/project ID/);
 const provider=t.mock.method(globalThis,'fetch',async (url,init)=>{
  assert.equal(url,'https://api.openai.com/v1/responses');
  assert.deepEqual(JSON.parse(JSON.parse(init.body).input).evidence.map(record=>record.id),['r1']);
  return Response.json({output:[{content:[{type:'output_text',text:'Canadian energy exports [r1].'}]}]});
 });
 const success=await handler(request(auth,example));
 assert.equal(provider.mock.callCount(),1);
 assert.equal(success.status,200);
 assert.equal(success.jsonBody.sources[0].id,'r1');
 assert.equal(success.jsonBody.answer,'Canadian energy exports [r1].');
});

test('a provider sending an empty success response produces an actionable API error',async()=>{
 const result=await answerCustomer(example,{inventory,fetchImpl:async()=>new Response('')});
 assert.equal(result.status,502);assert.match(result.jsonBody.error,/provider returned an incomplete reply/);
});

test('customer briefings distinguish upstream authentication, permissions and model access without reflecting provider text',async()=>{
 const cases=[
  [401,{code:'invalid_api_key'},/rejected this API key/],[401,null,/could not authenticate/],
  [403,{type:'permission_error'},/denied permission/],[403,{code:'unsupported_country_region_territory'},/location restriction/],
  [401,{code:'ip_not_authorized'},/IP restrictions/],[403,{code:'insufficient_permissions'},/denied permission/],
  [404,{code:'model_not_found'},/access to this model/],[429,{code:'insufficient_quota'},/insufficient API quota/]
 ];
 for(const [status,err,message] of cases){
  const provider=err?.type==='permission_error'?'anthropic':'openai';
  const result=await answerCustomer({...example,provider},{inventory,fetchImpl:async()=>err?Response.json({error:{...err,message:example.apiKey}},{status}):new Response(example.apiKey,{status})});
  assert.equal(result.status,502);assert.equal(result.jsonBody.provider,provider);assert.equal(result.jsonBody.providerStatus,status);
  assert.match(result.jsonBody.error,message);assert(!JSON.stringify(result).includes(example.apiKey));
 }
 let contacted=false;
 const wrong=await answerCustomer({...example,apiKey:'proj_demo_identifier'},{inventory,fetchImpl:async()=>{contacted=true;}});
 assert.match(wrong.jsonBody.error,/project ID/);assert.equal(contacted,false);
});

test('the signed-in form handles empty gateway replies, session errors, project IDs and a cited success',async()=>{
 const nodes=new Map(),listeners=new Map(),events=new Map();
 const node=id=>{
  if(!nodes.has(id))nodes.set(id,{id,value:'',addEventListener:(name,cb)=>listeners.set(id+name,cb),querySelector:node});
  return nodes.get(id);
 };
 const document={getElementById:node,addEventListener(){}};
 const window={addEventListener:(type,cb)=>events.set(type,cb),dispatchEvent(){}};
 let response,calls=0;
 const fetch=async (url,init)=>{
  if(url==='/.auth/me')return Response.json({clientPrincipal:{userRoles:['authenticated']}});
  if(url==='policy-updates.json')return Response.json({changes:[]});
  assert.equal(url,'/api/llm');assert.equal(init.redirect,'manual');calls++;return response;
 };
 vm.runInNewContext(dashboardScript,{document,window,location:{hash:'#your-llm'},fetch,Event,URL,AbortSignal,Intl,Date,setInterval(){}});
 await new Promise(resolve=>setImmediate(resolve));
 const submit=async result=>{
  response=result;const submitter={disabled:false};
  await listeners.get('#byo-formsubmit')({preventDefault(){},submitter});
  assert.equal(submitter.disabled,false);
  return node('#byo-status').textContent;
 };
 node('#byo-question').value=example.question;node('#byo-consent').checked=true;
 listeners.get('#byo-keyinput')({target:{value:example.apiKey}});
 listeners.get('#byo-modelinput')({target:{value:'proj_example'}});
 assert.match(await submit(null),/project ID/);assert.equal(calls,0);
 listeners.get('#byo-modelinput')({target:{value:example.model}});
 for(const [status,body,message] of [[401,'',/sign in again.*401/i],[403,'',/Access was denied.*403/],[502,'',/unavailable.*502/],[504,'<html>gateway<\/html>',/timed out.*504/],[200,'',/incomplete reply.*200/],[200,'{"answer":',/incomplete reply.*200/],[200,'{}',/incomplete reply.*200/]]){
  assert.match(await submit(new Response(body,{status})),message);
 }
 assert.match(await submit({type:'opaqueredirect',status:0}),/sign in again/);
 assert.equal(await submit(Response.json({error:'Provider rate or spending limit reached.'},{status:502})),'Provider rate or spending limit reached.');
 assert.equal(await submit(Response.json({error:'Check the key.',provider:'openai',providerStatus:401},{status:502})),'OpenAI HTTP 401 · Check the key.');
 assert.match(await submit(Response.json({answer:'Source [r1]',sources:inventory.records,warning:'Check the source.'})),/Briefing generated/);
 assert.match(node('#byo-answer').innerHTML,/Source \[r1\]/);
});
