import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {buildHomePosition} from '../scripts/build-home-position.mjs';
import Daily from '../app/daily-briefing.js';
import I18n from '../app/i18n.js';
const read=name=>fs.readFileSync(new URL('../'+name,import.meta.url),'utf8');
const evidence=JSON.parse(read('app/evidence-records.json')),stats=JSON.parse(read('app/regional-statistics.json'));
const data=buildHomePosition(evidence,stats),geometry=JSON.parse(read('app/canada-map.json'));
function runtime(fetchImpl){
 const nodes=new Map(),events={};const node=id=>{if(!nodes.has(id))nodes.set(id,{id,innerHTML:'',isConnected:true,querySelector(){return null;},focus(){}});return nodes.get(id);};
 const document={getElementById:node,addEventListener:(type,fn)=>events[type]=fn};
 const window={document,addEventListener:(type,fn)=>events[type]=fn};
 const c={window,document,Intl,Date,URLSearchParams,fetch:fetchImpl};vm.createContext(c);
 vm.runInContext(read('app/explorer-catalog.js'),c);vm.runInContext(read('app/home-position.js'),c);
 return {api:window.HomePosition,window,node,events};
}
test('Home export shares use complete matching periods, a national denominator and original regional scope',()=>{
 const before=JSON.stringify(stats),d=buildHomePosition(evidence,stats);
 assert.equal(d.regions.length,13);assert(d.statistics.period.year>=2026);assert(d.statistics.period.month>=1&&d.statistics.period.month<=12);
 assert(Math.abs(d.national.shares.reduce((n,p)=>n+p.share,0)-100)<1e-9);
 const total=partner=>stats.series.find(s=>s.region==='Canada'&&s.topic==='all'&&s.partner===partner).points.filter(p=>p.period.startsWith(d.statistics.period.year+'-')&&Number(p.period.slice(5,7))<=d.statistics.period.month).reduce((sum,p)=>sum+Number(p.value)*10**Number(p.scalarFactorCode),0);
 const us=d.national.shares.find(p=>p.partner==='United States');assert.equal(us.value,total('United States'));assert.equal(us.share,total('United States')/total('All countries')*100);
 assert.equal(d.national.shares[2].value,total('All countries')-total('United States')-total('China'));
 assert.equal(d.reviewedAt,evidence.asOf);assert.equal(d.statistics.retrievedAt,stats.retrievedAt);
 assert.equal(d.regions.find(r=>r.code==='SK').summary,evidence.regions.SK.summary);assert.equal(JSON.stringify(stats),before);
});
test('incomplete, suppressed and zero-base totals cannot create a diversification or regional score',()=>{
 const missing=structuredClone(stats);const s=missing.series.find(s=>s.region==='Canada'&&s.topic==='all'&&s.partner==='China');s.points=s.points.filter(p=>!p.period.startsWith(data.statistics.period.year+'-01'));
 assert.equal(buildHomePosition(evidence,missing).national.shares,null);
 const suppressed=structuredClone(stats);const t=suppressed.series.find(s=>s.region==='Ontario'&&s.topic==='all'&&s.partner==='United States');t.points.find(p=>p.period.startsWith(data.statistics.period.year+'-01')).securityLevelCode=1;
 assert.equal(buildHomePosition(evidence,suppressed).regions.find(r=>r.code==='ON').shares,null);
 const invalid=buildHomePosition(evidence,{mappingVersion:1,series:[],status:'unavailable'});assert.equal(invalid.statistics.period,null);assert.equal(invalid.national.shares,null);assert.equal(invalid.regions.length,13);
 const zero=structuredClone(stats);for(const s of zero.series.filter(s=>s.region==='Canada'&&s.topic==='all'))for(const p of s.points.filter(p=>p.period.startsWith((data.statistics.period.year-1)+'-')))p.value=0;
 assert.equal(buildHomePosition(evidence,zero).national.priorShares,null);
});
test('the overview loads compact data once, preserves all eight links and opens source-matched provincial maps',async()=>{
 const requests=[],r=runtime(async url=>{requests.push(url);return {ok:true,json:async()=>url==='home-position.json'?data:geometry};});
 r.api.mount();await r.api.ready;const html=r.node('hub-position').innerHTML;
 assert.deepEqual(requests,['home-position.json','canada-map.json']);assert.equal((html.match(/data-home-sector=/g)||[]).length,8);assert.equal((html.match(/data-home-map-region=/g)||[]).length,13);
 assert(html.includes('Trade Dependence and Diversification'));assert(html.includes('January through'));assert(html.includes(String(data.statistics.period.year)));assert(html.includes(String(data.statistics.period.year-1)));assert(!html.includes('816.8 billion'));
 r.events.change({target:{dataset:{homePositionFilter:'region'},value:'SK'}});r.events.change({target:{dataset:{homePositionFilter:'partner'},value:'China'}});
 const sk=r.node('hub-position').innerHTML;assert(sk.includes('region=SK&amp;topic=agriculture'));assert(sk.includes('relationship=Canada-China'));assert(sk.includes('Saskatchewan'));assert(!sk.includes('region=undefined'));assert(sk.includes('0–5%'));assert(sk.includes('15–100%'));const fills=Array.from(sk.matchAll(/fill="(#[a-f0-9]+)" fill-rule="evenodd"/g),m=>m[1]);assert(new Set(fills).size>1,'China exposure uses ranges that reveal provincial differences');
 await r.api.load();assert.equal(requests.length,2);
});
test('a failed map retains the 13-region selector, and later failures preserve labelled prior data',async()=>{
 let fail=false;const r=runtime(async url=>{if(url==='canada-map.json'||fail)throw Error('offline');return {ok:true,json:async()=>data};});
 r.api.mount();await r.api.ready;assert(r.node('hub-position').innerHTML.includes('The map is temporarily unavailable'));assert(r.node('hub-position').innerHTML.includes('value="NU"'));
 fail=true;await r.api.load(true);const html=r.node('hub-position').innerHTML;assert(html.includes('Showing the saved dates and values'));assert(html.includes(data.reviewedAt.slice(0,4)));assert.equal(r.api.data.statistics.retrievedAt,stats.retrievedAt);
});
test('late overview loads cannot replace another tab, and labels retain French and Chinese support',async()=>{
 let resolve;const pending=new Promise(r=>resolve=r),r=runtime(async url=>({ok:true,json:async()=>url==='home-position.json'?await pending:geometry}));
 r.api.mount();const host=r.node('hub-position');host.isConnected=false;r.node('root').innerHTML='SEARCH VIEW';resolve(data);await r.api.ready;assert.equal(r.node('root').innerHTML,'SEARCH VIEW');
 for(const lang of ['fr','zh-Hans'])for(const text of ['Canada’s Strategic Position at a Glance','Trade Dependence and Diversification','Eight Sector Assessments','Provincial Exposure'])assert.notEqual(I18n.t(text,lang),text);
 const workflow=read('.github/workflows/azure-static-web-apps-ambitious-field-09c66cd10.yml');assert(workflow.indexOf('node scripts/build-home-position.mjs')<workflow.indexOf('name: Build And Deploy'));
});

