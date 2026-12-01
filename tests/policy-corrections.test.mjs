import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import Research from '../app/research-register.js';
import Narrative from '../app/policy-narrative.js';
import {buildWeeklyDigest,weeklyObservation,atomFeed} from '../monitor/weekly-digest-core.mjs';
import {validateEvidence} from '../scripts/validate-evidence.mjs';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const now=new Date('2026-12-01T15:00:00Z');
const remission=Research.records.find(r=>r.id==='ca-us-remission-amendment-november-2026');
const observation={id:'remission',title:'Order Amending the United States Surtax Remission Order (2025)',url:remission.sources[0].url,detectedAt:'2026-11-22T22:45:18.750Z',publicationDate:'2026-11-18',topics:['agriculture'],changeType:'new_source'};
function previous(){return {generatedAt:'2026-11-23T12:09:11.053Z',issues:[{id:'week-2026-11-23',publishedAt:'2026-11-23T12:09:11.053Z',windowStart:'2026-11-16T12:09:11.053Z',windowEnd:'2026-11-23T12:09:11.053Z',observations:[{...observation,story:{changed:'Source discovery',why:'Prairie agricultural exporters',regions:'Prairie growers'}}],reviewed:[],statisticalUpdates:[]}]};}
test('a stored weekly remission error is corrected before the scheduling guard and stays corrected',()=>{
 const old=previous(),before=JSON.stringify(old),fixed=buildWeeklyDigest({now,previous:old});
 assert.equal(JSON.stringify(old),before);assert.equal(fixed.issues.length,1);const issue=fixed.issues[0],o=issue.observations[0],r=o.policyRecords[0];
 assert.equal(issue.publishedAt,old.issues[0].publishedAt);assert.equal(issue.windowEnd,old.issues[0].windowEnd);assert.equal(o.detectedAt,observation.detectedAt);assert.equal(issue.correctedAt,now.toISOString());
 assert.equal(o.story.changed,remission.changed);assert.equal(o.story.why,remission.canada);assert(!JSON.stringify(o.story).includes('Prairie'));assert(o.story.changed.includes('public education'));assert.equal(r.registrationDate,'2026-11-05');assert.equal(r.effectiveDate,'2026-11-09');assert.equal(r.publicationDate,'2026-11-18');
 assert.equal(buildWeeklyDigest({now:new Date('2026-12-02'),previous:fixed}),fixed);
 const next=buildWeeklyDigest({now:new Date('2026-12-07T15:00:00Z'),previous:fixed,feed:{changes:[{...observation,detectedAt:'2026-12-06T12:00:00Z'}]}});assert.equal(next.issues.length,2);assert.equal(next.issues[0].observations[0].story.changed,remission.changed);assert.equal(next.issues[1],issue);
});
test('weekly context keeps multiple reviewed facts, event dates and page updates separate',()=>{
 const url='https://www.international.gc.ca/country_news-pays_nouvelles/2026-11-16-china-chine.aspx?lang=eng';
 const o=weeklyObservation({id:'china',title:'Backgrounder',url,publicationDate:'2026-10-23',detectedAt:observation.detectedAt},{cutoff:'2026-11-23T12:00:00Z'});
 assert.equal(o.policyRecords.length,2);assert.equal(o.publicationDate,null);assert.equal(o.observedPublicationDate,'2026-10-23');assert.equal(o.modifiedDate,'2026-11-20');assert(o.story.changed.includes('January 1, 2027'));assert(o.story.changed.includes('16,211 EV'));assert(o.story.regions.includes('does not isolate causation'));
 const unknown=weeklyObservation({...observation,url:'https://example.com/remission',title:'Agriculture public mining remission'},{cutoff:'2026-11-23'});assert(!unknown.policyRecords);assert(!unknown.story.regions.includes('Prairie'));assert(unknown.story.regions.includes('unreviewed'));
 const future=weeklyObservation(observation,{cutoff:'2026-11-17'});assert(!future.policyRecords);
});
test('all subscription languages carry corrected scope and dates without changing the issue identity',()=>{
 const fixed=buildWeeklyDigest({now,previous:previous()});
 for(const language of ['en','fr','zh-Hans']){const xml=atomFeed(fixed,{language});assert(xml.includes('<updated>'+now.toISOString()+'</updated>'));assert(xml.includes('<published>2026-11-23T12:09:11.053Z</published>'));assert(xml.includes('2026-11-09'));assert(xml.includes('2026-11-18'));assert(xml.includes(remission.sources[0].url));assert(!xml.includes('Prairie agricultural exporters'));assert(xml.includes(language==='en'?'public education':language==='fr'?'éducation publique':'公共教育'));}
});
test('the regional seafood record preserves original implemented relief and labels the later extension as announced',()=>{
 const data=read('app/evidence-records.json'),r=data.records.find(r=>r.id==='china-seafood-relief'),p=data.policies.find(p=>p.id==='china-market-access');validateEvidence(data);
 assert.equal(r.periodEnd,'2026-12-31');assert.equal(r.originalExpiryDate,'2026-12-31');assert.equal(r.extensionAnnouncement.date,'2026-11-04');assert.equal(r.extensionAnnouncement.through,'2028-12-31');assert.equal(r.extensionAnnouncement.status,'announced');assert.equal(r.measurementType,'implemented_policy');assert(r.limitation.includes('requires separate verification'));assert.equal(p.expiryDate,'2026-12-31');assert.equal(p.extensionAnnouncement.through,'2028-12-31');
 assert(r.sourceIds.some(id=>data.sources[id].url.includes('through-2028')));assert.equal(r.reviewedAt,'2026-12-01');assert(!Narrative.describe(r).changed.includes('a change is not established'));assert(data.records.filter(x=>x.id!==r.id).every(x=>x.reviewedAt==='2026-11-03'));assert.deepEqual(data,read('api/evidence-records.json'));
 const bad=structuredClone(data);bad.records[0].reviewedAt='2026-12-01';assert.throws(()=>validateEvidence(bad),/Untracked/);
});
test('the saved November 23 edition and its rendered page expose the corrected dates and scope',async()=>{
 const digest=read('app/weekly-updates.json'),issue=digest.issues.find(i=>i.id==='week-2026-11-23'),o=issue.observations.find(o=>o.url===remission.sources[0].url);assert(o);assert.equal(o.story.changed,remission.changed);assert(issue.correctedAt);
 const node={innerHTML:'',isConnected:true},location={hash:'#weekly-updates?view=briefing&issue=week-2026-11-23'},ctx={window:{addEventListener(){}},document:{getElementById:()=>node,addEventListener(){}},location,URL,URLSearchParams,Intl,Date,fetch:async url=>({ok:true,json:async()=>url.startsWith('/api')?{emailAvailable:false}:digest})};vm.createContext(ctx);vm.runInContext(fs.readFileSync(new URL('../app/weekly-updates.js',import.meta.url),'utf8'),ctx);ctx.window.WeeklyUpdates.show();await ctx.window.WeeklyUpdates.ready;
 assert(node.innerHTML.includes('public education'));assert(node.innerHTML.includes('Effective date: Nov 9, 2026'));assert(node.innerHTML.includes('Source publication: Nov 18, 2026'));assert(node.innerHTML.includes('Correction · Dec 1, 2026'));assert(!node.innerHTML.includes('source_reported'));
});
