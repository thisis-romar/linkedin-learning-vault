---
type: moc
tags:
  - roadmap
---

# Credentials for SQL, BI and business operations

Provider details checked November 29, 2026. Use the [VMC fixture-to-port project](30-60-90.md) as the work sample. The audit ranks SQL/ETL first, reporting second and business operations third after weighting existing portfolio evidence. That sets the learning order. **PL-300 is the first paid exam** because one exam assesses the Power Query, semantic modeling, DAX and report work you can demonstrate in VMC. **DP-700 is the next exam for a Fabric pipeline role** after you build and run the pipeline.

Start PL-300 prep at the end of Week 4 after the SQL checks pass. Use Weeks 5–8 for modeling, DAX, reporting and the service. Use Weeks 9–10 for a fresh practice assessment and an exam sitting if ready. [13-week chapter, lesson and SQL schedule](vmc-week-by-week.md)

## What to pursue first

| Milestone | VMC and transfer evidence | Credential decision |
| --- | --- | --- |
| **Day 30 · SQL / ETL** | Write a reconciliation with one row per device and port. Group fixtures before the `LEFT JOIN`, compare both outputs with `EXCEPT ALL` in both directions, and explain D001-P02. Reconcile the 12 saved invoice balances and catch one injected discrepancy. | Start with the [vault SQL course][sql-note], [vault ETL course][etl-note] and Microsoft's T-SQL modules. Use DP-900 study material if Azure data terminology is new. Try the Azure SQL application lab if the role includes database APIs. [T-SQL learning path][tsql] · [DP-900][dp900] · [Azure SQL application lab][sqllab] |
| **Day 60 · Reporting** | Rebuild Device → Port QA and four DAX measures. Under D001, verify **8 ports, 3 matches, 5 for review and 37.5%**. Exercise the slicer, test refresh from a changed input and compare the native eight-column export against SQL when Windows Desktop is available. | Finish practice across the four **PL-300** areas, including workspace access, row-level security and publishing. Target Weeks 9–10 for the exam if ready. [Vault reporting exercises][report-note] · [PL-300 study guide][pl300guide] |
| **Day 90 · Business operations** | Document a VMC exception and an invoice payment follow-up. Each should specify the owner, first check, evidence and closure rule. Add one UAT case. Reuse HackLab to test keyed replay and synthetic CoinMarketCap and Claude data to test API pagination, retries and schema exceptions. | Default to one paid exam through this milestone. Choose **ECBA** if requirements, process mapping and UAT lead your applications. Choose **CAPM** if project coordination and delivery lead. Choose the **Power Automate Applied Skills** lab for an immediate automation work sample. [Vault process-modeling course][ops-note] · [ECBA][ecba] · [CAPM][capm] · [Power Automate lab][flowlab] |
| **Months 6–12 · Specialize** | Run VMC as a Fabric pipeline with staging, a rerunnable load, an exception table and run-history evidence. For a modeling route, extend the semantic model with security, deployment and performance checks. For a business analytics route, capture how the VMC and invoice analyses changed a decision. | **DP-700** for pipeline ownership, **DP-600** for semantic-model ownership, or **IIBA-CBDA** for analytics-led decisions. Prefer **DP-800**, **DP-750** or **dbt** when the job calls for that specific stack. [Fabric ingestion training][fabric-ingest] · [DP-700][dp700] · [DP-600][dp600] · [CBDA][cbda] |

QA starts on Day 30 with the port controls and the invoice discrepancy. Those checks build on your existing QA evidence. Move the CTFL exam forward if a target role emphasizes software testing.

The smallest paid budget is one PL-300 sitting at **about C$235** using Microsoft's typical US$165 price. PL-300 plus DP-700 is about **C$470** on the same basis. PL-300 plus a standard first-time ECBA purchase is about **C$798**. PL-300 plus a non-member CAPM sitting is about **C$662** before any training cost. These are planning estimates. Taxes, card conversion, membership, retakes and practice environments can change the total. [Microsoft fee guidance][msfee] · [IIBA fees][iibafees] · [PMI Montréal fees][capm-ca] · [Bank of Canada exchange rate][fx]

## Missing credentials and replacements

