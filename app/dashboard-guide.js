(function(g){
 'use strict';
 const translations={};
 const S=(en,fr,zh)=>(translations[en]=[fr,zh],en);
 const labels={
  usStateMap:S('State trade map','Carte du commerce par État','州贸易地图'),

  insights:S('Findings & Trends','Constats et tendances','发现与趋势'),
  insightsIntro:S('Explore the dashboard’s statistics, policies, MOUs, amendments and updates in one interactive view. Compare matching periods, read the statistical interpretation and open the original evidence.','Explorez les statistiques, politiques, protocoles, modifications et mises à jour dans une vue interactive. Comparez des périodes équivalentes, lisez l’interprétation statistique et ouvrez les preuves originales.','在同一交互视图中探索统计数据、政策、谅解备忘录、修订和更新。对照可比时期，阅读统计解读并查阅原始证据。'),
  insightsOpen:S('Open the full findings view','Ouvrir la vue complète des constats','打开完整发现视图'),
  insightsEmbed:S('Embed this view on your website','Intégrer cette vue à votre site','将此视图嵌入您的网站'),
  insightsCopy:S('Copy iframe code','Copier le code iframe','复制 iframe 代码'),

  home:S('Home guide','Guide d’accueil','首页指南'),
  categories:S('Eight categories','Huit catégories','八个类别'),
  countries:S('Countries and timeline: 2018 to today','Pays et chronologie : de 2018 à aujourd’hui','国家与时间线：2018年至今'),
  comparative:S('Comparative topics','Thèmes de comparaison','比较主题'),
  relationship:S('Relationship Tracker','Suivi des relations','关系追踪'),
  us:S('U.S.–China Policy and Trade','Politiques et commerce États-Unis–Chine','美中政策与贸易'),
  search:S('Search Tool','Outil de recherche','搜索工具'),
  llm:S('BYOLLM','Votre propre modèle (BYOLLM)','自带大模型（BYOLLM）'),
  subscribe:S('Subscribe','S’abonner','订阅'),
  homeMenu:S('Home menu','Menu Accueil','首页菜单'),
  compareMenu:S('Compare Topics menu','Menu Comparer les thèmes','比较主题菜单'),
  why:S('Why does it matter to Canada?','Pourquoi est-ce important pour le Canada?','为什么这对加拿大重要？'),
  use:S('How can it help policy analysis?','Comment cela aide-t-il l’analyse des politiques?','它如何帮助政策分析？'),
  changed:S('What changed?','Qu’est-ce qui a changé?','发生了什么变化？'),
  limit:S('What remains uncertain?','Qu’est-ce qui reste incertain?','还有哪些不确定性？'),
  more:S('Read more in Compare Topics','En savoir plus dans Comparer les thèmes','在“比较主题”中阅读更多'),
  map:S('Open the Canada map','Ouvrir la carte du Canada','打开加拿大地图'),
  selected:S('Selected milestones since 2018','Jalons choisis depuis 2018','2018年以来的部分关键节点'),
  how:S('How to use this section','Comment utiliser cette section','如何使用本节'),
  howCompare:S('How to Compare','Comment comparer','如何比较'),
  compareConfidence:S('A reliable source can establish an observation without proving that an arrangement caused it. Check implementation dates, product coverage and alternative explanations before attributing a Canadian gain or loss.','Une source fiable peut établir un constat sans prouver qu’un accord en est la cause. Vérifiez les dates d’application, les produits visés et les autres explications avant d’attribuer un gain ou une perte au Canada.','可靠来源可以证实一项观察，但不能因此证明某项安排导致了该结果。将加拿大的得失归因于安排之前，应核查实施日期、产品范围及其他可能解释。'),
  resources:S('Verified research and source notes','Recherche vérifiée et notes sur les sources','已核实的研究与来源说明'),
  policyUpdates:S('Verified policy and MOU records','Fiches vérifiées de politiques et de protocoles','已核实的政策与谅解备忘录'),
  usSources:S('U.S.–China research and policy sources','Recherche et sources sur les politiques États-Unis–Chine','美中研究与政策来源'),
  checked:S('Sources reviewed','Sources examinées','来源审阅日期'),
  period:S('Reference period','Période de référence','参考期'),
  originalExpiry:S('Original expiry in this snapshot; see the November 4 extension in the verified policy records.','Échéance originale de cet instantané; voir la prolongation du 4 novembre dans les fiches de politiques vérifiées.','此为该快照中的原定期限；请参阅已核实政策记录中的11月4日延期。'),
  expiry:S('Announced through','Prolongation annoncée jusqu’au','宣布延长至'),
  noMatch:S('No verified source note matches the current filters.','Aucune note vérifiée ne correspond aux filtres actuels.','当前筛选条件没有匹配的已核实来源说明。'),
  distinction:S('Official documents, statistics and independent research answer different questions. Each record explains what its source establishes and where the evidence stops.','Les documents officiels, les statistiques et la recherche indépendante répondent à des questions différentes. Chaque fiche précise les constats et les limites de sa source.','官方文件、统计数据与独立研究回答不同问题。每条记录说明来源能证实什么，以及证据的局限。'),
  timelineNote:S('This is a selection of events. See Daily Updates for new source observations and the Policy Tracker for implementation.','Voici une sélection d’événements. Consultez les mises à jour quotidiennes pour les nouvelles sources et le suivi des politiques pour la mise en œuvre.','这里列出部分事件。请查看“每日更新”了解来源动态，并查看“政策追踪”了解实施情况。'),
  open:S('Open original source','Ouvrir la source originale','打开原始来源'),
  related:S('Related source notes','Notes connexes sur les sources','相关来源说明')
 };
 const guideNotes={
  categories:S('Open a category to see its Canadian policy question and why it is worth tracking.','Ouvrez une catégorie pour découvrir la question de politique canadienne qu’elle soulève et pourquoi la suivre.','展开类别，了解相关的加拿大政策问题和追踪理由。'),
  countries:S('Follow Canada–U.S., Canada–China and U.S.–China relations. The last helps explain changes that can reach Canada indirectly.','Suivez les relations Canada–États-Unis, Canada–Chine et États-Unis–Chine. La dernière éclaire les effets indirects sur le Canada.','追踪加美、加中及美中关系。美中关系有助于理解可能间接影响加拿大的变化。'),
  comparative:S('Compare the same issue across partners, then check where Canadian exposure differs by province or territory.','Comparez le même enjeu entre partenaires, puis vérifiez où l’exposition diffère selon la province ou le territoire.','对照不同伙伴的同一议题，再查看加拿大各省和地区的敞口差异。')
 };
 const notes={
  categories:[
   S("Canadian sectors can move in opposite directions under the same trade conditions. Energy exports may rise while vehicle assembly faces pressure, so an overall export figure can hide which workers, firms and regions are exposed.","Les secteurs canadiens peuvent évoluer en sens opposés dans les mêmes conditions commerciales. Les exportations d’énergie peuvent progresser alors que l’assemblage automobile subit des pressions. Un total national peut donc masquer les travailleurs, entreprises et régions les plus exposés.","在相同贸易环境下，加拿大各行业的表现可能背道而驰。能源出口可能增长，汽车组装却面临压力，因此全国出口总额可能掩盖哪些工人、企业和地区面临风险。"),
   S("Start with the affected industry and compare five kinds of evidence: shipments, supply chains, investment, tariffs and employment. This helps you decide whether a policy changed the rules, opened an opportunity or produced a measurable result.","Commencez par le secteur touché et comparez cinq types de données : expéditions, chaînes d’approvisionnement, investissements, droits et emploi. Vous pourrez déterminer si une politique a modifié les règles, créé un débouché ou produit un résultat mesurable.","先选择受影响的行业，再对照五类证据：出货、供应链、投资、关税和就业。这有助于判断某项政策是改变了规则、带来了机会，还是已产生可衡量的结果。"),
   S("Canada’s 2026 EV quota and China’s agricultural tariff relief changed access for different products. At the same time, technology and security restrictions remained important. The eight categories let you examine each change where it actually applies.","En 2026, le contingent canadien de VE et les allègements agricoles chinois ont modifié l’accès de produits différents. Les restrictions technologiques et sécuritaires demeuraient importantes. Les huit catégories permettent d’étudier chaque changement là où il s’applique.","2026年加拿大电动车配额与中国农业关税减免改变了不同产品的市场准入，技术和安全限制仍然重要。八个类别可帮助您在各项措施的实际适用范围内分析其变化。")
  ],
  countries:[
   S("The United States anchors Canada’s export market and cross-border production, while China offers other buyers and supplies inputs. U.S.–China decisions matter as well: a tariff between those two countries can change competition for a Canadian exporter.","Les États-Unis sont le principal débouché du Canada et un partenaire de production transfrontalière. La Chine offre d’autres acheteurs et fournit des intrants. Un droit entre les États-Unis et la Chine peut aussi modifier la concurrence pour un exportateur canadien.","美国是加拿大主要出口市场，也是跨境生产伙伴；中国提供其他买家和投入品。美中之间的关税也可能改变加拿大出口商面临的竞争。"),
   S("Choose a milestone, compare equivalent periods before and after it, and use the Canada map to see where exposure is concentrated. Check price or demand changes before attributing a difference to the policy.","Choisissez un jalon, comparez des périodes équivalentes avant et après, puis utilisez la carte du Canada pour repérer les régions les plus exposées. Vérifiez l’évolution des prix ou de la demande avant d’attribuer l’écart à la politique.","选取一个关键事件，比较事件前后的等长时期，再用加拿大地图查看敞口集中在哪些地区。将变化归因于政策前，应先检查价格或需求的变化。"),
   S("The 2018 U.S. tariff escalation sets the starting point. CUSMA in 2020, Canada’s Indo-Pacific Strategy in 2022 and renewed talks with China in 2026 give analysts distinct milestones for comparing how Canada’s choices evolved.","L’escalade tarifaire américaine de 2018 sert de point de départ. L’ACEUM en 2020, la Stratégie pour l’Indo-Pacifique en 2022 et la reprise des pourparlers avec la Chine en 2026 offrent des jalons pour comparer l’évolution des choix canadiens.","2018年美国关税升级是起点。2020年加美墨协定、2022年加拿大印太战略与2026年重启对华谈判为分析加拿大政策选择的演变提供了不同节点。")
  ],
  comparative:[
   S("The same industry can depend on the United States for production and look to China for new markets or inputs. For example, Ontario auto plants sell into North America while Canada’s China-origin EV quota affects the import market.","Un même secteur peut dépendre des États-Unis pour la production et se tourner vers la Chine pour des débouchés ou des intrants. Les usines automobiles ontariennes servent le marché nord-américain, tandis que le contingent de VE chinois concerne les importations.","同一行业可能依靠美国开展生产，也可能从中国寻找新市场或投入品。例如，安大略汽车厂服务北美市场，而加拿大对中国原产电动车的配额影响的是进口市场。"),
   S("Compare the same product, period, unit and geography before drawing a conclusion. If one side has only permits and the other has shipment values, state the gap and identify the evidence you would need for a fair comparison.","Comparez le même produit, la même période, la même unité et la même zone avant de conclure. Si vous avez des permis d’un côté et des valeurs d’expédition de l’autre, précisez quelles données manquent pour une comparaison valable.","得出结论前，应对照同一产品、时期、单位和地域。如果一方只有许可数据，另一方只有出货金额，应说明差异及公平比较还需要哪些数据。"),
   S("EV import access, agricultural relief and security cooperation advanced in different ways. A shared set of questions lets you see whether a development changed a rule, created a channel for cooperation or produced a documented Canadian outcome.","L’accès aux importations de VE, les allègements agricoles et la coopération sécuritaire ont évolué différemment. Les mêmes questions aident à distinguer une règle modifiée, un canal de coopération et un résultat documenté au Canada.","电动车进口准入、农业减免与安全合作的进展各不相同。用同一套问题可以辨别某项进展是改变规则、建立合作渠道，还是带来了有记录的加拿大成果。")
  ],
  evidence:[
   S("Using the wrong measure can change a recommendation. An EV permit tells you about use of import access; it cannot show how many vehicles arrived, how many were made in Canada or what happened to Ontario jobs.","Une mesure mal choisie peut changer la recommandation. Un permis de VE renseigne sur l’utilisation de l’accès à l’importation, mais ne montre ni les véhicules arrivés ou fabriqués au Canada, ni l’évolution de l’emploi en Ontario.","选择不恰当的指标可能改变政策建议。电动车许可说明进口准入使用情况，但不能说明车辆实际到港量、加拿大产量或安大略就业变化。"),
   S("Open the original source and check who published it, what it measures, which period it covers and whether the number is revised. Keep national trade values separate from provincial customs figures and label any missing evidence.","Ouvrez la source originale et vérifiez qui l’a publiée, ce qu’elle mesure, la période couverte et si le chiffre a été révisé. Distinguez les valeurs nationales des données douanières provinciales et signalez les preuves manquantes.","打开原始来源，核查发布者、测量内容、覆盖时期及数据是否经过修订。将全国贸易金额与省级海关数据分开，并标明缺少的证据。"),
   S("Trade figures can be revised after release, and a government page may change before an amendment takes effect. That is why the dashboard shows reviewed findings, reference periods and daily source observations separately.","Les chiffres du commerce peuvent être révisés, et une page gouvernementale peut changer avant l’entrée en vigueur d’un amendement. Le tableau de bord distingue donc les constats examinés, les périodes de référence et les observations quotidiennes.","贸易数据可能在发布后修订，政府网页也可能在修正案生效前发生变化。因此，仪表板分别呈现已审阅结论、参考期和每日来源动态。")
  ],
  tracker:[
   S("A Canadian policy question often spans all three relationships. On fentanyl, for example, Canada and the U.S. can coordinate enforcement, while cooperation with Chinese authorities addresses a different part of the problem.","Une question de politique canadienne touche souvent les trois relations. Pour le fentanyl, le Canada et les États-Unis peuvent coordonner l’application de la loi, tandis que la coopération avec les autorités chinoises vise un autre volet du problème.","加拿大的政策问题往往涉及三组关系。以芬太尼为例，加美可协调执法，与中国主管部门合作则针对问题的另一环节。"),
   S("Start with a specific issue, then open each relationship to see what the parties committed to, what the source verifies and what remains uncertain. This helps identify who can act and what evidence should be tracked next.","Choisissez un enjeu précis, puis ouvrez chaque relation pour voir les engagements, les faits confirmés et les incertitudes. Vous pourrez cerner qui peut agir et quelles preuves il faut suivre ensuite.","先选择具体议题，再逐一打开各组关系，查看各方承诺、来源证实的内容及不确定之处。这有助于判断谁能采取行动，以及下一步应跟踪哪些证据。"),
   S("The 2026 RCMP–China agreement added a channel on transnational crime alongside existing Canada–U.S. cooperation. Reading those arrangements together shows how Canada can work with different partners on distinct tasks without assuming the same results.","Le protocole GRC–Chine de 2026 a ajouté un canal contre la criminalité transnationale à la coopération Canada–États-Unis existante. Les examiner ensemble montre comment le Canada peut travailler avec différents partenaires sur des tâches distinctes, sans présumer des résultats identiques.","2026年加拿大皇家骑警与中国签署的协议在现有加美合作之外增加了打击跨国犯罪的渠道。结合考察这些安排，可了解加拿大如何与不同伙伴开展不同工作，而不假定成效相同。")
  ],
  policy:[
   S("A small change in product coverage or expiry can affect a Canadian exporter’s contracts and shipping plans. Relief on canola meal, for instance, means something different for a processor than a change in the tariff on canola seed.","Une petite modification des produits visés ou de l’échéance peut influer sur les contrats et les expéditions. Un allègement sur le tourteau de canola n’a pas la même portée pour un transformateur qu’un changement du droit sur les graines.","适用产品或到期日的小变化也可能影响加拿大出口商的合同和出货计划。例如，菜籽粕减免对加工企业的影响不同于油菜籽关税变化。"),
   S("Trace a measure from announcement or signature to its implementing notice, effective date and expiry. Then check shipments, investment or jobs separately to see whether businesses used the new access and whether an outcome can be measured.","Suivez une mesure de l’annonce ou de la signature jusqu’à l’avis d’application, à l’entrée en vigueur et à l’échéance. Examinez ensuite séparément les expéditions, l’investissement ou l’emploi pour voir si l’accès a été utilisé et si un résultat est mesurable.","从公告或签署开始，追踪实施通知、生效日和到期日。然后分别查看出货、投资或就业，判断企业是否利用了新准入，以及能否衡量结果。"),
   S("On November 4, 2026, Canada announced an extension of relief for canola meal, peas, lobster and crab through 2028. The tracker keeps that announcement separate from the original measure, customs implementation and evidence of new sales.","Le 4 novembre 2026, le Canada a annoncé la prolongation jusqu’en 2028 de l’allègement pour le tourteau de canola, les pois, le homard et le crabe. Le suivi distingue l’annonce de la mesure initiale, de son application douanière et des nouvelles ventes.","2026年11月4日，加拿大宣布将菜籽粕、豌豆、龙虾和蟹的减免延长至2028年底。政策追踪将这项公告与原措施、海关实施及新增销售证据区分开。")
  ],
  us:[
   S("When U.S. and Chinese tariffs change, Canadian firms can face different competitors in China or different demand from U.S. customers. The impact depends on the product and supply chain, so bilateral trade totals offer only a starting point.","Lorsque les droits américains et chinois changent, les entreprises canadiennes peuvent voir évoluer la concurrence en Chine ou la demande de leurs clients américains. Les effets varient selon le produit et la chaîne d’approvisionnement; les totaux bilatéraux sont un point de départ.","美中关税变化可能改变加拿大企业在中国遇到的竞争，或改变美国客户的需求。影响取决于具体产品与供应链，因此双边贸易总量只是分析起点。"),
   S("Compare U.S. trade with China and Canada over matching periods, then check which goods are covered and when the rules took effect. Look for product-level changes before concluding that trade shifted toward or away from Canadian suppliers.","Comparez le commerce américain avec la Chine et le Canada sur des périodes équivalentes, puis vérifiez les produits visés et la date d’application. Cherchez des changements par produit avant de conclure à un déplacement des échanges vers ou hors du Canada.","按可比时期比较美国与中国、加拿大的贸易，再核查涉及的商品和规则生效时间。判断贸易是否转向或离开加拿大供应商前，应先查看产品层面的变化。"),
   S("The 2018 tariff escalation established a baseline. The September 2026 U.S.–China trade framework added a new comparison point, but its proposed product coverage does not show which tariffs changed in practice or how Canadian sales responded.","L’escalade tarifaire de 2018 offre un point de référence. Le cadre commercial États-Unis–Chine de septembre 2026 en ajoute un autre, mais les produits proposés ne révèlent ni les droits effectivement modifiés ni la réaction des ventes canadiennes.","2018年关税升级提供基准。2026年9月美中贸易框架带来新的比较点，但拟议的产品范围无法说明哪些关税实际改变，也无法说明加拿大销售如何变化。")
  ]
 };
 const categories={
  vehicles:[
   S("A 2024 estimate ties about three-quarters of Canadian auto-assembly payroll jobs to U.S. demand. That link matters for Ontario plants and their suppliers when U.S. demand, production plans or border rules change.","Selon une estimation pour 2024, environ les trois quarts des emplois salariés dans l’assemblage automobile canadien dépendaient de la demande américaine. Ce lien compte pour les usines ontariennes et leurs fournisseurs lorsque la demande, les plans de production ou les règles frontalières changent.","据2024年估算，加拿大汽车组装行业约四分之三的薪资岗位与美国需求相关。美国需求、生产计划或边境规则变化时，这种联系对安大略工厂及其供应商尤为重要。"),
   S("Read import permits alongside actual vehicle arrivals, parts shipments and Canadian production. Keeping these measures separate helps assess consumer choice, supply-chain exposure and manufacturing employment without treating them as the same outcome.","Lisez les permis d’importation en parallèle des arrivées, des expéditions de pièces et de la production canadienne. Les distinguer permet d’évaluer séparément le choix des consommateurs, l’exposition des chaînes d’approvisionnement et l’emploi manufacturier.","将进口许可与车辆实际到港量、零部件出货及加拿大产量对照。区分这些指标，有助于分别评估消费者选择、供应链敞口和制造业就业。"),
   S("In March 2026, Canada opened an initial annual quota of 49,000 eligible China-origin EVs at a 6.1% tariff. That changed import access; evidence on Canadian production, prices and jobs must be tracked separately.","En mars 2026, le Canada a ouvert un contingent annuel initial de 49 000 VE admissibles d’origine chinoise au taux de 6,1 %. L’accès à l’importation a changé; la production canadienne, les prix et l’emploi doivent être suivis séparément.","2026年3月，加拿大对符合条件的中国原产电动车开放初始年度配额49,000辆，税率为6.1%。这改变了进口准入；加拿大产量、价格和就业需另行追踪。")
  ],
  agriculture:[
   S("Prairie growers and processors sell different canola products, while Atlantic seafood exporters face their own access rules. A change that helps a meal exporter or lobster shipper may do little for a producer selling canola oil.","Les producteurs et transformateurs des Prairies vendent différents produits du canola, tandis que les exportateurs de fruits de mer de l’Atlantique ont leurs propres règles. Un changement favorable au tourteau ou au homard peut peu aider un producteur d’huile.","草原省份种植户和加工商销售不同油菜籽产品，大西洋沿岸海产出口商则面临自身准入规则。利好菜籽粕或龙虾出口的措施，未必能给菜籽油生产商带来同样帮助。"),
   S("Compare seed, meal and oil by destination and crop year. Check tariff eligibility and domestic processing alongside shipments so a brief can distinguish improved export access from greater value added or higher farm income in Canada.","Comparez graines, tourteau et huile par destination et campagne agricole. Vérifiez l’admissibilité tarifaire et la transformation au Canada avec les expéditions pour distinguer un meilleur accès d’une hausse de la valeur ajoutée ou du revenu agricole.","按目的地和作物年度分别比较籽、粕、油，并将关税资格与国内加工情况、出货数据对照，从而区分出口准入改善与加拿大增值或农户收入增长。"),
   S("China lowered the canola-seed tariff in March 2026. The November announcement separately covered relief for meal, peas, lobster and crab through 2028; it did not extend the seed rate. Product coverage determines who can use each measure.","La Chine a réduit le droit sur les graines de canola en mars 2026. L’annonce de novembre visait séparément le tourteau, les pois, le homard et le crabe jusqu’en 2028; elle ne prolongeait pas le taux sur les graines. Les produits visés déterminent les bénéficiaires.","2026年3月中国降低油菜籽关税。11月公告另行将菜籽粕、豌豆、龙虾和蟹减免延长至2028年底，并未延长油菜籽税率安排。各措施的产品范围决定谁可以使用。")
  ],
  energy:[
   S("The U.S. remains the main outlet for Canadian crude oil. Pacific LNG gives producers another route to buyers, making it possible to diversify some exports while keeping existing North American trade in view.","Les États-Unis demeurent le principal débouché du pétrole brut canadien. Le GNL du Pacifique offre une autre route vers les acheteurs et permet de diversifier certaines exportations tout en tenant compte du commerce nord-américain existant.","美国仍是加拿大原油的主要市场。太平洋液化天然气为生产商提供另一条通往买家的渠道，使部分出口能够多元化，同时仍需考虑现有北美贸易。"),
   S("Check physical volumes and export destinations separately from price changes. In British Columbia, distinguish operating capacity and jobs in Kitimat from investment decisions for expansion so a plan is not counted as an operating gain.","Vérifiez les volumes et les destinations séparément des prix. En Colombie-Britannique, distinguez la capacité et les emplois en exploitation à Kitimat des décisions d’investissement liées à l’agrandissement, afin de ne pas compter un projet comme un gain réalisé.","将实物量、出口目的地与价格变化分开。在不列颠哥伦比亚省，应区分基蒂马特已运营产能和岗位与扩建投资决定，避免把计划计为已实现收益。"),
   S("Canada and China signed an energy MOU in January 2026 and held their first ministerial energy dialogue in November. Kitimat had already shipped LNG in 2025, so its initial exports predate both steps.","Le Canada et la Chine ont signé un protocole énergétique en janvier 2026, puis tenu leur premier dialogue ministériel en novembre. Kitimat avait déjà expédié du GNL en 2025 : ses premières exportations précèdent donc ces deux étapes.","2026年1月加中签署能源谅解备忘录，11月举行首次部长级能源对话。基蒂马特已于2025年开始装运液化天然气，因此首批出口早于这两项进展。")
  ],
  finance:[
   S("Canadian insurers, banks and investors face different licensing, operating and market conditions in the United States and China. Changes can affect Canadian firms’ opportunities abroad, with domestic benefits depending on how those firms respond.","Les assureurs, banques et investisseurs canadiens font face à des conditions différentes de permis, d’exploitation et de marché aux États-Unis et en Chine. Les possibilités à l’étranger peuvent changer; les retombées au Canada dépendent de la réponse des entreprises.","加拿大保险商、银行和投资者在美国和中国面临不同的许可、运营和市场条件。海外机会可能随之变化，而加拿大国内收益取决于企业如何应对。"),
   S("Use regulator decisions to assess access and comparable company metrics to assess performance. Manulife’s U.S. earnings and its mainland China measure of expected profit on new contracts provide context, but the two figures cannot be compared as equivalent earnings.","Utilisez les décisions réglementaires pour évaluer l’accès et des indicateurs comparables pour évaluer la performance. Les résultats américains de Manuvie et son indicateur de bénéfice attendu des nouveaux contrats en Chine continentale éclairent le contexte, sans constituer deux résultats équivalents.","用监管决定判断市场准入，用可比公司指标评估业绩。宏利美国业务收益与其中国大陆新合同预期利润指标可以提供背景，但不能当作同类收益比较。"),
   S("The Canada–China Financial Working Group first met in April 2026. It gave regulators and firms a forum to raise issues; the next test is whether specific licensing, market-access or operating decisions followed.","Le groupe de travail financier Canada–Chine s’est réuni pour la première fois en avril 2026. Il offre un lieu d’échange aux autorités et aux entreprises; il faut ensuite vérifier si des décisions concrètes sur les permis, l’accès ou l’exploitation ont suivi.","加中金融工作组于2026年4月举行首次会议，为监管机构和企业提供讨论渠道。下一步需核查是否出台了具体的许可、准入或经营决定。")
  ],
  technology:[
   S("Rules on telecom equipment, data and advanced technology can change which suppliers Canadian firms use and what they can sell abroad. They also affect how Canada balances market access with the security of critical infrastructure.","Les règles sur les équipements de télécommunication, les données et les technologies avancées peuvent modifier les fournisseurs et les ventes à l’étranger des entreprises canadiennes. Elles influent aussi sur l’équilibre entre l’accès aux marchés et la sécurité des infrastructures essentielles.","电信设备、数据和先进技术规则可能改变加拿大企业可选择的供应商及可对外销售的产品，也影响加拿大在市场准入与关键基础设施安全之间的取舍。"),
   S("Compare the products, firms and activities covered by each rule, then look for comparable evidence on costs, sales or supply changes. Where that evidence is missing, use this category to document the rules and identify what still needs measurement.","Comparez les produits, entreprises et activités visés, puis cherchez des données comparables sur les coûts, les ventes ou l’approvisionnement. Si elles manquent, utilisez cette catégorie pour documenter les règles et cerner ce qu’il reste à mesurer.","比较各规则涉及的产品、企业与活动，再查找成本、销售或供应变化的可比证据。证据不足时，可用本类别记录规则并明确仍需测量的事项。"),
   S("Canada’s telecom restrictions and U.S.–China technology controls made jurisdiction-specific rules more important. The dashboard tracks those policy developments while leaving the comparative commercial assessment pending where the evidence remains insufficient.","Les restrictions canadiennes en télécommunications et les contrôles technologiques États-Unis–Chine ont accru l’importance des règles locales. Le tableau de bord suit ces mesures, tandis que l’évaluation commerciale comparative reste en attente si les données sont insuffisantes.","加拿大电信限制及美中技术管控使不同司法管辖区的规则更加重要。仪表板跟踪这些政策；证据不足之处，可比商业评估仍标为待完成。")
  ],
  security:[
   S("Canada relies on the U.S. for continental defence and coordinates on shared enforcement issues. Its targeted work with Chinese authorities on transnational crime serves a different purpose and should be assessed against different goals.","Le Canada compte sur les États-Unis pour la défense continentale et coordonne l’application de la loi sur des enjeux communs. Sa coopération ciblée avec les autorités chinoises contre la criminalité transnationale a un autre objectif et doit être évaluée en conséquence.","加拿大依靠美国开展北美防务，也在共同执法议题上协调行动。与中国主管部门就跨国犯罪开展的特定合作目的不同，应用不同目标加以评估。"),
   S("For an issue such as fentanyl precursors, identify which agencies can act and what each arrangement covers. Track actions and results separately; a signed document alone cannot establish seizures, reduced trafficking or fewer deaths.","Pour un enjeu comme les précurseurs du fentanyl, identifiez les organismes compétents et la portée de chaque entente. Suivez séparément les actions et les résultats; une signature seule ne démontre ni saisies, ni baisse du trafic ou des décès.","以芬太尼前体为例，先确定哪些机构有权行动、各安排覆盖哪些事项，再分别追踪行动和结果。仅有签署文件不能证明查获、贩运减少或死亡下降。"),
   S("In January 2026, the RCMP and China’s Ministry of Public Security signed a crime cooperation MOU. It added a channel for dialogue alongside existing Canada–U.S. arrangements, giving analysts a distinct commitment to track over time.","En janvier 2026, la GRC et le ministère chinois de la Sécurité publique ont signé un protocole de lutte contre la criminalité. Ce nouveau canal s’ajoute aux ententes Canada–États-Unis et constitue un engagement distinct à suivre.","2026年1月，加拿大皇家骑警与中国公安部签署打击犯罪合作谅解备忘录。它在现有加美安排之外增加了一个渠道，是需要单独跟踪的承诺。")
  ],
  investment:[
   S("Foreign capital can support facilities, production and jobs in Canada. Screening decisions also shape which investments can proceed and under what conditions, particularly when a project involves sensitive assets or technology.","Le capital étranger peut soutenir les installations, la production et l’emploi au Canada. L’examen des investissements détermine aussi quels projets peuvent avancer et à quelles conditions, notamment lorsqu’ils concernent des actifs ou technologies sensibles.","外资可以支持加拿大的设施、生产与就业。投资审查也决定哪些项目可以推进、需满足哪些条件，尤其涉及敏感资产或技术时。"),
   S("Start with investment stock to understand the existing capital base, then use approvals, completed spending and operating activity to assess new projects. This prevents announced investments or accumulated positions from being counted as new jobs or factory spending.","Le stock d’investissements décrit le capital existant. Pour les nouveaux projets, examinez les approbations, les dépenses réalisées et l’activité. Vous éviterez ainsi de confondre annonces ou positions accumulées avec de nouveaux emplois ou des dépenses d’usine.","先用投资存量了解现有资本基础，再用审批、实际支出及运营活动评估新项目。这可避免将投资公告或累计持仓当作新增岗位或工厂支出。"),
   S("Canadian and Chinese officials began a dedicated investment dialogue in 2026. The talks are a development to follow, but they do not show a change to Canadian screening rules or establish that specific projects were approved or completed.","Des responsables canadiens et chinois ont lancé un dialogue sur l’investissement en 2026. Il mérite d’être suivi, mais ne démontre ni modification des règles d’examen canadiennes, ni approbation ou achèvement de projets précis.","2026年加中官员启动专门的投资对话。对话值得跟踪，但不能说明加拿大审查规则已经改变，也不能证明具体项目已获批或完成。")
  ],
  agreements:[
   S("Agreements influence whether Canadian firms can use a preference, qualify under origin rules or plan around an expiry. Those details can matter more to a firm’s decision than the headline announcing the agreement.","Les accords influencent l’accès des entreprises canadiennes aux préférences, leur admissibilité aux règles d’origine et leur planification autour d’une échéance. Ces détails peuvent peser davantage sur leurs décisions que le titre de l’annonce.","协定影响加拿大企业能否享受优惠、符合原产地规则或围绕到期日安排业务。对企业决策而言，这些细节可能比公告标题更重要。"),
   S("Follow a commitment from the original text through review meetings and implementation notices. Record which rules are in force, which are proposed and what data would show whether Canadian firms used them.","Suivez un engagement du texte initial jusqu’aux réunions d’examen et aux avis d’application. Notez les règles en vigueur, les propositions et les données qui montreraient si les entreprises canadiennes en ont profité.","从原文开始，经审议会议追踪至实施通知。记录哪些规则已经生效、哪些仍属提议，以及哪些数据能显示加拿大企业是否利用了这些规则。"),
   S("The 2026 CUSMA review and the Canada–China cooperation roadmap raised different follow-up questions. The former concerns a trade agreement already in force; the latter sets an agenda whose commitments need to be tracked individually.","L’examen de l’ACEUM en 2026 et la feuille de route Canada–Chine ont soulevé des questions différentes. Le premier porte sur un accord en vigueur; la seconde établit un programme dont chaque engagement doit être suivi séparément.","2026年加美墨协定审议及加中合作路线图提出了不同的后续问题。前者涉及已生效的贸易协定；后者设定合作议程，其中各项承诺需逐一跟踪。")
  ]
 };
 const countryRows=[
  ['Canada',S('Canada is the focus. Its provinces, firms and workers experience changes in trade and security differently.','Le Canada est au centre. Ses provinces, ses entreprises et ses travailleurs ressentent différemment les changements commerciaux et sécuritaires.','以加拿大为核心。各省、企业和劳动者受到贸易与安全变化的影响各不相同。')],
  ['United States',S('The United States is Canada’s largest merchandise export market and a partner in regional production and continental security.','Les États-Unis sont le principal débouché du Canada pour les marchandises et un partenaire de la production régionale et de la sécurité continentale.','美国是加拿大最大的货物出口市场，也是区域生产及北美安全伙伴。')],
  ['China',S('China offers a large alternative market and source of inputs. Its market-access and security decisions create distinct risks.','La Chine représente un grand débouché de remplacement et une source d’intrants. Ses décisions d’accès au marché et de sécurité créent des risques distincts.','中国提供重要的替代市场和投入品来源，其准入及安全决策带来不同风险。')]
 ];
 const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const rels={'Canada-USA':'Canada–U.S.','Canada-China':'Canada–China','USA-China':'U.S.–China',Canada:'Canada'};
 const questions=copy=>'<dl class="guide-questions">'+[labels.why,labels.use,labels.changed].map((label,i)=>'<div><dt>'+E(label)+'</dt><dd>'+E(copy[i])+'</dd></div>').join('')+'</dl>';
 const link=(id,label,cls='')=>'<a href="#'+E(id)+'" data-hub="'+E(id)+'"'+(cls?' class="'+E(cls)+'"':'')+'>'+E(label)+' <span aria-hidden="true">→</span></a>';
 const context=id=>notes[id]?'<details class="guide-context'+(id==='comparative'?' impact-compare-help':'')+'"'+(id==='comparative'?'':' open')+'><summary>'+E(id==='comparative'?labels.howCompare:labels.how)+'</summary>'+questions(notes[id])+(id==='comparative'?'<p class="impact-compare-guidance">'+E(labels.compareConfidence)+'</p>':'')+'</details>':'';
 function renderRecord(r){
  const R=g.PolicyResearchRegister;
  const field=(label,copy)=>'<div><dt>'+E(label)+'</dt><dd>'+E(copy)+'</dd></div>';
  const sources=r.sources.map(s=>'<li><a href="'+E(s.url)+'" target="_blank" rel="noopener noreferrer">'+E(labels.open)+' · '+E(s.publisher)+' <span aria-hidden="true">↗</span></a></li>').join('');
  return '<details class="guide-source" data-guide-source="'+E(r.id)+'"><summary><span class="guide-source-meta"><time datetime="'+E(r.date)+'">'+E(r.date)+'</time> · '+E(rels[r.relationship])+' · '+E(R.labels[r.kind])+'</span><strong>'+E(r.title)+'</strong></summary><div class="guide-source-body"><dl class="guide-source-facts">'+field(labels.changed,r.changed)+field(labels.why,r.canada)+field(labels.limit,r.limit)+'</dl><p class="guide-source-meta">'+E(labels.checked)+': '+E(r.reviewedAt||R.reviewedAt)+(r.period?' · '+E(labels.period)+': '+E(r.period):'')+(r.through?' · '+E(labels.expiry)+': '+E(r.through):'')+'</p><ul>'+sources+'</ul>'+(r.caseStudy?'<p>'+link(r.caseStudy.route,r.caseStudy.title)+'</p>':'')+'</div></details>';
 }
 function search(query){
  if(!g?.PolicyResearchRegister)return [];
  const normalize=s=>String(s||'').normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const candidates=[normalize(query),normalize(g.DashboardI18n?.searchQuery(query))].filter(Boolean).map(q=>q.split(' '));
  if(!candidates.length)return [];
  return g.PolicyResearchRegister.records.filter(r=>{
   const fields=[r.title,r.changed,r.canada,r.limit,r.date,r.period,r.through,r.kind,rels[r.relationship],...r.topics,...r.sources.map(s=>s.publisher)];
   if(r.caseStudy)fields.push(r.caseStudy.title,...r.caseStudy.sections.map(section=>section.body));
   const haystack=normalize(fields.flatMap(x=>[x,...(g.PolicyResearchRegister.translations[x]||[])]).join(' '));
   return candidates.some(words=>words.every(word=>haystack.includes(word)));
  });
 }
 function register(view,state={}){

  if(!g?.PolicyResearchRegister)return '';
  const matches=g.PolicyResearchRegister.records.filter(r=>{
   if(view==='policy'&&['statistics','analysis'].includes(r.kind))return false;
   if(view==='daily'&&r.date<'2026-11-03')return false;
   if(view==='search'&&!state.records?.includes(r))return false;
   if(view==='us'){
    if(!['USA-China','Canada-USA'].includes(r.relationship))return false;
    if(state.partner==='China'&&r.relationship!=='USA-China'||state.partner==='Canada'&&r.relationship!=='Canada-USA')return false;
    if(state.view==='policies'&&['analysis','statistics'].includes(r.kind))return false;
    if(state.year&&state.year!=='all'&&!r.date.startsWith(String(state.year)))return false;
   }
   if(state.topic&&state.topic!=='all'&&!r.topics.includes(state.topic))return false;
   if(state.relationship&&state.relationship!=='all'&&r.relationship!=='Canada'&&r.relationship!==state.relationship)return false;
   if(state.region&&state.region!=='CA'&&r.regions?.length&&!r.regions.includes(state.region))return false;
   if(state.period&&state.period!=='all'&&!r.date.startsWith(state.period))return false;
   return true;
  });
  const label=({policy:labels.policyUpdates,us:labels.usSources,compare:labels.related})[view]||labels.resources;
  if((view==='compare'||view==='search')&&!matches.length)return '';
  return '<section class="guide-register" aria-label="'+E(label)+'"><h3>'+E(label)+'</h3><p class="hub-small">'+E(labels.distinction)+'</p>'+(matches.length?matches.map(renderRecord).join(''):'<p>'+E(labels.noMatch)+'</p>')+'</section>';
 }
 const milestoneIds=['section-301-start','cusma-entry','indo-pacific-strategy','canada-china-energy-mou','canada-china-access-march','cusma-joint-review-meeting','us-china-board-framework','canada-china-relief-extension'];
 function page(id,catalog){
  if(id==='comparative')return '';
  const title=labels[id];if(!title)return '';
  let body='';
  if(id==='categories')body='<div class="guide-category-list">'+catalog.topics.map((t,i)=>'<details class="guide-category"><summary><span aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span><strong>'+E(t.name)+'</strong></summary>'+questions(categories[t.id])+'<p>'+link('compare-topics?topic='+t.id,labels.more)+'</p></details>').join('')+'</div>';
  else if(id==='countries')body='<div class="guide-country-grid">'+countryRows.map(([name,copy])=>'<section><h3>'+E(name)+'</h3><p>'+E(copy)+'</p></section>').join('')+'</div><p>'+link('canada-implications',labels.map,'hub-secondary')+'</p><section class="guide-register"><h3>'+E(labels.selected)+'</h3><p class="hub-small">'+E(labels.timelineNote)+'</p>'+milestoneIds.map(id=>g.PolicyResearchRegister.records.find(r=>r.id===id)).filter(Boolean).map(renderRecord).join('')+'</section>';
  else body='<div class="hub-actions">'+link('compare-topics',labels.more,'hub-primary')+link('evidence-methods','Evidence & Methods','hub-secondary')+link('relationship-explorer',labels.relationship,'hub-secondary')+'</div>';
  return '<div class="wrap hub-home hub-guide"><div class="hub-page-heading"><p class="hub-eyebrow">'+E(labels.home)+'</p><h2>'+E(title)+'</h2><p>'+E(guideNotes[id])+'</p></div>'+questions(notes[id])+body+'</div>';
 }
 const api={labels,translations,guideNotes,notes,page,context,register,renderRecord,link,search};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 if(g)g.PolicyGuide=api;
})(typeof window==='undefined'?null:window);

