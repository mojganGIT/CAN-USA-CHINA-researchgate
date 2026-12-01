(function(g){
 'use strict';
 const translations={};
 const S=(en,fr,zh)=>(translations[en]=[fr,zh],en);
 const labels={
  MOU:S('Signed MOU','Protocole d’entente signé','已签署谅解备忘录'),
  policy:S('Official policy record','Fiche de politique officielle','官方政策记录'),
  meeting:S('Meeting documented','Réunion documentée','已记录的会议'),
  extension:S('Extension announced','Prolongation annoncée','已宣布延长'),
  recommendation:S('Recommendation / framework','Recommandation / cadre','建议／框架'),
  statistics:S('Official statistics','Statistiques officielles','官方统计'),
  analysis:S('Independent research','Recherche indépendante','独立研究')
 };
 const canada='Canada-China',north='Canada-USA',pacific='USA-China';
 const pm='https://www.pm.gc.ca/en/news/statements/2026/01/16/joint-statement-canada-china-leaders-meeting';
 const relief='https://www.canada.ca/en/global-affairs/news/2026/11/minister-sidhu-announces-extension-of-favourable-market-access-for-canadian-canola-meal-peas-lobsters-and-crab-through-2028.html';
 const source=(publisher,url)=>({publisher,url});
 const record=(id,date,kind,relationship,topics,title,changed,canada,limit,sources,extra={})=>({id,date,kind,relationship,topics,title,changed,canada,limit,sources,reviewedAt:'2026-11-05',...extra});
 const records=[
  record("cc-2018-merchandise-baseline","2018-12-31","statistics","Canada-China",["agreements","agriculture","energy","technology"],S("2018 Canada–China merchandise trade baseline","Commerce de marchandises Canada–Chine : référence de 2018","2018年加拿大—中国货物贸易基准"),S("Global Affairs Canada reported C$103.2 billion in two-way merchandise trade for 2018: C$27.6 billion in Canadian exports to China and C$75.6 billion in imports from China.","Affaires mondiales Canada a déclaré un commerce bilatéral de marchandises de 103,2 milliards de dollars canadiens en 2018 : 27,6 milliards d’exportations canadiennes vers la Chine et 75,6 milliards d’importations.","加拿大全球事务部报告，2018年双边货物贸易总额为1,032亿加元：加拿大对华出口276亿加元，自华进口756亿加元。"),S("Use this dated baseline to assess how the scale and composition of Canadian trade changed. Oilseeds, wood products and minerals exposed different Canadian industries to Chinese demand.","Cette référence datée permet de comparer l’évolution de l’ampleur et de la composition des échanges. Les oléagineux, le bois et les minéraux exposent différentes industries canadiennes à la demande chinoise.","这一注明年份的基准可用于比较加拿大贸易规模及结构的变化。油籽、木材和矿产品体现了不同行业对中国需求的依赖。"),S("These are historical nominal merchandise values reported in a 2020 briefing. Do not mix this vintage with revised monthly data or interpret a deficit as a welfare loss.","Ces valeurs nominales historiques proviennent d’un document de 2020. Il faut éviter de les mélanger à des séries mensuelles révisées ou d’assimiler le déficit commercial à une perte de bien-être.","这些名义货物贸易额来自2020年的历史简报。不应与经过修订的月度数据混用，也不应将贸易逆差视为福利损失。"),[{"publisher":"Global Affairs Canada","url":"https://international.canada.ca/en/global-affairs/corporate/transparency/briefing-documents/parliamentary-committee/2020-01-30-cacn","verifiedAt":"2026-11-10","publicationDate":"2020-01-30"}],{"dateType":"reference_period_end","verifiedAt":"2026-11-10","period":"Calendar year 2018","periodStart":"2018-01-01","periodEnd":"2018-12-31","measures":[{"name":"Canadian merchandise exports to China","value":27.6,"unit":"CAD billion"},{"name":"Canadian merchandise imports from China","value":75.6,"unit":"CAD billion"},{"name":"Two-way merchandise trade","value":103.2,"unit":"CAD billion"}],"reviewedAt":"2026-11-10","originalStatus":"historical_statistics"}),
  record("cc-2018-economic-financial-dialogue","2018-11-12","meeting","Canada-China",["finance","agriculture","energy","investment","agreements"],S("First Canada–China Economic and Financial Strategic Dialogue","Premier Dialogue stratégique économique et financier Canada–Chine","首次加拿大—中国经济财金战略对话"),S("Ministers and China’s State Councillor concluded the first substantive strategic economic and financial dialogue. Published outcomes covered trade and investment, agriculture, financial supervision and future sector-policy discussions.","Des ministres et le conseiller d’État chinois ont conclu le premier dialogue stratégique de fond sur l’économie et les finances. Les résultats publiés couvraient les échanges, l’investissement, l’agriculture, la supervision financière et de futures discussions sectorielles.","加拿大部长与中国国务委员完成首次实质性经济财金战略对话。公布成果涵盖贸易投资、农业、金融监管及未来的行业政策讨论。"),S("This provides a pre-disruption baseline for comparing the 2026 financial and trade working groups. Analysts can track whether dialogue leads to specific regulatory approvals or reliable market access.","Ce dialogue fournit un point de comparaison antérieur aux perturbations pour les groupes de travail de 2026. Les analystes peuvent vérifier si les échanges débouchent sur des autorisations réglementaires ou un accès fiable aux marchés.","这为比较2026年金融和贸易工作组提供了双边关系受扰之前的基准。分析人员可追踪对话是否带来具体监管批准或稳定的市场准入。"),S("Joint ambitions, including targets to double trade by 2025, are commitments rather than proof of achieved growth, completed investment or an implemented comprehensive trade agreement.","Les ambitions communes, notamment doubler les échanges d’ici 2025, restent des engagements. Elles ne prouvent ni une croissance réalisée, ni des investissements achevés, ni l’application d’un accord commercial global.","包括到2025年贸易翻番在内的共同目标属于承诺，不能证明增长已经实现、投资已经完成或全面贸易协定已经生效。"),[{"publisher":"Global Affairs Canada","url":"https://www.canada.ca/en/global-affairs/news/2018/11/joint-outcomes-of-the-first-canada-china-economic-and-financial-strategic-dialogue.html","verifiedAt":"2026-11-10","publicationDate":"2018-11-12"}],{"dateType":"meeting_held","verifiedAt":"2026-11-10","reviewedAt":"2026-11-10","originalStatus":"meeting_held"}),
  record("cc-2019-canola-wto-case","2019-09-09","policy","Canada-China",["agriculture","agreements"],S("Canada requests WTO consultations on China’s canola restrictions","Le Canada demande des consultations à l’OMC sur les restrictions chinoises visant le canola","加拿大就中国油菜籽限制措施请求世贸组织磋商"),S("Canada opened WTO dispute DS589 over restrictions affecting canola seed from two Canadian companies and enhanced inspections on Canadian canola seed. A panel was established in July 2021.","Le Canada a engagé le différend DS589 concernant les restrictions sur les graines de canola de deux entreprises canadiennes et le renforcement des inspections. Un groupe spécial a été établi en juillet 2021.","加拿大启动DS589争端，涉及两家加拿大企业的油菜籽限制及对加拿大油菜籽加强检验。世贸组织于2021年7月成立专家组。"),S("Prairie exporters need product- and establishment-specific access, not simply lower tariffs. The case illustrates how sanitary measures and dispute procedures can influence Canadian options alongside commercial negotiations.","Les exportateurs des Prairies ont besoin d’un accès propre aux produits et aux établissements, au-delà des tarifs. Le dossier montre comment les mesures sanitaires et les procédures de règlement influencent les options canadiennes.","草原省份出口商需要产品和企业层面的准入，而不只是较低关税。该案显示卫生措施和争端程序如何与商业谈判共同影响加拿大的政策选择。"),S("The consultation request asserted Canadian claims; it was not a finding of breach. The panel suspended work in August 2022 and its authority lapsed in August 2023.","La demande présentait des allégations canadiennes, sans constater de violation. Les travaux du groupe spécial ont été suspendus en août 2022 et son mandat est devenu caduc en août 2023.","磋商请求提出的是加拿大的主张，并非违规裁定。专家组于2022年8月暂停工作，其授权于2023年8月失效。"),[{"publisher":"World Trade Organization","url":"https://www.wto.org/english/tratop_e/dispu_e/cases_e/ds589_e.htm","verifiedAt":"2026-11-10"}],{"dateType":"consultations_requested","verifiedAt":"2026-11-10","milestones":[{"date":"2021-07-26","status":"panel_established"},{"date":"2022-08-30","status":"panel_work_suspended"},{"date":"2023-08-31","status":"panel_authority_lapsed"}],"reviewedAt":"2026-11-10","originalStatus":"consultations_requested"}),
  record("cc-2020-hong-kong-controls","2020-07-03","policy","Canada-China",["security","technology","agreements"],S("Canada changes sensitive-export treatment for Hong Kong","Le Canada modifie le traitement des exportations sensibles vers Hong Kong","加拿大调整对香港的敏感产品出口待遇"),S("Canada announced immediate treatment of sensitive exports to Hong Kong on the same basis as exports to mainland China, including prohibiting sensitive military items. Canada also suspended its Hong Kong extradition treaty.","Le Canada a immédiatement soumis les exportations sensibles vers Hong Kong au même traitement que celles vers la Chine continentale, en interdisant notamment les articles militaires sensibles. Il a aussi suspendu son traité d’extradition avec Hong Kong.","加拿大宣布立即按对中国内地出口的同等标准处理对香港的敏感出口，包括禁止敏感军事物项出口。加拿大同时暂停与香港的引渡条约。"),S("Canadian exporters must distinguish ordinary commercial opportunities from controlled goods and destination-specific rules. Hong Kong’s treatment became a concrete link between Canada’s security and economic approaches toward China.","Les exportateurs canadiens doivent distinguer les débouchés commerciaux des marchandises contrôlées et des règles propres à la destination. Le traitement de Hong Kong relie concrètement les approches économique et sécuritaire du Canada envers la Chine.","加拿大出口商需区分一般商业机会、受控物项及目的地特定规则。香港待遇的变化体现加拿大对华经济政策与安全政策的联系。"),S("This measure addressed sensitive exports and a separate extradition arrangement. It was not a blanket ban on trade with Hong Kong or evidence of commercial losses.","La mesure visait les exportations sensibles et, séparément, l’extradition. Elle ne constituait ni une interdiction générale du commerce avec Hong Kong, ni une preuve de pertes commerciales.","该措施针对敏感出口及另行处理的引渡安排，并非全面禁止与香港贸易，也不能证明已经造成商业损失。"),[{"publisher":"Global Affairs Canada","url":"https://www.canada.ca/en/global-affairs/news/2020/07/canada-takes-action-following-passage-of-national-security-legislation-for-hong-kong.html","verifiedAt":"2026-11-10","publicationDate":"2020-07-03"}],{"dateType":"effective_date","verifiedAt":"2026-11-10","effectiveDate":"2020-07-03","reviewedAt":"2026-11-10","originalStatus":"in_force"}),
  record("cc-2022-huawei-zte-policy","2022-05-19","policy","Canada-China",["technology","security"],S("Canada announces Huawei and ZTE telecommunications restrictions","Le Canada annonce des restrictions visant Huawei et ZTE dans les télécommunications","加拿大宣布对华为和中兴通讯的电信限制政策"),S("Canada announced intended prohibitions on designated Huawei and ZTE network equipment and services. Its policy set transition dates for existing 5G and 4G equipment and proposed a broader telecommunications-security framework.","Le Canada a annoncé son intention d’interdire certains équipements et services réseau de Huawei et ZTE. La politique fixait des échéances de transition pour les équipements 5G et 4G et proposait un cadre élargi de sécurité des télécommunications.","加拿大宣布拟禁止使用指定的华为和中兴网络设备及服务。政策为现有5G、4G设备设定过渡期限，并提出更广泛的电信安全框架。"),S("Telecom operators and infrastructure users across Canadian provinces face supplier and replacement choices. Compare the security objective with separate evidence on replacement costs, service availability and compliance.","Les opérateurs et utilisateurs d’infrastructures dans les provinces doivent adapter leurs choix de fournisseurs et de remplacement. L’objectif de sécurité doit être comparé aux données distinctes sur les coûts, la disponibilité des services et la conformité.","各省电信运营商和基础设施用户面临供应商及设备更换选择。分析应将安全目标与更换成本、服务可用性及合规情况的独立证据进行比较。"),S("The May 2022 statement describes intended measures and transition dates. It alone does not establish later legal implementation, operator compliance or measured economic effects.","La déclaration de mai 2022 décrit des mesures envisagées et des échéances. Elle ne prouve pas, à elle seule, leur mise en œuvre juridique ultérieure, la conformité des opérateurs ou les effets économiques.","2022年5月声明描述的是拟议措施及过渡期限，不能单独证明后续法律实施、运营商合规或已测得的经济影响。"),[{"publisher":"Innovation, Science and Economic Development Canada","url":"https://www.canada.ca/en/innovation-science-economic-development/news/2022/05/policy-statement--securing-canadas-telecommunications-system.html","verifiedAt":"2026-11-10","publicationDate":"2022-05-19"}],{"dateType":"policy_announcement","verifiedAt":"2026-11-10","announcedDeadlines":[{"date":"2024-06-28","description":"Announced removal/termination deadline for existing covered 5G equipment and services"},{"date":"2027-12-31","description":"Announced removal/termination deadline for existing covered 4G equipment and services"}],"reviewedAt":"2026-11-10","originalStatus":"policy_announced"}),
  record("cc-2022-minerals-divestiture","2022-11-02","policy","Canada-China",["investment","energy","security"],S("Canada orders divestitures of three critical-mineral investments","Le Canada ordonne le dessaisissement de trois investissements dans les minéraux critiques","加拿大下令剥离三项关键矿产投资"),S("Following national-security reviews, Canada ordered three foreign investors to divest specified interests in Power Metals, Lithium Chile and Ultra Lithium. The announcement concerned investments in Canadian critical-mineral companies, including lithium.","Après des examens de sécurité nationale, le Canada a ordonné à trois investisseurs étrangers de céder certaines participations dans Power Metals, Lithium Chile et Ultra Lithium. Ces investissements concernaient des sociétés canadiennes de minéraux critiques, dont le lithium.","完成国家安全审查后，加拿大命令三家外国投资者出售其在Power Metals、Lithium Chile及Ultra Lithium的指定权益。相关投资涉及加拿大关键矿产企业，包括锂矿企业。"),S("Canadian mineral companies must consider financing and security-screening constraints together. The decisions help compare Canada’s protection of sensitive assets with its pursuit of capital and battery-supply-chain development.","Les sociétés minières canadiennes doivent examiner ensemble leurs besoins de financement et les contraintes de sécurité. Ces décisions éclairent la protection des actifs sensibles, l’accès au capital et le développement des chaînes de batteries.","加拿大矿业公司须同时考虑融资需求与安全审查限制。这些决定有助于比较敏感资产保护、资本引入及电池供应链发展的政策取舍。"),S("An order to divest is not evidence that every disposal was completed, a mine closed or jobs were lost. Some underlying assets were outside Canada.","Une ordonnance ne prouve ni l’achèvement de chaque cession, ni une fermeture de mine, ni des pertes d’emplois. Certains actifs sous-jacents se trouvaient hors du Canada.","剥离命令不等于所有出售均已完成，也不证明矿山关闭或就业流失。部分底层资产位于加拿大境外。"),[{"publisher":"Innovation, Science and Economic Development Canada","url":"https://www.canada.ca/en/innovation-science-economic-development/news/2022/10/government-of-canada-orders-the-divestiture-of-investments-by-foreign-companies-in-canadian-critical-mineral-companies.html","verifiedAt":"2026-11-10","publicationDate":"2022-11-02"},{"publisher":"Investment Canada Act national-security decisions register","url":"https://www.ised-isde.canada.ca/site/investment-canada-act/en/national-security-decisions","verifiedAt":"2026-11-10"}],{"dateType":"order_announced","verifiedAt":"2026-11-10","reviewedAt":"2026-11-10","originalStatus":"divestiture_ordered"}),
  record("cc-2023-tiktok-devices","2023-02-27","policy","Canada-China",["technology","security"],S("Canada directs TikTok blocking on federal government devices","Le Canada ordonne le blocage de TikTok sur les appareils du gouvernement fédéral","加拿大要求在联邦政府设备上封禁TikTok"),S("The government’s Chief Information Officer directed TikTok blocking on covered Government of Canada devices from 5 p.m. EST on February 27. A public announcement described removal from government-issued mobile devices from February 28.","La dirigeante principale de l’information a ordonné le blocage de TikTok sur les appareils fédéraux visés dès 17 h HNE le 27 février. L’annonce publique prévoyait son retrait des appareils mobiles gouvernementaux à compter du 28 février.","政府首席信息官要求自2月27日东部标准时间17时起，在适用的联邦政府设备上屏蔽TikTok。公开声明称自2月28日起从政府配发的移动设备中移除该应用。"),S("The measure distinguishes institutional data-security requirements from general consumer access. It offers a specific comparison with later foreign-investment reviews of TikTok’s Canadian business, which are legally separate decisions.","La mesure distingue les exigences institutionnelles de sécurité des données de l’accès des consommateurs. Elle permet de comparer cette règle aux examens ultérieurs de l’investissement étranger concernant TikTok Canada, qui relèvent de décisions juridiquement distinctes.","该措施区分机构数据安全要求与普通消费者的使用权。它可用于比较之后针对TikTok加拿大业务的外国投资审查，两者属于不同的法律决定。"),S("This was a government-device rule, not a public ban on the platform. The government stated it had no evidence at that point that government information had been compromised.","Il s’agissait d’une règle visant les appareils gouvernementaux, sans interdiction publique de la plateforme. Le gouvernement indiquait alors n’avoir aucune preuve de compromission de ses informations.","这是政府设备规则，并非面向公众的平台禁令。政府当时表示，没有证据表明政府信息已遭泄露。"),[{"publisher":"Treasury Board of Canada Secretariat","url":"https://www.canada.ca/en/government/system/digital-government/policies-standards/policy-service-digital-announcements/direction-tiktok.html","verifiedAt":"2026-11-10","publicationDate":"2023-02-27"},{"publisher":"Treasury Board of Canada Secretariat","url":"https://www.canada.ca/en/treasury-board-secretariat/news/2023/02/statement-by-minister-fortier-announcing-a-ban-on-the-use-of-tiktok-on-government-mobile-devices.html","verifiedAt":"2026-11-10","publicationDate":"2023-02-27"}],{"dateType":"direction_effective","verifiedAt":"2026-11-10","effectiveDate":"2023-02-27","effectiveTime":"17:00 EST","relatedDate":{"date":"2023-02-28","description":"Announced removal from government-issued mobile devices"},"reviewedAt":"2026-11-10","originalStatus":"in_force"}),
  record("cc-2024-ev-steel-surtaxes","2024-10-01","policy","Canada-China",["vehicles","investment","agreements"],S("Canada implements Chinese EV surtax and finalizes steel and aluminum coverage","Le Canada applique la surtaxe sur les véhicules électriques chinois et précise celle sur les métaux","加拿大实施中国电动车附加税并确定钢铝措施范围"),S("A 100% surtax on covered China-origin EVs took effect on October 1, 2024. A separate 25% surtax on specified Chinese steel and aluminum goods took effect on October 22.","Une surtaxe de 100 % sur les véhicules électriques chinois visés est entrée en vigueur le 1er octobre 2024. Une surtaxe distincte de 25 % sur certains produits chinois d’acier et d’aluminium a suivi le 22 octobre.","对适用的中国原产电动车加征100%附加税于2024年10月1日生效。对指定中国钢铝产品加征的独立25%附加税于10月22日生效。"),S("The measures connected Canadian industrial protection to North American supply-chain policy. Ontario and Quebec vehicle production and metal-using firms could face different benefits, input costs and sourcing constraints.","Ces mesures reliaient la protection industrielle canadienne à la politique nord-américaine des chaînes d’approvisionnement. Les fabricants automobiles de l’Ontario et du Québec et les utilisateurs de métaux pouvaient subir des effets différents sur leurs coûts et débouchés.","这些措施将加拿大产业保护与北美供应链政策联系起来。安大略和魁北克的汽车制造商及金属使用企业可能面临不同的收益、投入成本和采购限制。"),S("This is the historical 2024 regime. The EV surtax was repealed effective March 1, 2026; current EV quota, product coverage and later remission measures must be checked separately.","Il s’agit du régime historique de 2024. La surtaxe sur les véhicules électriques a été abrogée le 1er mars 2026; les contingents actuels, les produits visés et les remises ultérieures doivent être vérifiés séparément.","此处记录2024年的历史制度。电动车附加税已于2026年3月1日撤销；现行配额、产品范围及后续减免需另行核查。"),[{"publisher":"Canada Border Services Agency","url":"https://www.cbsa-asfc.gc.ca/publications/cn-ad/cn24-32-eng.html","verifiedAt":"2026-11-10","publicationDate":"2024-09-27","lastUpdatedDate":"2026-02-26"},{"publisher":"Canada Border Services Agency","url":"https://www.cbsa-asfc.gc.ca/publications/cn-ad/cn24-36-eng.html","verifiedAt":"2026-11-10","publicationDate":"2024-10-18"}],{"dateType":"effective_date","verifiedAt":"2026-11-10","effectiveDate":"2024-10-01","relatedDates":[{"date":"2024-10-22","description":"Steel/aluminum surtax effective date"},{"date":"2026-03-01","description":"EV surtax repealed; separate import-quota regime applies"}],"rates":[{"value":100,"unit":"%","scope":"Historical covered EV surtax, additional duty"},{"value":25,"unit":"%","scope":"Specified China-origin steel/aluminum surtax"}],"reviewedAt":"2026-11-10","originalStatus":"historical_implemented_policy"}),
  record("cc-2025-agricultural-tariffs","2025-03-20","policy","Canada-China",["agriculture","agreements"],S("China applies additional tariffs to selected Canadian agricultural and fishery products","La Chine ajoute des droits sur certains produits agricoles et halieutiques canadiens","中国对部分加拿大农产品及水产品加征关税"),S("China applied additional 100% duties to covered canola oil, meal and peas and 25% duties to specified pork, fish and seafood products. Canada requested WTO consultations on the same day.","La Chine a appliqué des droits supplémentaires de 100 % sur l’huile et le tourteau de canola ainsi que les pois visés, et de 25 % sur certains produits porcins, poissons et fruits de mer. Le Canada a demandé des consultations à l’OMC le même jour.","中国对适用的菜籽油、菜籽粕和豌豆加征100%关税，对指定猪肉、鱼类及海产品加征25%关税。加拿大于同日请求世贸组织磋商。"),S("The product distinction matters: Canadian canola-meal exports to China were C$920.9 million in 2024, while canola-oil exports were approximately C$21 million. Prairie processing and coastal seafood exposure therefore differed.","La distinction par produit compte : les exportations canadiennes de tourteau de canola vers la Chine atteignaient 920,9 millions de dollars en 2024, contre environ 21 millions pour l’huile. L’exposition des transformateurs des Prairies différait de celle des communautés côtières.","必须区分产品：2024年加拿大对华菜籽粕出口为9.209亿加元，菜籽油约为2,100万加元。草原省份加工企业与沿海海产业的风险敞口因此不同。"),S("These figures are pre-tariff sales, not estimated losses. Selected products subsequently received 2026 relief; do not apply the original tariff treatment to every current shipment.","Ces montants représentent des ventes avant les droits, non des pertes estimées. Certains produits ont ensuite bénéficié d’allègements en 2026; le régime initial ne doit pas être appliqué à tous les envois actuels.","这些数字是征税前的销售额，并非损失估算。部分产品之后获得2026年关税减免，不能将最初税制用于所有当前货物。"),[{"publisher":"Global Affairs Canada","url":"https://www.canada.ca/en/global-affairs/news/2025/03/statement-by-ministers-ng-macaulay-and-lebouthillier-on-chinas-anti-discrimination-investigation.html","verifiedAt":"2026-11-10","publicationDate":"2025-03-08"},{"publisher":"Agriculture and Agri-Food Canada","url":"https://www.canada.ca/en/agriculture-agri-food/news/2025/03/government-of-canada-announces-support-for-agricultural-sector-following-the-imposition-of-tariffs-by-china.html","verifiedAt":"2026-11-10","publicationDate":"2025-03-22"},{"publisher":"World Trade Organization","url":"https://www.wto.org/english/tratop_e/dispu_e/cases_e/ds636_e.htm","verifiedAt":"2026-11-10"}],{"dateType":"effective_date","verifiedAt":"2026-11-10","effectiveDate":"2025-03-20","measures":[{"name":"Canadian canola-meal exports to China","value":920.9,"unit":"CAD million","period":"2024"},{"name":"Canadian canola-oil exports to China","value":21,"unit":"CAD million","period":"2024","precision":"approximate"}],"reviewedAt":"2026-11-10","originalStatus":"historical_implemented_policy"}),
  record("cc-2025-canola-seed-provisional-duty","2025-08-14","policy","Canada-China",["agriculture","agreements"],S("China imposes preliminary anti-dumping duty on Canadian canola seed","La Chine impose un droit antidumping provisoire sur les graines de canola canadiennes","中国对加拿大油菜籽征收临时反倾销税"),S("China announced a 75.8% preliminary anti-dumping duty on Canadian canola seed on August 12, with entry into force on August 14. This was distinct from the March duties on meal, oil and peas.","La Chine a annoncé le 12 août un droit antidumping provisoire de 75,8 % sur les graines de canola canadiennes, applicable le 14 août. Cette mesure était distincte des droits de mars sur le tourteau, l’huile et les pois.","中国于8月12日宣布对加拿大油菜籽征收75.8%的临时反倾销税，8月14日生效。这与3月对菜籽粕、菜籽油和豌豆加征的关税不同。"),S("Seed-exporting growers and companies faced a different measure from domestic crushers selling processed products. Separating seed, meal and oil helps assess market alternatives and which stage of production faces the barrier.","Les producteurs et exportateurs de graines étaient soumis à une mesure différente de celle visant les triturateurs vendant des produits transformés. Distinguer graines, tourteau et huile permet d’évaluer les autres marchés et le stade de production touché.","油菜籽种植者和出口企业与销售加工产品的国内压榨企业面临不同措施。区分籽、粕、油有助于评估替代市场及受限的生产环节。"),S("The 75.8% figure was a provisional anti-dumping duty, not the combined applied tariff including ordinary duties. The 2026 arrangement later changed treatment; the historical rate is not today’s rate.","Le taux de 75,8 % désignait le droit antidumping provisoire, sans inclure les droits ordinaires. L’arrangement de 2026 a ensuite modifié le traitement; ce taux historique n’est pas le taux actuel.","75.8%是临时反倾销税率，不是包含普通关税的综合适用税率。2026年安排随后改变了待遇，因此历史税率并非现行税率。"),[{"publisher":"Global Affairs Canada","url":"https://www.canada.ca/en/global-affairs/news/2025/08/statement-by-ministers-sidhu-and-macdonald-on-chinas-preliminary-anti-dumping-measures-on-imports-of-canola-seed-from-canada.html","verifiedAt":"2026-11-10","publicationDate":"2025-08-12"}],{"dateType":"effective_date","verifiedAt":"2026-11-10","effectiveDate":"2025-08-14","announcementDate":"2025-08-12","rates":[{"value":75.8,"unit":"%","scope":"Preliminary anti-dumping duty, excluding ordinary/MFN duty"}],"reviewedAt":"2026-11-10","originalStatus":"historical_provisional_duty"}),
  record("uc-huawei-entity-2019","2019-05-16","policy","USA-China",["technology","security","investment"],S("Huawei added to the U.S. Entity List","Huawei ajoutée à l’Entity List américaine","华为被列入美国实体清单"),S("BIS added Huawei and specified non-U.S. affiliates to the Entity List, requiring licences for covered exports, re-exports and in-country transfers of items subject to the Export Administration Regulations.","Le BIS a ajouté Huawei et certaines filiales non américaines à l’Entity List, imposant une licence pour les exportations, réexportations et transferts intérieurs visés d’articles soumis aux règles américaines d’administration des exportations.","美国工业与安全局将华为及指定的非美国附属公司列入实体清单。涉及受《出口管理条例》管辖物项的相关出口、再出口及境内转让须取得许可。"),S("Canadian suppliers using U.S.-controlled technology need to distinguish U.S. licensing requirements from Canada’s own telecommunications policy. The restriction can affect sourcing choices without creating a general ban on all Canada–China trade.","Les fournisseurs canadiens utilisant des technologies sous contrôle américain doivent distinguer ces exigences de la politique canadienne sur les télécommunications. La restriction peut modifier l’approvisionnement sans interdire tout commerce Canada–Chine.","使用美国管控技术的加拿大供应商，需要区分美国许可要求与加拿大自身的电信政策。这项限制可能改变采购选择，但不等于禁止所有加中贸易。"),S("The listing applies to specified entities and covered items. Subsequent amendments and licences require separate checks; the listing does not measure diverted sales or Canadian jobs.","La mesure vise des entités et des articles précis. Les modifications et licences ultérieures doivent être vérifiées séparément; elle ne mesure ni ventes détournées ni emplois canadiens.","列名措施适用于指定实体及受管辖物项。后续修订与许可需分别核查；该措施无法衡量转移的销售或加拿大就业。"),[{"publisher":"U.S. Federal Register","url":"https://www.federalregister.gov/documents/2019/05/21/2019-10616/addition-of-entities-to-the-entity-list"},{"publisher":"Bureau of Industry and Security","url":"https://www.bis.gov/media/documents/dec-3-2020-update-huawei-entity-listing-faqs-posting.pdf"}],{"dateType":"legal effective date","reviewedAt":"2026-11-10","effectiveDate":"2019-05-16","originalStatus":"in_force"}),
  record("uc-phase-one-force-2020","2020-02-14","policy","USA-China",["agriculture","finance","technology","agreements"],S("Phase One agreement enters into force","Entrée en vigueur de l’accord commercial de première phase","第一阶段经贸协议生效"),S("The agreement signed on January 15 entered into force on February 14. It combined commitments on agriculture, financial services, intellectual property and technology transfer with a bilateral implementation and dispute-resolution mechanism.","L’accord signé le 15 janvier est entré en vigueur le 14 février. Il réunit des engagements sur l’agriculture, les services financiers, la propriété intellectuelle et les transferts technologiques, avec un mécanisme bilatéral de mise en œuvre et de règlement des différends.","1月15日签署的协议于2月14日生效。协议涵盖农业、金融服务、知识产权及技术转让承诺，并设立双边实施及争端解决机制。"),S("Improved access for U.S. suppliers can alter the competitive setting for Canadian exporters in China. Compare product eligibility, actual shipments and contract timing before assuming that an American commitment displaced Canadian sales.","Un meilleur accès pour les fournisseurs américains peut modifier la concurrence pour les exportateurs canadiens en Chine. Comparez l’admissibilité des produits, les expéditions et les dates des contrats avant de conclure à un déplacement des ventes canadiennes.","美国供应商准入改善可能改变加拿大出口商在中国面临的竞争。判断美国承诺是否挤占加拿大销售前，应比较产品资格、实际出货及合同时间。"),S("Agreement commitments are not completed purchases. Implementation and commercial outcomes must be assessed separately, and the agreement did not remove every U.S.–China tariff.","Les engagements ne sont pas des achats réalisés. La mise en œuvre et les résultats commerciaux doivent être évalués séparément; l’accord n’a pas supprimé tous les droits États-Unis–Chine.","协议承诺并非已完成的采购。实施与商业结果应分别评估，而且协议没有取消全部美中关税。"),[{"publisher":"U.S. Trade Representative","url":"https://ustr.gov/about-us/policy-offices/press-office/press-releases/2020/february/ustr-announces-formation-bilateral-evaluation-and-dispute-resolution-office-pursuant-us-china-phase"},{"publisher":"U.S. Trade Representative","url":"https://ustr.gov/sites/default/files/files/agreements/phase%20one%20agreement/Economic_And_Trade_Agreement_Between_The_United_States_And_China_Text.pdf"}],{"dateType":"entry into force","reviewedAt":"2026-11-10","signedDate":"2020-01-15","effectiveDate":"2020-02-14","originalStatus":"in_force"}),
  record("uc-uflpa-presumption-2022","2022-06-21","policy","USA-China",["technology","agriculture","security","agreements"],S("Forced-labour import presumption takes effect","Entrée en vigueur de la présomption sur les importations issues du travail forcé","针对强迫劳动进口的推定规则生效"),S("The Uyghur Forced Labor Prevention Act introduced a rebuttable presumption against U.S. imports made wholly or partly in Xinjiang, or by listed entities. The law had been enacted on December 23, 2021.","L’UFLPA a instauré une présomption pouvant être réfutée contre les importations américaines fabriquées entièrement ou en partie au Xinjiang, ou par des entités inscrites. La loi avait été adoptée le 23 décembre 2021.","《维吾尔强迫劳动预防法》针对全部或部分在新疆生产、或由列名实体生产的美国进口商品设立可反驳推定。该法此前于2021年12月23日制定。"),S("Canadian firms supplying the U.S. market may need to trace upstream inputs rather than rely only on the final assembly location. The issue is relevant to connected North American production and sourcing.","Les entreprises canadiennes approvisionnant le marché américain peuvent devoir retracer les intrants en amont, plutôt que de se fier au seul lieu d’assemblage final. L’enjeu touche la production et l’approvisionnement intégrés en Amérique du Nord.","向美国市场供货的加拿大企业，可能需要追溯上游投入品，而不能仅依据最终组装地点。这涉及相互连接的北美生产与采购。"),S("A presumption is not a blanket prohibition on all China-origin goods. Covered supply chains, evidence requirements and current entity lists determine application; Canadian effects are not quantified here.","Il ne s’agit pas d’une interdiction générale des biens chinois. Les chaînes visées, les exigences de preuve et les listes en vigueur déterminent l’application; les effets canadiens ne sont pas chiffrés ici.","该推定并非对所有中国原产商品的全面禁令。适用供应链、证据要求及现行实体清单决定执行范围；这里未量化加拿大影响。"),[{"publisher":"U.S. Customs and Border Protection","url":"https://www.help.cbp.gov/s/article/Article1842"}],{"dateType":"legal effective date","reviewedAt":"2026-11-10","signedDate":"2021-12-23","effectiveDate":"2022-06-21","originalStatus":"in_force"}),
  record("uc-chip-controls-2022","2022-10-07","policy","USA-China",["technology","security","investment"],S("Advanced computing and semiconductor export controls","Contrôles des exportations de technologies informatiques avancées et de semi-conducteurs","先进计算与半导体出口管制"),S("BIS introduced controls on advanced chips, semiconductor manufacturing and related activity. Implementation was staged: manufacturing-item controls on October 7, specified U.S.-person support on October 12, and advanced-computing controls on October 21.","Le BIS a instauré des contrôles sur les puces avancées, la fabrication de semi-conducteurs et les activités connexes. Les dates étaient échelonnées : 7 octobre pour certains équipements, 12 octobre pour certains soutiens américains et 21 octobre pour l’informatique avancée.","美国工业与安全局对先进芯片、半导体制造及相关活动实行管制。规定分阶段实施：10月7日针对制造物项，10月12日针对指定美国主体的支持活动，10月21日针对先进计算及超级计算机。"),S("Canadian technology firms can face supply and compliance questions when transactions involve U.S.-controlled items or technology. Compare the precise rule, end use and product scope before judging market-access consequences.","Les entreprises technologiques canadiennes peuvent rencontrer des questions d’approvisionnement et de conformité liées aux articles ou technologies sous contrôle américain. Comparez la règle, l’usage final et les produits visés avant d’évaluer les conséquences sur l’accès au marché.","涉及美国管控物项或技术的交易，可能使加拿大科技企业面临供应及合规问题。评估准入后果前，应比较具体规则、最终用途及产品范围。"),S("The October package had multiple effective dates and was later amended. It does not establish a uniform restriction on all semiconductors or a measured Canadian economic effect.","Le dispositif d’octobre avait plusieurs dates d’effet et a été modifié ensuite. Il ne constitue pas une restriction uniforme de tous les semi-conducteurs ni une mesure de l’effet économique canadien.","10月措施包含多个生效日期，且后来有所修订。它不能证明所有半导体受到统一限制，也不能衡量加拿大经济影响。"),[{"publisher":"Bureau of Industry and Security","url":"https://media.bis.gov/press-release/commerce-implements-new-export-controls-advanced-computing-semiconductor-manufacturing-items-peoples"}],{"dateType":"announcement and first staged effective date","reviewedAt":"2026-11-10","effectiveDate":"2022-10-07","additionalEffectiveDates":["2022-10-12","2022-10-21"],"originalStatus":"in_force_staged"}),
  record("uc-economic-financial-groups-2023","2023-09-22","meeting","USA-China",["finance","agreements"],S("Economic and financial working groups launched","Lancement des groupes de travail économique et financier","经济与金融工作组启动"),S("The U.S. Treasury and Chinese authorities launched separate Economic and Financial Working Groups for regular policy discussions and information exchange. Treasury and China’s finance ministry led one group; Treasury and the central bank led the other.","Le Trésor américain et les autorités chinoises ont créé deux groupes distincts pour le dialogue et l’échange d’information. Le ministère chinois des Finances participait au groupe économique et la banque centrale au groupe financier.","美国财政部与中国主管部门启动独立的经济及金融工作组，开展定期政策讨论和信息交流。中国财政部参与经济工作组，中国人民银行参与金融工作组。"),S("Structured dialogue is a channel to monitor for developments affecting financial conditions and bilateral economic management. It provides context for Canadian policy choices, rather than evidence that market-access barriers disappeared.","Le dialogue structuré est un canal à suivre pour comprendre la gestion économique bilatérale et les conditions financières. Il éclaire les choix canadiens, sans démontrer la disparition des obstacles d’accès au marché.","结构化对话可用于跟踪影响金融条件及双边经济管理的进展。它为加拿大政策选择提供背景，但不能证明市场准入壁垒已经消失。"),S("Creating a working group does not amend tariffs, confer a financial licence or establish commercial results. Later meetings and decisions must be evaluated on their own dates.","Créer un groupe de travail ne modifie pas les droits, ne délivre pas de licence financière et ne prouve pas de résultat commercial. Les réunions et décisions ultérieures doivent être évaluées séparément.","成立工作组不等于修改关税、授予金融牌照或实现商业成果。之后的会议和决定需按各自日期单独评估。"),[{"publisher":"U.S. Department of the Treasury","url":"https://home.treasury.gov/news/press-releases/jy1760"}],{"dateType":"institutional launch announcement","reviewedAt":"2026-11-10","originalStatus":"mechanism_launched"}),
  record("uc-section301-ev-2024","2024-09-27","policy","USA-China",["vehicles","energy","technology","agreements"],S("Section 301 tariff increases on covered Chinese goods","Hausse des droits de la section 301 sur certains biens chinois","对指定中国商品提高301关税"),S("The finalized review raised Section 301 duties on covered Chinese goods, including a 100% rate for electric vehicles and 25% for EV batteries. The 2024 tranche applied from September 27; other increases had later dates.","L’examen final a relevé les droits de la section 301 sur des biens chinois visés, dont 100 % pour les véhicules électriques et 25 % pour leurs batteries. La tranche de 2024 s’appliquait dès le 27 septembre; d’autres hausses avaient des dates ultérieures.","最终审议提高了指定中国商品的301关税，其中电动车为100%，电动车电池为25%。2024年批次自9月27日起适用，其他税率上调另有之后的实施日期。"),S("Canadian vehicle and battery policy operates alongside U.S. product-specific barriers. Analysts should compare rules of origin, covered products and Canadian manufacturing exposure rather than treat access to Canada and the U.S. as interchangeable.","Les politiques canadiennes des véhicules et batteries coexistent avec des barrières américaines propres aux produits. Comparez les règles d’origine, les produits et l’exposition manufacturière canadienne plutôt que de considérer les deux marchés comme interchangeables.","加拿大汽车及电池政策与美国针对具体产品的壁垒并存。应比较原产地规则、产品范围及加拿大制造业敞口，而不能把进入加拿大与美国市场视为同一回事。"),S("These are additional Section 301 rates, not a complete statement of every duty or exemption. Later modifications and individual tariff lines require current-status checks.","Il s’agit de droits additionnels de la section 301, pas de l’ensemble des droits et exemptions. Les modifications ultérieures et les lignes tarifaires doivent être vérifiées.","这些是301附加关税，并非全部税费或豁免的完整说明。后续修订及具体税则编码需要核查。"),[{"publisher":"U.S. Trade Representative","url":"https://ustr.gov/about-us/policy-offices/press-office/press-releases/2024/september/ustr-finalizes-action-china-tariffs-following-statutory-four-year-review"},{"publisher":"USTR Federal Register notice, 89 FR 76581","url":"https://ustr.gov/sites/default/files/89%20FR%2076581%20%28September%2018%2C%202024%29_2.pdf"}],{"dateType":"effective date for the 2024 tariff tranche","reviewedAt":"2026-11-10","announcementDate":"2024-09-13","effectiveDate":"2024-09-27","originalStatus":"in_force"}),
  record("uc-outbound-program-2025","2025-01-02","policy","USA-China",["investment","technology","finance","security"],S("Outbound Investment Security Program takes effect","Entrée en vigueur du programme de sécurité des investissements sortants","对外投资安全计划生效"),S("Treasury’s final rules introduced notification requirements and prohibitions for specified U.S.-person investments connected to China, Hong Kong or Macau in semiconductors, quantum technologies and artificial intelligence.","Les règles finales du Trésor ont instauré des notifications et interdictions pour certains investissements de personnes américaines liés à la Chine, Hong Kong ou Macao dans les semi-conducteurs, les technologies quantiques et l’intelligence artificielle.","美国财政部最终规则针对美国主体与中国、香港或澳门有关的特定半导体、量子技术及人工智能投资，设置申报要求和禁止规定。"),S("Canadian investors and firms with U.S. connections need to identify the relevant entities and technologies. The program is a U.S. outbound-capital measure and should be distinguished from Canada’s screening of inbound investments.","Les investisseurs et entreprises canadiens ayant des liens américains doivent identifier les entités et technologies concernées. Ce programme américain sur les capitaux sortants se distingue de l’examen canadien des investissements entrants.","与美国存在联系的加拿大投资者和企业，需要识别涉及的实体及技术。这是美国对外资本措施，应与加拿大对外来投资的审查区分。"),S("Jurisdiction, exceptions and technology thresholds determine coverage. The rule does not establish that capital was redirected to Canada or that every China-related investment is prohibited.","La compétence, les exceptions et les seuils technologiques déterminent la portée. La règle ne prouve ni un transfert de capitaux au Canada ni une interdiction de tout investissement lié à la Chine.","管辖范围、例外及技术门槛决定适用范围。该规则不能证明资本转向加拿大，也不等于禁止一切与中国相关的投资。"),[{"publisher":"U.S. Department of the Treasury","url":"https://home.treasury.gov/policy-issues/international/outbound-investment-program/program-regulations"},{"publisher":"U.S. Department of the Treasury","url":"https://home.treasury.gov/news/press-releases/jy2687"}],{"dateType":"legal effective date","reviewedAt":"2026-11-10","announcementDate":"2024-10-28","effectiveDate":"2025-01-02","originalStatus":"in_force"}),
  record("uc-connected-vehicles-2025","2025-03-17","policy","USA-China",["vehicles","technology","security"],S("Connected-vehicle rule: effective date and phased prohibitions","Véhicules connectés : date d’effet et interdictions échelonnées","网联汽车规则：生效日期与分阶段禁令"),S("The rule took legal effect on March 17. Covered software and certain China- or Russia-linked manufacturers face model-year 2027 restrictions; covered connectivity hardware requirements generally apply from model year 2030.","La règle est entrée en vigueur le 17 mars. Les restrictions sur les logiciels visés et certains constructeurs liés à la Chine ou à la Russie commencent à l’année-modèle 2027; les exigences sur le matériel de connectivité commencent généralement en 2030.","规则于3月17日正式生效。所涵盖的软件及特定与中国或俄罗斯有关的制造商，从2027车型年起受限；所涵盖的通信硬件要求一般从2030车型年起适用。"),S("Canadian assemblers and suppliers serving the U.S. market need to distinguish software, hardware and manufacturer restrictions. A vehicle’s place of final assembly alone does not resolve the rule’s technology and ownership questions.","Les assembleurs et fournisseurs canadiens desservant les États-Unis doivent distinguer les restrictions sur les logiciels, le matériel et les constructeurs. Le seul lieu d’assemblage final ne répond pas aux questions de technologie et de propriété.","服务美国市场的加拿大组装商和供应商，需要区分软件、硬件及制造商限制。仅看最终组装地点，无法解决规则中的技术及所有权问题。"),S("The rule’s effective date is not the first compliance model year. Product scope, authorizations and later amendments matter; the rule alone does not measure Canadian output or prices.","La date d’effet n’est pas la première année-modèle d’application. La portée, les autorisations et les modifications comptent; la règle seule ne mesure ni production canadienne ni prix.","规则生效日不等于首个合规车型年。产品范围、授权及后续修订均重要；该规则本身无法衡量加拿大产量或价格。"),[{"publisher":"Bureau of Industry and Security","url":"https://www.bis.gov/connected-vehicles"},{"publisher":"Bureau of Industry and Security","url":"https://www.bis.gov/press-release/commerce-finalizes-rule-secure-connected-vehicle-supply-chains-foreign-adversary-threats"}],{"dateType":"rule effective date; compliance phased by model year","reviewedAt":"2026-11-10","announcementDate":"2025-01-14","effectiveDate":"2025-03-17","complianceModelYears":[2027,2030],"originalStatus":"in_force_staged"}),
  record("uc-oisp-enforcement-announcement-2026","2026-10-07","policy","USA-China",["investment","technology","security"],S("Treasury announces its first outbound-investment penalty","Le Trésor annonce sa première sanction sur l’investissement sortant","财政部公布首例对外投资处罚"),S("Treasury announced that a US$200,000 civil penalty had been imposed in July 2026 for failure to notify a covered investment by a controlled foreign entity in a Chinese embodied-AI company.","Le Trésor a annoncé qu’une sanction civile de 200 000 $ US avait été imposée en juillet 2026 pour défaut de notification d’un investissement d’une entité étrangère contrôlée dans une entreprise chinoise d’intelligence artificielle incarnée.","财政部宣布，2026年7月已就一家受控外国实体投资中国具身人工智能企业却未履行申报义务的行为，处以20万美元民事罚款。"),S("The case illustrates that the investment program is being enforced, including reporting obligations involving controlled foreign entities. It is useful compliance context for Canadian firms with U.S. investment or ownership connections.","Ce cas montre l’application du programme, y compris les déclarations concernant des entités étrangères contrôlées. Il éclaire la conformité des entreprises canadiennes ayant des liens américains d’investissement ou de propriété.","该案例说明投资计划正在执法，包括涉及受控外国实体的申报义务。对与美国存在投资或所有权联系的加拿大企业而言，这是有用的合规背景。"),S("October 7 is the announcement date, not the penalty decision date. A single enforcement case does not establish sector-wide investment flows, deterrence or benefits to Canada.","Le 7 octobre est la date d’annonce, pas celle de la décision. Un seul cas ne démontre ni les flux sectoriels, ni l’effet dissuasif, ni des bénéfices canadiens.","10月7日是公布日期，而非处罚决定日期。单个执法案例不能证明行业投资流量、威慑效果或加拿大收益。"),[{"publisher":"U.S. Department of the Treasury","url":"https://home.treasury.gov/news/press-releases/sb0652/"}],{"dateType":"publication date; decision described as July 2026","reviewedAt":"2026-11-10","decisionPeriod":"2026-07","value":200000,"unit":"USD civil penalty","originalStatus":"enforcement_announced"}),
  record("uc-coins-proposal-2026","2026-10-22","recommendation","USA-China",["investment","technology","security"],S("COINS implementation proposal would expand outbound-investment rules","Le projet d’application de COINS élargirait les règles d’investissement sortant","COINS实施提案拟扩大对外投资规则"),S("Treasury proposed updates implementing the COINS Act. The proposal covered additional technologies, including high-performance computing, hypersonics and biotechnology, alongside changes to existing outbound-investment rules.","Le Trésor a proposé des modifications appliquant la loi COINS. Le projet vise des technologies supplémentaires, dont le calcul à haute performance, l’hypersonique et la biotechnologie, ainsi que des changements aux règles existantes.","财政部提议修订规则以实施COINS法案。提案在现有对外投资规则基础上，涉及高性能计算、高超音速系统及生物技术等更多技术领域。"),S("Canadian firms can track the proposal to anticipate possible changes to U.S.-connected investment and due diligence. Compare the proposal with existing requirements before revising assumptions about access to Chinese technology or capital.","Les entreprises canadiennes peuvent suivre ce projet pour anticiper d’éventuels changements à l’investissement et à la diligence liés aux États-Unis. Comparez-le aux obligations actuelles avant de réviser les hypothèses sur les technologies ou capitaux chinois.","加拿大企业可跟踪提案，预判与美国有关的投资及尽职调查可能出现的变化。调整对中国技术或资本准入的判断前，应与现行要求比较。"),S("This was a proposal on the review date, not a final rule. Its coverage, final wording and effective dates cannot be treated as implemented requirements.","À la date d’examen, il s’agissait d’un projet et non d’une règle finale. Sa portée, son texte et ses dates d’effet ne peuvent être présentés comme des exigences appliquées.","截至审阅日，这仍是提案而非最终规则。不能将其范围、最终措辞或生效日期视为已经实施的要求。"),[{"publisher":"U.S. Department of the Treasury","url":"https://home.treasury.gov/news/press-releases/sb0667"}],{"dateType":"notice of proposed rulemaking announcement","reviewedAt":"2026-11-10","originalStatus":"proposed"}),
  record("ca-us-2018-countermeasures","2018-07-01","policy","Canada-USA",["agreements","investment"],S("Canada implements steel and aluminum countermeasures","Le Canada applique des contre-mesures sur l’acier et l’aluminium","加拿大实施钢铝反制措施"),S("Canada imposed 25% surtaxes on listed U.S. steel and 10% on listed aluminum and other goods after U.S. Section 232 duties. The C$16.6 billion coverage figure describes reference trade, not revenue collected.","Le Canada a imposé des surtaxes de 25 % sur certains aciers américains et de 10 % sur certains produits d’aluminium et autres biens après les droits américains de l’article 232. Les 16,6 G$ CA visés représentent une valeur commerciale de référence, pas les recettes perçues.","美国征收第232条关税后，加拿大对清单内美国钢铁征收25%附加税，对指定铝产品及其他商品征收10%附加税。涉及的166亿加元是参考贸易额，并非实收税款。"),S("Canadian manufacturers faced new costs and uncertainty across integrated supply chains. The episode gives policy analysts a historical baseline for comparing later tariff shocks and sector-specific protection.","Les fabricants canadiens ont subi de nouveaux coûts et de l’incertitude dans les chaînes d’approvisionnement intégrées. Cet épisode offre un repère historique pour comparer les chocs tarifaires ultérieurs et la protection sectorielle.","加拿大制造商在一体化供应链中面临新增成本和不确定性。这一事件为政策分析者比较后续关税冲击和行业保护措施提供历史基准。"),S("These were historical product-specific measures, removed in May 2019; their listed trade coverage does not measure Canadian losses or provincial employment effects.","Ces mesures historiques visaient des produits précis et ont été supprimées en mai 2019; leur couverture commerciale ne mesure ni les pertes canadiennes ni les effets provinciaux sur l’emploi.","这些针对特定产品的历史措施已于2019年5月取消，其贸易覆盖额不能衡量加拿大损失或各省就业影响。"),[{"publisher":"Department of Finance Canada","url":"https://www.canada.ca/en/department-finance/programs/international-trade-finance-policy/measures-steel-aluminum-businesses/countermeasures-response-unjustified-tariffs-canadian-steel-aluminum-products.html"}],{"dateType":"effective date","reviewedAt":"2026-11-10","originalStatus":"Historical measure implemented","effectiveDate":"2018-07-01"}),
  record("ca-us-2019-section232-removal","2019-05-20","policy","Canada-USA",["agreements","investment"],S("Canada and the U.S. remove the 2018 steel and aluminum tariffs","Le Canada et les États-Unis suppriment les droits de 2018 sur l’acier et l’aluminium","加拿大与美国取消2018年钢铝关税"),S("Following the May 17 joint understanding, Canada removed its retaliatory surtaxes effective May 20 as the United States lifted its steel and aluminum duties. The understanding included monitoring and provisions addressing import surges.","À la suite de l’entente conjointe du 17 mai, le Canada a supprimé ses surtaxes de représailles le 20 mai, tandis que les États-Unis levaient leurs droits sur l’acier et l’aluminium. L’entente prévoyait une surveillance et des dispositions relatives aux poussées d’importations.","根据5月17日达成的共同谅解，加拿大于5月20日取消报复性附加税，美国同时取消钢铝关税。该谅解包含贸易监测和应对进口激增的条款。"),S("Removal eased a specific barrier for Canadian metal producers and downstream manufacturers. For analysts, the monitoring provisions show that negotiated market access can retain safeguards and continuing policy risk.","Cette suppression a allégé un obstacle précis pour les producteurs de métaux et les fabricants en aval. Pour l’analyse, les dispositions de surveillance montrent qu’un accès négocié peut conserver des sauvegardes et des risques de politique commerciale.","取消关税减轻了加拿大金属生产商和下游制造商面临的一项具体障碍。监测条款说明，谈判获得的市场准入仍可能保留保障机制和持续的政策风险。"),S("This establishes the removal of the 2018 measures, not permanent tariff-free access or the absence of separate later duties; economic recovery requires separate evidence.","Cette fiche établit la suppression des mesures de 2018, pas un accès permanent sans droits ni l’absence de droits ultérieurs distincts; la reprise économique exige des preuves séparées.","这证明2018年措施已被取消，并不保证永久免税或此后没有其他关税；经济复苏需要另行验证。"),[{"publisher":"Department of Finance Canada","url":"https://www.canada.ca/en/department-finance/news/2019/05/canada-eliminates-countermeasures-as-the-united-states-lifts-tariffs-on-canadian-steel-and-aluminum.html"},{"publisher":"Global Affairs Canada","url":"https://www.canada.ca/en/global-affairs/news/2019/05/joint-statement-by-the-united-states-and-canada-on-section-232-duties-on-steel-and-aluminum.html"}],{"dateType":"effective date","reviewedAt":"2026-11-10","originalStatus":"Historical removal implemented","effectiveDate":"2019-05-20"}),
  record("ca-us-2021-roadmap","2021-02-23","recommendation","Canada-USA",["agreements","energy","vehicles","security","technology"],S("Roadmap for a Renewed U.S.–Canada Partnership","Feuille de route pour un partenariat renouvelé États-Unis–Canada","美加伙伴关系更新路线图"),S("The leaders set a joint agenda covering supply-chain resilience, critical minerals, batteries, climate, security and pandemic cooperation. They committed to renew energy cooperation and strengthen the bilateral opioids action plan.","Les dirigeants ont défini un programme commun sur la résilience des approvisionnements, les minéraux critiques, les batteries, le climat, la sécurité et la pandémie. Ils se sont engagés à renouveler la coopération énergétique et à renforcer le plan d’action bilatéral sur les opioïdes.","两国领导人制定了涵盖供应链韧性、关键矿产、电池、气候、安全和疫情合作的共同议程，并承诺更新能源合作、加强双边阿片类药物行动计划。"),S("The roadmap links Canadian industrial opportunities to U.S. demand and shared security priorities. Analysts can trace whether later projects or agreements delivered these commitments rather than treating diplomatic language as an outcome.","La feuille de route relie les possibilités industrielles canadiennes à la demande américaine et aux priorités de sécurité communes. Les analystes peuvent vérifier si des projets ou accords ultérieurs ont concrétisé ces engagements.","路线图将加拿大工业机会与美国需求及共同安全重点联系起来。分析者可追踪后续项目或协议是否兑现承诺，而非将外交表述视为已实现成果。"),S("A leaders’ roadmap is a framework of commitments; it does not establish that every initiative was implemented, nor quantify new investment, exports or jobs.","Une feuille de route constitue un cadre d’engagements; elle ne prouve pas la mise en œuvre de chaque initiative et ne chiffre pas les nouveaux investissements, exportations ou emplois.","领导人路线图是一项承诺框架，不能证明所有倡议已落实，也无法量化新增投资、出口或就业。"),[{"publisher":"Prime Minister of Canada","url":"https://www.pm.gc.ca/en/news/statements/2021/02/23/roadmap-renewed-us-canada-partnership"}],{"dateType":"joint statement date","reviewedAt":"2026-11-10","originalStatus":"Framework announced"}),
  record("ca-us-2022-norad-modernization","2022-06-20","policy","Canada-USA",["security","technology","investment"],S("Canada announces a 20-year NORAD modernization plan","Le Canada annonce un plan de modernisation du NORAD sur 20 ans","加拿大宣布为期20年的北美防空司令部现代化计划"),S("Canada announced C$38.6 billion over 20 years on an accrual basis for NORAD modernization. Priorities included surveillance, command and communications, air weapons, infrastructure and research supporting continental defence with the United States.","Le Canada a annoncé 38,6 G$ CA sur 20 ans selon la comptabilité d’exercice pour moderniser le NORAD. Les priorités comprenaient la surveillance, le commandement et les communications, les armes aériennes, les infrastructures et la recherche pour la défense continentale avec les États-Unis.","加拿大宣布按权责发生制在20年内投入386亿加元推进NORAD现代化。重点包括监视、指挥通信、空中武器、基础设施和科研，以支持与美国共同开展的大陆防御。"),S("Modernization connects Canadian sovereignty and northern infrastructure with the binational defence system. Northern communities, Indigenous partners and suppliers may be affected as individual projects progress through procurement and construction.","La modernisation relie la souveraineté canadienne et les infrastructures nordiques au système de défense binational. Les collectivités nordiques, les partenaires autochtones et les fournisseurs peuvent être touchés à mesure que les projets avancent vers les achats et la construction.","现代化将加拿大主权和北部基础设施与两国共同防御体系联系起来。随着各项目进入采购和建设阶段，北部社区、原住民伙伴及供应商可能受到影响。"),S("The total is a long-term funding plan on an accrual basis, not completed spending, realized contracts or jobs; project dates and cash spending differ.","Ce total est un plan de financement à long terme en comptabilité d’exercice, pas des dépenses réalisées, des contrats exécutés ou des emplois créés; les échéanciers et décaissements diffèrent.","该总额是按权责发生制计算的长期资金计划，并非已完成支出、已执行合同或已创造就业；项目进度和现金支出有所不同。"),[{"publisher":"Department of National Defence","url":"https://www.canada.ca/en/department-national-defence/corporate/reports-publications/proactive-disclosure/nddn-main-estimates-2-may-2023/domestic-continental-defence.html"},{"publisher":"Department of National Defence","url":"https://www.canada.ca/en/department-national-defence/news/2022/06/north-american-aerospace-defense-command-norad.html"}],{"dateType":"announcement date","reviewedAt":"2026-11-10","originalStatus":"Investment plan announced"}),
  record("ca-us-2023-energy-task-force","2023-03-24","recommendation","Canada-USA",["energy","vehicles","technology","investment","agreements"],S("Canada and the U.S. launch an Energy Transformation Task Force","Le Canada et les États-Unis créent un groupe de travail sur la transformation énergétique","加拿大与美国成立能源转型工作组"),S("The leaders launched an initially one-year task force to accelerate clean-energy cooperation, including critical minerals, electric vehicles, grids and nuclear energy. Their joint agenda also addressed semiconductor supply chains and advanced packaging.","Les dirigeants ont lancé un groupe de travail, initialement pour un an, afin d’accélérer la coopération sur l’énergie propre, dont les minéraux critiques, les véhicules électriques, les réseaux et le nucléaire. Leur programme commun abordait aussi les chaînes des semi-conducteurs et l’encapsulation avancée.","两国领导人成立了最初为期一年的工作组，加快关键矿产、电动车、电网和核能等清洁能源合作。共同议程也涉及半导体供应链与先进封装。"),S("Canadian mineral resources, electricity and manufacturing connect to North American demand. The framework helps advisers identify opportunities while checking whether announced cooperation produced funded projects and additional Canadian production.","Les ressources minérales, l’électricité et la fabrication canadiennes répondent à une demande nord-américaine. Ce cadre aide à repérer les débouchés, puis à vérifier si la coopération annoncée a produit des projets financés et une production canadienne supplémentaire.","加拿大矿产、电力和制造业与北美需求相连接。这一框架有助于政策顾问识别机会，并核实已宣布的合作是否形成获得资金的项目和新增加拿大产出。"),S("The task force and accompanying announcements establish intended cooperation, not completed facilities or additional output; each funding decision and operating outcome needs separate verification.","Le groupe et les annonces connexes établissent une intention de coopération, pas des installations achevées ni une production supplémentaire; chaque financement et résultat opérationnel exige une vérification distincte.","工作组及相关公告证明合作意向，并不代表设施已建成或产量已增加；每项融资决定和运营成果仍需单独核实。"),[{"publisher":"Prime Minister of Canada","url":"https://www.pm.gc.ca/en/news/statements/2023/03/24/prime-minister-trudeau-and-president-biden-joint-statement"}],{"dateType":"joint statement date","reviewedAt":"2026-11-10","originalStatus":"Bilateral framework announced"}),
  record("ca-us-2024-minerals-co-investment","2024-05-16","policy","Canada-USA",["energy","vehicles","investment","security"],S("First joint critical-mineral funding for Fortune and Lomiko projects","Premiers financements conjoints de minéraux critiques pour Fortune et Lomiko","首次共同资助Fortune与Lomiko关键矿产项目"),S("Canada announced up to C$7.5 million for Fortune Minerals and C$4.9 million for Lomiko Metals. U.S. Defense Production Act awards added US$6.4 million and US$8.4 million respectively for critical-mineral development work.","Le Canada a annoncé jusqu’à 7,5 M$ CA pour Fortune Minerals et 4,9 M$ CA pour Lomiko Metals. Des aides américaines au titre de la Defense Production Act ont ajouté respectivement 6,4 M$ US et 8,4 M$ US pour des travaux de développement de minéraux critiques.","加拿大宣布向Fortune Minerals提供最多750万加元，向Lomiko Metals提供490万加元。美国《国防生产法》资助分别增加640万美元和840万美元，用于关键矿产开发工作。"),S("The projects link the Northwest Territories’ NICO deposit and Quebec graphite development to allied supply chains. They offer concrete examples of project support beyond diplomatic commitments, while permitting and commercialization remain important.","Ces projets relient le gisement NICO des Territoires du Nord-Ouest et le développement du graphite au Québec aux chaînes d’approvisionnement alliées. Ils concrétisent un soutien au-delà des engagements diplomatiques, sous réserve notamment des permis et de la commercialisation.","这些项目将西北地区的NICO矿床及魁北克石墨开发与盟友供应链连接起来，是外交承诺之外的具体项目支持实例，但许可和商业化仍然重要。"),S("Funding supports engineering or technology development; it does not establish an operating mine, completed total investment, production volume or a verified regional employment gain.","Le financement soutient l’ingénierie ou le développement technologique; il ne prouve ni une mine en exploitation, ni un investissement total réalisé, ni une production ou un gain d’emploi régional vérifié.","资金用于工程或技术开发，不能证明矿山已运营、投资总额已完成、已形成产量或已实现可核实的地区就业增长。"),[{"publisher":"Natural Resources Canada","url":"https://www.canada.ca/en/natural-resources-canada/news/2024/05/government-of-canada-and-the-united-states-co-invest-to-strengthen-critical-mineral-value-chains.html"}],{"dateType":"funding announcement date","reviewedAt":"2026-11-10","originalStatus":"Funding announced or awarded; projects not established as operating"}),
  record("ca-us-2025-auto-countermeasures","2025-04-09","policy","Canada-USA",["vehicles","agreements"],S("Canada’s automobile countermeasures enter into force","Les contre-mesures canadiennes sur les automobiles entrent en vigueur","加拿大汽车反制关税生效"),S("Canada applied 25% tariffs to non-CUSMA-compliant fully assembled U.S. vehicles, and to the non-Canadian, non-Mexican content of CUSMA-compliant U.S. vehicles. The measure took effect at 12:01 a.m. EDT on April 9.","Le Canada a appliqué des droits de 25 % aux véhicules américains entièrement assemblés non conformes à l’ACEUM et au contenu non canadien et non mexicain des véhicules américains conformes. La mesure est entrée en vigueur le 9 avril à 0 h 01, heure avancée de l’Est.","加拿大对不符合加美墨协定的美国整车征收25%关税，并对符合协定的美国车辆中非加拿大、非墨西哥的成分征收25%关税。措施于4月9日美国东部夏令时间凌晨0时01分生效。"),S("Canada’s auto industry depends on vehicles and components crossing the border. Origin, content and remission rules therefore matter for Ontario production, suppliers, importers and consumer costs, rather than one headline tariff alone.","L’automobile canadienne dépend du passage transfrontalier des véhicules et des pièces. Les règles d’origine, de contenu et de remise influencent donc la production ontarienne, les fournisseurs, les importateurs et les coûts pour les consommateurs.","加拿大汽车业依赖车辆和零部件跨境流动。因此，原产地、成分和减免规则会影响安大略省生产、供应商、进口商及消费者成本，不能只看单一关税标题。"),S("This records the initial effective measure; product lists and remissions can change, and a tariff announcement alone cannot establish production, price or employment effects.","Cette fiche décrit la mesure initiale; les listes de produits et les remises peuvent évoluer, et une annonce tarifaire ne suffit pas à établir les effets sur la production, les prix ou l’emploi.","该记录描述最初生效措施；产品清单和减免政策可能变化，关税公告本身无法证明生产、价格或就业影响。"),[{"publisher":"Department of Finance Canada","url":"https://www.canada.ca/en/department-finance/news/2025/04/canada-announces-entry-into-force-of-countermeasures-against-auto-imports-from-the-united-states.html"}],{"dateType":"effective date; release published 2025-04-08","reviewedAt":"2026-11-10","originalStatus":"Countermeasures entered into force on this date","effectiveDate":"2025-04-09"}),
  record("ca-us-2025-broad-countertariff-removal","2025-09-01","policy","Canada-USA",["agreements","agriculture","vehicles"],S("Canada removes most March 2025 countertariffs","Le Canada supprime la plupart des contre-droits de mars 2025","加拿大取消2025年3月大部分反制关税"),S("Canada removed the 25% countertariffs on the March 4 C$30 billion list and March 13 C$14.2 billion list of other goods. Steel, aluminum and automobile countermeasures remained at that point.","Le Canada a supprimé les contre-droits de 25 % sur la liste de 30 G$ CA du 4 mars et la liste de 14,2 G$ CA d’autres biens du 13 mars. Les contre-mesures sur l’acier, l’aluminium et les automobiles demeuraient alors en place.","加拿大取消了3月4日涉及300亿加元商品清单及3月13日涉及142亿加元其他商品清单的25%反制关税。当时钢铁、铝和汽车反制措施仍然保留。"),S("The rollback reduced the scope of Canadian retaliation for importers and users of covered goods while leaving key industrial disputes unresolved. It helps analysts distinguish broad consumer-goods measures from sector-specific restrictions.","Le retrait a réduit la portée des représailles canadiennes pour les importateurs et utilisateurs de biens visés, tout en laissant des différends industriels majeurs. Il permet de distinguer les mesures générales des restrictions sectorielles.","取消措施缩小了对相关商品进口商和使用者的反制范围，但重要工业争端尚未解决。这有助于区分广泛消费品措施与特定行业限制。"),S("The official page is archived and describes September 2025 policy; it must not be used as a complete account of the current 2026 tariff regime.","La page officielle est archivée et décrit la politique de septembre 2025; elle ne doit pas servir de description complète du régime tarifaire en vigueur en 2026.","该官方网页已存档，描述的是2025年9月政策，不能将其作为2026年现行关税制度的完整说明。"),[{"publisher":"Department of Finance Canada","url":"https://www.canada.ca/en/department-finance/programs/international-trade-finance-policy/canadas-response-us-tariffs.html"}],{"dateType":"effective date","reviewedAt":"2026-11-10","originalStatus":"Historical tariff removal implemented","effectiveDate":"2025-09-01"}),
  record("ca-us-2026-surtax-order","2026-09-08","policy","Canada-USA",["agreements","agriculture","vehicles","investment"],S("United States Surtax Order 2026 takes effect","Entrée en vigueur du Décret imposant une surtaxe aux États-Unis de 2026","《2026年对美国附加税令》生效"),S("CBSA’s implementation notice applies 15%, 25% or 50% surtaxes to specified U.S.-origin goods from September 8, according to the order’s schedules. Its October 23 update clarifies exemptions involving Chapters 98 and 99.","L’avis d’application de l’ASFC prévoit des surtaxes de 15 %, 25 % ou 50 % sur certains biens d’origine américaine dès le 8 septembre, selon les annexes du décret. Sa mise à jour du 23 octobre précise les exemptions liées aux chapitres 98 et 99.","加拿大边境服务局的实施通知规定，自9月8日起按税令附表对指定美国原产商品征收15%、25%或50%附加税。10月23日更新明确了涉及第98章和第99章的豁免规定。"),S("Importers and Canadian producers need product codes, origin and exemption rules to assess costs. CUSMA tariff eligibility alone does not resolve exposure, so provincial impacts require evidence about each affected supply chain.","Les importateurs et producteurs canadiens doivent vérifier les codes de produits, l’origine et les exemptions pour évaluer les coûts. L’admissibilité tarifaire à l’ACEUM ne suffit pas, et les effets provinciaux dépendent des chaînes concernées.","进口商和加拿大生产商须核对产品编码、原产地及豁免规则以评估成本。仅符合加美墨协定关税资格并不足以判断风险，各省影响还须结合具体供应链证据。"),S("Rates are product-specific and exclusions matter; no blanket rate applies to all U.S. goods, and customs rules alone cannot quantify provincial economic effects.","Les taux varient selon les produits et les exclusions comptent; aucun taux unique ne vise tous les biens américains, et les règles douanières ne quantifient pas seules les effets économiques provinciaux.","税率因产品而异，且存在排除规定，不能对全部美国商品套用单一税率；海关规则本身无法量化各省经济影响。"),[{"publisher":"Canada Border Services Agency","url":"https://www.cbsa-asfc.gc.ca/publications/cn-ad/cn26-23-eng.html"}],{"dateType":"effective date; customs notice issued 2026-09-07 and updated 2026-10-23","reviewedAt":"2026-11-10","originalStatus":"In force as described by updated customs notice","effectiveDate":"2026-09-08"}),
  record("ca-us-2026-september-goods-trade","2026-11-04","statistics","Canada-USA",["agreements","energy","vehicles","agriculture"],S("September 2026 Canada–U.S. merchandise trade snapshot","Aperçu du commerce de marchandises Canada–États-Unis en septembre 2026","2026年9月加美货物贸易概览"),S("September goods exports to the U.S. were C$55,169.8 million and imports C$42,836.8 million, up 0.7% and 0.4% from August. January–September exports rose 8.9% and imports 6.4% versus the same 2025 period.","En septembre, les exportations vers les États-Unis ont atteint 55 169,8 M$ CA et les importations 42 836,8 M$ CA, en hausse de 0,7 % et 0,4 % sur août. De janvier à septembre, elles ont augmenté respectivement de 8,9 % et 6,4 % par rapport à 2025.","9月对美货物出口为551.698亿加元，进口为428.368亿加元，较8月分别增长0.7%和0.4%。1至9月出口和进口较2025年同期分别增长8.9%和6.4%。"),S("The figures establish the scale and direction of Canada’s largest bilateral goods relationship. Analysts can compare this national benchmark with provincial and sector data before claiming that policy changes improved local outcomes.","Ces chiffres établissent l’ampleur et l’évolution de la principale relation commerciale bilatérale du Canada. Les analystes peuvent comparer ce repère national aux données provinciales et sectorielles avant d’attribuer des améliorations locales aux politiques.","这些数据说明加拿大最大双边货物贸易关系的规模和变化方向。分析者应先将全国基准与各省和行业数据比较，再判断政策变化是否改善了本地结果。"),S("These are seasonally adjusted, current-dollar, balance-of-payments goods values, not volumes or Canadian value added; one month cannot isolate tariff effects or establish provincial gains.","Ce sont des valeurs de marchandises désaisonnalisées en dollars courants sur la base de la balance des paiements, pas des volumes ni de la valeur ajoutée canadienne; un mois n’isole pas les effets tarifaires ni les gains provinciaux.","这些是经季节调整、按国际收支口径计算的现价货物贸易额，并非实物量或加拿大增加值；单月数据无法识别关税影响或证明各省收益。"),[{"publisher":"Statistics Canada","url":"https://www150.statcan.gc.ca/n1/daily-quotidien/261104/dq261104a-eng.htm"},{"publisher":"Global Affairs Canada, Office of the Chief Economist","url":"https://international.canada.ca/en/global-affairs/corporate/reports/chief-economist/monthly/2026-09","modifiedDate":"2026-11-06"}],{"dateType":"statistical release date; GAC report page modified 2026-11-06","referencePeriod":"September 2026; January–September 2026 versus January–September 2025","measureBasis":"Balance of payments; seasonally adjusted; current Canadian dollars; merchandise goods only","statistics":{"exportsToUS_CADmillion":55169.8,"importsFromUS_CADmillion":42836.8,"exportsMonthOnMonthPercent":0.7,"importsMonthOnMonthPercent":0.4,"exportsYTDYearOnYearPercent":8.9,"importsYTDYearOnYearPercent":6.4},"reviewedAt":"2026-11-10","originalStatus":"Official data published; subject to revision"}),
  record('canada-china-food-security','2026-11-05','analysis',canada,['agriculture','technology'],
   S('Food security and agricultural diversification','Sécurité alimentaire et diversification agricole','粮食安全与农业多元化'),
   S('The Asia Pacific Foundation of Canada examines opportunities for food trade and agricultural cooperation, including technology and supply resilience.','La Fondation Asie Pacifique du Canada examine les débouchés du commerce alimentaire et de la coopération agricole, notamment en technologie et en résilience des approvisionnements.','加拿大亚太基金会分析了食品贸易和农业合作机会，包括技术与供应韧性。'),
   S('Use its discussion to frame options for exporters and to ask how additional buyers could reduce dependence on any one market.','Cette analyse aide à cerner les options des exportateurs et à évaluer comment de nouveaux acheteurs pourraient réduire la dépendance à un seul marché.','可用该分析梳理出口商的选择，并评估新增买家如何降低对单一市场的依赖。'),
   S('The authors’ analysis does not establish tariff eligibility, policy implementation or a measured Canadian gain.','L’analyse des auteurs n’établit ni l’admissibilité tarifaire, ni la mise en œuvre, ni un gain mesuré pour le Canada.','作者的分析不能证明关税资格、政策实施或加拿大已取得可衡量收益。'),
   [source('Asia Pacific Foundation of Canada','https://www.asiapacific.ca/publication/explainer-feast-or-famine-canada-china-potential-food-security-cooperation')]),
  record('canada-china-relief-extension','2026-11-04','extension',canada,['agriculture','agreements'],
   S('China market access extended for four Canadian products','Accès au marché chinois prolongé pour quatre produits canadiens','中国延长对四类加拿大产品的市场准入'),
   S('Canada announced an agreement to continue favourable access for canola meal, peas, lobster and crab through the end of 2028. Canada also announced that it would extend certain steel and aluminum remissions through 2028.','Le Canada a annoncé une entente maintenant l’accès préférentiel pour le tourteau de canola, les pois, le homard et le crabe jusqu’à la fin de 2028. Il a aussi annoncé la prolongation de certaines remises sur l’acier et l’aluminium jusqu’à la fin de 2028.','加拿大宣布达成协议，将菜籽粕、豌豆、龙虾和蟹的优惠准入延长至2028年底。加拿大还宣布将部分钢铝附加税减免延长至2028年底。'),
   S('Prairie crop exporters and coastal seafood producers gain a longer planning window. Track shipments and producer prices separately to see whether the opportunity is realized.','Les exportateurs de cultures des Prairies et les producteurs côtiers de fruits de mer disposent d’un horizon de planification plus long. Suivez séparément les expéditions et les prix à la production pour voir si le débouché se concrétise.','草原省份农产品出口商与沿海海产生产商拥有更长的规划窗口。应分别跟踪出货量和生产者价格，判断机会是否转化为成果。'),
   S('The announcement concerns specified measures. It does not extend the canola-seed tariff rate or establish new sales, jobs or customs implementation of the extension.','L’annonce vise des mesures précises. Elle ne prolonge pas le taux applicable aux graines de canola et n’établit ni ventes, ni emplois, ni mise en œuvre douanière de la prolongation.','该公告仅涉及指定措施，未延长油菜籽适用税率，也不能证明新增销售、就业或延期措施已经海关执行。'),
   [source('Global Affairs Canada',relief)],{
    through:'2028-12-31',originalExpiryDate:'2026-12-31',announcementDate:'2026-11-04',originalStatus:'Extension announced; customs implementation to verify',regions:['AB','SK','MB','BC','NB','NS','PE','NL','QC'],
    followUp:S(
     'Confirm customs implementation, then compare monthly shipment volumes for the covered products with the same months a year earlier.',
     'Confirmer la mise en œuvre douanière, puis comparer les volumes mensuels expédiés des produits visés avec les mêmes mois de l’année précédente.',
     '确认海关实施情况，再将适用产品的月度出货量与上年同月比较。')
   }),
  record('canada-september-merchandise','2026-11-04','statistics','Canada',['agreements'],
   S('September 2026: Canadian goods trade with the U.S. and China','Septembre 2026 : commerce canadien de biens avec les États-Unis et la Chine','2026年9月加拿大与美国及中国的货物贸易'),
   S('Canadian merchandise exports reached C$55.170 billion to the U.S. and C$4.448 billion to China, up 20.4% and 67.3% respectively from September 2025. Imports were C$42.837 billion from the U.S. and C$5.916 billion from China.','Les exportations canadiennes de marchandises ont atteint 55,170 G$ CA vers les États-Unis et 4,448 G$ CA vers la Chine, en hausse respective de 20,4 % et de 67,3 % par rapport à septembre 2025. Les importations ont atteint 42,837 G$ CA des États-Unis et 5,916 G$ CA de Chine.','加拿大对美货物出口为551.70亿加元、对华为44.48亿加元，较2025年9月分别增长20.4%和67.3%。自美国进口428.37亿加元，自中国进口59.16亿加元。'),
   S('China grew faster in percentage terms, while the U.S. remained the much larger destination by value. A brief on diversification should report both scale and growth.','La Chine a progressé plus rapidement en pourcentage, tandis que les États-Unis demeuraient un débouché beaucoup plus important en valeur. Une note sur la diversification devrait présenter les deux dimensions.','对华出口增速较高，但按金额计美国仍是远大于中国的出口市场。多元化政策简报应同时报告规模和增速。'),
   S('September only; seasonally adjusted balance-of-payments data in current Canadian dollars. Do not mix with provincial customs data or January–August totals. This release does not establish causation.','Septembre seulement; données désaisonnalisées sur la base de la balance des paiements, en dollars canadiens courants. Ne pas mélanger avec les données douanières provinciales ou les cumuls de janvier à août. La publication n’établit pas de causalité.','仅为9月，按国际收支口径经季节调整，以当期加元计。不可与省级海关数据或1至8月累计值混用；该发布不证明因果关系。'),
   [source('Statistics Canada','https://www150.statcan.gc.ca/n1/daily-quotidien/261104/t001a-eng.htm')],{
    period:'2026-09',
    watchDates:[{
     date:'2026-12-08',
     title:S('October Canadian merchandise trade', 'Commerce canadien de marchandises en octobre', '加拿大10月货物贸易'),
     detail:S(
      'Compare October exports to the U.S. and China with the same month a year earlier and check revisions to September.',
      'Comparer les exportations d’octobre vers les États-Unis et la Chine avec celles du même mois de l’année précédente et vérifier les révisions de septembre.',
      '比较10月对美国和中国的出口与上年同月，并查看9月数据的修订。'),
     source:source('Statistics Canada','https://www150.statcan.gc.ca/n1/daily-quotidien/261104/dq261104a-eng.htm')
    }]
   }),
  record('canada-september-energy','2026-11-04','statistics','Canada',['energy'],
   S('September energy export growth and the price effect','Exportations d’énergie en septembre et effet des prix','9月能源出口增长与价格效应'),
   S('Canadian energy product export values rose 8.2% from August to September; crude oil and bitumen rose 10.2%, driven by higher prices. Energy exports fell 5.0% over the third quarter.','La valeur des exportations canadiennes de produits énergétiques a augmenté de 8,2 % entre août et septembre; celle du pétrole brut et du bitume a progressé de 10,2 %, sous l’effet des prix. Les exportations d’énergie ont reculé de 5,0 % au troisième trimestre.','8月至9月加拿大能源产品出口额增长8.2%；原油和沥青出口额受价格上涨推动增长10.2%。第三季度能源出口额下降5.0%。'),
   S('Monthly prices can lift receipts for producers without a matching rise in volumes. Quarterly results offer a check on the monthly headline.','Les prix mensuels peuvent accroître les recettes sans hausse équivalente des volumes. Les résultats trimestriels permettent de nuancer le bilan mensuel.','月度价格上涨可提高生产商收入，而出口量未必同步增加。季度结果有助于校验月度表现。'),
   S('All destinations; nominal values. The release does not measure a bilateral agreement’s effect or provincial employment.','Toutes destinations; valeurs nominales. La publication ne mesure pas l’effet d’un accord bilatéral ni l’emploi provincial.','覆盖所有目的地，为名义金额；该发布未衡量双边协议效应或省级就业。'),
   [source('Statistics Canada','https://www150.statcan.gc.ca/n1/daily-quotidien/261104/dq261104a-eng.htm')],{period:'2026-09'}),
  record('us-china-september-goods','2026-11-04','statistics',pacific,['agreements'],
   S('September 2026: U.S. goods trade with China','Septembre 2026 : commerce américain de biens avec la Chine','2026年9月美国与中国的货物贸易'),
   S('The U.S. Census Bureau reported US$9.614 billion in goods exports to China and US$31.485 billion in imports from China in September, compared with US$8.731 billion and US$27.134 billion in August.','Le Census Bureau a déclaré 9,614 G$ US d’exportations de biens vers la Chine et 31,485 G$ US d’importations de Chine en septembre, contre 8,731 G$ US et 27,134 G$ US en août.','美国人口普查局报告，9月对华货物出口96.14亿美元、自华进口314.85亿美元；8月分别为87.31亿和271.34亿美元。'),
   S('Use the monthly flows as a baseline for assessing whether trade patterns subsequently shift. Compare products before inferring a change in demand for Canadian suppliers.','Utilisez ces flux mensuels comme point de référence pour évaluer l’évolution ultérieure du commerce. Comparez les produits avant d’inférer un changement de demande pour les fournisseurs canadiens.','可将月度贸易流作为评估后续变化的基准。推断加拿大供应商面临的需求变化前，应比较具体产品。'),
   S('Nominal U.S. dollars, not seasonally adjusted; rounded to three decimals. September includes trade before the late-month framework and does not measure its impact.','Dollars américains courants, non désaisonnalisés; valeurs arrondies à trois décimales. Septembre inclut les échanges antérieurs au cadre de fin de mois et ne mesure pas son effet.','以当期美元计、未经季节调整，四舍五入至三位小数。9月包括月底框架公布前的贸易，不能衡量框架影响。'),
   [source('U.S. Census Bureau','https://www.census.gov/foreign-trade/balance/c5700.html'),source('U.S. Bureau of Economic Analysis','https://www.bea.gov/news/2026/us-international-trade-goods-and-services-september-2026')],{period:'2026-09'}),
  record('canada-china-energy-dialogue','2026-11-03','meeting',canada,['energy','investment','agreements'],
   S('First Canada–China ministerial energy dialogue','Premier dialogue ministériel Canada–Chine sur l’énergie','首次加中部长级能源对话'),
   S('Ministers met under the renewed partnership and identified conventional and renewable energy, civil nuclear energy and uranium as areas for further exchange.','Les ministres se sont réunis dans le cadre du partenariat renouvelé et ont retenu l’énergie conventionnelle et renouvelable, le nucléaire civil et l’uranium pour approfondir les échanges.','双方部长在新伙伴关系框架下会晤，确定将进一步交流常规及可再生能源、民用核能和铀资源。'),
   S('Canadian energy producers and provinces can track whether the dialogue leads to contracts, capital spending or new export destinations.','Les producteurs d’énergie et les provinces peuvent suivre les contrats, les investissements réalisés ou les nouveaux marchés qui pourraient découler du dialogue.','加拿大能源生产商和各省可跟踪对话是否带来合同、资本支出或新的出口目的地。'),
   S('A meeting and stated areas of cooperation are not evidence of new contracts, approvals or completed projects.','Une réunion et des domaines de coopération annoncés ne prouvent ni de nouveaux contrats, ni des approbations, ni des projets achevés.','会议及公布的合作领域不能证明已有新合同、审批或完工项目。'),
   [source('Natural Resources Canada','https://www.canada.ca/en/natural-resources-canada/news/2026/11/joint-readout-of-the-first-canada-china-ministerial-dialogue-on-energy.html')]),
  record('canada-china-investment-working-group','2026-09-28','meeting',canada,['investment','agreements'],
   S('First Canada–China investment working group meeting','Première réunion du groupe de travail Canada–Chine sur l’investissement','加中投资工作组首次会议'),
   S('China’s Ministry of Commerce reported that Canadian and Chinese officials met in Ottawa to discuss investment policy and two-way investment.','Le ministère chinois du Commerce a indiqué que les responsables canadiens et chinois se sont rencontrés à Ottawa pour discuter de la politique d’investissement et des investissements bilatéraux.','中国商务部称，加中官员在渥太华讨论了投资政策与双向投资。'),
   S('The group provides a place to raise barriers. Use project announcements, approvals and actual spending as separate tests for Canadian benefits.','Le groupe offre un cadre pour soulever les obstacles. Évaluez séparément les annonces de projets, les approbations et les dépenses réalisées pour juger des retombées canadiennes.','工作组为讨论投资壁垒提供渠道。应分开审视项目公告、审批与实际支出，判断加拿大收益。'),
   S('This is the Chinese government’s account of a meeting; it does not show a change to Canadian screening law or a completed investment.','Ce compte rendu du gouvernement chinois ne démontre ni une modification du régime canadien d’examen ni un investissement réalisé.','这是中国政府的会议纪要，不能证明加拿大投资审查法有变或投资已完成。'),
   [source('China Ministry of Commerce','https://english.mofcom.gov.cn/News/SignificantNews/art/2026/art_149a7dde819c4192be07d226cff098fb.html')]),
  record('us-china-board-framework','2026-09-27','recommendation',pacific,['agriculture','technology','agreements'],
   S('U.S.–China Board of Trade: 30-for-30 recommendations','Conseil du commerce États-Unis–Chine : recommandations « 30 pour 30 »','美中贸易委员会：“30对30”建议'),
   S('U.S. and Chinese officials published a framework and lists for potential reciprocal tariff reductions on about US$30 billion of products in each direction, valued using 2024 trade.','Les responsables américains et chinois ont publié un cadre et des listes de produits pour des réductions tarifaires réciproques potentielles d’environ 30 G$ US dans chaque sens, selon le commerce de 2024.','美中官员公布了双向降税框架和产品清单，按2024年贸易额计算，双方各涉及约300亿美元。'),
   S('Review product overlap with Canadian exports to see where U.S. suppliers could compete more directly in China, and where Canadian input suppliers could face changes in U.S. demand.','Vérifiez le chevauchement avec les exportations canadiennes pour repérer où les fournisseurs américains pourraient être plus compétitifs en Chine et où la demande américaine d’intrants canadiens pourrait évoluer.','对照加拿大出口产品，判断美国供应商在哪些中国市场可能形成更直接的竞争，以及美国对加拿大中间投入品的需求可能在哪里变化。'),
   S('The US$30 billion figure describes reference trade, not tariff savings or new purchases. Check implementing measures and product codes before assuming preferences apply.','Les 30 G$ US représentent une valeur commerciale de référence, pas des économies de droits ni de nouveaux achats. Vérifiez les mesures d’application et les codes des produits avant de conclure à l’admissibilité.','300亿美元是参考贸易额，并非关税节省额或新增采购额。须核对实施措施与产品编码，才能判断优惠是否适用。'),
   [source('U.S. Trade Representative','https://www.ustr.gov/about/policy-offices/press-office/press-releases/2026/september/ambassador-greer-issues-statement-announcement-recommendations-us-china-board-trade'),source('China Ministry of Commerce','https://english.mofcom.gov.cn/News/SignificantNews/art/2026/art_4563e1bf2d9a45d38a4663496815d2e0.html')]),
  record('piie-tariff-series','2026-08-22','analysis',pacific,['agreements','technology','agriculture'],
   S('PIIE benchmark: average U.S.–China tariffs','Repère du PIIE : droits moyens États-Unis–Chine','PIIE基准：美中平均关税'),
   S('The Peterson Institute’s series estimated average U.S. tariffs on Chinese goods at 35.2% and China’s on U.S. goods at 31.9% on August 22, 2026.','La série du Peterson Institute estimait les droits moyens américains sur les biens chinois à 35,2 % et les droits chinois sur les biens américains à 31,9 % le 22 août 2026.','彼得森国际经济研究所估计，截至2026年8月22日，美国对中国商品的平均关税为35.2%，中国对美国商品为31.9%。'),
   S('The estimates give analysts a benchmark before the September framework and help frame questions about trade diversion.','Ces estimations offrent un repère avant le cadre de septembre et aident à formuler des questions sur le détournement des échanges.','这些估算为9月框架前的形势提供基准，有助于研究贸易转移。'),
   S('Independent aggregate estimates for that date; use official tariff schedules for any specific product or later date.','Estimations agrégées indépendantes pour cette date; utilisez les tarifs officiels pour un produit précis ou une date ultérieure.','这是该日的独立汇总估算；查询具体产品或之后的日期应查阅官方税则。'),
   [source('Peterson Institute for International Economics','https://www.piie.com/research/piie-charts/2019/us-china-trade-war-tariffs-date-chart')]),
  record('cusma-joint-review-meeting','2026-07-01','meeting',north,['agreements','vehicles','agriculture'],
   S('CUSMA joint review meeting','Réunion d’examen conjoint de l’ACEUM','加美墨协定联合审议会议'),
   S('Ministers met at the CUSMA Free Trade Commission for the agreement’s scheduled joint review.','Les ministres se sont réunis à la Commission du libre-échange pour l’examen conjoint prévu par l’ACEUM.','各国部长在加美墨协定自由贸易委员会举行协定规定的联合审议。'),
   S('Exporters need to track review outcomes because origin and access rules support North American supply chains.','Les exportateurs doivent suivre les résultats de l’examen, puisque les règles d’origine et d’accès soutiennent les chaînes d’approvisionnement nord-américaines.','原产地与市场准入规则关系北美供应链，出口商需要关注审议结果。'),
   S('This record establishes the meeting; it does not establish an amendment or the review’s final outcome.','Cette fiche confirme la réunion; elle n’établit ni amendement ni résultat final de l’examen.','该记录证实会议召开，并不证明协定修改或最终审议结果。'),
   [source('Global Affairs Canada','https://www.canada.ca/en/global-affairs/news/2026/07/statement-by-minister-leblanc-following-trilateral-cusma-joint-review-meeting.html')]),
  record('canada-china-financial-group','2026-04-03','meeting',canada,['finance','agreements'],
   S('Canada–China Financial Working Group launch','Lancement du groupe de travail financier Canada–Chine','加中金融工作组启动'),
   S('Canadian and Chinese authorities held the first working group meeting and convened a roundtable with financial institutions.','Les autorités canadiennes et chinoises ont tenu la première réunion du groupe et organisé une table ronde avec des institutions financières.','加中主管部门举行首次工作组会议，并与金融机构开展圆桌讨论。'),
   S('Track whether regulators turn dialogue into specific licensing or market-access decisions affecting Canadian financial firms.','Suivez les décisions précises en matière de permis ou d’accès au marché qui pourraient découler du dialogue pour les institutions canadiennes.','关注监管对话是否转化为影响加拿大金融企业的具体牌照或市场准入决定。'),
   S('A working group does not confer a licence, establish sales or measure Canadian financial-sector employment.','Un groupe de travail ne délivre pas de permis et ne démontre ni ventes ni emplois dans le secteur financier canadien.','工作组不授予牌照，也不能证明销售额或加拿大金融业就业变化。'),
   [source('Finance Canada','https://www.canada.ca/en/department-finance/programs/financial-sector-policy/joint-statement-on-launch-canada-china-financial-working-group.html')]),
  record('canada-china-access-march','2026-03-01','policy',canada,['vehicles','agriculture','agreements'],
   S('Canada–China EV quota and agricultural measures take effect','Entrée en vigueur du contingent de VE et des mesures agricoles Canada–Chine','加中电动车配额和农业措施生效'),
   S('Canada implemented a 49,000-vehicle initial annual quota at the 6.1% rate for eligible China-origin EVs. China lowered the combined canola-seed tariff to 14.9% and suspended selected additional agri-food tariffs.','Le Canada a instauré un contingent annuel initial de 49 000 VE admissibles originaires de Chine au taux de 6,1 %. La Chine a ramené le droit combiné sur les graines de canola à 14,9 % et suspendu certains droits agroalimentaires additionnels.','加拿大对符合条件的中国原产电动车实施初始年度配额49,000辆，税率为6.1%。中国将加拿大油菜籽综合税率降至14.9%，并暂停部分农食产品附加关税。'),
   S('The measures change access for growers, seafood exporters and EV importers. Track processed products and Canadian manufacturing separately.','Les mesures modifient l’accès pour les producteurs, les exportateurs de fruits de mer et les importateurs de VE. Suivez séparément les produits transformés et la fabrication canadienne.','这些措施改变种植户、海产出口商及电动车进口商的市场准入。应分别跟踪加工产品及加拿大制造业。'),
   S('These are initial measures as of March 1. Quota size is not vehicle arrivals or Canadian production; check current product rules and the November extension record.','Il s’agit des mesures initiales au 1er mars. Le contingent ne mesure ni les arrivées ni la production canadienne; vérifiez les règles en vigueur et la prolongation de novembre.','这是3月1日的初始措施。配额不是实际进口量或加拿大产量；请核对最新产品规则及11月的延期记录。'),
   [source('Global Affairs Canada','https://www.canada.ca/en/global-affairs/news/2026/03/canada-secures-renewed-market-access-with-china-to-boost-exports-and-strengthen-economic-collaboration.html'),source('China Ministry of Commerce','https://english.mofcom.gov.cn/News/PressConference/art/2026/art_87a9606dc3b1480fb39cb3c5b77c3b81.html')]),
  record('canada-china-energy-mou','2026-01-16','MOU',canada,['energy','investment','agreements'],
   S('Canada–China energy cooperation MOU','Protocole d’entente Canada–Chine sur l’énergie','加中能源合作谅解备忘录'),
   S('The leaders’ joint statement lists an energy cooperation MOU signed by Natural Resources Canada and China’s National Energy Administration.','La déclaration conjointe des dirigeants recense un protocole de coopération énergétique signé par Ressources naturelles Canada et l’Administration nationale de l’énergie de Chine.','领导人联合声明列明，加拿大自然资源部与中国国家能源局签署能源合作谅解备忘录。'),
   S('It provides a way to follow diversification discussions alongside Canada’s existing U.S. energy trade and Pacific export capacity.','Il permet de suivre les discussions sur la diversification en parallèle du commerce énergétique avec les États-Unis et des capacités d’exportation du Pacifique.','这为结合加拿大现有对美能源贸易和太平洋出口能力观察多元化谈判提供线索。'),
   S('The statement verifies signature. It does not establish project approvals, new export volumes or capital spending.','La déclaration confirme la signature. Elle n’établit ni approbation de projet, ni nouveaux volumes, ni dépenses d’investissement.','声明证实签署，不证明项目获批、新增出口量或资本支出。'),
   [source('Prime Minister of Canada',pm)]),
  record('canada-china-food-safety-mou','2026-01-16','MOU',canada,['agriculture','agreements'],
   S('Canada–China food safety and animal and plant health MOU','Protocole Canada–Chine sur la salubrité des aliments et la santé animale et végétale','加中食品安全与动植物卫生谅解备忘录'),
   S('Canadian and Chinese food inspection authorities signed a cooperation MOU on food safety and animal and plant health.','Les autorités canadiennes et chinoises d’inspection des aliments ont signé un protocole de coopération sur la salubrité des aliments et la santé animale et végétale.','加中食品检验主管部门签署了关于食品安全及动植物卫生合作的谅解备忘录。'),
   S('Agricultural exporters can track whether cooperation resolves certification and inspection barriers for specific products.','Les exportateurs agricoles peuvent vérifier si la coopération réduit les obstacles de certification et d’inspection pour des produits précis.','农业出口商可跟踪合作能否解决具体产品的认证及检验障碍。'),
   S('Signature alone does not establish eligibility for a specific facility or shipment. Check current requirements with the relevant authority.','La signature seule ne rend pas admissible un établissement ou un envoi. Vérifiez les exigences auprès de l’autorité compétente.','签署本身不证明特定企业或货物符合准入条件；请向主管机构核查现行要求。'),
   [source('Prime Minister of Canada',pm)]),
  record('canada-china-crime-mou','2026-01-16','MOU',canada,['security','technology','agreements'],
   S('RCMP–China public security cooperation MOU','Protocole de coopération entre la GRC et la sécurité publique chinoise','加拿大皇家骑警与中国公安部合作谅解备忘录'),
   S('The leaders’ joint statement lists a signed RCMP–China Ministry of Public Security MOU on combating crime and sets out cooperation on transnational crime and illegal synthetic drugs.','La déclaration conjointe recense un protocole signé par la GRC et le ministère chinois de la Sécurité publique sur la lutte contre la criminalité, dont la criminalité transnationale et les drogues de synthèse illicites.','领导人联合声明列明加拿大皇家骑警与中国公安部签署打击犯罪谅解备忘录，并提出就跨国犯罪和非法合成毒品开展合作。'),
   S('Compare this channel with Canada–U.S. cooperation on opioids to identify what each relationship contributes to enforcement.','Comparez ce canal à la coopération Canada–États-Unis sur les opioïdes pour cerner l’apport de chaque relation à l’application de la loi.','与加美阿片类药物合作渠道比较，判断每种关系在执法中的作用。'),
   S('The MOU does not demonstrate seizures, prosecutions, reduced trafficking or lower overdose deaths.','Le protocole ne démontre ni saisies, ni poursuites, ni réduction du trafic ou des décès par surdose.','该备忘录不能证明查获、起诉、贩运减少或药物过量死亡下降。'),
   [source('Prime Minister of Canada',pm)]),
  record('canada-china-wood-mou','2026-01-16','MOU',canada,['investment','agreements'],
   S('Modern wood construction MOU with British Columbia','Protocole sur la construction moderne en bois avec la Colombie-Britannique','涉及不列颠哥伦比亚省的现代木结构建筑谅解备忘录'),
   S('Canada, British Columbia and China signed a cooperation MOU on modern wood construction, with technical exchange identified in the trade roadmap.','Le Canada, la Colombie-Britannique et la Chine ont signé un protocole sur la construction moderne en bois, et la feuille de route commerciale prévoit des échanges techniques.','加拿大、不列颠哥伦比亚省和中国签署现代木结构建筑合作谅解备忘录，贸易路线图提到技术交流。'),
   S('British Columbia’s forest products sector can watch for standards cooperation and new demand for value-added wood products.','Le secteur forestier de la Colombie-Britannique peut suivre la coopération sur les normes et les nouveaux débouchés pour les produits du bois à valeur ajoutée.','不列颠哥伦比亚省林产品行业可关注标准合作及高附加值木产品的新需求。'),
   S('The agreement does not establish new market-access rights, wood export sales or employment.','Le protocole n’établit ni nouveaux droits d’accès au marché, ni ventes à l’exportation, ni emplois.','该备忘录不能证明新的市场准入权、木材出口销售或就业。'),
   [source('Prime Minister of Canada',pm),source('Prime Minister of Canada','https://www.pm.gc.ca/en/news/statements/2026/01/16/canada-china-economic-and-trade-cooperation-roadmap')],{regions:['BC']}),
  record('indo-pacific-strategy','2022-11-27','policy',canada,['security','investment','agreements'],
   S('Canada launches its Indo-Pacific Strategy','Le Canada lance sa Stratégie pour l’Indo-Pacifique','加拿大启动印太战略'),
   S('Canada published a regional strategy covering economic engagement, diversification and security.','Le Canada a publié une stratégie régionale couvrant l’engagement économique, la diversification et la sécurité.','加拿大发布涵盖经济参与、多元化与安全的区域战略。'),
   S('It provides a baseline for comparing later China engagement with Canada’s broader regional partnerships and security objectives.','Elle offre un point de référence pour comparer les échanges ultérieurs avec la Chine aux partenariats régionaux et aux objectifs de sécurité du Canada.','它为比较后续对华接触与加拿大更广泛的区域伙伴关系及安全目标提供基准。'),
   S('A regional strategy establishes direction; individual measures require their own implementation and results evidence.','Une stratégie régionale fixe une orientation; chaque mesure exige ses propres preuves de mise en œuvre et de résultats.','区域战略确定方向；每项措施都需要独立的实施与成效证据。'),
   [source('Global Affairs Canada','https://www.canada.ca/en/global-affairs/news/2022/11/canada-launches-indo-pacific-strategy-to-support-long-term-growth-prosperity-and-security-for-canadians.html')]),
  record('cusma-entry','2020-07-01','policy',north,['agreements','vehicles','agriculture','technology'],
   S('CUSMA enters into force','Entrée en vigueur de l’ACEUM','加美墨协定生效'),
   S('CUSMA entered into force on July 1, 2020.','L’ACEUM est entré en vigueur le 1er juillet 2020.','加美墨协定于2020年7月1日生效。'),
   S('This is the baseline for comparing North American trade rules with subsequent restrictions, reviews and China-facing policies.','C’est le point de départ pour comparer les règles commerciales nord-américaines aux restrictions et examens ultérieurs et aux politiques concernant la Chine.','这是将北美贸易规则与后续限制、审议和对华政策进行比较的基准。'),
   S('The agreement is trilateral. A Canada–U.S. comparison still needs to account for Mexico and product-specific eligibility when relevant.','L’accord est trilatéral. Une comparaison Canada–États-Unis doit tenir compte du Mexique et de l’admissibilité par produit lorsqu’ils sont pertinents.','该协定为三边协定。加美比较仍须在相关情形下考虑墨西哥及具体产品的资格。'),
   [source('Global Affairs Canada','https://www.canada.ca/en/global-affairs/news/2026/04/minister-leblanc-chairs-first-meeting-of-the-new-advisory-committee-on-canadaus-economic-relations.html')]),
  record('canada-us-critical-minerals','2020-01-09','policy',north,['energy','vehicles','investment'],
   S('Canada–U.S. critical minerals action plan','Plan d’action Canada–États-Unis sur les minéraux critiques','加美关键矿产行动计划'),
   S('Canada and the United States finalized a joint action plan for critical minerals cooperation.','Le Canada et les États-Unis ont finalisé un plan d’action conjoint de coopération sur les minéraux critiques.','加拿大与美国敲定关键矿产合作联合行动计划。'),
   S('It provides a baseline for evaluating how North American battery and industrial supply chains draw on Canadian minerals.','Il offre un point de référence pour évaluer comment les chaînes nord-américaines des batteries et de l’industrie utilisent les minéraux canadiens.','它为评估北美电池及工业供应链如何使用加拿大矿产提供基准。'),
   S('The plan is not a measure of subsequent investment, processing output or jobs.','Le plan ne mesure ni les investissements ultérieurs, ni la production transformée, ni l’emploi.','该计划并不衡量后续投资、加工产量或就业。'),
   [source('Natural Resources Canada','https://www.canada.ca/en/natural-resources-canada/news/2020/01/canada-and-us-finalize-joint-action-plan-on-critical-minerals-collaboration.html')]),
  record('section-301-start','2018-07-06','policy',pacific,['agreements','technology'],
   S('First U.S. Section 301 tariffs on covered Chinese goods','Premiers droits américains de la section 301 sur les biens chinois visés','美国首次对涵盖的中国商品征收301关税'),
   S('The first U.S. tranche imposed an additional 25% duty on covered Chinese products from July 6, 2018.','La première tranche américaine a imposé un droit additionnel de 25 % aux produits chinois visés à compter du 6 juillet 2018.','美国自2018年7月6日起对首批涵盖的中国商品加征25%关税。'),
   S('The start of the tariff escalation gives Canada a historical benchmark for tracking sourcing shifts and third-country effects.','Le début de l’escalade tarifaire fournit au Canada un repère pour suivre les changements d’approvisionnement et les effets sur les pays tiers.','关税升级起点为加拿大跟踪采购转移与第三国影响提供历史基准。'),
   S('This is the initial tranche, not today’s tariff rate or a measured Canadian trade effect.','Il s’agit de la première tranche, et non du taux actuel ou d’un effet mesuré sur le commerce canadien.','这是首批措施，并非当前税率或已衡量的加拿大贸易效应。'),
   [source('U.S. Trade Representative','https://www.ustr.gov/issue-areas/enforcement/dispute-settlement-proceedings/wto-dispute-settlement/pending-wto-disputes/tariff-measures-certain-goods-china')])
 ];

 // Current primary-source records: reviewed 22 November 2026.
 const currentRecords=[
  {
    "id": "cc-finance-mou-november-2026",
    "date": "2026-11-09",
    "kind": "MOU",
    "relationship": "Canada-China",
    "topics": [
      "finance",
      "agreements"
    ],
    "title": [
      "Canada–China finance MOU and regulatory dialogue",
      "Protocole financier Canada–Chine et dialogue réglementaire",
      "加中金融谅解备忘录与监管对话"
    ],
    "changed": [
      "At the November 8–9 Vancouver dialogue, authorities signed a finance-ministry cooperation MOU, a financial-supervision dialogue agreement and financial working-group terms of reference.",
      "Au dialogue de Vancouver des 8 et 9 novembre, les autorités ont signé un protocole de coopération des ministères des Finances, un accord de dialogue de supervision et le mandat d’un groupe financier.",
      "在11月8日至9日的温哥华对话中，双方主管部门签署财政部门合作谅解备忘录、金融监管对话合作协议及金融工作组职权范围。"
    ],
    "canada": [
      "Canadian financial firms should watch for specific service approvals and practical regulatory access.",
      "Les entreprises financières canadiennes peuvent surveiller les autorisations de services et l’accès réglementaire concret.",
      "加拿大金融企业应关注具体服务批准与实际监管准入。"
    ],
    "limit": [
      "Signature establishes a cooperation mechanism; it does not establish new licences, Canadian services sales or completed investment.",
      "La signature crée un mécanisme de coopération; elle ne prouve ni nouveaux permis, ni ventes de services, ni investissements achevés.",
      "签署确立合作机制，不能证明已获新牌照、加拿大服务销售增加或投资完成。"
    ],
    "sources": [
      {
        "publisher": "Department of Finance Canada",
        "url": "https://www.canada.ca/en/department-finance/news/2026/11/joint-factsheet-second-canadachina-economic-and-financial-strategic-dialogue.html",
        "publicationDate": "2026-11-09"
      }
    ],
    "reviewedAt": "2026-11-22",
    "status": "Signature reported",
    "followUp": [
      "Obtain the MOU and working-group outputs; verify licensing decisions and actual Canadian transactions.",
      "Obtenir le protocole et les résultats des groupes; vérifier les décisions de permis et les opérations canadiennes réelles.",
      "获取备忘录及工作组成果；核实牌照决定与实际加拿大交易。"
    ]
  },
  {
    "id": "cc-ceo-education-mous-november-2026",
    "date": "2026-11-17",
    "kind": "MOU",
    "relationship": "Canada-China",
    "topics": [
      "investment",
      "finance",
      "agreements"
    ],
    "title": [
      "New Canada–China business and university MOUs",
      "Nouveaux protocoles Canada–Chine pour les entreprises et les universités",
      "加中新企业及大学谅解备忘录"
    ],
    "changed": [
      "The Prime Minister’s release reports a CEO Roundtable MOU led by the Canada-China Business Council and Bank of China, and a uOttawa–SISU dual-degree MOU.",
      "Le communiqué du premier ministre présente un protocole de table ronde des dirigeants, pilotée par le Conseil d’affaires Canada-Chine et la Banque de Chine, et un protocole de double diplôme Ottawa–SISU.",
      "总理新闻稿报告由加中贸易理事会和中国银行牵头的首席执行官圆桌会议备忘录，以及渥太华大学与上海外国语大学的双学位备忘录。"
    ],
    "canada": [
      "Track whether business contacts become Canadian supplier contracts and whether the academic program actually opens.",
      "Vérifier si les échanges d’affaires deviennent des contrats pour des fournisseurs canadiens et si le programme universitaire ouvre.",
      "跟踪企业接触是否转化为加拿大供应商合同，以及学术项目是否实际开办。"
    ],
    "limit": [
      "These are business and university arrangements, not a new bilateral free-trade agreement or proof of investment spending.",
      "Ces ententes d’affaires et universitaires ne constituent ni un nouvel accord de libre-échange, ni une preuve de dépenses d’investissement.",
      "这些是商业与大学安排，不是新的双边自由贸易协定，也不能证明投资支出已经发生。"
    ],
    "sources": [
      {
        "publisher": "Prime Minister of Canada",
        "url": "https://www.pm.gc.ca/en/news/news-releases/2026/11/17/prime-minister-carney-advances-canadas-strategic-partnership-china",
        "publicationDate": "2026-11-17"
      }
    ],
    "reviewedAt": "2026-11-22",
    "regions": [
      "ON"
    ],
    "status": "MOUs reported",
    "followUp": [
      "Verify the signed texts, first roundtable outputs, awarded Canadian contracts and program approvals.",
      "Vérifier les textes signés, les premiers résultats de la table ronde, les contrats canadiens attribués et les autorisations des programmes.",
      "核实已签署文本、首轮圆桌会议成果、已授予的加拿大合同及项目批准。"
    ]
  },
  {
    "id": "cc-expanded-tariff-arrangement-november-2026",
    "date": "2026-11-17",
    "kind": "extension",
    "relationship": "Canada-China",
    "topics": [
      "agriculture",
      "investment",
      "agreements"
    ],
    "title": [
      "Expanded China tariff relief: next implementation gate is January 2027",
      "Allégement tarifaire chinois élargi : prochaine étape en janvier 2027",
      "扩大对华关税减免：下一实施节点为2027年1月"
    ],
    "changed": [
      "Canada announced additional relief for covered pork and seafood and longer steel/aluminum remissions. The updated backgrounder specifies removal of China’s additional 25% tariffs on listed products from January 1, 2027 through December 31, 2028.",
      "Le Canada a annoncé un allégement pour certains produits du porc et de la mer et la prolongation des remises sur l’acier et l’aluminium. Le document précise le retrait des droits chinois additionnels de 25 % sur les produits visés du 1er janvier 2027 au 31 décembre 2028.",
      "加拿大宣布对涵盖的猪肉和海产品增加减免，并延长钢铝关税豁免。更新的背景资料规定，自2027年1月1日至2028年12月31日，取消中国对清单产品加征的25%关税。"
    ],
    "canada": [
      "Prairie producers and Atlantic and Pacific seafood exporters have potential access gains; downstream manufacturers need the exact remission schedules.",
      "Les producteurs des Prairies et les exportateurs de produits de la mer des côtes pourraient obtenir un meilleur accès; les fabricants ont besoin des listes précises de remise.",
      "草原省份生产者及大西洋、太平洋沿岸海产品出口商可能获得更多准入；下游制造商需要核对具体豁免清单。"
    ],
    "limit": [
      "Historic trade values describe covered products, not new sales. The future relief and its Canadian employment effects are not established as realized outcomes.",
      "Les valeurs historiques décrivent les produits visés, pas de nouvelles ventes. L’allégement futur et ses effets sur l’emploi ne sont pas des résultats réalisés.",
      "历史贸易额描述的是涵盖产品，而不是新增销售。未来减免及其加拿大就业影响尚不能视为已实现成果。"
    ],
    "sources": [
      {
        "publisher": "Prime Minister of Canada",
        "url": "https://www.pm.gc.ca/en/news/news-releases/2026/11/17/prime-minister-carney-advances-canadas-strategic-partnership-china",
        "publicationDate": "2026-11-17"
      },
      {
        "publisher": "Global Affairs Canada",
        "url": "https://www.international.gc.ca/country_news-pays_nouvelles/2026-11-16-china-chine.aspx?lang=eng",
        "modifiedDate": "2026-11-20"
      }
    ],
    "reviewedAt": "2026-11-22",
    "regions": [
      "AB",
      "SK",
      "MB",
      "BC",
      "NB",
      "NS",
      "PE",
      "NL",
      "QC"
    ],
    "caseStudy": {
      route:'pork-seafood-brief',
      reviewedAt:'2026-12-01',
      title:S('What should Canadian trade officials verify before China’s January 1 tariff change?','Que doivent vérifier les responsables canadiens du commerce avant le changement tarifaire chinois du 1er janvier?','在中国1月1日调整关税之前，加拿大贸易官员应核实什么？'),
      sections:[
        {
          heading:S('What changes','Ce qui change','政策变化'),
          body:S('On November 17, Canada and China announced that China would suspend its additional 25% tariff from January 1, 2027 through December 31, 2028 on most Canadian frozen pork cuts and selected seafood. The seafood list covers Greenland halibut, sea cucumber, certain molluscs such as geoduck, and certain frozen cold-water shrimp and prawns, including Pacific spot prawns. The announcement does not identify each eligible pork cut.',
            'Le 17 novembre, le Canada et la Chine ont annoncé que la Chine suspendrait son droit additionnel de 25 % du 1er janvier 2027 au 31 décembre 2028 sur la plupart des coupes de porc canadien congelé et certains produits de la mer. Sont visés le flétan du Groenland, le concombre de mer, certains mollusques comme la panope et certaines crevettes d’eau froide congelées, dont la crevette tachetée du Pacifique. L’annonce ne précise pas toutes les coupes de porc admissibles.',
            '11月17日，加中双方宣布，中国将于2027年1月1日至2028年12月31日暂停对加拿大大部分冷冻分割猪肉和特定水产品加征25%的关税。水产品包括格陵兰比目鱼、海参、象拔蚌等部分软体动物，以及包括太平洋斑点虾在内的部分冷冻冷水虾。公告没有逐项列出符合条件的猪肉部位。'),
          citations:['Prime Minister of Canada','Global Affairs Canada','China’s Ministry of Commerce']
        },
        {
          heading:S('Who is affected','Qui est concerné','涉及哪些出口商'),
          body:S('Include Quebec pork processors in outreach. Quebec exported C$142.6 million in fresh and frozen pork to China in 2025. Ottawa’s C$116 million covers a narrower group of frozen cuts exported to China from all of Canada in 2024. The different products, geographies and years preclude using these figures to estimate Quebec’s share of relief.',
            'Associez les transformateurs de porc du Québec aux communications. En 2025, le Québec a exporté vers la Chine pour 142,6 millions de dollars canadiens de porc frais et congelé. Le chiffre fédéral de 116 millions porte sur un groupe plus restreint de coupes congelées exportées vers la Chine par l’ensemble du Canada en 2024. Les produits, les territoires et les années diffèrent, ce qui empêche d’en déduire la part québécoise de l’allégement.',
            '应把魁北克省猪肉加工商纳入联络范围。2025年该省向中国出口了1.426亿加元的新鲜及冷冻猪肉。联邦政府所列的1.16亿加元则是2024年加拿大全国对华出口的较窄一组冷冻分割猪肉。产品、地域和年份均不同，不能据此估算魁北克省可获减免的份额。'),
          citations:['Institut de la statistique du Québec','Global Affairs Canada']
        },
        {
          heading:S('What officials should verify','Ce que les responsables doivent vérifier','官员应核实的事项'),
          body:S('As of December 1, we could not verify Chinese customs instructions for the January change. Global Affairs Canada and Canada’s mission in China should obtain the implementing notice and match cuts and species to Chinese tariff lines. Does the new list include frozen bone-in hams and shoulders under the 2025 code 02032200? What proof of origin is required, and which date governs goods already in transit? Provincial officials can then circulate a dated guide to eligible products and documents. After January 1, ask importers for a cleared declaration showing the duty actually charged.',
            'Au 1er décembre, nous n’avons pu vérifier les instructions douanières chinoises applicables en janvier. Affaires mondiales Canada et la mission canadienne en Chine devraient obtenir l’avis d’application et associer coupes et espèces aux lignes tarifaires chinoises. La nouvelle liste comprend-elle les jambons et épaules congelés non désossés du code 02032200 de 2025? Quelle preuve d’origine faut-il et quelle date régit les marchandises en transit? Les provinces pourront alors diffuser un guide daté des produits et documents admissibles. Après le 1er janvier, demandez aux importateurs une déclaration dédouanée précisant le droit perçu.',
            '截至12月1日，尚未核实适用于1月调整的中国海关执行指引。加拿大全球事务部及加拿大驻华使团应取得实施公告，逐一核对猪肉部位、水产品种及中国税则号列。新清单是否包括2025年税号02032200项下的冷冻带骨猪腿和肩肉？需要何种原产地证明？在途货物按哪一天认定？各省可随后向出口商发送注明日期的产品和单证指南。1月1日后，应向进口商索取已放行的报关单，核实实际征收的税款。'),
          citations:['China’s original 2025 surcharge schedule, Annex 2']
        }
      ],
      sources:[
        {publisher:S('China’s Ministry of Commerce','Ministère chinois du Commerce','中国商务部'),publicationDate:'2026-11-17',url:'https://www.mofcom.gov.cn/syxwfb/art/2026/art_c8ce9cef3ba74b6db1fb4fa5e0933d20.html'},
        {publisher:'Institut de la statistique du Québec',modifiedDate:'2026-03-30',url:'https://statistique.quebec.ca/fr/produit/tableau/produits-exportes-vers-dix-principaux-partenaires-quebec-2025'},
        {publisher:S('China’s original 2025 surcharge schedule, Annex 2','Barème chinois de la surtaxe initiale de 2025, annexe 2','中国2025年原加征关税清单，附件2'),publicationDate:'2025-03-08',url:'https://gss.mof.gov.cn/gzdt/zhengcefabu/202503/P020250307655143750763.pdf#page=2'}
      ]
    },
    "through": "2028-12-31",
    "announcedDeadlines": [
      {
        "date": "2027-01-01",
        "description": "Announced start of additional pork and seafood tariff relief"
      }
    ],
    "followUp": [
      "Verify Chinese customs implementation, Canadian remission schedules and subsequent product-level shipments.",
      "Vérifier l’application douanière chinoise, les listes de remise canadiennes et les expéditions ultérieures par produit.",
      "核实中国海关实施、加拿大豁免清单及后续分产品出货。"
    ]
  },
  {
    "id": "cc-november-backgrounder-realized-trade",
    "date": "2026-11-20",
    "kind": "statistics",
    "relationship": "Canada-China",
    "topics": [
      "agriculture",
      "vehicles",
      "agreements"
    ],
    "title": [
      "Updated Canadian backgrounder reports shipments and EV arrivals",
      "Le document canadien mis à jour présente les expéditions et arrivées de VÉ",
      "加拿大更新背景资料，报告实际出货与电动车进口"
    ],
    "changed": [
      "The backgrounder updated November 20 reports C$1.74 billion in canola-seed exports in March–August 2026, up 43% from the same 2025 period, and 16,211 EV imports since March.",
      "Le document mis à jour le 20 novembre rapporte 1,74 milliard de dollars d’exportations de graines de canola de mars à août 2026, soit 43 % de plus qu’en 2025, et 16 211 VÉ importés depuis mars.",
      "11月20日更新的资料报告，2026年3至8月油菜籽出口额为17.4亿加元，比2025年同期增长43%；3月以来进口电动车16,211辆。"
    ],
    "canada": [
      "These provide realized trade indicators to compare with Canadian production and regional employment. EV arrivals are different from permit allocations.",
      "Ces indicateurs réalisés peuvent être comparés à la production et à l’emploi régional. Les arrivées de VÉ diffèrent des permis attribués.",
      "这些是可与加拿大生产及区域就业比较的已实现贸易指标。电动车实际进口与配额许可分配不同。"
    ],
    "limit": [
      "The source attributes growth to the arrangement; a before/after comparison alone does not isolate causation. The November 20 date is a page update, not a November trade reference period.",
      "La source attribue la hausse à l’entente; une comparaison avant-après ne démontre pas la causalité. Le 20 novembre est une mise à jour de page, pas une période commerciale.",
      "来源将增长归因于该安排，但前后比较本身无法识别因果关系。11月20日是页面更新日期，不是11月贸易参考期。"
    ],
    "sources": [
      {
        "publisher": "Global Affairs Canada",
        "url": "https://www.international.gc.ca/country_news-pays_nouvelles/2026-11-16-china-chine.aspx?lang=eng",
        "modifiedDate": "2026-11-20"
      }
    ],
    "reviewedAt": "2026-11-22",
    "dateType": "source_modified",
    "referencePeriod": "Canola: March–August 2026; EVs: cumulative since March, as reported in the November update",
    "followUp": [
      "Reconcile with customs-based quantities and values; test prices, seasonality and comparable provincial employment before attributing gains.",
      "Rapprocher les quantités et valeurs douanières; examiner les prix, la saisonnalité et l’emploi provincial comparable avant toute attribution.",
      "与海关数量及金额核对；归因收益前检验价格、季节性及可比省级就业。"
    ]
  },
  {
    "id": "uc-greer-implementation-call-november-2026",
    "date": "2026-11-06",
    "kind": "meeting",
    "relationship": "USA-China",
    "topics": [
      "agriculture",
      "energy",
      "agreements"
    ],
    "title": [
      "USTR presses China on purchases and critical-mineral commitments",
      "L’USTR insiste sur les achats chinois et les engagements sur les minéraux critiques",
      "美国贸易代表督促中国落实采购及关键矿产承诺"
    ],
    "changed": [
      "USTR’s November 6 readout says Greer and Bessent discussed implementation with He Lifeng, focusing on agricultural purchases, rare earths and other critical minerals.",
      "Le compte rendu de l’USTR du 6 novembre indique que Greer et Bessent ont discuté de mise en œuvre avec He Lifeng, notamment des achats agricoles et des terres rares et autres minéraux critiques.",
      "美国贸易代表11月6日的通报称，格里尔和贝森特与何立峰讨论承诺落实，重点涉及农产品采购、稀土及其他关键矿产。"
    ],
    "canada": [
      "Canadian agriculture and mineral suppliers should track actual U.S.–China flows and Canadian customer contracts for signs of competition or sourcing changes.",
      "Les fournisseurs agricoles et miniers canadiens peuvent suivre les flux réels États-Unis–Chine et les contrats canadiens pour repérer des changements de concurrence ou d’approvisionnement.",
      "加拿大农业及矿产供应商应跟踪实际美中贸易流量及加拿大客户合同，判断竞争或采购变化。"
    ],
    "limit": [
      "This is a call readout, not a new signed MOU or independent evidence that purchase and export commitments were fulfilled.",
      "Il s’agit d’un compte rendu d’appel, pas d’un nouveau protocole signé ni d’une preuve indépendante du respect des engagements.",
      "这是通话通报，不是新签署的备忘录，也不是采购及出口承诺已履行的独立证据。"
    ],
    "sources": [
      {
        "publisher": "U.S. Trade Representative",
        "url": "https://ustr.gov/about/policy-offices/press-office/press-releases/2026/november/readout-ambassador-greers-call-chinas-vice-premier-he-lifeng",
        "publicationDate": "2026-11-06"
      }
    ],
    "reviewedAt": "2026-11-22",
    "followUp": [
      "Compare U.S. customs and USDA deliveries with Canadian shipments; verify mineral export licensing and delivery data.",
      "Comparer les livraisons douanières américaines et de l’USDA aux expéditions canadiennes; vérifier les permis et livraisons de minéraux.",
      "将美国海关及农业部交付数据与加拿大出货比较；核实矿产出口许可与交付数据。"
    ]
  },
  {
    "id": "uc-mofcom-implementation-position-november-2026",
    "date": "2026-11-17",
    "kind": "meeting",
    "relationship": "USA-China",
    "topics": [
      "agriculture",
      "finance",
      "agreements"
    ],
    "title": [
      "China’s ministry reports its position on U.S.–China implementation",
      "Le ministère chinois expose sa position sur la mise en œuvre États-Unis–Chine",
      "中国商务部报告其对美中落实情况的立场"
    ],
    "changed": [
      "In a November 12 press-conference response listed November 17, MOFCOM said China had implemented earlier consultation consensus and remained willing to manage differences through the consultation mechanism.",
      "Dans une réponse du 12 novembre répertoriée le 17 novembre, le MOFCOM a déclaré que la Chine avait appliqué les consensus antérieurs et souhaitait gérer les différends par le mécanisme de consultation.",
      "商务部在11月17日列出的11月12日发布会答问中表示，中国已落实此前磋商共识，并愿通过磋商机制管控分歧。"
    ],
    "canada": [
      "Compare China’s account with the U.S. call readout and realized deliveries before changing a Canadian sector assessment.",
      "Comparer la position chinoise au compte rendu américain et aux livraisons réelles avant de modifier une évaluation sectorielle canadienne.",
      "调整加拿大行业评估前，应将中方立场与美方通报及实际交付情况比较。"
    ],
    "limit": [
      "This is the issuing ministry’s claim, not independently verified compliance. The conference and publication dates differ; no new MOU is established.",
      "Il s’agit d’une affirmation ministérielle, pas d’une vérification indépendante. Les dates de conférence et de publication diffèrent; aucun nouveau protocole n’est établi.",
      "这是发布部门的主张，并非独立核实的履约情况。发布会与刊登日期不同，也不能据此认定有新备忘录。"
    ],
    "sources": [
      {
        "publisher": "China Ministry of Commerce",
        "url": "https://english.mofcom.gov.cn/News/PressConference/art/2026/art_63ad1064241e4f45b46e299fdff44d90.html",
        "publicationDate": "2026-11-17"
      }
    ],
    "reviewedAt": "2026-11-22",
    "eventDate": "2026-11-12",
    "followUp": [
      "Reconcile both official accounts with shipment and licensing records; flag unresolved compliance differences.",
      "Rapprocher les deux versions officielles des données d’expéditions et de permis; signaler les divergences non résolues.",
      "将双方官方说法与出货及许可记录核对；标明尚未解决的履约分歧。"
    ]
  },
  {
    "id": "ca-us-advisory-monitoring-november-2026",
    "date": "2026-11-19",
    "kind": "meeting",
    "relationship": "Canada-USA",
    "topics": [
      "agreements",
      "investment"
    ],
    "title": [
      "Canada’s trade advisory committee reviews tariffs and business support",
      "Le comité consultatif canadien examine les tarifs et le soutien aux entreprises",
      "加拿大贸易咨询委员会审议关税及企业支持"
    ],
    "changed": [
      "The November 19 committee readout reports discussion of ongoing U.S. trade talks, regional business pressures and the effectiveness of federal tariff-related supports.",
      "Le compte rendu du 19 novembre porte sur les discussions commerciales avec les États-Unis, les pressions régionales et l’efficacité du soutien fédéral lié aux tarifs.",
      "11月19日的委员会通报报告，讨论涉及对美贸易谈判、区域企业压力及联邦关税相关支持的效果。"
    ],
    "canada": [
      "Analysts can test whether support reaches exposed firms and workers and whether negotiating changes alter their access.",
      "Les analystes peuvent vérifier si le soutien atteint les entreprises et travailleurs exposés et si les négociations modifient leur accès.",
      "分析人员可检验支持是否覆盖受影响企业与劳动者，以及谈判变化是否改变市场准入。"
    ],
    "limit": [
      "A committee discussion does not implement a new agreement, remove U.S. tariffs or establish that support has offset losses.",
      "Une réunion ne met pas en œuvre un nouvel accord, ne supprime pas les tarifs américains et ne prouve pas que le soutien compense les pertes.",
      "委员会讨论不等于实施新协议、取消美国关税或证明支持已抵消损失。"
    ],
    "sources": [
      {
        "publisher": "Global Affairs Canada",
        "url": "https://www.canada.ca/en/global-affairs/news/2026/11/advisory-committee-on-canada-us-economic-relations-meets-to-discuss-trade-priorities-and-support-for-canadian-businesses.html",
        "publicationDate": "2026-11-19"
      }
    ],
    "reviewedAt": "2026-11-22",
    "followUp": [
      "Check uptake, payments and eligibility for tariff supports alongside affected-sector employment and exports.",
      "Vérifier le recours au soutien, les paiements et l’admissibilité, ainsi que l’emploi et les exportations des secteurs touchés.",
      "核查关税支持的使用、支付及资格，并比较受影响行业就业与出口。"
    ]
  },
  {
    "id": "ca-us-remission-amendment-november-2026",
    "date": "2026-11-18",
    "kind": "policy",
    "relationship": "Canada-USA",
    "topics": [
      "energy",
      "investment",
      "agreements"
    ],
    "title": [
      "Canada implements expanded U.S. surtax remission",
      "Le Canada applique un élargissement des remises de surtaxe américaines",
      "加拿大实施扩大对美国商品的附加税豁免"
    ],
    "changed": [
      "SOR/2026-235 was registered November 5, took effect November 9 and was published in the November 18 Gazette. It extends and expands eligible remission, including public education and specified mining and energy uses. Finance identifies later exclusions for certain trailers and aluminum/paperboard products.",
      "Le DORS/2026-235, enregistré le 5 novembre, est entré en vigueur le 9 novembre et a été publié le 18. Il élargit les remises admissibles, dont l’éducation publique et certains usages miniers et énergétiques. Finances précise des exclusions ultérieures pour certaines remorques et certains produits d’aluminium et de carton.",
      "SOR/2026-235于11月5日注册、11月9日生效，并于11月18日刊登。该法规延长并扩大符合条件的豁免，涵盖公共教育及指定采矿、能源用途。财政部还列明部分拖车、铝及纸板产品随后被排除。"
    ],
    "canada": [
      "Canadian importers should check tariff classification, end-use eligibility and the transition dates before changing sourcing decisions.",
      "Les importateurs canadiens doivent vérifier le classement tarifaire, l’utilisation admissible et les dates de transition avant de modifier leurs achats.",
      "加拿大进口商在改变采购决策前，应核实税号、最终用途资格及过渡日期。"
    ],
    "limit": [
      "The order establishes legal relief subject to conditions. It does not measure realized importer savings, Canadian substitution or protected jobs.",
      "Le décret établit un allégement juridique conditionnel. Il ne mesure ni économies réalisées, ni substitution canadienne, ni emplois protégés.",
      "该法规确立附条件的法律减免，并不衡量进口商实际节省、加拿大替代采购或受保护就业。"
    ],
    "sources": [
      {
        "publisher": "Canada Gazette",
        "url": "https://gazette.gc.ca/rp-pr/p2/2026/2026-11-18/html/sor-dors235-eng.html",
        "publicationDate": "2026-11-18"
      },
      {
        "publisher": "Department of Finance Canada",
        "url": "https://www.canada.ca/en/department-finance/news/2026/11/canada-modifies-tariff-relief-measures-to-better-support-workers-and-businesses.html",
        "publicationDate": "2026-11-09"
      }
    ],
    "reviewedAt": "2026-11-22",
    "effectiveDate": "2026-11-09",
    "registrationDate": "2026-11-05",
    "through": "2028-06-30",
    "status": "In force · eligibility conditions apply",
    "announcedDeadlines": [
      {
        "date": "2026-12-01",
        "description": "Announced removal of horizontal relief for specified trailers"
      },
      {
        "date": "2027-02-01",
        "description": "Announced removal of horizontal relief for specified aluminum and paperboard products"
      }
    ],
    "followUp": [
      "Match importer tariff lines and end uses to the remission list; check December 1 and February 1 exclusions, actual claims and supplier capacity.",
      "Rapprocher les lignes tarifaires et les utilisations de la liste de remise; vérifier les exclusions des 1er décembre et 1er février, les demandes réelles et la capacité des fournisseurs.",
      "将进口商税号及用途与豁免清单核对；检查12月1日及2月1日的排除项目、实际申领与供应商产能。"
    ]
  },
  {
    "id": "uc-trilateral-declaration-november-2026",
    "date": "2026-11-19",
    "kind": "recommendation",
    "relationship": "USA-China",
    "topics": [
      "security",
      "energy",
      "agreements"
    ],
    "title": [
      "U.S., Russia and China issue a security declaration",
      "Les États-Unis, la Russie et la Chine publient une déclaration de sécurité",
      "美俄中发布安全声明"
    ],
    "changed": [
      "The White House published a trilateral declaration covering dialogue on strategic security, nuclear risks and other cooperation.",
      "La Maison-Blanche a publié une déclaration trilatérale sur le dialogue de sécurité stratégique, les risques nucléaires et d’autres coopérations.",
      "白宫发布三边声明，涉及战略安全、核风险对话及其他合作。"
    ],
    "canada": [
      "Canada should assess implications for allied coordination and energy policy against subsequent binding measures.",
      "Le Canada peut évaluer les conséquences pour la coordination alliée et l’énergie à la lumière des mesures contraignantes ultérieures.",
      "加拿大应结合后续具有约束力的措施，评估盟友协调及能源政策影响。"
    ],
    "limit": [
      "This is a trilateral political statement, not a new bilateral commercial MOU or evidence of Canadian economic gains.",
      "Il s’agit d’une déclaration politique trilatérale, pas d’un protocole commercial bilatéral ni d’une preuve de gains canadiens.",
      "这是三边政治声明，不是新的双边商业备忘录，也不能证明加拿大经济获益。"
    ],
    "sources": [
      {
        "publisher": "White House",
        "url": "https://www.whitehouse.gov/briefings-statements/2026/11/u-s-russia-china-heads-of-state-declaration-toward-peace/",
        "publicationDate": "2026-11-19"
      }
    ],
    "reviewedAt": "2026-11-22",
    "followUp": [
      "Monitor implementing decisions and allied responses; keep political commitments separate from measured trade and investment.",
      "Surveiller les décisions d’application et les réactions alliées; distinguer les engagements politiques du commerce et des investissements mesurés.",
      "监测实施决定与盟友反应；区分政治承诺与实测贸易、投资。"
    ]
  }
];
 for(const r of currentRecords){r.dateType||={MOU:'signature_reported',meeting:'statement_published',policy:'publication_date',extension:'announcement',recommendation:'statement_published',statistics:'statistical_release'}[r.kind];r.originalStatus||=r.kind==='MOU'?'mou_reported':r.effectiveDate?'in_force':'source_reported';for(const key of ["title","changed","canada","limit","followUp"])r[key]=S(...r[key]);records.push(r);}
 const stronger=typeof module!=='undefined'&&module.exports?require('./stronger-canada-data.js'):g?.StrongerCanadaData;
 if(stronger){records.push(...stronger.records);Object.assign(translations,stronger.translations);}
 const daily=typeof module!=='undefined'&&module.exports?require('./daily-policy-data.js'):g?.DailyPolicyData;
 if(daily){records.push(...daily.records);Object.assign(translations,daily.translations);labels.contract=S('Signed contracts and awards','Contrats signés et attributions','签署合同及授标');}
 const api={reviewedAt:'2026-11-22',records,labels,translations};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 if(g)g.PolicyResearchRegister=api;
})(typeof window==='undefined'?null:window);

