---
type: moc
tags:
  - roadmap
---

# VMC week-by-week study plan

Spend about five hours a week on this 13-week plan. Weeks 1–4 build the fixture-to-port reconciliation in SQL. Weeks 5–8 turn it into a checked Power BI report. Weeks 9–13 use the report to make and test an operational decision. [VMC roadmap](30-60-90.md) · [Credential order and exam budget](credentials.md)

**Start PL-300 prep at the end of Week 4**, after your SQL passes. Take Microsoft's practice assessment as a diagnostic and start its Power Query module. Reserve one 60–90 minute exam-prep session each week through Week 8, alongside the VMC build. Aim for **Weeks 9–10** to book or sit the exam once you can repeat the VMC report and explain mistakes from a fresh practice attempt across all four exam areas. [PL-300 study guide][pl300-guide] · [Microsoft practice assessment][pl300-exam] · [Clean, Transform, and Load Data in Power BI][ms-prep]

The plan uses **29 linked chapters and 43 lessons**. Each chapter is paired with the part of the VMC exercise it supports. Follow the lessons and SQL checks in the order shown. Chapter links open the exact section of the vault. Lesson headings lead to LinkedIn Learning. The two Week 7 challenge videos open directly.

The PL-300 chapters follow the exam blueprint. Week 4 covers **Prepare the data**, Weeks 5–6 cover **Model the data**, Week 7 covers **Visualize and analyze the data**, and Week 8 covers **Manage and secure Power BI**. [PL-300 study guide][pl300-guide]