| Credential | What it adds | When to pursue it |
| --- | --- | --- |
| **DP-800 · SQL AI Developer Associate** | T-SQL database development, schema and indexes, SQL database projects, CI/CD and database APIs. AI-enabled database work accounts for 25–30% of the blueprint. | After VMC if roles emphasize SQL Server or Azure SQL database development and the AI content applies. For Fabric pipeline ownership, DP-700 aligns with ingestion and orchestration. [DP-800 study guide][dp800guide] |
| **DP-750 · Azure Databricks Data Engineer Associate** or **Databricks Data Engineer Associate** | Azure Databricks pipelines, Spark and governance for DP-750. The Databricks-issued associate is another stack-specific option. | If Databricks or Lakeflow is named in target postings, choose one and build the VMC port on that stack. [Microsoft DP-750][dp750] · [Databricks exam][databricks] |
| **dbt Analytics Engineering Certification** | SQL transformation models, tests, dependencies and model governance in dbt. | If the job names dbt. Stage ports and fixtures, test the port key, add a source definition and preserve the exception table. dbt Labs recommends SQL proficiency and six months of dbt experience. [dbt exam][dbt] |
| **Power Automate and Power Apps Applied Skills** | Two assessed labs for practical cloud flows and canvas apps. | For the VMC exception queue, start with the flow lab and add the app lab when you build the form. [Power Automate][flowlab] · [Canvas apps][appslab] |
| **AB-410 · Intelligent Applications Builder Associate** and **AB-400 · Power Platform Developer Associate** | AB-410 is the low-code Dataverse, apps and flows route with Copilot and agents. AB-400 is the code-first extension, connectors and API route. | Choose AB-410 for low-code app ownership or AB-400 for pro-developer roles. Microsoft identifies AB-410 as the PL-200 successor. AB-400 is now the exam for the existing Power Platform Developer Associate credential. [AB-410][ab410] · [AB-400 transition][ab400] · [Microsoft retirement notice][retire] |
| **AI-200 · Azure AI Cloud Developer Associate** | Microsoft's successor to AZ-204 covers Azure back-end development with AI services, integration and deployment. | Keep the Azure SQL application lab first for REST ingestion and Functions. Consider AI-200 when Azure application development and AI back ends are in scope. [Microsoft transition notice][az-transition] · [AI-200][ai200] |
| **IIBA-CBDA · Certification in Business Data Analytics** | Frames questions, evaluates data, interprets results and applies them to decisions. | After VMC and Invoicing produce comparable cases with decision evidence. IIBA recommends two years of related practice and allows candidates to sit without work experience. [CBDA][cbda] · [CBDA handbook][cbda-handbook] |

## Ranked credentials across the ten competencies

Rankings reflect the work in this roadmap. Where two credentials fit different jobs, the role determines the order.

