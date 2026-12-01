(function(){
 'use strict';
 const root=document.getElementById('root'),navigation=document.getElementById('site-navigation');
 const D=window.POLICY_MASTER,C=window.EXPLORER_CATALOG;
 const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const guide=window.PolicyGuide,L=guide.labels;
 const BM=window.BilateralModel;
 const primaryTabs=[['home','Home'],...Object.values(BM.pairs).map(p=>[p.id,p.title]),['stronger-canada','Stronger Canada'],['research-search',L.search],['your-llm',L.llm],['daily-updates','Daily Updates']];
 const homeMenu=[['categories',L.categories],['countries',L.countries]];
 const compareMenu=[['findings-trends',L.insights],['evidence-methods','Evidence & Methods'],['relationship-explorer',L.relationship]];
 const menus={home:{label:L.homeMenu,items:homeMenu}};
 for(const p of Object.values(BM.pairs))menus[p.id]={label:p.title,items:[...BM.views,...BM.mapViews(p.id)].map(([view,label])=>[BM.target(p,view),label])};
 menus['daily-updates']={label:'Daily Updates',items:Object.entries(window.DailyBriefing?.sections||{}).map(([id,label])=>['daily-updates?section='+id,label])};
 const tabs=[...primaryTabs,...homeMenu,...compareMenu,['weekly-updates','Subscribe to weekly updates'],['compare-topics','Compare Topics'],['policy-tracker','Policy Tracker'],['us-trade',L.us],['executive-summary','Executive Summary'],['briefing-overview','Changes across Canada'],['canada-implications','Canada Implications Explorer'],['policy-map','Policy Product Map'],['research-tools','Research Tools']];
 const descriptions={
  'canada-china':'Market access, sourcing and security choices connect Canadian firms to Chinese buyers and suppliers.',
  'us-china':'Follow how U.S.–China trade and security decisions can shape Canadian competition and policy choices.',
  'us-canada':'Examine cross-border production, energy trade and the rules facing Canadian firms and provinces.'
 };
 const tools=Object.values(BM.pairs).map((p,i)=>[p.id,String(i+1).padStart(2,'0'),p.title,descriptions[p.id]]);
 const researchTools=[
  ['executive-summary','Executive Summary','Understand the dashboard, its Canadian purpose and how to use it.'],
  ['stronger-canada','Stronger Canada','Connect national priorities to commercial results and defensible policy directions.'],
  ['canada-implications','Canada Implications Explorer','Open the provincial map, export statistics and regional evidence.'],
  ['policy-map','Policy Product Map','Browse policy fields across the three relationships.'],
  ['relationship-explorer',L.relationship,'Explore topic connections and their significance for Canada.'],
  ['daily-updates','Daily Updates','Inspect source observations, dates and monitoring coverage.'],
  ['research-search',L.search,'Find evidence in the curated inventory and daily source records.'],
  ['your-llm',L.llm,'Use your own model account for a cited explanation.']
 ];
 function feed(){return window.PolicyLive?.feed||{changes:[],lastRunStatus:'loading'};}
 function date(value){if(!value)return 'Not recorded yet';const d=new Date(value);return Number.isNaN(d.getTime())?'Date unavailable':new Intl.DateTimeFormat('en-CA',{dateStyle:'medium',timeStyle:'short',timeZone:'America/Toronto'}).format(d)+' ET';}
 function official(url,title){try{const u=new URL(url);return u.protocol==='https:'?`<a href="${E(u.href)}" target="_blank" rel="noopener noreferrer">${E(title)} <span aria-hidden="true">↗</span><span class="sr-only"> (new tab)</span></a>`:E(title);}catch{return E(title);}}
 function statusHTML(f=feed()){
  const stale=!!f.lastSuccessfulRun&&Date.now()-Date.parse(f.lastSuccessfulRun)>48*3600000;
  const label=stale?'Check overdue':({success:'Scan completed',partial:'Partial coverage',failed:'Latest scan failed',not_run:'First scan pending',loading:'Loading scan status',unavailable:'Status unavailable'}[f.lastRunStatus]||'Check run details');
  return `<p class="hub-eyebrow">DAILY MONITOR</p><p class="hub-status-label">${E(label)}</p><dl><dt>Last successful check</dt><dd>${E(date(f.lastSuccessfulRun))}</dd><dt>Sources read in latest run</dt><dd>${Number(f.sourcesChecked)||0}</dd><dt>Source errors</dt><dd><a href="#evidence-methods" data-hub="evidence-methods">${(f.sourceFailures||[]).length} · inspect coverage</a></dd></dl><p class="hub-small">Scheduled ${E(f.scheduleUTC||'11:17 daily')} UTC. An open dashboard checks for published results every five minutes.</p><a href="#daily-updates" data-hub="daily-updates" class="hub-inline-link">View all daily updates →</a>`;
 }
 function latestHTML(f=feed(),limit=3){
  const items=[...(f.changes||[])].sort((a,b)=>(b.detectedAt||'').localeCompare(a.detectedAt||'')).slice(0,limit);
  return `<div class="hub-section-heading"><div><p class="hub-eyebrow">CONNECTED TO THE DAILY MONITOR</p><h3>Latest developments</h3></div><a href="#daily-updates" data-hub="daily-updates">Open update history →</a></div><p class="hub-small">${f.aiEnabled?'AI extractions are labelled and linked to supporting source text.':'Source-change detection is active. Automated policy analysis needs the owner’s monitoring model and key.'} A detection date is not a policy’s effective date.</p>${items.length?`<div class="hub-news-grid">${items.map(x=>`<article class="hub-news"><p class="hub-news-meta">${E(x.ai?'Automated extraction · unreviewed':x.changeType==='source_revision'?'Source page revised':'Source first indexed')}</p><h4>${official(x.url,x.title)}</h4><p>${E(x.ai?.summary||'The monitor indexed this official source. No new policy finding or implementation outcome is inferred from indexing alone.')}</p><p class="hub-small">Detected ${E(date(x.detectedAt))}${x.publicationDate?' · Source publication '+E(x.publicationDate):''}</p><a href="#daily-updates" data-hub="daily-updates">Inspect record and provenance →</a></article>`).join('')}</div>`:'<p class="hub-empty">No daily developments have been published yet. The existing research snapshot remains available in the sections below.</p>'}`;
 }
 function homeStatusHTML(f=feed()){
  const stale=!!f.lastSuccessfulRun&&Date.now()-Date.parse(f.lastSuccessfulRun)>48*3600000;
  const label=stale?'Check overdue':({success:'Check completed',partial:'Partial coverage',failed:'Latest check failed',not_run:'First check pending',loading:'Loading status',unavailable:'Status unavailable'}[f.lastRunStatus]||'Check details');
  return `<span class="hub-monitor-label">Daily source check</span><strong>${E(label)}</strong><span>Last successful check: ${E(date(f.lastSuccessfulRun))}</span><a href="#evidence-methods" data-hub="evidence-methods">Coverage details →</a>`;
 }
 function homeLatestHTML(f=feed()){
  const items=[...(f.changes||[])].sort((a,b)=>(b.detectedAt||'').localeCompare(a.detectedAt||'')).slice(0,3);
  return `<div class="hub-section-heading"><h3 id="hub-updates-title">Latest source updates</h3><a href="#daily-updates" data-hub="daily-updates">View all updates →</a></div>${items.length?`<ul class="hub-update-list">${items.map(x=>`<li><div class="hub-update-title">${official(x.url,x.title)}</div><span class="hub-small">${E(x.ai?'AI extraction · unreviewed':x.changeType==='source_revision'?'Source page revised':'Source first indexed')} · detected ${E(date(x.detectedAt))}</span></li>`).join('')}</ul><p class="hub-small">Source observations; implementation and outcomes are assessed in the Policy Tracker.</p>`:`<p class="hub-small">${f.lastRunStatus==='loading'?'Loading the latest source observations…':'No new source observations are available. Open the Policy Tracker for the reviewed policy timeline.'}</p>`}`;
 }
 function homeExecutiveHTML(){
  const questions=window.HomeBriefing.executiveQuestions;
  return `<section class="hub-front-summary" aria-labelledby="hub-executive-title"><div class="hub-section-heading"><h3 id="hub-executive-title">Executive Summary</h3><a href="#executive-summary" data-hub="executive-summary">Read the full executive summary →</a></div><p>${E(questions[0][1])}</p><h4>Why It Matters to Canada</h4><p>${E(questions[1][1])}</p></section>`;
 }
 function homeVisualHTML(){return `<section id="hub-position" class="hub-front-position" aria-labelledby="hub-position-title">${window.HomePosition?.html()||''}</section>`;}
 function weeklyDate(value){if(!value)return '';const d=new Date(value.length===10?value+'T12:00:00Z':value);return Number.isFinite(d.getTime())?new Intl.DateTimeFormat(window.DashboardI18n?.locale||'en-CA',{dateStyle:'medium',timeZone:'America/Toronto'}).format(d):'';}
 function homeWeeklyHTML(digest=window.WeeklyUpdates?.digest){
  const model=window.HomeBriefing.weekly({digest,register:window.PolicyResearchRegister}),unavailable=!!window.WeeklyUpdates?.digestError;
  const heading='<div class="hub-section-heading"><h3 id="hub-weekly-title">Weekly Brief</h3><a href="#weekly-updates?view=briefing" data-hub="weekly-updates?view=briefing">Open the weekly archive →</a></div>';
  if(!model)return `${heading}<p class="hub-small" role="status">${unavailable?'The weekly brief is temporarily unavailable.':'Loading the latest published weekly brief…'}</p><p>Open the Daily Update for the latest monitored evidence.</p><a class="hub-inline-link" href="#daily-updates" data-hub="daily-updates">Open Daily Update →</a>`;
  const issue=model.issue,target='weekly-updates?'+new URLSearchParams({view:'briefing',issue:issue.id}),week=/^week-(\d{4}-\d{2}-\d{2})$/.exec(issue.id)?.[1]||model.windowEnd;
  return `${heading}<p class="hub-weekly-edition"><strong>Week of</strong> <span data-no-translate>${E(weeklyDate(week))}</span><span>Published <span data-no-translate>${E(weeklyDate(issue.publishedAt))}</span></span></p><p class="hub-small">Observation window <span data-no-translate>${E(weeklyDate(model.windowStart))}–${E(weeklyDate(model.windowEnd))}</span> · Source coverage: ${E({success:'Check completed',partial:'Partial coverage',failed:'Latest check failed'}[issue.sourceStatus]||'Status unavailable')}</p>${model.stale?'<p class="hub-weekly-status">Awaiting a newer weekly edition. The dates above identify the latest published brief.</p>':''}${unavailable?'<p class="hub-weekly-status">The latest archive check failed. Showing the saved published edition.</p>':''}<p class="hub-weekly-label">${model.records.length?'Reviewed policy context for this observation window':'Published edition overview'}</p><p class="hub-weekly-narrative">${E(model.summary)}</p><h4>Why It Matters to Canada</h4><p class="hub-weekly-narrative">${E(model.why)}</p><details class="hub-weekly-sources"><summary>Sources and Dates (${model.records.length})</summary>${model.records.map(r=>`<article><h5>${E(r.title)}</h5><p class="hub-small">${E({'Canada-China':'Canada–China','Canada-USA':'Canada–U.S.','USA-China':'U.S.–China'}[r.relationship]||r.relationship)} · Record date <span data-no-translate>${E(weeklyDate(r.date))}</span> · Reviewed <span data-no-translate>${E(weeklyDate(r.reviewedAt))}</span></p><p>${r.sources.map(s=>official(s.url,s.publisher||'Open original source')).join(' · ')}</p>${r.limit?`<p class="hub-small">${E(r.limit)}</p>`:''}</article>`).join('')||'<p>No reviewed narrative records were established for this observation window. The full edition retains the monitored sources and their review status.</p>'}</details><a class="hub-inline-link" href="#${E(target)}" data-hub="${E(target)}">Read the full weekly brief →</a>`;
 }
 function refreshHomeWeekly(){if(routeId()!=='home')return;const el=document.getElementById('hub-weekly');if(!el)return;const open=el.querySelector('details')?.open;el.innerHTML=homeWeeklyHTML();if(open){const detail=el.querySelector('details');if(detail)detail.open=true;}window.DashboardI18n?.translateTree(el);}
 let homeWeeklyPromise=null;
 function loadHomeWeekly(){if(homeWeeklyPromise||!window.WeeklyUpdates?.loadDigest)return homeWeeklyPromise;return homeWeeklyPromise=Promise.resolve().then(()=>window.WeeklyUpdates.loadDigest()).catch(()=>null).then(refreshHomeWeekly).finally(()=>{homeWeeklyPromise=null;});}
 const porkRecord=window.PolicyResearchRegister?.records.find(r=>r.id==='cc-expanded-tariff-arrangement-november-2026');
 function caseStudyLink(){
  const note=porkRecord?.caseStudy;
  return note?`<aside class="home-case-link"><strong>Policy briefing note</strong> <a href="#${E(note.route)}" data-hub="${E(note.route)}">${E(note.title)}</a></aside>`:'';
 }
 function caseStudyHTML(){
  const note=porkRecord.caseStudy;
  const sources=[...porkRecord.sources,...note.sources];
  const paragraphs=note.sections.map(({heading,body,citations})=>{
   const links=citations.map(name=>{
    const source=sources.find(s=>s.publisher===name);
    return official(source.url,source.publisher)+' <time datetime="'+E(source.publicationDate||source.modifiedDate)+'">'+E(weeklyDate(source.publicationDate||source.modifiedDate))+'</time>';
   });
   return `<section><h3>${E(heading)}</h3><p>${E(body)}</p><p class="case-sources">${links.join(' · ')}</p></section>`;
  });
  return `<div class="wrap hub-home"><article class="hub-front-summary home-case-note"><p class="hub-eyebrow">Policy briefing note</p><h2>${E(note.title)}</h2><p class="case-review">Reviewed <time datetime="${note.reviewedAt}">${E(weeklyDate(note.reviewedAt))}</time></p>${paragraphs.join('')}<p><a href="#home" data-hub="home">Home</a></p></article></div>`;
 }
 function homeHTML(){return `<div class="wrap hub-home hub-landing"><section id="home-export-finding" class="home-export-finding" aria-labelledby="home-finding-title" data-no-translate>${window.HomePosition.findingHTML()}</section>${caseStudyLink()}<section class="hub-welcome" aria-labelledby="hub-home-title"><p class="hub-eyebrow">CANADA · UNITED STATES · CHINA</p><h2 id="hub-home-title">Explore Canada’s policy choices.</h2><p>When trade rules change, Canada’s choices change with them. Follow the evidence from national trends to provincial exposure, then compare the U.S. and China.</p><div class="hub-actions"><a href="#daily-updates" data-hub="daily-updates" class="hub-primary">Open Daily Update →</a><a href="#weekly-updates?view=briefing" data-hub="weekly-updates?view=briefing" class="hub-secondary">Read the weekly brief →</a></div></section>${homeExecutiveHTML()}<section id="hub-weekly" class="hub-front-weekly" aria-labelledby="hub-weekly-title">${homeWeeklyHTML()}</section>${homeVisualHTML()}<section id="hub-latest" class="hub-update-preview" aria-labelledby="hub-updates-title">${homeLatestHTML()}</section><div class="hub-monitor-strip" id="hub-live-status" aria-label="Daily monitoring status">${homeStatusHTML()}</div></div>`;}

 function topicsHTML(standalone=true){return `${standalone?'<div class="wrap hub-home">':''}<section aria-labelledby="hub-topics-title"><div class="hub-section-heading"><div><p class="hub-eyebrow">COMPARE TOPICS</p><h3 id="hub-topics-title">Eight ways to examine the relationship.</h3></div></div><div class="hub-topics-grid">${C.topics.map((t,i)=>{const target='compare-topics?'+new URLSearchParams({topic:t.id});return `<a href="#${target}" data-hub="${target}" class="hub-topic"><span class="hub-topic-number">${String(i+1).padStart(2,'0')}</span><div><h4>${E(t.name)}</h4><p>${t.issues.map(x=>E(x.title)).join(' · ')}</p></div><span aria-hidden="true">→</span></a>`;}).join('')}</div></section>${standalone?'</div>':''}`;}
 function earlierSummaryPage(){root.innerHTML=`<div class="wrap hub-home"><div class="hub-page-heading"><p class="hub-eyebrow">BRIEFING OVERVIEW</p><h2>Executive summary</h2><p>The dated assessment and the live daily brief are shown separately so that newly indexed sources do not silently rewrite reviewed analysis.</p></div><section id="hub-latest" class="hub-latest" aria-label="Daily briefing developments">${latestHTML(feed(),5)}</section><div class="hub-core-note">Curated assessment · ${E(D.scope)}</div>${window.LegacyPolicy.summary()}</div>`;}
 function historicalEvidencePage(){const inventory=window.EXPLORER_INVENTORY;root.innerHTML=`<div class="wrap hub-home"><section class="panel"><p class="hub-eyebrow">EVIDENCE &amp; METHODS</p><h2>Sources you can inspect.</h2><p>The explorer uses ${inventory.records.length} stored source records. Their original summaries and status labels are retained. Daily observations are separate; a changed page does not prove a legal amendment, and an AI extraction remains an unreviewed interpretation.</p><div id="hub-source-health">${healthHTML()}</div><details open><summary>How the daily update works</summary><ol><li>Check registered official sources and discover a bounded set of publications.</li><li>Compare normalized document hashes and keep the detection date.</li><li>When the owner’s LLM is configured, extract findings with matching source quotations.</li><li>Publish the new update feed and display its source links, uncertainties and errors.</li></ol><p>Checks are scheduled daily and can be delayed by GitHub. Pages may be blocked, moved or outside the configured registry. Current applicability and commercial outcomes need their own evidence.</p></details><h3>Curated source inventory</h3><p class="hub-small">Historical research scope: ${E(inventory.scope)}. Expand any record to read its finding and open its source.</p><div class="hub-source-list">${inventory.records.map(r=>`<details><summary><span class="hub-source-id">${E(r.id.toUpperCase())}</span> ${E(r.title)}</summary><div><p class="hub-small">${E(r.year)} · ${E(r.relationship)} · ${E(r.field)}</p><p>${E(r.summary)}</p><p>${official(r.url,'Open '+r.source+' source')}</p><p class="hub-small">Original inventory label: ${E(r.status)}. Not a new verification.</p></div></details>`).join('')}</div></section></div>`;}
 function healthHTML(){const f=feed();return `<details class="hub-health"><summary>Latest source coverage · ${(f.sourceFailures||[]).length} errors</summary><p>Last successful check: ${E(date(f.lastSuccessfulRun))}. Latest result: ${E(f.lastRunStatus||'unknown')}.</p>${(f.sourceFailures||[]).map(x=>`<p>${official(x.url,x.url)}<br><span class="hub-small">${E(x.error)}</span></p>`).join('')||'<p>No errors have been recorded in the current status feed.</p>'}</details>`;}
 function searchPage(){window.showResearchSearch();const container=document.querySelector('#search-form')?.closest('.panel');if(container)container.insertAdjacentHTML('beforeend','<section id="hub-live-search"><h3>Search daily updates</h3><form id="daily-search-form" class="search"><label class="sr-only" for="daily-query">Search daily source updates</label><input id="daily-query" placeholder="Search latest policies, sources and amendments"><button class="btn" type="submit">Search updates</button></form><p id="daily-search-status" role="status" aria-live="polite"></p><div id="daily-search-results"></div></section>');document.getElementById('daily-search-form')?.addEventListener('submit',e=>{e.preventDefault();const raw=document.getElementById('daily-query').value;const q=(window.DashboardI18n?.searchQuery(raw)||raw).trim().toLowerCase();const rows=q?(feed().changes||[]).filter(x=>q.split(/\s+/).every(term=>[x.title,x.ai?.summary,x.source,...(x.topics||[])].join(' ').toLowerCase().includes(term))):[];document.getElementById('daily-search-status').textContent=rows.length+' matching daily source records.';document.getElementById('daily-search-results').innerHTML=rows.map(x=>`<article class="card"><h4>${official(x.url,x.title)}</h4><p>${E(x.ai?.summary||'Source observation; no automated policy finding.')}</p>${window.PolicyNarrative?.compact({...x,unreviewed:true})||''}<p class="note">Detected ${E(date(x.detectedAt))}</p></article>`).join('');});}
 function routeId(){const id=location.hash.slice(1).split('?')[0];return id||'home';}
 function weeklyBriefingActive(){return routeId()==='weekly-updates'&&new URLSearchParams(location.hash.split('?')[1]||'').get('view')==='briefing';}
 function updateTitle(){
  const title=routeId()===porkRecord?.caseStudy?.route?porkRecord.caseStudy.title:weeklyBriefingActive()?'Weekly policy briefing':tabs.find(t=>t[0]===routeId())?.[1]||'Policy Research';
  document.title=routeId()==='home'?'Policy Intelligence Dashboard':'Policy Intelligence Dashboard | '+(window.DashboardI18n?.t(title)||title);
 }
 function updateNavigationOffset(){
  const rect=navigation.getBoundingClientRect?.();
  if(!rect)return;
  document.documentElement?.style?.setProperty('--dashboard-nav-height',Math.ceil(rect.height)+'px');
  document.documentElement?.style?.setProperty('--dashboard-nav-bottom',Math.ceil(rect.bottom)+'px');
  const viewport=document.documentElement?.clientWidth||window.innerWidth;
  for(const menu of navigation.querySelectorAll('details.hub-nav-menu')){
   const summary=menu.querySelector('summary'),panel=document.getElementById(summary?.getAttribute('aria-controls'));
   if(!panel)continue;
   summary.setAttribute('aria-expanded',String(menu.open));
   panel.hidden=!menu.open;
   if(!menu.open||!Number.isFinite(viewport))continue;
   const width=panel.getBoundingClientRect?.().width||315;
   const left=menu.parentElement?.getBoundingClientRect?.().left||8;
   panel.style.setProperty('--dashboard-menu-left',Math.round(Math.max(8,Math.min(left,viewport-width-8)))+'px');
  }
 }
 function updateSubscriptionDock(){
  const dock=document.getElementById('subscription-dock');if(!dock)return;
  const briefing=weeklyBriefingActive(),subscribing=routeId()==='weekly-updates'&&!briefing;
  dock.innerHTML=`<div><a class="dock-briefing" href="#weekly-updates?view=briefing" data-hub="weekly-updates?view=briefing"${briefing?' aria-current="page"':''}>Weekly policy briefing</a><a class="dock-subscribe" href="#weekly-updates" data-hub="weekly-updates"${subscribing?' aria-current="page"':''}>Subscribe to weekly updates <span aria-hidden="true">→</span></a></div>`;
  updateSubscriptionOffset();
 }
 function updateSubscriptionOffset(){
  const height=document.getElementById('subscription-dock')?.getBoundingClientRect?.().height;
  if(Number.isFinite(height))document.documentElement?.style?.setProperty('--subscription-dock-height',Math.ceil(height)+'px');
 }
 function updateNavigation(){
  const active=routeId(),params=new URLSearchParams(location.hash.split('?')[1]||'');
  const legacyParents={'executive-summary':'home','briefing-overview':'canada-china','canada-implications':'canada-china','research-tools':'home','policy-map':'canada-china','compare-topics':'canada-china','policy-tracker':'canada-china','evidence-methods':'canada-china','relationship-explorer':'canada-china','findings-trends':'canada-china','us-trade':params.get('partner')==='Canada'?'us-canada':'us-china'};
  const parent=legacyParents[active]||Object.keys(menus).find(key=>menus[key].items.some(([id])=>id===active))||active;
  const navLink=(target,label,current)=>{const [id,q='']=target.split('?'),section=id==='daily-updates'?new URLSearchParams(q).get('section'):null;return `<a href="#${E(target)}" data-hub="${E(target)}"${section?' data-daily-section="'+E(section)+'"':''}${current?' aria-current="'+current+'"':''}>${E(label)}</a>`;};
  const currentItem=target=>{
   const [id,q='']=target.split('?');if(id!==active)return false;
   if(id==='daily-updates')return new URLSearchParams(q).get('section')===(window.DailyBriefing?.activeSection||params.get('section')||'summary');
   if(!BM.pairs[id])return true;
   const test=new URLSearchParams(q);return (test.get('view')||'overview')===(params.get('view')||'overview')&&!test.get('topic')&&(!params.get('topic')||params.get('topic')==='all');
  };
  const panels=[];
  navigation.innerHTML=`<nav aria-label="Main dashboard navigation"><div class="hub-main-nav">${primaryTabs.map(([id,label])=>{
   const menu=menus[id],top=navLink(id,label,id===active?(BM.pairs[id]?'location':'page'):legacyParents[active]===id?'location':'');
   if(!menu)return top;
   const topics=BM.pairs[id]?`<li><details class="hub-topic-dropdown"><summary>Eight topic comparisons</summary><ul>${C.topics.map(t=>'<li>'+navLink(BM.target(id,'compare',{topic:t.id}),t.name,active===id&&params.get('view')==='compare'&&params.get('topic')===t.id?'page':'')+'</li>').join('')}</ul></details></li>`:'';
   const panelId='hub-menu-'+id,triggerId=panelId+'-trigger';
   panels.push(`<ul class="hub-nav-panel" id="${E(panelId)}" aria-labelledby="${E(triggerId)}"${id==='daily-updates'?' data-daily-navigation':''} hidden>${menu.items.map(([key,title])=>'<li>'+navLink(key,title,currentItem(key)?(id==='daily-updates'?'location':'page'):'')+'</li>').join('')}${topics}</ul>`);
   return `<div class="hub-nav-group"${id==='daily-updates'?' data-daily-navigation':''} ${parent===id?'data-section-active':''}>${top}<details class="hub-nav-menu"><summary id="${E(triggerId)}" role="button" aria-expanded="false" aria-controls="${E(panelId)}" aria-label="${E(menu.label)}"><span aria-hidden="true">▾</span></summary></details></div>`;
  }).join('')}</div>${panels.join('')}</nav>`;
  updateSubscriptionDock();updateTitle();updateNavigationOffset();
 }
 function closeMenus(except=null){
  for(const menu of navigation.querySelectorAll('details.hub-nav-menu[open]'))if(menu!==except)menu.open=false;
  updateNavigationOffset();
 }
 navigation.addEventListener('click',e=>{const summary=e.target.closest('.hub-nav-menu > summary');if(!summary)return;e.preventDefault();const menu=summary.parentElement,open=!menu.open;closeMenus(menu);menu.open=open;updateNavigationOffset();});
 navigation.addEventListener('keydown',e=>{const summary=e.target.closest('.hub-nav-menu > summary');if(!summary||!['ArrowDown','ArrowUp','Tab'].includes(e.key)||e.key==='Tab'&&(e.shiftKey||!summary.parentElement.open))return;const menu=summary.parentElement,panel=document.getElementById(summary.getAttribute('aria-controls'));if(!panel)return;e.preventDefault();closeMenus(menu);menu.open=true;updateNavigationOffset();const links=panel.querySelectorAll('a[href]');(e.key==='ArrowUp'?links[links.length-1]:links[0])?.focus();});
 navigation.addEventListener('toggle',e=>{if(e.target.classList?.contains('hub-nav-menu'))updateNavigationOffset();},true);
 navigation.addEventListener('scroll',updateNavigationOffset,true);
 document.addEventListener('click',e=>{if(!e.target.closest('.hub-nav-menu, .hub-nav-panel'))closeMenus();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const menu=navigation.querySelector('details.hub-nav-menu[open]');if(menu){closeMenus();menu.querySelector('summary').focus();}}});
 function researchToolsPage(){root.innerHTML=`<div class="wrap hub-home"><div class="hub-page-heading"><p class="hub-eyebrow">RESEARCH TOOLS</p><h2>Choose a research tool.</h2><p>Start with a question, follow the relationship and open its evidence. Each tool supports a different step in preparing a Canadian policy brief.</p></div><div class="hub-research-grid">${researchTools.map(([id,title,description])=>`<a class="hub-research-card" href="#${id}" data-hub="${id}"><h3>${E(title)} <span aria-hidden="true">→</span></h3><p>${E(description)}</p></a>`).join('')}</div></div>`;}
 function executiveSummaryHTML(){
  const questions=window.HomeBriefing.executiveQuestions;
  return `<div class="wrap hub-home hub-product-summary"><header class="hub-page-heading"><p class="hub-eyebrow">ABOUT THE DASHBOARD</p><h2>Executive summary</h2><p>One workspace to understand how Canada’s relationships with the United States and China shape its policy choices.</p></header><div class="hub-product-grid">${questions.map(([title,...answers])=>`<section class="hub-product-question"><h3>${E(title)}</h3>${answers.map(answer=>`<p>${E(answer)}</p>`).join('')}</section>`).join('')}</div><p class="hub-small hub-product-note">Daily monitoring detects source changes; each dataset keeps its own reference period and review status.</p><div class="hub-actions hub-product-actions"><a href="#compare-topics" data-hub="compare-topics" class="hub-primary">Compare the eight topics →</a><a href="#evidence-methods" data-hub="evidence-methods" class="hub-secondary">Inspect the evidence and methods →</a><a href="#research-tools" data-hub="research-tools" class="hub-secondary">Research Tools</a></div></div>`;
 }
 function summaryPage(){root.innerHTML=executiveSummaryHTML();}
 function insightsPage(){
  const language=window.DashboardI18n?.language||'en',src='insights.html?lang='+encodeURIComponent(language);
  const absolute=new URL(src,location.href).href;
  const markup='<iframe src="'+absolute+'" title="Canada–U.S.–China Findings and Trends" width="100%" height="1100" style="border:0" loading="lazy"></iframe>';
  root.innerHTML='<div class="wrap hub-home"><div class="hub-page-heading"><h2>'+E(L.insights)+'</h2><p>'+E(L.insightsIntro)+'</p></div><p><a id="insight-frame-open" href="'+E(src)+'" target="_blank" rel="noopener noreferrer">'+E(L.insightsOpen)+' ↗</a></p><iframe id="policy-insights-frame" class="policy-insights-frame" src="'+E(src)+'" title="'+E(L.insights)+'" width="100%" height="1100" loading="lazy"></iframe><details class="hub-health"><summary>'+E(L.insightsEmbed)+'</summary><p><label for="policy-embed-code">'+E(L.insightsEmbed)+'</label></p><textarea id="policy-embed-code" class="policy-embed-code" rows="4" readonly>'+E(markup)+'</textarea><button type="button" id="policy-embed-copy" class="impact-reset">'+E(L.insightsCopy)+'</button><p id="policy-embed-status" role="status" aria-live="polite"></p></details></div>';
  document.getElementById('policy-insights-frame')?.addEventListener('load',syncInsightsLanguage);
  document.getElementById('policy-embed-copy')?.addEventListener('click',async()=>{
   try{await navigator.clipboard.writeText(document.getElementById('policy-embed-code').value);document.getElementById('policy-embed-status').textContent=window.DashboardI18n?.t('Copied')||'Copied';}
   catch{document.getElementById('policy-embed-code').select();}
  });
 }
 window.addEventListener('message',ev=>{
  const frame=document.getElementById('policy-insights-frame');
  if(!frame||ev.source!==frame.contentWindow||ev.origin!==location.origin||ev.data?.type!=='policy-insights-size'||!Number.isFinite(ev.data.height))return;
  frame.height=String(Math.max(700,Math.min(2400,Math.ceil(ev.data.height)+8)));
 });
 function syncInsightsLanguage(){
  const frame=document.getElementById('policy-insights-frame'),language=window.DashboardI18n?.language||'en';
  frame?.contentWindow?.postMessage({type:'policy-insights-language',language},location.origin);
  const link=document.getElementById('insight-frame-open');if(link){const u=new URL(link.href,location.href);u.searchParams.set('lang',language);link.href=u.href;}
  const code=document.getElementById('policy-embed-code');
  if(code&&link)code.value='<iframe src="'+new URL(link.href,location.href).href+'" title="Canada–U.S.–China Findings and Trends" width="100%" height="1100" style="border:0" loading="lazy"></iframe>';
 }
 function evidencePage(){window.CanadaImpact.show('evidence');}

 function route(focus=false){let id=routeId();
  if(id==='comparative'){const query=location.hash.indexOf('?');history.replaceState(null,'','#compare-topics'+(query<0?'':location.hash.slice(query)));id='compare-topics';}
  if(BM.pairs[id])window.BilateralHub.show(id);
  else {window.BilateralHub?.clear();
  if(id==='home')root.innerHTML=homeHTML();
  else if(id===porkRecord?.caseStudy?.route)root.innerHTML=caseStudyHTML();
  else if(homeMenu.some(([key])=>key===id))root.innerHTML=guide.page(id,C);
  else if(id==='findings-trends')insightsPage();
  else if(id==='executive-summary')summaryPage();
  else if(id==='stronger-canada')window.StrongerCanada.show();
  else if(id==='briefing-overview'||id==='canada-implications')window.CanadaImpact.show('overview');
  else if(id==='compare-topics')window.CanadaImpact.show('compare');
  else if(id==='policy-tracker')window.CanadaImpact.show('policy');
  else if(id==='us-trade')window.USTrade.show();
  else if(id==='weekly-updates')window.WeeklyUpdates.show();
  else if(id==='research-tools')researchToolsPage();
  else if(id==='policy-map')window.showMap();
  else if(id==='relationship-explorer')window.showExplorer();
  else if(id==='daily-updates')window.PolicyLive.show('updates');
  else if(id==='your-llm')window.PolicyLive.show('llm');
  else if(id==='research-search')searchPage();
  else if(id==='evidence-methods')evidencePage();
  else {id='home';history.replaceState(null,'','#home');root.innerHTML=homeHTML();}
  }
  if(id==='home'){loadHomeWeekly();window.HomePosition?.mount();}
  updateNavigation();if(focus){root.focus({preventScroll:true});root.scrollIntoView({block:'start',behavior:'instant'});}
  if(id==='daily-updates'){const section=new URLSearchParams(location.hash.split('?')[1]||'').get('section');if(section)window.DailyBriefing?.jumpToSection(section,{behavior:'instant'});}
 }
 function navigate(target='home'){const [id,incoming='']=target.split('?');if(id==='stronger-canada'){const current=new URLSearchParams(location.hash.split('?')[1]||''),next=new URLSearchParams(incoming);for(const key of ['topic','region'])if(!next.has(key)&&current.has(key))next.set(key,current.get(key));target=id+(next.toString()?'?'+next:'');}if(['home','briefing-overview','canada-implications','compare-topics','policy-tracker','evidence-methods'].includes(id)){const params=new URLSearchParams(window.CanadaImpact?.data?window.CanadaImpact.filterQuery():location.hash.split('?')[1]||'');for(const [key,value]of new URLSearchParams(incoming))params.set(key,value);target=id+(params.toString()?'?'+params:'');}history.pushState(null,'','#'+target);route(true);}
 document.addEventListener('click',e=>{const a=e.target.closest('a[data-hub]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();navigate(a.dataset.hub);});
 function refreshLiveSections(){const latest=document.getElementById('hub-latest'),status=document.getElementById('hub-live-status'),health=document.getElementById('hub-source-health');if(latest)latest.innerHTML=routeId()==='home'?homeLatestHTML():latestHTML(feed(),routeId()==='executive-summary'?5:3);if(status)status.innerHTML=routeId()==='home'?homeStatusHTML():statusHTML();if(health){const open=health.querySelector('details')?.open;health.innerHTML=healthHTML();if(open)health.querySelector('details').open=true;}if(routeId()==='home'){refreshHomeWeekly();loadHomeWeekly();}}
 if(window.ResizeObserver){new window.ResizeObserver(updateNavigationOffset).observe(navigation);const dock=document.getElementById('subscription-dock');if(dock)new window.ResizeObserver(updateSubscriptionOffset).observe(dock);}
 window.addEventListener('resize',()=>{updateNavigationOffset();updateSubscriptionDock();});
 window.addEventListener('scroll',()=>{if(navigation.querySelector('details.hub-nav-menu[open]'))updateNavigationOffset();},{passive:true});
 window.addEventListener('dashboard-language-changed',()=>{updateTitle();syncInsightsLanguage();updateNavigationOffset();updateSubscriptionDock();refreshHomeWeekly();});
 window.addEventListener('hashchange',()=>route());window.addEventListener('policy-updates-loaded',refreshLiveSections);
 window.HomeHub={navigate,route,updateNavigation,primaryTabs,homeMenu,compareMenu,homeHTML,executiveSummaryHTML,homeExecutiveHTML,homeVisualHTML,homeWeeklyHTML,loadHomeWeekly,refreshHomeWeekly,get weeklyReady(){return homeWeeklyPromise;},homeStatusHTML,homeLatestHTML,statusHTML,latestHTML,topicsHTML,refreshLiveSections,tabs,tools,researchTools};
 route();
})();