Publish the first VMC portfolio version at the end of Week 4 when the SQL check passes. Start applying once you can show runnable SQL and a report preview, with Week 7 as the working target. [Portfolio and application checkpoints](#portfolio-publishing-and-first-applications) · [Job search in months 4 to 6](#job-search-for-months-4-to-6)

## Set up the SQL practice

Unpack `VMC SQL-first practice.zip` and start with `START-HERE.md`. From the project root, install the pinned DuckDB version with `python -m pip install -r requirements.txt` in a virtual environment. Run `python run.py --verify` to see the control totals. Write your port and per-device SELECTs in `practice/my_ports.sql` and `practice/my_devices.sql`.

Use this setup in a Python session started from the project root. It opens the two raw inputs as text, using the same delimiters as the checker. Use `open_snapshot("vmc-changed")` later to work from a changed copy of both input files.

```python
from pathlib import Path

import duckdb

def open_snapshot(folder="data"):
    db = duckdb.connect()
    source = Path(folder)
    db.execute("""CREATE TABLE fixture_input AS
        SELECT * FROM read_csv(?, delim=';', header=true, all_varchar=true)""",
        [str(source / "fixture_coordinates.csv")])
    db.execute("""CREATE TABLE port_input AS
        SELECT * FROM read_csv(?, delim=',', header=true, all_varchar=true)""",
        [str(source / "device_ports.csv")])
    return db

db = open_snapshot()
```

Use `db.sql("SELECT ...").show()` for a quick check. After Week 4, use `db.sql(Path("practice/my_ports.sql").read_text()).create("port_qa")` once per connection to query your own port results in later exercises.

## Week 1 · Read the two inputs

- *SQL Essential Training*
  - Identify the keys for a physical port and a fixture start. [1. The Basics of Database Structures][ch-sql-1] · [Relational database theory][sql-relational]
  - Select the raw `D001-P02` record. [4. Composing Queries][ch-sql-4] · [Query composition][sql-composition]
  - Count fixture rows, port rows and distinct devices. [7. SQL Functions][ch-sql-7] · [Aggregate functions][sql-aggregates]

Use `SELECT`, `WHERE` and `COUNT` to profile both tables. Write the key for a physical port and the two fields that define a fixture start. Pull the raw row for device `D001`, port `2`. Search the fixture table for its universe and address. Write a short rule for exact matches and review cases.

Confirm **624 ports across 64 devices and 68,502 fixture rows**. `D001-P02` points to `(3, 353)` and the fixture input has zero starts there.

## Week 2 · Normalize coordinates and reject bad input

- *ETL in Python and SQL*
  - Stage the two CSV inputs and normalize their fields. [2. Extracting and Transforming Data with Python][ch-etl-2] · [Loading data from different sources][etl-sources] · [Extracting your data][etl-extract] · [Cleaning, preprocessing data, and data formatting][etl-clean] · [Standardization, handling duplicates, and missing values][etl-standardize]

Build staging SELECTs that trim spaces and parse port numbers and coordinates as non-negative, 32-bit integers. Combine a digits-only check with `TRY_CAST`. Keep a port with an invalid coordinate available for review. Use `GROUP BY` and `HAVING` to detect duplicate physical port keys and count repeated target coordinates separately.

Confirm that ` 003 ` becomes `3` and `2147483647` stays valid. An empty value, `3.0`, `-1` and `2147483648` become `NULL`. The baseline keeps all **624 ports** and has **zero duplicate physical keys**.

## Week 3 · Join grouped fixtures to ports

- *SQL Essential Training*
  - Translate the four match rules into `CASE` outcomes. [5. Discovering Insights in Data][ch-sql-5] · [IF THEN logic with CASE][sql-case]
  - Use ports as the preserved side of the join. [6. Accessing Data from Multiple Tables][ch-sql-6] · [Joins explained][sql-joins] · [The LEFT JOIN][sql-left]
  - Group on universe and address before joining. [8. Grouping][ch-sql-8] · [Grouping your query results][sql-group] · [Grouping by many fields][sql-group-keys]

Group valid fixture rows by universe and channel, then `LEFT JOIN` their counts to normalized ports by universe and address. Count the ports pointing to each valid target separately. Use `CASE` to label exact matches, missing starts, ambiguous fixture counts and invalid coordinates. Return the eight fields named in `practice/my_ports.sql`.

Expect **624 physical rows**. Three distinct ports target `(116, 1)` and each reports one fixture start and three port copies. For `D001-P02`, `fixture_rows` is `0` and the status is `Needs review`.

## Week 4 · Verify the SQL and start PL-300

- *SQL Essential Training*
  - Revisit the grouping pattern and change the grain to one row per device. [8. Grouping][ch-sql-8]
- *ETL in Python and SQL*
  - Check the staged result against the reference in both directions. [3. Loading Data into Target Systems][ch-etl-3] · [Loading data into relational databases][etl-load] · [Data quality checks and validation with SQL][etl-validate]

Finish `practice/my_devices.sql` by grouping `submitted_ports` by device. Run `python practice/check_sql.py`. Read both directions of each `EXCEPT ALL` for ports and device summaries. Save the checker result and a short source-to-output trace of `D001-P02`.

All difference counts should be zero, including both replays and the malformed/duplicate test. The baseline is **624 / 230 / 394** for total ports, exact matches and review. The added port produces **625 / 230 / 395** on both runs.

- *Complete Guide to Power BI for Data Analysts by Microsoft Press*
  - After the SQL passes, start PL-300 prep by inspecting Power Query's applied steps. [2. Importing and Transforming Data Using Power Query Editor][ch-pbi-2] · [Power Query Editor overview][pbi-power-query]

Open the PL-300 outline, run the diagnostic and start **Prepare the data**. Start a study log with the first three gaps you find. [PL-300 study guide][pl300-guide] · [Practice assessment][pl300-exam] · [Power Query module][ms-prep]

## Week 5 · Build a Device dimension and test its key

- *Learning Power BI Desktop*
  - Set consistent key types before building the relationship. [3. Transform Data with the Power Query Editor][ch-desktop-3] · [Filter, set data types, and replace values][desktop-prepare]
- *Complete Guide to Power BI for Data Analysts by Microsoft Press*
  - Decide which table holds devices and which holds port observations. [3. Enhancing the Data Model: The Basics][ch-pbi-3] · [Understanding Dimensional Modeling][pbi-dimensional]
- *Power BI Data Modeling with DAX*
  - Validate the one-to-many relationship and isolate orphan ports. [1. Set Up the Data Model][ch-dax-1] · [Data modeling: The basics][dax-model] · [Check relationships][dax-relationships]

Build a `device` view with one row per device. Run a duplicate-key check on the dimension and an orphan check from `port_qa` to `device`. Join them and verify the port row count. Rebuild the Device (one) to Port QA (many) relationship in a Power BI practice copy with single-direction filtering.

Expect **64 dimension keys, zero duplicates and zero orphans**. The joined baseline has 624 ports, including eight under `D001`. Remove `D001` from a dimension copy and confirm the orphan check finds eight ports. For PL-300, practice data types, relationship cardinality and filter direction.

## Week 6 · Compare DAX measures with SQL

- *Power BI Data Modeling with DAX*
  - Count all port rows in the current filter context. [2. DAX Aggregate Functions][ch-dax-2] · [Create measures with COUNT functions][dax-count]
  - Use a zero-safe denominator for match rate. [3. Measures and Calculated Columns][ch-dax-3] · [Create a measure with DIVIDE][dax-divide]
  - Limit the exact-match count to the matching status and compare DAX with SQL. [4. DAX Logical and Filter Functions][ch-dax-4] · [Use CALCULATE to create a simple filter][dax-calculate]

Use conditional counts in SQL to calculate total ports, exact matches and review rows. Divide matches by total ports with a zero-safe denominator. Test the whole snapshot and `D001`. Build the same four DAX measures and test them in a matrix by device before adding any cards.

Confirm that `D001` gives **8 ports, 3 matches, 5 for review and 37.5%**. The whole snapshot is **624 / 230 / 394 / 36.9%** to one decimal place. Explain how selecting a device changes the rows each measure sees.

## Week 7 · Build the page and verify filter scope

- *Complete Guide to Power BI for Data Analysts by Microsoft Press*
  - Put the four checked measures on report cards. [7. Building Desktop Visualizations: The Basics][ch-pbi-7] · [Create a card visual][pbi-card]
- *Learning Power BI Desktop*
  - Test the device slicer and use a visual filter for the review table. [5. Create a Report with Visualizations][ch-desktop-5] · [Filter with slicers and report and page filters][desktop-slicers]
- *Power BI Challenges: 15 Skills-Building Analytics Exercises for Data Professionals*
  - Practise filter scope and compare the report's visible port rows with the SQL result. [4. Design Report Page Filters][filter-chapter] · [Challenge][pbi-filter-challenge] · [Solution][pbi-filter-solution]

Query the five review port IDs for `D001`, sorted by port number. Build four cards, a device slicer and a port review table. Apply the review-only filter to that visual. Use the anonymized `practice/port-qa-browser.csv` for browser visual practice if you have an authoring workspace.

The D001 review table should show `P02`, `P03`, `P05`, `P06` and `P07`. The cards should show eight total ports and three matches. For PL-300, explain the difference between visual, page and report filters.

## Week 8 · Refresh, compare exported rows and study access

- *Complete Guide to Power BI for Data Analysts by Microsoft Press*
  - Identify the report and semantic model that appear in a practice workspace. [9. Using the Power BI service: Reading View][ch-pbi-9] · [Publish to the Power BI service][pbi-publish]
  - Test which ports a viewer role can see. Use the separate SQL export check for the underlying data. [11. Implementing Security and Access][ch-pbi-11] · [Create row-level security (RLS) roles][pbi-rls-create] · [Validate RLS roles using Power BI Desktop][pbi-rls-test] · [Assign and validate roles in the Power BI service][pbi-rls-service]

Copy the `data` directory to `vmc-changed`. Append `D001,99,472,1` once to the copy of `device_ports.csv`. With Windows Power BI Desktop, open `power-bi/VMC.pbip` and refresh the embedded baseline. In DAX query view use `power-bi/Export Port QA.dax` to export it. Set `SnapshotFolder` to the absolute path of the copy, refresh twice and export the changed `Port QA` table. Save both exports as UTF-8 CSV with the eight headings from the project guide. Compare each independent export against its SQL snapshot.

```sh
python run.py --compare-power-query baseline-desktop.csv
python run.py --data vmc-changed --compare-power-query changed-desktop.csv
```

SQL gives **625 / 230 / 395** after the change and `D001` gives **9 / 3 / 6 / 33.3%**. The two comparisons should match all eight fields across 624 and 625 rows respectively. Record Desktop export and Service refresh as pending until you run each one. For PL-300, use a practice workspace to exercise a viewer role and study refresh, data source credentials and gateways. [Configure scheduled refresh][ms-refresh] · [Roles in workspaces][ms-roles]

## Week 9 · Turn one review row into a decision

- *Business Analysis Foundations: Business Process Modeling*
  - State the trigger, review and closure steps for the VMC exception. [Introduction][ch-ops-intro] · [Define process modeling][ops-define]
  - Show where the report user hands the incident to the patch lead. [3. Create a Cross-Functional Flow Diagram][ch-ops-3] · [Cross-functional flow diagram features][ops-cross-features] · [How to create a cross-functional flow diagram][ops-cross-create]

Create a `case_candidates` view selecting the port key, coordinate, fixture count and status for every row requiring review. Pull `D001-P02`. Map the review handoff, identify the patch lead and document the first check and closure rule. Reuse Invoicing by reconciling the 12 saved balances and identifying one deliberately changed balance on a copy.

Confirm **394 baseline cases**. A reviewer should be able to trace `D001-P02` to the configured coordinate, explain the missing fixture start and say who owns the next action. Take a fresh PL-300 practice assessment and revisit weak areas in the study guide. [Practice assessment][pl300-exam]

## Week 10 · Turn the match rules into acceptance tests

- *Requirements Elicitation and Analysis*
  - Set the expected status for each input case. [3. Analysis Techniques][ch-req-3] · [Decision tables][req-decisions]
- *International Software Testing Qualifications Board (ISTQB) 4.0+ Foundation Cert Prep*
  - Exercise all four statuses and compare the actual results with the decision table. [4. Test Analysis and Design][ch-qa-4] · [Test techniques overview][qa-techniques] · [Black-box test techniques][qa-black-box]

Create a small `fixture_input` with two starts at `(1, 1)` and one at `(2, 2)`. Stage five physical ports. Point two to `(1, 1)`, one to `(2, 2)`, one to `(2, 4)` and one to a blank universe with address `4`. Run your own SQL and compare expected and actual rows with `EXCEPT ALL` in both directions. Keep the expected statuses as a UAT decision table.

Expect **5 physical rows**, with 1 exact match, 2 ambiguous rows, 1 missing start and 1 invalid coordinate. If you can prepare data, rebuild the model and report, and explain the Service topics from the blueprint, book or sit PL-300. Keep another review block available if the diagnostic surfaces a gap. [PL-300 exam and scheduling][pl300-exam]

## Week 11 · Replay the queue without duplicating cases

- *Microsoft Power Automate Essential Training*
  - Use a timed trigger to test the review queue's replay and failure handling. [2. Create Power Automate Flows from Blank][ch-flow-2] · [Creating effective triggers in Power Automate][flow-triggers] · [Building time-based scheduled flows][flow-schedule] · [Test a scheduled flow][flow-test]

Create a local case table keyed by `(device_id, port_number)`. Insert the review rows using `ON CONFLICT DO NOTHING`. Mark `D001-P02` as investigating, replay the baseline, then load the changed snapshot twice. If you build the scheduled flow in a practice workspace, force a controlled failure and find its run history. Transfer the replay check to HackLab using calendar UID and recurrence ID. [DuckDB INSERT reference][duckdb-insert]

Baseline and replay should each have **394 cases**. Both changed loads should have **395** and preserve the decision for `D001-P02`. With the supplied archive, the 1,038 explicit calendar events retain 1,038 keys on replay.

## Week 12 · Stage an overlapping feed and capture one rejected row

- *Learning Rest Apis*
  - Identify the request that retrieves each mock page. [2. Request][ch-api-2] · [Anatomy of a REST request][api-request]
  - Decide when a rate-limited request should retry or stop. [3. Response][ch-api-3] · [HTTP status messages][api-status]
- *ETL in Python and SQL*
  - Reuse the Week 2 staging pattern and record where a row was rejected. [2. Extracting and Transforming Data with Python][ch-etl-2]

Stage the following five records with their page and row number. Use one row for each valid `(device_id, port_number)` and retain an exception row with page, source row and rejection reason for the blank port number. Run the same stage twice. Use `python practice/transfer_checks.py` to apply the idea to the prepared CoinMarketCap and Claude JSON examples, including the simulated 429 and bounded attempts.

| Page | Row | Device | Port | Universe | Address |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | D001 | 0 | 2 | 1 |
| 1 | 2 | D001 | 1 | 2 | 433 |
| 2 | 1 | D001 | 1 | 2 | 433 |
| 2 | 2 | D001 | 2 | 3 | 353 |
| 2 | 3 | D001 | empty | 3 | 353 |

Expect **three unique port keys, one overlap and one rejected record** at page 2, row 3. Valid `D001-P02` continues into the VMC review queue because it points to a missing fixture start.

## Week 13 · Show one change from input to action

- *Learning Data Governance*
  - Name the owner of the source, refresh and review decision. [2. Data Governance Deployment][ch-gov-2] · [Who owns the data and why does that matter?][gov-owner]
  - Show the change in the SQL and report counts and attach the evidence. [3. Managing a Data Governance Program][ch-gov-3] · [Monitoring and measuring your program][gov-measure]

Save your `port_qa` result from each `open_snapshot()` connection to a separate scratch Parquet file. Read both into one DuckDB connection and compare them with `EXCEPT ALL` in both directions. Explain the one-row delta and confirm the two changed reruns agree. Save the query, diff, report screenshot or export, refresh evidence when available, case owner and closure rule in one portfolio handover.

Confirm **zero removed rows and one added review row**, `D001-P99`. The two changed results should agree. The case record states what would close the issue and which Desktop or Service evidence still awaits a live run.

## Portfolio publishing and first applications

Use VMC as the main case study. The GitHub README should let a reviewer understand the fixture-to-port problem, run the SQL and see why a flagged port needs review. Link that page from the résumé and, if you use a separate portfolio page, from its project index.

| When | What to publish or do |
| --- | --- |
| **End of Week 4** | After the SQL check passes, publish a SQL-first GitHub case study. Include the port and device queries, a runnable synthetic or publication-approved sample, one verification command, and the expected results for the included sample. Test the instructions from a clean checkout. Explain the one-row-per-port grain and trace a review case from input to result. |
| **Weeks 4–8, target Week 7** | Add a Power BI screenshot or a short walkthrough as soon as the report preview is ready. Demonstrate the device filter and review list using public-safe inputs. Test the links while signed out, then start applying with the repository and preview. Start with GTA reporting, BI and data analyst roles where the requirements match your experience. Use data quality or operations analyst titles where the work includes reconciliation and recurring reports. |
| **Weeks 8–13** | Attach the Desktop refresh and SQL export comparison when you complete that check. Label a static preview as a snapshot while live evidence is pending. By Week 13, show the added port, the before-and-after review count, the reviewer’s first action and the closure rule. Add a small Invoicing example with synthetic or cleared values to show the reconciliation method transfers. |

For a public report preview, screenshots or a walkthrough can show the results with no viewer account. A live Service link depends on access and licensing. Power BI Publish to web can expose underlying model data, so use synthetic or publication-approved inputs for any public embed. [Power BI sharing][portfolio-share] · [Power BI Publish to web][portfolio-public]

Keep the first paid exam slot for PL-300 on the schedule above. Use DataCamp for a specific SQL drill if it helps. If Python comes up across your target roles or interviews, use an applicable IBM module and apply it to one small project. Add a Tableau sample when target postings repeatedly ask for Tableau. [DataCamp SQL track][portfolio-datacamp] · [IBM Data Analyst curriculum][portfolio-ibm]

## Job search for months 4 to 6

Start with about five hours per week. A workable pace is two to three tailored applications, one conversation or follow-up and one interview practice session each week. Adjust the pace around eligible postings and scheduled interviews. Keep a tracker with the role and posting link, key requirements, portfolio evidence sent, stage, next action and date.

| Month | Applications and outreach | Portfolio and interview work |
| --- | --- | --- |
| **4 · Test your positioning** | Pick two target titles that fit the work you can show. Save representative GTA postings and tailor the top résumé bullets to the stated requirements. Ask a peer, recruiter or former colleague to review the résumé and project links. | Practise a 90-second VMC walkthrough covering the input problem, the SQL check, the report and the decision. Reproduce the grouped join and one device’s totals without reading the solution. |
| **5 · Practise what interviews test** | Continue applying and follow up when you have a contact and a useful update. Record the questions and hiring stages in the tracker. | Each week, practise a timed join and aggregation, a Power BI measure under a filter, or a reconciliation case. Use interview feedback to improve the case study or the matching résumé bullet. Link to the exact evidence a reviewer should see. |
| **6 · Focus on the roles getting traction** | Compare which titles and teams led to screens or interviews. Focus the next round on those matches and recent postings with similar duties. | Improve one work sample around a skill that comes up repeatedly, such as T-SQL, Tableau, Python ingestion or a Fabric pipeline. Choose any next credential using the requirements in those postings. [Credential options](credentials.md#what-to-pursue-first) |

Review the tracker each week. If applications rarely lead to screens, check role fit, résumé wording and whether the evidence links work for a signed-out viewer. If you get screens and stall at technical interviews, record the specific skill gap and practise it on VMC or an equivalent sample before the next interview.

Consider a part-time bridge role if it meets an income need or offers a defined reporting assignment. For internal and volunteer projects, look for a sponsor, approved data and a decision to support, such as who owns the next step on a weekly exception report. Keep direct analyst applications in progress. [Toronto Data for Good volunteer page][portfolio-volunteer]

[pl300-guide]: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300
[pl300-exam]: https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/
[ms-prep]: https://learn.microsoft.com/en-us/training/modules/clean-data-power-bi/
[ms-refresh]: https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh
[ms-roles]: https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces
[duckdb-insert]: https://duckdb.org/docs/current/sql/statements/insert
[filter-chapter]: ../Courses/Data%20Science/Power%20BI%20Challenges-%2015%20Skills-Building%20Analytics%20Exercises%20for%20Data%20Professionals.md#4-design-report-page-filters
[portfolio-share]: https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards
[portfolio-public]: https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web
[portfolio-datacamp]: https://www.datacamp.com/tracks/associate-data-analyst-in-sql
[portfolio-ibm]: https://www.coursera.org/professional-certificates/ibm-data-analyst
[portfolio-volunteer]: https://toronto.dataforgood.ca/become-a-volunteer/

<!-- Lesson links -->
[sql-relational]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#relational-database-theory
[sql-composition]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#query-composition
[sql-aggregates]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#aggregate-functions
[etl-extract]: ../Courses/Data%20Science/ETL%20in%20Python%20and%20SQL.md#extracting-your-data
[etl-clean]: ../Courses/Data%20Science/ETL%20in%20Python%20and%20SQL.md#cleaning-preprocessing-data-and-data-formatting
[etl-standardize]: ../Courses/Data%20Science/ETL%20in%20Python%20and%20SQL.md#standardization-handling-duplicates-and-missing-values
[sql-joins]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#joins-explained
[sql-left]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#the-left-join
[sql-group-keys]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#grouping-by-many-fields
[sql-case]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#if-then-logic-with-case
[sql-group]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#grouping-your-query-results
[etl-load]: ../Courses/Data%20Science/ETL%20in%20Python%20and%20SQL.md#loading-data-into-relational-databases
[etl-validate]: ../Courses/Data%20Science/ETL%20in%20Python%20and%20SQL.md#data-quality-checks-and-validation-with-sql
[pbi-power-query]: ../Courses/Data%20Science/Complete%20Guide%20to%20Power%20BI%20for%20Data%20Analysts%20by%20Microsoft%20Press.md#power-query-editor-overview
[desktop-prepare]: ../Courses/Data%20Science/Learning%20Power%20BI%20Desktop.md#filter-set-data-types-and-replace-values
[dax-model]: ../Courses/Data%20Science/Power%20BI%20Data%20Modeling%20with%20DAX.md#data-modeling-the-basics
[dax-relationships]: ../Courses/Data%20Science/Power%20BI%20Data%20Modeling%20with%20DAX.md#check-relationships
[pbi-dimensional]: ../Courses/Data%20Science/Complete%20Guide%20to%20Power%20BI%20for%20Data%20Analysts%20by%20Microsoft%20Press.md#understanding-dimensional-modeling
[dax-count]: ../Courses/Data%20Science/Power%20BI%20Data%20Modeling%20with%20DAX.md#create-measures-with-count-functions
[dax-calculate]: ../Courses/Data%20Science/Power%20BI%20Data%20Modeling%20with%20DAX.md#use-calculate-to-create-a-simple-filter
[dax-divide]: ../Courses/Data%20Science/Power%20BI%20Data%20Modeling%20with%20DAX.md#create-a-measure-with-divide
[desktop-slicers]: ../Courses/Data%20Science/Learning%20Power%20BI%20Desktop.md#filter-with-slicers-and-report-and-page-filters
[pbi-card]: ../Courses/Data%20Science/Complete%20Guide%20to%20Power%20BI%20for%20Data%20Analysts%20by%20Microsoft%20Press.md#create-a-card-visual
[pbi-filter-challenge]: https://www.linkedin.com/learning/power-bi-challenges-15-skills-building-analytics-exercises-for-data-professionals/challenge-19854089
[pbi-filter-solution]: https://www.linkedin.com/learning/power-bi-challenges-15-skills-building-analytics-exercises-for-data-professionals/solution-23001394
[pbi-publish]: ../Courses/Data%20Science/Complete%20Guide%20to%20Power%20BI%20for%20Data%20Analysts%20by%20Microsoft%20Press.md#publish-to-the-power-bi-service
[pbi-rls-create]: ../Courses/Data%20Science/Complete%20Guide%20to%20Power%20BI%20for%20Data%20Analysts%20by%20Microsoft%20Press.md#create-row-level-security-rls-roles
[pbi-rls-test]: ../Courses/Data%20Science/Complete%20Guide%20to%20Power%20BI%20for%20Data%20Analysts%20by%20Microsoft%20Press.md#validate-rls-roles-using-power-bi-desktop
[pbi-rls-service]: ../Courses/Data%20Science/Complete%20Guide%20to%20Power%20BI%20for%20Data%20Analysts%20by%20Microsoft%20Press.md#assign-and-validate-roles-in-the-power-bi-service
[ops-define]: ../Courses/Data%20Science/Business%20Analysis%20Foundations-%20Business%20Process%20Modeling.md#define-process-modeling
[ops-cross-features]: ../Courses/Data%20Science/Business%20Analysis%20Foundations-%20Business%20Process%20Modeling.md#cross-functional-flow-diagram-features
[ops-cross-create]: ../Courses/Data%20Science/Business%20Analysis%20Foundations-%20Business%20Process%20Modeling.md#how-to-create-a-cross-functional-flow-diagram
[req-decisions]: ../Courses/Data%20Science/Requirements%20Elicitation%20and%20Analysis.md#decision-tables
[qa-techniques]: ../Courses/Software%20Development/International%20Software%20Testing%20Qualifications%20Board%20%28ISTQB%29%204.0%2B%20Foundation%20Cert%20Prep.md#test-techniques-overview
[qa-black-box]: ../Courses/Software%20Development/International%20Software%20Testing%20Qualifications%20Board%20%28ISTQB%29%204.0%2B%20Foundation%20Cert%20Prep.md#black-box-test-techniques
[flow-triggers]: ../Courses/Other/Microsoft%20Power%20Automate%20Essential%20Training.md#creating-effective-triggers-in-power-automate
[flow-schedule]: ../Courses/Other/Microsoft%20Power%20Automate%20Essential%20Training.md#building-time-based-scheduled-flows
[flow-test]: ../Courses/Other/Microsoft%20Power%20Automate%20Essential%20Training.md#test-a-scheduled-flow
[etl-sources]: ../Courses/Data%20Science/ETL%20in%20Python%20and%20SQL.md#loading-data-from-different-sources
[api-request]: ../Courses/Web%20Development/Learning%20Rest%20Apis.md#anatomy-of-a-rest-request
[api-status]: ../Courses/Web%20Development/Learning%20Rest%20Apis.md#http-status-messages
[gov-owner]: ../Courses/Data%20Science/Learning%20Data%20Governance.md#who-owns-the-data-and-why-does-that-matter
[gov-measure]: ../Courses/Data%20Science/Learning%20Data%20Governance.md#monitoring-and-measuring-your-program

<!-- Chapter links -->
[ch-sql-1]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#1-the-basics-of-database-structures
[ch-sql-4]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#4-composing-queries
[ch-sql-7]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#7-sql-functions
[ch-etl-2]: ../Courses/Data%20Science/ETL%20in%20Python%20and%20SQL.md#2-extracting-and-transforming-data-with-python
[ch-sql-5]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#5-discovering-insights-in-data
[ch-sql-6]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#6-accessing-data-from-multiple-tables
[ch-sql-8]: ../Courses/Data%20Science/SQL%20Essential%20Training.md#8-grouping
[ch-etl-3]: ../Courses/Data%20Science/ETL%20in%20Python%20and%20SQL.md#3-loading-data-into-target-systems
[ch-pbi-2]: ../Courses/Data%20Science/Complete%20Guide%20to%20Power%20BI%20for%20Data%20Analysts%20by%20Microsoft%20Press.md#2-importing-and-transforming-data-using-power-query-editor
[ch-desktop-3]: ../Courses/Data%20Science/Learning%20Power%20BI%20Desktop.md#3-transform-data-with-the-power-query-editor
[ch-pbi-3]: ../Courses/Data%20Science/Complete%20Guide%20to%20Power%20BI%20for%20Data%20Analysts%20by%20Microsoft%20Press.md#3-enhancing-the-data-model-the-basics
[ch-dax-1]: ../Courses/Data%20Science/Power%20BI%20Data%20Modeling%20with%20DAX.md#1-set-up-the-data-model
[ch-dax-2]: ../Courses/Data%20Science/Power%20BI%20Data%20Modeling%20with%20DAX.md#2-dax-aggregate-functions
[ch-dax-3]: ../Courses/Data%20Science/Power%20BI%20Data%20Modeling%20with%20DAX.md#3-measures-and-calculated-columns
[ch-dax-4]: ../Courses/Data%20Science/Power%20BI%20Data%20Modeling%20with%20DAX.md#4-dax-logical-and-filter-functions
[ch-pbi-7]: ../Courses/Data%20Science/Complete%20Guide%20to%20Power%20BI%20for%20Data%20Analysts%20by%20Microsoft%20Press.md#7-building-desktop-visualizations-the-basics
[ch-desktop-5]: ../Courses/Data%20Science/Learning%20Power%20BI%20Desktop.md#5-create-a-report-with-visualizations
[ch-pbi-9]: ../Courses/Data%20Science/Complete%20Guide%20to%20Power%20BI%20for%20Data%20Analysts%20by%20Microsoft%20Press.md#9-using-the-power-bi-service-reading-view
[ch-pbi-11]: ../Courses/Data%20Science/Complete%20Guide%20to%20Power%20BI%20for%20Data%20Analysts%20by%20Microsoft%20Press.md#11-implementing-security-and-access
[ch-ops-intro]: ../Courses/Data%20Science/Business%20Analysis%20Foundations-%20Business%20Process%20Modeling.md#introduction
[ch-ops-3]: ../Courses/Data%20Science/Business%20Analysis%20Foundations-%20Business%20Process%20Modeling.md#3-create-a-cross-functional-flow-diagram
[ch-req-3]: ../Courses/Data%20Science/Requirements%20Elicitation%20and%20Analysis.md#3-analysis-techniques
[ch-qa-4]: ../Courses/Software%20Development/International%20Software%20Testing%20Qualifications%20Board%20%28ISTQB%29%204.0%2B%20Foundation%20Cert%20Prep.md#4-test-analysis-and-design
[ch-flow-2]: ../Courses/Other/Microsoft%20Power%20Automate%20Essential%20Training.md#2-create-power-automate-flows-from-blank
[ch-api-2]: ../Courses/Web%20Development/Learning%20Rest%20Apis.md#2-request
[ch-api-3]: ../Courses/Web%20Development/Learning%20Rest%20Apis.md#3-response
[ch-gov-2]: ../Courses/Data%20Science/Learning%20Data%20Governance.md#2-data-governance-deployment
[ch-gov-3]: ../Courses/Data%20Science/Learning%20Data%20Governance.md#3-managing-a-data-governance-program