| Competency | Ranked choices and portfolio proof |
| --- | --- |
| **Power Query (M)** | **1. [PL-300][pl300]** for preparing data in Power BI. **2. [ADMN 368][au]** for three academic credits if the credit counts toward the intended program. Keep the VMC transformations and compare all eight exported fields with SQL. |
| **SQL / ETL** | **1. [DP-700][dp700]** for Fabric pipelines. **2. [DP-800][dp800]** for T-SQL database development or **[DP-750][dp750] / [dbt][dbt]** for the named target stack. **3. [DP-900][dp900]** for Azure data concepts only. [Azure SQL migration][migration] and [DP-300][dp300] fit migration or database administration work. Prove SQL with a port-grain join, device totals and replay checks. |
| **APIs / systems** | **1. [Azure SQL application lab][sqllab]** for Data API builder, external REST import and Azure Functions export. **2. [AB-400][ab400]** for Power Platform extensions and custom connectors. **3. [AI-200][ai200]** for Azure application development with AI. Use the synthetic CoinMarketCap and Claude cases for pagination, schema handling and failure evidence. |
| **Automation / apps** | **1. [Power Automate][flowlab] / [Canvas apps][appslab]** labs. **2. [AB-410][ab410]** for low-code or **[AB-400][ab400]** for code-first development. **3. [UiPath Automation Developer][uipath]** if the organization uses UiPath. Demonstrate one VMC case per port and a recoverable failure in run history. |
| **QA / reconciliation** | **1. [ISTQB CTFL][ctfl]** if software testing and UAT appear in target postings. **2. [CDMP][cdmp]** for data quality concepts or [dbt][dbt] for transformation tests when using dbt. **3. [ASQ][asq-green]** for formal quality and process roles. Demonstrate count controls, row-level diffs, duplicate handling and a seeded invoice error early. |
| **Models / DAX** | **1. [PL-300][pl300]** for Power BI models and measures. **2. [DP-600][dp600]** for shared Fabric semantic models, security and performance. Use the D001 totals and match rate to test filter context. |
| **Reporting** | **1. [PL-300][pl300]** for report authoring, analysis and publishing. **2. [DP-600][dp600]** when the report depends on an enterprise semantic model. **3. [Salesforce Tableau Data Analyst][tableau]** for Tableau roles. Show how the VMC report lets a user select a device and investigate its exceptions. |
| **Business / ops** | **1. [CBDA][cbda]** for data-to-decision ownership, **[CAPM][capm]** for delivery coordination, or **[ECBA][ecba]** when requirements lead. **2. [ASQ Green Belt][asq-green]** when responsible for process improvement and eligible. **3. [ITIL Foundation (Version 5)][itil]** for IT service management. For project controls, use [Oracle P6 training][p6], [AACE CCT][cct] for cost or [AACE CST][cst] for scheduling. Record an operational owner and closure rule with each analysis. |
| **Requirements / docs** | **1. [ECBA][ecba]** for entry BA, **2. [PMI-PBA][pba]** after qualifying work and training, or **3. Technical communication training** for writing-specific roles. Attach the VMC grain, exception rules, acceptance tests and one process map. |
| **Platform / governance** | **1. [CDMP Associate][cdmp]** for data stewardship, quality and governance. **2. [SC-900][sc900]** for security, compliance and identity basics or **[AZ-900][az900]** for Azure basics. **3. [COBIT Foundation][cobit]** for enterprise IT governance. Use [SC-401][sc401] for Microsoft Purview information protection or [SC-300][sc300] for identity administration. Demonstrate refresh ownership, access, lineage and the impact of a changed input. Microsoft directs new data-governance work to Fabric and OneLake catalog. [Microsoft's governance update][one-lake] |

## Coverage matrix

**H** means a central syllabus topic. **P** means supporting coverage or concepts. **—** means the project or another credential supplies the evidence. The matrix rates syllabus coverage, then the work sample shows what you can do.

| Credential | Power Query | SQL / ETL | APIs | Automation | QA | Models / DAX | Reporting | Business ops | Requirements | Governance |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| [PL-300][pl300guide] | H | — | — | — | P | H | H | — | — | P |
| [DP-700][dp700guide] | P | H | P | P | P | P | — | — | — | P |
| [DP-600][dp600guide] | P | P | — | — | P | H | P | — | — | P |
| [DP-800][dp800guide] | — | H | P | P | P | — | — | — | — | P |
| [DP-750][dp750] / [Databricks][databricks] | — | H | P | P | P | P | — | — | — | P |
| [dbt Analytics Engineering][dbt] | — | H | — | P | H | P | — | — | P | P |
| [DP-900][dp900] | — | P | — | — | — | P | P | — | — | P |
| [Azure SQL application lab][sqllab] | — | P | H | P | — | — | — | — | — | P |
| [Power Automate and canvas app labs][flowlab] | — | — | P | H | — | — | — | P | — | — |
| [AB-410][ab410] | — | — | P | H | P | — | — | P | P | P |
| [AB-400][ab400] | — | — | H | H | P | — | — | — | — | P |
| [AI-200][ai200] | — | P | H | P | P | — | — | — | — | P |
| [ISTQB CTFL][ctfl] | — | — | — | — | H | — | — | — | P | — |
| [ECBA][ecba] | — | — | — | — | — | — | — | P | H | — |
| [IIBA-CBDA][cbda] | — | P | — | — | P | — | P | H | P | — |
| [CAPM][capm] | — | — | — | — | — | — | — | H | P | — |
| [ASQ Green Belt][asq-green] | — | — | — | — | P | — | — | H | — | — |
| [CDMP Associate][cdmp] | — | P | P | — | P | P | — | — | P | H |
| [COBIT Foundation][cobit] | — | — | — | — | — | — | — | P | — | H |
| [SC-900][sc900] / [AZ-900][az900] | — | — | — | — | — | — | — | — | — | P |

DP-700 covers pipeline orchestration under Automation and choosing dataflows under Power Query. DP-800 rates highly for SQL database work. CTFL rates highly for software testing. VMC's reconciliation results and the seeded invoice exception supply the data-specific QA evidence. [DP-700 objectives][dp700guide] · [DP-800 objectives][dp800guide] · [CTFL syllabus][ctfl]

## Exam formats, prerequisites and Canadian budget

CAD estimates convert public USD figures at **US$1 = C$1.4247** on November 27, 2026. Microsoft exam fees are localized at Pearson VUE. Use the US$165 associate benchmark and US$99 fundamentals benchmark below for budgeting. Microsoft lists experience and skill expectations for these exams with direct entry. Microsoft strongly recommends using a personal Microsoft account to keep access to exam records. Active role-based Microsoft credentials renew online for free during the six-month renewal window. Fundamentals credentials have no scheduled expiry. [Bank of Canada rate][fx] · [Microsoft Canada fee FAQ][msfee] · [Exam registration][ms-register] · [Renewal policy][msrenew]

| Credential | Prerequisite or useful experience and exam format | Public fee and Canadian estimate |
| --- | --- | --- |
| [PL-300][pl300] | Power Query and DAX practice. 100-minute proctored exam. | US$165 benchmark · ~C$235 |
| [DP-700][dp700] / [DP-600][dp600] | 100 minutes each, proctored. DP-700 assumes data engineering across SQL, PySpark and KQL. DP-600 assumes Fabric analytics work across SQL, KQL and DAX. | ~C$235 each at the US$165 benchmark |
| [DP-800][dp800] / [DP-750][dp750] / [AI-200][ai200] | 120 minutes each, proctored. Prepare with T-SQL and database projects, Azure Databricks data engineering, or Azure AI application development respectively. | ~C$235 each at the US$165 benchmark |
| [AB-410][ab410] / [AB-400][ab400] | 120 minutes / 100 minutes, proctored. AB-410 expects Dataverse, Power Apps, cloud flows and Copilot familiarity. AB-400 expects development experience, including REST APIs and languages or tools used on Power Platform. | ~C$235 each at the US$165 benchmark |
| [DP-900][dp900] / [SC-900][sc900] / [AZ-900][az900] | 45 minutes each, proctored. Foundational knowledge. | US$99 benchmark · ~C$141 each |
| [Azure SQL migration][migration], [Azure SQL applications][sqllab], [Power Automate][flowlab], [Canvas apps][appslab] | Interactive Microsoft assessments. Each has scenario-specific experience guidance. The migration lab expects SQL Server and Azure SQL familiarity. The applications lab expects Git and REST familiarity. | C$0 for the assessments. A separately provisioned practice environment can have charges. [Microsoft training and assessments][applied-cost] |
| [ISTQB CTFL][ctfl] | Foundation exam, 40 questions in 60 minutes, with eligible language accommodations. Canada's CSTB points to iSQI for remote and test centres. | Use the [Canadian iSQI checkout][isqi] for a CAD quote. AT\*SQA's separate Canada offering advertises US$229 (~C$326). [CSTB provider FAQ][cstb] · [AT\*SQA Canada][atsqa] |
| [ECBA][ecba] | No prior BA work or training hours required. Current English exam is 50 questions in 75 minutes, online proctored. | US$395 (~C$563) for a non-member, including one year of membership, or US$245 (~C$349) for an existing member. Through December 31, 2026, eligible prices are US$316 (~C$450) and US$196 (~C$279). [Format][ecbaformat] · [Offer terms][ecba] |
| [CAPM][capm] | Age 18 or older, secondary diploma or equivalent and 23 documented PM education hours. 150 questions in 180 minutes. PMI's official on-demand course is paid. | US$300 non-member (~C$427) or US$225 member (~C$321). Add training and any membership cost separately. [Canada chapter fees][capm-ca] · [PMI prep course][capm-prep] |
| [IIBA-CBDA][cbda] | 75 scenario-based questions in 120 minutes, online proctored. Two years recommended, with no formal work requirement. | Standard US$405 non-member (~C$577) or US$250 member (~C$356). Through December 31, 2026, the eligible prices are US$324 (~C$462) and US$200 (~C$285). [Handbook][cbda-handbook] · [Offer terms][cbda] |
| [DAMA CDMP Associate][cdmp] | Data Management Fundamentals, 100 questions in 90 minutes, online and proctored. Associate requires a 60% pass. | US$311 (~C$443). [Exams][cdmp-exam] · [DAMA FAQ][cdmp] |
| [COBIT Foundation][cobit] | No experience requirement. Remote proctored, 75 questions, 120 minutes. | US$175 (~C$249). |
| [Athabasca ADMN 368][au] | Three-credit course challenge. Pass the challenge assignment with at least 50%. Confirm how the receiving program would count the credits. | C$137 tuition for Canadian residents in 2026–27. The university publishes other fee categories. [University fee schedule][au-fee] |
| [dbt Analytics Engineering][dbt] / [Databricks Data Engineer Associate][databricks] | dbt has 65 questions in 120 minutes. Databricks has a 90-minute proctored exam. Both recommend six months on their tools. | US$200 (~C$285) each. |

## Other role-specific options

| Role | Credential or study option |
| --- | --- |
| SQL Server or Azure SQL administration | **[DP-300][dp300]**, 100 minutes, ~C$235 at the Microsoft benchmark. The SQL migration Applied Skills lab gives a narrower migration assessment. |
| Tableau, Excel or Power Platform entry skills | **[Salesforce Tableau Desktop Foundations or Data Analyst][tableau]** when Tableau is in the job. Foundations is 70 minutes and US$75 (~C$107). Data Analyst is 105 minutes and US$200 (~C$285). **[MOS Excel Expert (Microsoft 365 Apps), MO-211][mos]** is for advanced Excel. Get the price from Certiport. Use **[PL-900][pl900]** learning material if Power Platform is new. [Desktop Foundations exam guide][tableau-foundations] · [Data Analyst exam guide][tableau-analyst] |
| Low-code and desktop RPA | **[UiPath Automation Developer Associate or Professional][uipath]** once UiPath is relevant. Use Academy for free prep. The Professional exam advertises US$300 (~C$427). Associate fees and format are on the provider's current exam materials and checkout. [UiPath FAQ][uipath-faq] |
| Operational improvement and formal quality | **[ASQ Six Sigma Green Belt][asq-green]** requires three years of relevant paid, full-time experience. Its 110-question computer exam has 4 hours 18 minutes of exam time. ASQ lists US$483 (~C$688), or US$383 (~C$546) with the member exam discount. **[Yellow Belt][asq-yellow]** is entry level at US$434 (~C$618). **[CQA][asq-cqa] / [CQE][asq-cqe]** suit dedicated audit or quality engineering work with substantial experience. They list US$550 each (~C$784) before ASQ member discounts. For a vendor-specific role, consult [Informatica Cloud Data Quality][informatica] or [Qlik Talend Data Integration][qlik]. |
| Delivery, service or construction controls | **[ITIL Foundation (Version 5)][itil]** is a 40-question, 60-minute exam. PeopleCert displayed an exam bundle at US$517 (~C$737) on review. Confirm the Canada checkout price and package. **[Oracle Primavera P6 Professional][p6]** is training for schedule work. Verify any course badge and quote with the offering. For AACE **[CCT][cct]** or **[CST][cst]**, check the qualifying experience or degree path and current fee before budgeting. |
| Experienced BA | **[PMI-PBA][pba]** requires documented BA experience and training. PMI specifies 60 months for a secondary diploma or 36 months for a four-year degree, plus 35 contact hours, with an additional accredited-degree path. Use PMI's application and pricing for your eligibility route. |

## Retired exams and redirected study

- **AZ-204** retired July 31, 2026. Use the Azure SQL applications lab for the VMC API extension, or AI-200 if the job covers Azure AI development. [Microsoft retirement list][retire] · [AI-200 transition][az-transition]
- **PL-400** retired October 30, 2026. Register for **AB-400** for Power Platform Developer Associate. **PL-200** retired August 31, 2026 and Microsoft directs candidates to **AB-410**. **PL-500** retired June 30, 2026 and **PL-100** retired June 30, 2024. Flow and canvas app assessments remain available. [Microsoft retirement list][retire] · [PL-100][pl100] · [AB-400][ab400] · [PL-200 transition][pl200-transition]
- **DP-203** retired March 31, 2025. Choose DP-700 for Fabric or DP-750 for Azure Databricks. The Fabric lakehouse and warehouse **Applied Skills assessments** are also retired. Use Fabric training and execute your own ingest and reload for evidence. [DP-203 study guide][dp203] · [Assessment retirements][retire] · [Fabric ingestion training][fabric-ingest]
- **UiARD** and **UiRPA** exams retired in 2023. Their legacy credentials expired October 15, 2026. Current UiPath Automation Developer credentials follow their own validity period. [UiPath current and legacy certifications][uipath] · [UiPath FAQ][uipath-faq]

## GTA role examples

These Toronto examples illustrate the work behind the credential choices. The existing 38-role audit supplies the workload ranking.

- **Reporting and preparation.** TD's BI Analyst III posting listed PL-300 or equivalent as an asset alongside hands-on modeling, Power Query, DAX and publishing. Strive's BI and Analytics posting emphasized hands-on dashboards, Power BI and SQL across multiple sources. [TD posting][td-job] · [Strive posting][strive-job]
- **Requirements and decisions.** RBC's Toronto Lead Business Systems Analyst posting called for documented requirements, process modeling and analysis in SQL and Excel. Its Toronto Senior Data Analyst, Governance posting emphasized SQL plus KPI definitions, thresholds and escalation. [RBC systems posting][rbc-ba] · [RBC governance posting][rbc-gov]

[sql-note]: ../Courses/Data%20Science/SQL%20Essential%20Training.md
[etl-note]: ../Courses/Data%20Science/ETL%20in%20Python%20and%20SQL.md
[report-note]: ../Courses/Data%20Science/Power%20BI%20Challenges-%2015%20Skills-Building%20Analytics%20Exercises%20for%20Data%20Professionals.md
[ops-note]: ../Courses/Data%20Science/Business%20Analysis%20Foundations-%20Business%20Process%20Modeling.md
[tsql]: https://learn.microsoft.com/en-us/training/paths/get-started-querying-with-transact-sql/
[fabric-ingest]: https://learn.microsoft.com/en-us/training/paths/ingest-data-with-microsoft-fabric/
[msfee]: https://learn.microsoft.com/en-ca/credentials/certifications/frequently-asked-questions
[ms-register]: https://learn.microsoft.com/en-us/credentials/certifications/register-schedule-exam
[msrenew]: https://learn.microsoft.com/en-us/credentials/certifications/renew-your-microsoft-certification
[fx]: https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates-lookup/?dF=2026-10-28&dT=2026-11-28&lP=lookup_daily_exchange_rates_2017.php&rangeType=dates&sR=2017-01-01&se=FXUSDCAD
[pl300]: https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/
[pl300guide]: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300
[dp700]: https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/
[dp700guide]: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700
[dp600]: https://learn.microsoft.com/en-us/credentials/certifications/fabric-analytics-engineer-associate/
[dp600guide]: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600
[dp800]: https://learn.microsoft.com/en-us/credentials/certifications/developing-ai-enabled-database-solutions/
[dp800guide]: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-800
[dp750]: https://learn.microsoft.com/en-us/credentials/certifications/implementing-data-engineering-solutions-using-azure-databricks/
[dp900]: https://learn.microsoft.com/en-us/credentials/certifications/azure-data-fundamentals/
[dp300]: https://learn.microsoft.com/en-us/credentials/certifications/azure-database-administrator-associate/
[dp203]: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-203
[az900]: https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/
[sc900]: https://learn.microsoft.com/en-us/credentials/certifications/security-compliance-and-identity-fundamentals/
[sc401]: https://learn.microsoft.com/en-us/credentials/certifications/information-security-administrator/
[sc300]: https://learn.microsoft.com/en-us/credentials/certifications/identity-and-access-administrator/
[pl900]: https://learn.microsoft.com/en-us/credentials/certifications/power-platform-fundamentals/
[pl100]: https://learn.microsoft.com/en-us/credentials/certifications/power-platform-app-maker/renew/
[ab410]: https://learn.microsoft.com/en-us/credentials/certifications/intelligent-applications-builder-associate/
[ab400]: https://learn.microsoft.com/en-us/credentials/certifications/power-platform-developer-associate/
[ai200]: https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-cloud-developer-associate/
[az-transition]: https://learn.microsoft.com/en-us/partner-center/announcements/2026-july
[pl200-transition]: https://learn.microsoft.com/en-us/partner-center/announcements/2026-august
[retire]: https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams
[one-lake]: https://learn.microsoft.com/en-us/partner-center/announcements/2026-november
[migration]: https://learn.microsoft.com/en-us/credentials/applied-skills/migrate-sql-workloads-azure-sql-database/
[sqllab]: https://learn.microsoft.com/en-us/credentials/applied-skills/develop-data-driven-applications-by-using-microsoft-azure-sql-database/
[flowlab]: https://learn.microsoft.com/en-us/credentials/applied-skills/create-and-manage-automated-processes-with-power-automate/
[appslab]: https://learn.microsoft.com/en-us/credentials/applied-skills/create-manage-canvas-apps-power-apps/
[applied-cost]: https://learn.microsoft.com/en-us/training/student-hub/credentials
[databricks]: https://www.databricks.com/learn/certification/data-engineer-associate
[dbt]: https://www.getdbt.com/certifications/analytics-engineer-certification-exam
[iibafees]: https://www.iiba.org/business-analysis-certifications/certification-fees/
[ecba]: https://www.iiba.org/business-analysis-certifications/ECBA
[ecbaformat]: https://www.iiba.org/knowledgehub/certification/ecba-certification/about-ecba-certification/roadmap-to-ecba-certification/study-and-prepare/exam-structure-and-format/
[cbda]: https://www.iiba.org/business-analysis-certifications/business-data-analytics-certification/
[cbda-handbook]: https://www.iiba.org/globalassets/certification/cbda/files/iiba-cbda-certification-handbook.pdf
[capm]: https://www.pmi.org/certifications/certified-associate-capm
[capm-ca]: https://www.pmimontreal.org/en/certified-associate-in-project-management-capm
[capm-prep]: https://www.pmi.org/shop/p-/elearning/certified-associate-in-project-management-capm-exam-prep-course/el068
[pba]: https://www.pmi.org/certifications/business-analysis-pba
[ctfl]: https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/
[cstb]: https://cstb.ca/faq
[isqi]: https://isqi.org/ISTQB-Certified-Tester-Foundation-Level-4.0-CTFL/CT-FL-4
[atsqa]: https://atsqa.org/canada-istqb-foundation
[asq-green]: https://www.asq.org/cert/six-sigma-green-belt
[asq-yellow]: https://www.asq.org/cert/six-sigma-yellow-belt
[asq-cqa]: https://www.asq.org/cert/quality-auditor
[asq-cqe]: https://www.asq.org/cert/quality-engineer
[au]: https://www.athabascau.ca/syllabi/admn/admn368.html
[au-fee]: https://www.athabascau.ca/calendar/undergraduate/fees-refunds-and-financial-assistance/challenge-for-credit-fees.html
[cdmp]: https://cdmp.info/faqs/
[cdmp-exam]: https://cdmp.info/exams/
[cobit]: https://www.isaca.org/credentialing/cobit-foundation
[itil]: https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154/
[uipath]: https://www.uipath.com/learning/certification
[uipath-faq]: https://www.uipath.com/learning/certification/faqs
[tableau]: https://www.tableau.com/learn/certification
[tableau-foundations]: https://help.salesforce.com/s/articleView?id=005298988&language=en_US&type=1
[tableau-analyst]: https://help.salesforce.com/s/articleView?id=005298984&language=en_US&type=1
[mos]: https://learn.microsoft.com/en-us/credentials/certifications/exams/mo-211/
[p6]: https://docs.oracle.com/en/industries/construction-engineering/primavera-p6-professional/26/training.html
[cct]: https://web.aacei.org/certification/certification-information/certifications-offered/technician-certifications/cct-details
[cst]: https://web.aacei.org/certification/certification-information/certifications-offered/technician-certifications/cst-details
[informatica]: https://now.informatica.com/Data-Quality-Training-Path.html
[qlik]: https://www.qlik.com/us/customer-success/learn/qlik-academy/certifications
[td-job]: https://td.wd3.myworkdayjobs.com/en-US/TD_Bank_Careers/job/Business-Intelligence-Analyst-III_R_1497495
[strive-job]: https://job-boards.greenhouse.io/strivecapitalcorporation/jobs/4520645009
[rbc-ba]: https://jobs.rbc.com/ca/en/job/RBCAA0088R0000192140EXTERNALENCA/Lead-Business-Systems-Analyst
[rbc-gov]: https://jobs.rbc.com/ca/en/job/RBCAA0088R0000192979EXTERNALENCA/Senior-Data-Analyst-Governance
