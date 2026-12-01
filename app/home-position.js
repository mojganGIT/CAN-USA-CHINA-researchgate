(function(g){
 'use strict';
 const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const T=v=>g.DashboardI18n?.t(v)||v,tx=v=>E(T(v));
 const order=['vehicles','agriculture','energy','finance','technology','security','investment','agreements'];
 const relationships=[['us-canada','Canada–U.S.','Integrated production and the largest export market.'],['canada-china','Canada–China','Alternative buyers, supply inputs and market-access choices.'],['us-china','U.S.–China','Competition and policy changes that can reach Canada indirectly.']];
 const palette=['#e2e8ef','#a6bbce','#5f829f','#244a70'],gold=['#f1e7d1','#e0c98e','#c5a052','#956c20'];
 let data=null,geometry=null,host=null,promise=null,error=false,mapError=false,loadedAt=0;
 let selectedRegion='CA',selectedPartner='United States';
 const date=value=>value?new Intl.DateTimeFormat(g.DashboardI18n?.locale||'en-CA',{dateStyle:'medium',timeZone:'America/Toronto'}).format(new Date(value.length===10?value+'T12:00:00Z':value)):T('Not recorded yet');
 const pct=value=>value===null||!Number.isFinite(value)?T('Not available'):new Intl.NumberFormat(g.DashboardI18n?.locale||'en-CA',{maximumFractionDigits:1,minimumFractionDigits:1}).format(value)+'%';
 const period=(prior=false)=>data?.statistics.period?new Intl.DateTimeFormat(g.DashboardI18n?.locale||'en-CA',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(data.statistics.period.year-(prior?1:0),data.statistics.period.month-1,1))):T('Not available');
 const target=(id,extra={})=>id+'?'+new URLSearchParams({region:'CA',topic:'all',relationship:'all',period:'all',metric:'all',layer:'summary',...extra});
 const evidenceTarget=(region=selectedRegion)=>target('canada-implications',{region,relationship:selectedPartner==='China'?'Canada-China':'Canada-USA',layer:'trade'});
 const a=(url,label,cls='')=>`<a href="#${E(url)}" data-hub="${E(url)}"${cls?` class="${cls}"`:''}>${tx(label)} <span aria-hidden="true">→</span></a>`;
 function regions(){return data?.regions||[];}
 function countryLinks(){return `<div class="home-position-relationships">${relationships.map(([id,title,copy],i)=>`<a class="hub-tool" href="#${id}?view=overview&amp;topic=all&amp;year=all" data-hub="${id}?view=overview&amp;topic=all&amp;year=all"><span class="home-position-step" aria-hidden="true">0${i+1}</span><h4>${tx(title)}</h4><p>${tx(copy)}</p><span class="home-position-open" aria-hidden="true">↗</span></a>`).join('')}</div>`;}
 function comparisonBars(){
  if(!data?.statistics.period||!data.national.shares)return `<p class="home-position-unavailable" role="status">${tx(data?'A complete national export comparison is unavailable. Missing values are not zero.':'Loading the shared trade and regional evidence…')}</p>`;
  const row=(values,prior)=>`<div class="home-position-bar-row"><p>${tx('January through')} ${E(period(prior))}</p>${values?`<div class="home-position-stacked" role="img" aria-label="${E(values.map(p=>T(p.partner)+': '+pct(p.share)).join('; '))}">${values.map(p=>`<span class="home-position-segment ${E(p.id)}" style="width:${p.share}%"><span class="sr-only">${tx(p.partner)} ${E(pct(p.share))}</span></span>`).join('')}</div><div class="home-position-values">${values.map(p=>`<span><i class="${E(p.id)}" aria-hidden="true"></i>${tx(p.partner)} <strong>${E(pct(p.share))}</strong></span>`).join('')}</div>`:`<p>${tx('A matching prior-period comparison is unavailable.')}</p>`}</div>`;
  return `<figure class="home-position-export-chart">${row(data.national.shares,false)}${row(data.national.priorShares,true)}<figcaption>${tx('Share of domestic merchandise export value, all destinations. Both bars use the same months; values also reflect prices and exchange rates.')}</figcaption></figure>`;
 }
 function coverageHTML(){
  const complete=data?.statistics.period;
  const coverage=complete?period():T(error?'Not available':'Loading…');
  return '<p><strong>'+tx('Domestic merchandise exports')+'</strong> · '+tx('Data through')+' '+E(coverage)+' · '+tx('Statistics retrieved')+' '+E(date(data?.statistics.retrievedAt))+'</p>'
   +a('daily-updates?section=export-finding','Alberta energy and Canada’s export growth to China — view the finding and calculation in Daily Update');
 }
 function renderCoverage(){
  const box=g.document.getElementById('home-trade-coverage');
  if(box&&box.isConnected!==false)box.innerHTML=coverageHTML();
 }
 function mapStyle(code){
  const share=regions().find(r=>r.code===code)?.shares?.find(p=>p.partner===selectedPartner)?.share;
  return {share:share??null,fill:Number.isFinite(share)?(selectedPartner==='China'?gold:palette)[Math.min(3,Math.floor(share/(selectedPartner==='China'?5:25)))]:'#e5eaed'};
 }
 function map(){
  if(!geometry)return `<p class="home-position-unavailable">${tx(mapError?'The map is temporarily unavailable. All provinces and territories remain available in the selector.':'Loading the shared Canada map…')}</p>`;
  return `<svg class="home-position-map" viewBox="${E(geometry.viewBox)}" role="group" aria-labelledby="home-position-map-title home-position-map-description"><title id="home-position-map-title">${tx('Provincial export exposure')}</title><desc id="home-position-map-description">${tx('Select a province or territory to open its trade map and evidence. Colours show the selected destination’s share of domestic exports, not gains or losses.')}</desc>${geometry.shapes.map(s=>{const r=regions().find(r=>r.code===s.code),style=mapStyle(s.code);if(!r)return '';return `<a href="#${E(evidenceTarget(s.code))}" data-hub="${E(evidenceTarget(s.code))}"${selectedRegion===s.code?' aria-current="location"':''} aria-label="${E(T(r.name)+' · '+T(selectedPartner)+' · '+pct(style.share))}"><path d="${E(s.d)}" fill="${style.fill}" fill-rule="evenodd" data-home-map-region="${E(s.code)}"><title>${E(T(r.name)+': '+pct(style.share))}</title></path></a>`;}).join('')}${geometry.shapes.map(s=>{const xy=s.label||s.centroid;return `${s.label?`<path class="home-position-leader" d="M${s.centroid.join(',')}L${xy[0]-14},${xy[1]-3}"/>`:''}<text x="${xy[0]}" y="${xy[1]}" text-anchor="middle" dominant-baseline="middle" data-no-translate>${E(s.code)}</text>`;}).join('')}</svg>`;
 }
 function regionalPanel(){
  const r=selectedRegion==='CA'?data?.national:regions().find(x=>x.code===selectedRegion);
  return `<div class="home-position-region-reading"><h5>${selectedRegion==='CA'?tx('Canada — all regions'):tx(r?.name||selectedRegion)}</h5><div class="home-position-region-values">${['United States','China'].map(partner=>`<span>${tx(partner)} <strong>${E(pct(r?.shares?.find(p=>p.partner===partner)?.share))}</strong></span>`).join('')}</div><p class="home-position-meta">${tx('Share of domestic export value')} · ${tx('January through')} ${E(period())}</p>${selectedRegion!=='CA'&&r?`<p>${tx(r.summary)}</p><p class="home-position-meta">${tx('Reviewed regional context')} · ${E(date(data.reviewedAt))}</p>`:`<p>${tx('Choose a region to connect measured export dependence with its reviewed sector exposure.')}</p>`}${a(evidenceTarget(),'Open provincial evidence')}</div>`;
 }
 function sectorLinks(){const topics=g.EXPLORER_CATALOG?.topics||[];return `<div class="home-position-sector-section"><div class="home-position-section-title"><h4>${tx('Eight Sector Assessments')}</h4><span>${tx('Follow the same questions across sectors.')}</span></div><div class="home-position-sectors">${order.map((id,i)=>{const t=topics.find(x=>x.id===id);return t?`<a href="#${E(target('compare-topics',{region:selectedRegion,topic:id}))}" data-hub="${E(target('compare-topics',{region:selectedRegion,topic:id}))}" data-home-sector="${id}"><span aria-hidden="true">${String(i+1).padStart(2,'0')}</span><strong>${tx(t.name)}${data?.pendingTopics?.includes(id)?`<small>${tx('Assessment pending')}</small>`:''}</strong><span aria-hidden="true">→</span></a>`:'';}).join('')}</div></div>`;}
 function sources(){if(!data)return '';return `<details class="home-position-sources" data-home-position-detail="sources"><summary>${tx('Sources, Dates and How to Read This Visual')}</summary><p><a href="${E(data.statistics.sourceURL)}" target="_blank" rel="noopener noreferrer">${tx('Statistics Canada')} · ${E(data.statistics.table)} ↗</a></p><p>${tx(data.statistics.basis)}</p><p>${tx('Statistics retrieved')} <span data-no-translate>${E(date(data.statistics.retrievedAt))}</span> · ${tx('Regional assessment reviewed')} <span data-no-translate>${E(date(data.reviewedAt))}</span></p><p>${tx('National totals are read directly from Statistics Canada. Other markets equal all-destination exports minus exports to the U.S. and China. Every year-to-date total requires all months from January; incomplete or suppressed series remain unavailable.')}</p><p>${tx('The regional context comes from the shared evidence register. National values are not allocated to provinces. Export concentration does not measure employment, net benefit or an agreement’s causal effect.')}</p><p><a href="${E(geometry?.source||'https://github.com/chadbeebe/Canadian_Provinces/blob/Provinces/canada.geojson')}" target="_blank" rel="noopener noreferrer">${tx('Map geometry source')} ↗</a> · ${tx('Generalized boundaries for research navigation.')}</p><div class="home-position-table-scroll"><table><caption>${tx('Provincial export exposure')} · ${tx('January through')} ${E(period())}</caption><thead><tr><th scope="col">${tx('Province / territory')}</th><th scope="col">${tx('United States')}</th><th scope="col">${tx('China')}</th></tr></thead><tbody>${regions().map(r=>`<tr><th scope="row">${a(evidenceTarget(r.code),r.name)}</th>${['United States','China'].map(partner=>`<td>${E(pct(r.shares?.find(p=>p.partner===partner)?.share))}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p>${a(target('evidence-methods'),'Evidence & Methods')} · <a href="home-position.json" download>${tx('Download overview data')}</a></p></details>`;}
 function html(){
  return `<div class="hub-section-heading"><div><p class="hub-eyebrow">${tx('RELATIONSHIPS · MARKETS · REGIONS · SECTORS')}</p><h3 id="hub-position-title">${tx('Canada’s Strategic Position at a Glance')}</h3></div></div><p class="home-position-intro">${tx('Canada’s room to act depends on its buyers, production links and regional exposure. Start with the relationships, compare export concentration, then follow a province or sector to its evidence.')}</p>${countryLinks()}${error?`<p class="home-position-unavailable" role="status">${tx(data?'The latest overview check failed. Showing the saved dates and values.':'The overview data could not be loaded. Relationship and sector links remain available.')} <button type="button" data-home-position-retry>${tx('Retry')}</button></p>`:''}${data?.statistics.status==='unavailable'?`<p class="home-position-unavailable">${tx('The latest statistics refresh failed. Displayed values retain their earlier retrieval date.')}</p>`:''}<div class="home-position-main"><section class="home-position-trade" aria-labelledby="home-position-trade-title"><h4 id="home-position-trade-title">${tx('Trade Dependence and Diversification')}</h4><p>${tx('Where are Canadian domestic exports going?')}</p>${comparisonBars()}<p class="home-position-takeaway">${tx('A broader set of buyers can improve Canada’s options. Check sustained shipments, Canadian production and employment before treating a change in export shares as a policy gain.')}</p>${a(target('canada-implications',{layer:'trade'}),'Explore trade dependence')}</section><section class="home-position-provincial" aria-labelledby="home-position-province-title"><h4 id="home-position-province-title">${tx('Provincial Exposure')}</h4><div class="home-position-controls"><label for="home-position-partner">${tx('Map destination')}<select id="home-position-partner" data-home-position-filter="partner">${['United States','China'].map(p=>`<option value="${p}"${p===selectedPartner?' selected':''}>${tx(p)}</option>`).join('')}</select></label><label for="home-position-region">${tx('Province / territory')}<select id="home-position-region" data-home-position-filter="region"><option value="CA"${selectedRegion==='CA'?' selected':''}>${tx('Canada — all regions')}</option>${regions().map(r=>`<option value="${E(r.code)}"${selectedRegion===r.code?' selected':''}>${tx(r.name)}</option>`).join('')}</select></label></div>${map()}<div class="home-position-map-key"><strong>${tx('Export share by destination')}</strong>${(selectedPartner==='China'?[0,5,10,15]:[0,25,50,75]).map((n,i,starts)=>`<span><i style="background:${(selectedPartner==='China'?gold:palette)[i]}"></i>${n}–${starts[i+1]||100}%</span>`).join('')}<span><i style="background:#e5eaed"></i>${tx('Unavailable')}</span></div>${regionalPanel()}</section></div>${sectorLinks()}${sources()}`;
 }
 function render(){
  if(!host||host.isConnected===false||g.document.getElementById('hub-position')!==host)return;
  const open=host.querySelector?.('[data-home-position-detail="sources"]')?.open;
  host.innerHTML=html();if(open){const detail=host.querySelector?.('[data-home-position-detail="sources"]');if(detail)detail.open=true;}
 }
 function valid(d){const shares=rows=>rows===null||Array.isArray(rows)&&rows.length===3&&rows.every((r,i)=>r.id===['us','china','other'][i]&&Number.isFinite(r.share)&&r.share>=0&&r.share<=100)&&Math.abs(rows.reduce((sum,r)=>sum+r.share,0)-100)<1e-7;return d?.schemaVersion===1&&Array.isArray(d.regions)&&d.regions.length===13&&d.statistics?.sourceURL==='https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210017501'&&d.national&&[d.national,...d.regions].every(r=>shares(r.shares)&&shares(r.priorShares));}
 function load(force=false){
  if(promise)return promise;if(data&&!force&&Date.now()-loadedAt<300000)return Promise.resolve(data);
  const read=(url,cache)=>fetch(url,{cache}).then(r=>{if(!r.ok)throw Error('unavailable');return r.json();});
  const overview=read('home-position.json','no-store').then(result=>{
   if(!valid(result))throw Error('unavailable');
   data=result;error=false;loadedAt=Date.now();
  }).catch(()=>{error=true;}).finally(renderCoverage);
  const map=geometry?Promise.resolve(geometry):read('canada-map.json','force-cache');
  promise=Promise.allSettled([overview,map]).then(([,result])=>{
   if(result.status==='fulfilled'&&result.value.shapes?.length===13){geometry=result.value;mapError=false;}else mapError=true;
   render();return data;
  }).finally(()=>{promise=null;});return promise;
 }
 function mount(id='hub-position'){host=g.document.getElementById(id);render();return load();}
 const api={html,coverageHTML,mount,load,render,get ready(){return promise;},get data(){return data;}};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 if(g){g.HomePosition=api;g.document?.addEventListener('change',event=>{
  const key=event.target.dataset?.homePositionFilter;if(!key||!data)return;
  if(key==='partner'&&['United States','China'].includes(event.target.value))selectedPartner=event.target.value;
  if(key==='region'&&(event.target.value==='CA'||regions().some(r=>r.code===event.target.value)))selectedRegion=event.target.value;
  render();g.document.getElementById('home-position-'+key)?.focus({preventScroll:true});
 });g.document?.addEventListener('click',event=>{if(event.target.closest?.('[data-home-position-retry]'))load(true);});
 g.addEventListener?.('dashboard-language-changed',()=>{renderCoverage();render();});
 g.addEventListener?.('policy-updates-loaded',()=>{if(g.document.getElementById('hub-position'))load();});}
})(typeof window==='undefined'?null:window);