function findingFixture(){
 const rows=[
  ['Canada','all','China',1567083282,23473702,32921136],
  ['Alberta','energy','China',1567090503,3753972,8944908],
  ['Canada','all','United States',1567083281,392271318,405758426],
  ['Canada','all','All countries',1567083280,535269739,596864815]
 ];
 return {mappingVersion:2,series:rows.map(([region,topic,partner,vectorId,prior,current])=>({
  region,topic,partner,vectorId,points:[prior,current].flatMap((total,i)=>
   Array.from({length:9},(_,m)=>({period:`${2025+i}-${String(m+1).padStart(2,'0')}-01`,value:m===0?total-8:1,scalarFactorCode:3,securityLevelCode:0,statusCode:0})))
 }))};
}

test('the daily export finding uses unrounded matched months and a world denominator, and stays dated after later releases',()=>{
 const input=findingFixture(),build=()=>buildHomePosition(evidence,input).exportFinding;
 const f=build();
 assert.equal(f.china.change,9447434000);assert.equal(f.energy.change,5190936000);assert.equal(f.otherChange,4256498000);
 assert.equal(f.energy.change+f.otherChange,f.china.change);assert.equal(f.contribution,5190936000/9447434000*100);
 assert.equal(f.us.change,13487108000);assert.equal(f.usPriorShare.toFixed(1),'73.3');assert.equal(f.usCurrentShare.toFixed(1),'68.0');
 input.series[0].points.push({...input.series[0].points[0],period:'2026-10-01',value:99999999});
 assert.deepEqual(build(),f);
 input.series[1].points[9].value+=10;
 assert.equal(build().energy.change,f.energy.change+10000);assert.equal(build().otherChange,f.otherChange-10000);
 input.series[3].points[0].securityLevelCode=1;assert.equal(build().usPriorShare,null);assert.equal(build().us.change,f.us.change);
 input.series[1].points.splice(3,1);assert.equal(build(),null);
});

