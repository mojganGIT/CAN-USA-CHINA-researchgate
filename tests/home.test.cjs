const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const dir=path.join(__dirname,'../app'),nodes=new Map(),events=new Map(),documentListeners=new Map();
function node(id){if(!nodes.has(id))nodes.set(id,{innerHTML:'',value:'',open:false,listeners:{},addEventListener(type,fn){this.listeners[type]=fn;},querySelector(s){return node(id+' '+s);},querySelectorAll(){return[];},closest(){return node('panel');},insertAdjacentHTML(_,html){this.innerHTML+=html;},focus(){},scrollIntoView(){},setAttribute(){},append(){},showModal(){this.open=true;},remove(){}});return nodes.get(id);}
const location={hash:'',pathname:'/',search:'',href:'https://dashboard.test/',origin:'https://dashboard.test'},document={title:'',getElementById:node,querySelector:s=>node(s),querySelectorAll:()=>[],addEventListener(type,fn){events.set(type,fn);if(!documentListeners.has(type))documentListeners.set(type,[]);documentListeners.get(type).push(fn);}};
const window={document,addEventListener(type,fn){events.set(type,fn);}};
const ctx={window,document,location,history:{replaceState(a,b,url){location.hash=url.startsWith('#')?url:'';},pushState(a,b,url){location.hash=url;}},URL,URLSearchParams,Intl,Date,console};vm.createContext(ctx);
for(const file of ['bilateral-model.js','research-register.js','dashboard-guide.js','master-data.js','app.js','explorer-inventory.js','explorer-catalog.js','home-briefing.js','home-position.js'])vm.runInContext(fs.readFileSync(path.join(dir,file),'utf8'),ctx,{filename:file});
window.HomePosition.mount=()=>{};
const original=JSON.stringify(window.POLICY_MASTER.executiveSummary);
const feed={lastSuccessfulRun:new Date().toISOString(),lastRunStatus:'partial',sourcesChecked:40,sourceFailures:[{url:'https://www.canada.ca/moved',error:'HTTP 404'}],aiEnabled:false,scheduleUTC:'11:17 daily',changes:[{id:'auto-test',title:'New EV customs source <script>x</script>',url:'https://www.canada.ca/test',source:'Canada',detectedAt:new Date().toISOString(),topics:['vehicles'],relationships:['Canada-USA'],changeType:'new_source'}]};
window.PolicyLive={feed,show(view){if(view==='llm')location.hash='#your-llm';else if(!location.hash.startsWith('#daily-updates'))location.hash='#daily-updates';node('root').innerHTML='LIVE VIEW '+view;}};
const dailyJumps=[];
window.DailyBriefing={sections:require('../app/daily-briefing.js').sections,jumpToSection(id){dailyJumps.push(id);}};
window.BilateralHub={show(id){node('root').innerHTML='BILATERAL '+id;},clear(){}};
window.USTrade={show(){node('root').innerHTML='US TRADE VIEW';}};
window.WeeklyUpdates={show(){node('root').innerHTML='WEEKLY UPDATES VIEW';}};
window.StrongerCanada={show(){node('root').innerHTML='STRONGER CANADA VIEW';}};
window.showExplorer=()=>{location.hash='#relationship-explorer?topic=agriculture';node('root').innerHTML='EXPLORER VIEW';};
const mounts=[],impactViews=[];window.CanadaImpact={data:null,mount(view,id){mounts.push(id);node(id).innerHTML='IMPACT '+view;},show(view){impactViews.push(view);node('root').innerHTML='IMPACT '+view;}};
vm.runInContext(fs.readFileSync(path.join(dir,'home.js'),'utf8'),ctx,{filename:'home.js'});
const hub=window.HomeHub;
assert(hub);assert.equal(hub.tools.length,3);
const primary=['home','canada-china','us-china','us-canada','stronger-canada','research-search','your-llm','daily-updates'];
const initialNav=node('site-navigation').innerHTML;
assert.deepEqual(Array.from(initialNav.matchAll(/data-hub="([^"?]+)"/g),m=>m[1]).filter(id=>primary.includes(id)),primary);
assert.deepEqual(Array.from(hub.homeMenu,([id])=>id),['categories','countries']);
assert.deepEqual(Array.from(hub.compareMenu,([id])=>id),['findings-trends','evidence-methods','relationship-explorer']);
assert(!initialNav.includes('data-hub="comparative"'));assert(!hub.tabs.some(([id])=>id==='comparative'));
hub.navigate('comparative?region=SK&topic=agriculture&relationship=Canada-China&period=2026&metric=shipments&layer=trade');
assert.equal(location.hash,'#compare-topics?region=SK&topic=agriculture&relationship=Canada-China&period=2026&metric=shipments&layer=trade');assert.equal(node('root').innerHTML,'IMPACT compare');
location.hash='#comparative';hub.route();assert.equal(location.hash,'#compare-topics');assert.equal(node('root').innerHTML,'IMPACT compare');
hub.navigate('home');

assert.equal((initialNav.match(/<details class="hub-nav-menu">/g)||[]).length,5);
// A phone tap must expose its own panel, keep other menus closed and retain usable focus.
{
 const nav=node('site-navigation'),styles=new Map();
 const makeMenu=(id,left)=>{
  const panel=node('hub-menu-'+id),summary={attributes:{'aria-controls':'hub-menu-'+id},getAttribute(k){return this.attributes[k];},setAttribute(k,v){this.attributes[k]=v;},focus(){this.focused=true;}},menu={open:false,querySelector(){return summary;},parentElement:{getBoundingClientRect(){return {left};}}};summary.parentElement=menu;
  const links=[{focus(){this.focused=true;}},{focus(){this.focused=true;}}];
  panel.hidden=true;panel.getBoundingClientRect=()=>({width:290});panel.style={setProperty(k,v){styles.set(id+':'+k,v);}};panel.querySelectorAll=()=>links;
  return {menu,summary,panel,links,target:{closest(selector){return selector==='.hub-nav-menu > summary'?summary:selector==='.hub-nav-menu, .hub-nav-panel'?menu:null;}}};
 };
 const home=makeMenu('home',8),daily=makeMenu('daily-updates',270),menus=[home,daily];
 const all=nav.querySelectorAll,one=nav.querySelector;
 nav.querySelectorAll=selector=>menus.filter(x=>!selector.includes('[open]')||x.menu.open).map(x=>x.menu);
 nav.querySelector=selector=>selector.includes('[open]')?menus.find(x=>x.menu.open)?.menu:null;
 nav.getBoundingClientRect=()=>({height:64,bottom:90});document.documentElement={clientWidth:320,style:{setProperty(){}}};
 const click=entry=>{let prevented=false;const e={target:entry.target,preventDefault(){prevented=true;}};nav.listeners.click(e);for(const fn of documentListeners.get('click'))fn(e);assert(prevented);};
 click(home);assert(home.menu.open);assert(!home.panel.hidden);assert.equal(home.summary.attributes['aria-expanded'],'true');
 click(home);assert(!home.menu.open);assert(home.panel.hidden);assert.equal(home.summary.attributes['aria-expanded'],'false');
 click(home);click(daily);assert(!home.menu.open);assert(home.panel.hidden);assert(daily.menu.open);assert(!daily.panel.hidden);assert.equal(styles.get('daily-updates:--dashboard-menu-left'),'22px');
 const nested={closest(selector){return selector==='.hub-nav-menu, .hub-nav-panel'?daily.panel:null;}};for(const fn of documentListeners.get('click'))fn({target:nested});assert(daily.menu.open);
 for(const fn of documentListeners.get('keydown')||[])fn({key:'Escape'});assert(!daily.menu.open);assert(daily.panel.hidden);assert(daily.summary.focused);
 nav.listeners.keydown({key:'ArrowDown',target:home.target,preventDefault(){}});assert(home.menu.open);assert(home.links[0].focused);
 for(const fn of documentListeners.get('click'))fn({target:{closest(){return null;}}});assert(!home.menu.open);assert(home.panel.hidden);
 nav.querySelectorAll=all;nav.querySelector=one;delete nav.getBoundingClientRect;delete document.documentElement;
 for(const entry of menus)delete entry.panel.getBoundingClientRect;
}
for(const id of ['home','canada-china','us-china','us-canada','daily-updates']){assert(initialNav.includes('role="button" aria-expanded="false" aria-controls="hub-menu-'+id+'"'));assert(initialNav.includes('class="hub-nav-panel" id="hub-menu-'+id+'"'));}
for(const [id,label]of Object.entries(window.DailyBriefing.sections))assert(initialNav.includes('data-hub="daily-updates?section='+id+'" data-daily-section="'+id+'">'+label+'</a>'));
assert(!initialNav.includes('data-hub="research-tools"'));

const initialHome=hub.homeHTML();
assert(initialHome.indexOf('id="home-trade-coverage"')>=0);assert(initialHome.indexOf('id="home-trade-coverage"')<initialHome.indexOf('class="hub-welcome"'));
assert(initialHome.includes('href="#daily-updates?section=export-finding"'));assert(!initialHome.includes('finding-chart'));
hub.navigate('daily-updates?section=export-finding');assert.equal(dailyJumps.at(-1),'export-finding');
const caseRecord=window.PolicyResearchRegister.records.find(r=>r.id==='cc-expanded-tariff-arrangement-november-2026');
const note=caseRecord.caseStudy;
assert(caseRecord.regions.includes('QC'));assert.equal(caseRecord.announcedDeadlines[0].date,'2027-01-01');assert(!caseRecord.effectiveDate);
assert(initialHome.includes('href="#'+note.route+'"'));assert(initialHome.indexOf('id="home-trade-coverage"')<initialHome.indexOf('class="home-case-link"'));
assert(window.PolicyGuide.renderRecord(caseRecord).includes('href="#'+note.route+'"'));
assert(window.PolicyGuide.search('02032200').some(r=>r.id===caseRecord.id));
hub.navigate(note.route);const caseHTML=node('root').innerHTML;
assert.equal(location.hash,'#pork-seafood-brief');assert(document.title.includes(note.title));assert(caseHTML.includes(note.title));
for(const text of ['C$142.6 million','C$116 million','January 1, 2027','December 31, 2028','could not verify Chinese customs instructions','frozen bone-in hams and shoulders','geoduck','Greenland halibut','Pacific spot prawns','sea cucumber','in transit','Provincial officials','2026-12-01'])assert(caseHTML.includes(text),text);
for(const section of note.sections){
 assert(caseHTML.includes(section.body));
 for(const name of section.citations){const source=[...caseRecord.sources,...note.sources].find(src=>src.publisher===name);assert(source&&caseHTML.includes(source.url));}
}
const wordCount=note.sections.map(s=>s.body).join(' ').split(/\s+/).length;assert(wordCount>=180&&wordCount<=225);
hub.navigate('home');
assert(initialHome.includes('class="hub-welcome"'));assert(initialHome.includes('Explore Canada’s policy choices.'));
assert(initialHome.includes('Canada’s Strategic Position at a Glance'));
assert(initialHome.includes(window.HomeBriefing.executiveQuestions[0][1]));assert(initialHome.includes(window.HomeBriefing.executiveQuestions[1][1]));
assert(initialHome.indexOf('id="hub-executive-title"')<initialHome.indexOf('id="hub-weekly"'));assert(initialHome.indexOf('id="hub-weekly"')<initialHome.indexOf('Canada’s Strategic Position at a Glance'));
assert.equal((initialHome.match(/class="hub-tool"/g)||[]).length,3);
assert.equal((initialHome.match(/id="hub-live-status"/g)||[]).length,1);
assert.equal((initialHome.match(/class="hub-topic"/g)||[]).length,0);
assert(!initialHome.includes('hub-region-explorer'));assert(!initialHome.includes('<table'));assert(!initialHome.includes('<svg'));assert.equal(mounts.length,0);
for(const [id]of hub.tools)assert(initialHome.includes('data-hub="'+id+'?view=overview'));
assert(initialHome.includes('data-hub="executive-summary"'));assert(initialHome.includes('data-hub="canada-implications?'));assert.equal((initialHome.match(/data-home-sector=/g)||[]).length,8);
assert(node('site-navigation').innerHTML.includes('data-hub="home" aria-current="page">Home</a>'));
for(const id of Object.keys(window.DailyBriefing.sections)){hub.navigate('daily-updates?section='+id);assert.equal(location.hash,'#daily-updates?section='+id);assert.equal(dailyJumps.at(-1),id);assert(node('site-navigation').innerHTML.includes('data-daily-section="'+id+'" aria-current="location"'));}
hub.navigate('home');
assert(initialHome.includes('Source first indexed'));assert(!initialHome.includes('<script>x'));
assert(hub.homeStatusHTML().includes('Partial coverage'));assert(!hub.homeStatusHTML().includes('<dl>'));assert(!hub.homeStatusHTML().includes('Scheduled'));
assert(hub.homeStatusHTML({...feed,lastSuccessfulRun:'2000-01-01'}).includes('Check overdue'));
const many={...feed,changes:Array.from({length:8},(_,i)=>({...feed.changes[0],id:'preview-'+i,title:'Source '+i,ai:{summary:'Do not repeat the detailed analysis here.'}}))};
const preview=hub.homeLatestHTML(many);assert.equal((preview.match(/<li>/g)||[]).length,3);assert(!preview.includes('Do not repeat the detailed analysis here.'));
assert.equal((hub.topicsHTML().match(/class="hub-topic"/g)||[]).length,8);
for(const [id]of hub.tabs){
 const viewsBefore=impactViews.length;hub.navigate(id);assert(/aria-current="(?:page|location)"/.test(node('site-navigation').innerHTML+node('subscription-dock').innerHTML));assert(node('subscription-dock').innerHTML.includes('data-hub="weekly-updates"'));if(['canada-china','us-china','us-canada'].includes(id))assert.equal(node('root').innerHTML,'BILATERAL '+id);assert(node('root').innerHTML.length>0);
 if(id==='home')assert(node('root').innerHTML.includes('hub-home-title'));
 if(['briefing-overview','canada-implications'].includes(id))assert.equal(node('root').innerHTML,'IMPACT overview');
 if(id==='executive-summary'){assert.equal(impactViews.length,viewsBefore);assert(node('root').innerHTML.includes('hub-product-summary'));assert(node('root').innerHTML.includes('What is this dashboard?'));assert(node('root').innerHTML.includes('Who can use it?'));assert(!node('root').innerHTML.includes('canada-impact-root'));}
 if(id==='compare-topics')assert.equal(node('root').innerHTML,'IMPACT compare');
 if(id==='findings-trends'){assert(node('root').innerHTML.includes('policy-insights-frame'));assert(node('root').innerHTML.includes('insights.html?lang=en'));assert(node('root').innerHTML.includes('policy-embed-code'));}
 if(id==='policy-tracker')assert.equal(node('root').innerHTML,'IMPACT policy');
 if(id==='us-trade')assert.equal(node('root').innerHTML,'US TRADE VIEW');
 if(id==='weekly-updates')assert.equal(node('root').innerHTML,'WEEKLY UPDATES VIEW');
 if(id==='stronger-canada')assert.equal(node('root').innerHTML,'STRONGER CANADA VIEW');
 if(id==='research-tools'){assert.equal((node('root').innerHTML.match(/class="hub-research-card"/g)||[]).length,8);for(const [tool]of hub.researchTools)assert(node('root').innerHTML.includes('data-hub="'+tool+'"'));}
 if(['categories','countries'].includes(id)){
  const html=node('root').innerHTML;assert(html.includes('Why does it matter to Canada?'));assert(html.includes('How can it help policy analysis?'));assert(html.includes('What changed?'));
  if(id==='categories')assert.equal((html.match(/data-hub="compare-topics\?topic=/g)||[]).length,8);
  if(id==='countries'){assert(html.includes('2018-07-06'));assert(html.includes('2026-11-04'));assert(html.includes('data-hub="canada-implications"'));}
 }

 if(id==='policy-map'){assert.equal((node('root').innerHTML.match(/class="mapcell"/g)||[]).length,21);assert(node('root').innerHTML.includes('data-legacy-record="live-auto-test-Canada-USA"'));assert(!node('root').innerHTML.includes('data-legacy-record="-1"'));}
 if(id==='daily-updates')assert.equal(node('root').innerHTML,'LIVE VIEW updates');
 if(id==='your-llm')assert.equal(node('root').innerHTML,'LIVE VIEW llm');
 if(id==='research-search')assert(node('root').innerHTML.includes('Research search'));
 if(id==='evidence-methods')assert.equal(node('root').innerHTML,'IMPACT evidence');
}
assert(window.LegacyPolicy.results('customs').some(r=>r.live));assert.equal(window.POLICY_MASTER.records.length,22);
feed.changes[0].title='A later daily source revision';hub.refreshLiveSections();assert(node('hub-latest').innerHTML.includes('A later daily source revision'));assert.equal(JSON.stringify(window.POLICY_MASTER.executiveSummary),original);
hub.navigate('unknown');assert.equal(location.hash,'#home');assert(node('root').innerHTML.includes('hub-home-title'));assert.equal(mounts.length,0);assert(!node('root').innerHTML.includes('hub-region-explorer'));
window.CanadaImpact.data={};window.CanadaImpact.filterQuery=()=>"region=ON&topic=vehicles&relationship=Canada-USA&period=2026&metric=all&layer=trade";
for(const id of ['home','briefing-overview','canada-implications']){hub.navigate(id);assert(location.hash.startsWith('#'+id+'?region=ON&topic=vehicles'));}
hub.navigate('executive-summary');assert.equal(location.hash,'#executive-summary');assert(node('root').innerHTML.includes('hub-product-summary'));
hub.navigate('compare-topics?topic=agriculture');const selected=new URLSearchParams(location.hash.split('?')[1]);assert.equal(selected.get('region'),'ON');assert.equal(selected.get('topic'),'agriculture');assert.equal(selected.get('layer'),'trade');
window.CanadaImpact.data=null;
const input=node('q');window.showResearchSearch();input.value='fentanyl';window.ask();assert(node('ans').innerHTML.includes('Opioids'));
input.value='lobster 2028';window.ask();assert(node('ans').innerHTML.includes('data-guide-source="canada-china-relief-extension"'));
input.value='龙虾';window.ask();assert(node('ans').innerHTML.includes('data-guide-source="canada-china-relief-extension"'));

const index=fs.readFileSync(path.join(dir,'index.html'),'utf8');assert(index.includes('id="site-navigation"'));assert(index.includes('id="root" tabindex="-1"'));assert(index.includes('home.js'));assert(index.includes('home.css'));
const live=fs.readFileSync(path.join(dir,'agent-tools.js'),'utf8');assert(live.includes('5*60*1000'));assert(live.includes("cache:'no-store'"));assert(live.includes("'visibilitychange'"));assert(!/localStorage|sessionStorage/.test(live));
console.log(JSON.stringify({passed:true,navigationTabs:hub.tabs.length,primaryTabs:8,dropdowns:5,homeSections:5,topicViews:8,routes:'all home destinations and seven daily briefing deep links',daily:'home links to the quantitative export finding on Daily Update, followed by the executive overview and dated weekly briefing, with a strategic infographic, three source-title rows and compact monitoring status',preservation:'curated executive assessment and 22 original records retained'}));


