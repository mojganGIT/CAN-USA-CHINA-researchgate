import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import Energy from '../app/energy-trade.js';
import Daily from '../app/daily-briefing.js';
import Media from '../app/source-media.js';
import MediaData from '../app/source-media-data.js';
import {coordinates} from '../monitor/refresh-energy-trade.mjs';
const now=Date.parse('2026-11-30T22:00:00Z');
const point=(year,month,value)=>({period:`${year}-${String(month).padStart(2,'0')}-01`,value,scalarFactorCode:6,statusCode:0,securityLevelCode:0});
function data(){return {schemaVersion:1,status:'success',retrievedAt:'2026-11-30T12:00:00Z',series:Object.values(Energy.flows).map((flow,i)=>({flow,region:'Canada',partner:'United States',commodity:'Energy products',coordinate:`1.${i+1}.3.2.0.0.0.0.0.0`,vectorId:100+i,points:[...Array.from({length:12},(_,m)=>point(2025,m+1,(i+1)*10)),...Array.from({length:9},(_,m)=>point(2026,m+1,(i+1)*20))]}))};}
test('2026 energy comparison includes both directions, domestic exports and re-exports over identical months',()=>{
 const s=Energy.snapshot(data(),{now});assert(s.available);assert.equal(s.year,2026);assert.equal(s.month,9);assert.equal(s.current.exports,(40+60)*9*1e6);assert.equal(s.current.imports,20*9*1e6);assert.equal(s.current.total,1080e6);assert.equal(s.prior.total,540e6);assert.equal(s.change,100);assert.equal(s.points.length,9);assert.equal(s.priorPoints.length,9);
 const html=Energy.html(s);assert(html.includes('2026 Year to Date'));assert(html.includes('current CAD'));assert(html.includes('+100%'));assert(!html.includes('Change in two-way value%'));assert(html.includes('Exports include domestic exports and re-exports'));assert(html.includes('not a full-year 2026 total'));assert(html.includes('2025-09'));assert(!html.includes('2025-12'));assert(html.includes('data-daily-energy-view'));assert(Energy.html(s,{view:'exports'}).includes('Canada → U.S. exports'));assert(Energy.html(s,{language:'fr'}).includes('cumul de 2026'));assert(Energy.html(s,{language:'zh-Hans'}).includes('2026年年初至今'));
});
test('energy windows reject missing, suppressed, duplicate and wrong-scope observations without inventing zeros',()=>{
 for(const mutate of [d=>d.series[0].points.find(p=>p.period.startsWith('2026-02')).value=null,d=>d.series[1].points.find(p=>p.period.startsWith('2026-01')).securityLevelCode=1,d=>d.series[2].points.push({...d.series[2].points[0]}),d=>d.series[0].partner='China',d=>d.series.push({...d.series[0]})]){const d=data();mutate(d);assert.equal(Energy.snapshot(d,{now}).available,false);}
 const d=data();d.series[0].points=d.series[0].points.filter(p=>p.period!=='2026-09-01');const s=Energy.snapshot(d,{now});assert(s.available);assert.equal(s.month,8);assert.equal(s.priorPoints.length,8);
 for(const rows of d.series)rows.points.push(point(2027,1,999999));assert.equal(Energy.snapshot(d,{now}).year,2026);
 const zero=data();for(const rows of zero.series)for(const p of rows.points)if(p.period.startsWith('2025'))p.value=0;assert.equal(Energy.snapshot(zero,{now}).change,null);
 const stale=data();stale.status='unavailable';const html=Energy.html(Energy.snapshot(stale,{now}));assert(html.includes('previous verified data'));assert(html.includes('2026-11-30T12:00:00Z'));
 assert.equal(Energy.amount({...point(2026,1,10),statusCode:8}),null);assert.equal(Energy.amount({...point(2026,1,-2)}),null);
});
test('the collector resolves labelled official dimensions and does not depend on API response order',()=>{
 const m={dimension:[{dimensionPositionId:4,dimensionNameEn:'Principal trading partners',member:[{memberId:2,memberNameEn:'United States'}]},{dimensionPositionId:1,dimensionNameEn:'Geography',member:[{memberId:1,memberNameEn:'Canada'}]},{dimensionPositionId:3,dimensionNameEn:'North American Product Classification System (NAPCS)',member:[{memberId:3,memberNameEn:'Energy products'}]},{dimensionPositionId:2,dimensionNameEn:'Trade',member:Object.values(Energy.flows).map((memberNameEn,i)=>({memberId:i+1,memberNameEn}))}]};
 const c=coordinates(m);assert.deepEqual(c.map(x=>x.coordinate),['1.1.3.2.0.0.0.0.0.0','1.2.3.2.0.0.0.0.0.0','1.3.3.2.0.0.0.0.0.0']);assert.equal(c[0].flow,'Import');m.dimension[2].member[0].memberNameEn='All merchandise';assert.throws(()=>coordinates(m),/scope/);
});
test('Daily Update leads with a current chart while the original EIA years remain unchanged in historical context',()=>{
 const register={records:[]},model=Daily.buildBriefing({register,energyData:data(),now}),html=Daily.renderBriefing(model,{});
 assert(html.includes('Canada–U.S. Energy Trade, 2026 Year to Date'));assert(html.indexOf('daily-energy-title')<html.indexOf('Selected U.S.–Canada energy trade value, 2004–2025'));
 const old=MediaData.entries.find(x=>x.id==='eia-canada-energy-value-2025'),current=Media.render([old],{historicalIds:[old.id]});assert(current.startsWith('<details'));assert(current.includes('Historical source visual'));assert(current.includes(old.url));assert(current.includes('2004–2025'));assert(!current.includes('2004–2026'));assert(Media.render([old]).startsWith('<article'));
 for(const filters of [{relationship:'Canada-China'},{topic:'finance'}])assert(!Daily.renderBriefing(Daily.buildBriefing({register,energyData:data(),filters,now}),{}).includes('id="daily-energy-title"'));
 const index=fs.readFileSync(new URL('../app/index.html',import.meta.url),'utf8');assert(index.indexOf('energy-trade.js')<index.indexOf('daily-briefing.js'));
 const workflow=fs.readFileSync(new URL('../.github/workflows/daily-policy-monitor.yml',import.meta.url),'utf8');assert(workflow.includes('node monitor/refresh-energy-trade.mjs'));assert(workflow.includes('git add app/daily-editions.json app/energy-trade-statistics.json'));
});