test('Home links to the daily finding and shows trade coverage before the map has loaded',async()=>{
 const overview={...data,statistics:{...data.statistics,period:{year:2026,month:9},retrievedAt:'2026-12-01T15:03:48Z'}};
 let finishMap;const slowMap=new Promise(resolve=>{finishMap=resolve;});
 const r=runtime(async url=>({ok:true,json:async()=>url==='home-position.json'?overview:slowMap}));
 const ready=r.api.mount();await new Promise(resolve=>setImmediate(resolve));
 const coverage=()=>r.node('home-trade-coverage').innerHTML;
 assert.match(coverage(),/Data through September 2026/);assert.match(coverage(),/Statistics retrieved Dec 1, 2026/);
 assert(coverage().includes('#daily-updates?section=export-finding'));assert(!coverage().includes('finding-chart'));
 r.window.DashboardI18n={locale:'fr-CA',t:key=>I18n.t(key,'fr')};r.events['dashboard-language-changed']();
 assert(coverage().includes('septembre 2026'));assert(coverage().includes('bulletin quotidien'));
 finishMap(geometry);await ready;
});

function dailyPanel(tradeData,language='en'){
 const model=Daily.buildBriefing({tradeData});
 return Daily.renderBriefing(model,{},language).match(/<section [^>]*id="daily-export-finding"[^>]*>([\s\S]*?)<\/section>/)[1];
}
test('Daily Update independently renders the source series, comparison, labels and translations',()=>{
 const input=findingFixture(),html=dailyPanel(input);
 for(const snippet of ['Alberta energy accounted for 55%','C$9.45 billion','C$5.19 billion','C$4.26 billion','C$13.49 billion','73.3% to 68.0%','5.19 ÷ 9.45 ≈ 55%','January–September 2025','January–September 2026','v1567090503','current Canadian dollars','layer=trade','pid=1210017501','data-daily-detail="export-finding-series"','finding-bar','All other Canadian exports to China'])assert(html.includes(snippet),snippet);
 for(const [language,expected] of [['fr','Les produits énergétiques de l’Alberta'],['zh-Hans','加拿大本国产货物对华出口增量']])assert(dailyPanel(input,language).includes(expected));
 assert.match(dailyPanel(undefined),/series are unavailable/);
});
test('offsetting declines and zero net growth cannot create a misleading stacked contribution chart',()=>{
 const input=findingFixture(),china=input.series[0];
 for(const growth of [1,0,-1]){
  china.points[9].value=china.points[0].value+growth;
  const html=dailyPanel(input);
  assert(!html.includes('finding-bar'));assert(!html.includes('Contribution calculation'));assert(!html.includes('accounted for'));
  assert(html.includes('All other Canadian exports to China'));assert(!/Infinity|NaN/.test(html));
 }
});
