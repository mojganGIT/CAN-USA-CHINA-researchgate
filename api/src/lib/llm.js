// Shared by the scheduled extractor and the authenticated BYO-LLM endpoint.
export const PROVIDERS=['openai','anthropic'];
const providerMessages={
 invalidKey:'The provider rejected this API key. Copy the full active secret key from the selected provider’s API account.',
 authentication:'The provider could not authenticate the request. Check the API key and the account or project it belongs to.',
 permissions:'The provider denied permission. Check that the key can create model responses and that the selected model is enabled for its project or workspace.',
 model:'The provider could not find or grant access to this model. Enter a model ID available to the same project or workspace as the key.',
 location:'The provider declined this request because of a location restriction. Check the provider’s supported regions for the dashboard connection.',
 network:'The provider’s IP restrictions blocked the dashboard connection. Ask your API project administrator to check the project’s network policy.',
 quota:'The provider reports insufficient API quota. Check the API billing and usage limits for the key’s project or workspace.',
 rate:'Provider rate or spending limit reached.',
 other:'Provider request failed.'
};

export class ProviderResponseError extends Error{
 constructor(status,reason){
  super(providerMessages[reason]);
  this.providerStatus=status;
 }
}

async function providerError(response){
 // Only known codes select public messages. Provider text may contain credentials.
 const body=await response.json().catch(()=>null);
 const code=body?.error?.code;
 let reason;
 if(code==='invalid_api_key')reason='invalidKey';
 else if(code==='model_not_found'||response.status===404)reason='model';
 else if(code==='unsupported_country_region_territory')reason='location';
 else if(code==='ip_not_authorized')reason='network';
 else if(code==='insufficient_quota')reason='quota';
 else if(code==='insufficient_permissions'||body?.error?.type==='permission_error'||response.status===403)reason='permissions';
 else if(response.status===401)reason='authentication';
 else if(response.status===429)reason='rate';
 else reason='other';
 return new ProviderResponseError(response.status,reason);
}
export async function complete({provider,apiKey,model,system,input,maxTokens=1200,fetchImpl=fetch}){
 if(!PROVIDERS.includes(provider))throw new Error('Unsupported provider.');
 if(typeof apiKey==='string')apiKey=apiKey.trim();
 if(provider==='openai'&&typeof apiKey==='string'&&/^proj_/i.test(apiKey))throw new Error('The Provider API key field contains a project ID. Enter the full OpenAI secret API key for that project.');
 if(typeof apiKey!=='string'||apiKey.length<12||apiKey.length>1000||/[\r\n]/.test(apiKey))throw new Error('A valid provider API key is required.');
 if(typeof model!=='string'||!model.trim()||model.length>160)throw new Error('Enter a model ID from your provider.');
 const openai=provider==='openai';
 const body=openai?{model,store:false,instructions:system,input,max_output_tokens:maxTokens}:{model,max_tokens:maxTokens,system,messages:[{role:'user',content:input}]};
 const response=await fetchImpl(openai?'https://api.openai.com/v1/responses':'https://api.anthropic.com/v1/messages',{
  method:'POST',redirect:'error',signal:AbortSignal.timeout(35000),headers:{'content-type':'application/json',...(openai?{authorization:'Bearer '+apiKey}:{'x-api-key':apiKey,'anthropic-version':'2023-06-01'})},body:JSON.stringify(body)
 });
 if(!response.ok)throw await providerError(response);
 let data;
 try{data=await response.json();}catch(error){
  if(error.name!=='SyntaxError')throw error;
  throw new Error('The AI provider returned an incomplete reply. Try again in a moment.');
 }
 const answer=openai?(data?.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==='output_text').map(x=>x.text).join('\n'):(data?.content||[]).filter(x=>x.type==='text').map(x=>x.text).join('\n');
 if(!answer.trim())throw new Error('The provider returned no answer. Try another model or a shorter question.');
 return {text:answer.slice(0,24000),usage:data.usage||null};
}
