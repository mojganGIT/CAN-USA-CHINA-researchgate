import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),Energy=require('../app/energy-trade.js');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),output=path.join(root,'app/energy-trade-statistics.json'),now=new Date().toISOString();
let previous={schemaVersion:1,series:[]};try{previous=JSON.parse(await fs.readFile(output,'utf8'));}catch{}
async function post(method,body){const r=await fetch('https://www150.statcan.gc.ca/t1/wds/rest/'+method,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(45000)});if(!r.ok)throw Error(method+' HTTP '+r.status);return r.json();}
export function coordinates(meta){
 const dimensions=[...(meta?.dimension||[])].sort((a,b)=>a.dimensionPositionId-b.dimensionPositionId);if(dimensions.length!==4)throw Error('Unexpected energy table dimensions.');
 return Object.values(Energy.flows).map(flow=>{
  const members=dimensions.map(d=>d.member.find(m=>m.memberNameEn===(/geograph/i.test(d.dimensionNameEn)?'Canada':/partner|countr/i.test(d.dimensionNameEn)?'United States':/^Trade$/i.test(d.dimensionNameEn)?flow:/classif|product/i.test(d.dimensionNameEn)?'Energy products':'')));
  if(members.some(m=>!m))throw Error('The energy table scope could not be verified.');
  const ids=Array(10).fill(0);dimensions.forEach((d,i)=>ids[d.dimensionPositionId-1]=members[i].memberId);
  return {region:'Canada',partner:'United States',commodity:'Energy products',flow,coordinate:ids.join('.'),selection:dimensions.map((d,i)=>({dimension:d.dimensionNameEn,member:members[i].memberNameEn}))};
 });
}
export async function refresh(){
 try{
  const response=await post('getCubeMetadata',[{productId:12100175}]),meta=response[0]?.object,labels=coordinates(meta);
  const result=await post('getDataFromCubePidCoordAndLatestNPeriods',labels.map(l=>({productId:12100175,coordinate:l.coordinate,latestN:36})));
  const normalize=c=>String(c).split('.').map(Number).concat(Array(10).fill(0)).slice(0,10).join('.'),seen=new Set();
  const series=result.map(r=>{const key=normalize(r.object?.coordinate),label=labels.find(l=>l.coordinate===key);if(r.status!=='SUCCESS'||!label||seen.has(key))throw Error('Energy coordinates were missing, duplicated or returned outside the requested scope.');seen.add(key);return {...label,vectorId:r.object.vectorId,points:(r.object.vectorDataPoint||[]).map(p=>({period:p.refPer,value:p.value===null||p.value===undefined||p.value===''?null:Number(p.value),scalarFactorCode:p.scalarFactorCode,statusCode:p.statusCode,securityLevelCode:p.securityLevelCode,releaseTime:p.releaseTime}))};});
  if(seen.size!==3)throw Error('Not every energy flow was returned.');
  const data={schemaVersion:1,status:'success',table:'12-10-0175-01',sourceURL:Energy.sourceURL,retrievedAt:now,lastAttempt:now,releaseTime:meta.releaseTime,dataThrough:meta.cubeEndDate,basis:'Canada–United States energy merchandise trade; Canadian exports are domestic exports plus re-exports, imports are from the United States. Customs basis, not seasonally adjusted, current Canadian dollars. Not inflation-adjusted and not directly comparable to EIA’s historical U.S.-dollar chart.',series};
  const s=Energy.snapshot(data);if(!s.available)throw Error('A complete current year-to-date energy window was not established.');
  await fs.writeFile(output,JSON.stringify(data,null,2)+'\n');console.log(JSON.stringify({status:'success',year:s.year,through:s.month,exports:s.current.exports,imports:s.current.imports,twoWay:s.current.total,priorSameMonths:s.prior.total,change:s.change}));
 }catch(error){await fs.writeFile(output,JSON.stringify({...previous,status:'unavailable',lastAttempt:now,error:error.message},null,2)+'\n');console.log(JSON.stringify({status:'unavailable',error:error.message}));if(process.env.ENERGY_TRADE_REQUIRED==='1'&&!Energy.snapshot(previous).available)throw error;}
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await refresh();
