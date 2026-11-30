---
type: course
cssclasses:
  - lle-course
  - lle-level-beginner
slug: data-analytics-dashboards-vs-data-stories-28285407
url: "https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407"
duration_minutes: 33
duration: 33m
level: Beginner
updated: 12/12/2025
learners: 4024
skills:
  - Dashboards
  - Data Analytics
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/D560DAQFEUIWEPk1_4g/learning-public-crop_675_1200/B56ZrgbGzvLwAY-/0/1764701793784?e=2147483647&amp;v=beta&amp;t=4mCWAL6BAUDzX5p1beYp01ifWlrQMnSEcayeJ3WnZ3A"
linkedin_topic: Data Science
learning_paths:
  - '[Become a Data Analytics Specialist](../../Paths/Data%20Science/Learning%20Paths/Become%20a%20Data%20Analytics%20Specialist.md)'
prev_courses:
  - '[Learning Data Analytics Part 2- Extending and Applying Core Knowledge](Learning%20Data%20Analytics%20Part%202-%20Extending%20and%20Applying%20Core%20Knowledge.md)'
next_courses:
  - '[Statistics Foundations 1- The Basics](Statistics%20Foundations%201-%20The%20Basics.md)'
path_nav: '[{"path":"Become a Data Analytics Specialist","position":5,"total":10,"prev":"Learning Data Analytics Part 2- Extending and Applying Core Knowledge","next":"Statistics Foundations 1- The Basics"}]'
path_count: 1
tags:
  - course
  - topic/data-science
  - skill/dashboards
  - skill/data-analytics
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Data%20Science/Data%20Analytics-%20Dashboards%20vs.%20Data%20Stories.md)

![Data Analytics: Dashboards vs. Data Stories](https://media.licdn.com/dms/image/v2/D560DAQFEUIWEPk1_4g/learning-public-crop_675_1200/B56ZrgbGzvLwAY-/0/1764701793784?e=2147483647&amp;v=beta&amp;t=4mCWAL6BAUDzX5p1beYp01ifWlrQMnSEcayeJ3WnZ3A)

# Data Analytics: Dashboards vs. Data Stories

> In this course, Tom Themeles—an author and expert in data science, AI, and cybersecurity education—breaks down the critical differences between dashboards and data stories and shows you why choosing the right one can make or break your message. Through hands-on screencapture demos, learn exactly how to build each format, avoid common mistakes, and tailor your visuals to the audience. This course s

> [LinkedIn Learning](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407) | 33m | Beginner | 4K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (1 videos)
  - [Choose the right format for your data](#choose-the-right-format-for-your-data)
- [**1. Understand the Value of Data**](#1-understand-the-value-of-data) (3 videos)
  - [Explain why businesses want insights](#explain-why-businesses-want-insights)
  - [Solve the problem of unstructured data](#solve-the-problem-of-unstructured-data)
  - [Define the role of a data analyst](#define-the-role-of-a-data-analyst)
- [**2. Build Effective Dashboards**](#2-build-effective-dashboards) (2 videos)
  - [Design dashboards for stakeholder needs](#design-dashboards-for-stakeholder-needs)
  - [Optimize dashboard layout and filters](#optimize-dashboard-layout-and-filters)
- [**3. Craft Compelling Data Stories**](#3-craft-compelling-data-stories) (3 videos)
  - [Build a compelling narrative](#build-a-compelling-narrative)
  - [Visualize data with purpose](#visualize-data-with-purpose)
  - [Conclude with insights and action](#conclude-with-insights-and-action)
- [**4. Choose the Right Format for the Job**](#4-choose-the-right-format-for-the-job) (2 videos)
  - [Decide between a dashboard and a story](#decide-between-a-dashboard-and-a-story)
  - [Integrate dashboards and data stories](#integrate-dashboards-and-data-stories)
- [**Conclusion**](#conclusion) (1 videos)
  - [Share insights confidently](#share-insights-confidently)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Choose the right format for your data](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/choose-the-right-format-for-your-data-30275053?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/choose-the-right-format-for-your-data-30275053?u=76281980&t=0)** Data drives every decision, but only when it's communicated clearly. Today's organizations don't just need reports; they need tools and stories that make data meaningful, accessible, and actionable. I'm Tom Themeles. I've spent my career helping organizations use digital solutions to turn complex data into clarity, guiding better decisions and stronger strategies. In this course, you'll discover how to choose the right format to make your data heard. You'll explore how [Dashboards](../../Skills/Data%20Science/Dashboards.md) help users interact with data to uncover insights, how stories communicate those insights with impact, and how combining both creates a powerful cycle of understanding and action. By the end, you'll know how to move beyond simply analyzing numbers to creating experiences that help others explore, interpret, and act on data with confidence. Let's get started.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Dashboards](../../Skills/Data%20Science/Dashboards.md) (1)
> **CLI Commands:** make (2)


### 1. Understand the Value of Data

[↑ Back to Table of Contents](#table-of-contents)

#### [Explain why businesses want insights](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/explain-why-businesses-want-insights-30283048?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/explain-why-businesses-want-insights-30283048?u=76281980&t=0)** Have you noticed how almost every meeting kicks off with the same question? “What does the data say?” In today's business landscape, competition is fierce. Technology is rapidly changing and customer expectations evolve daily. Without timely insights, businesses risk falling behind. Picture a retail company trying to decide whether to expand into a new market. Raw sales data is just numbers on a screen. But when an analyst pulls trends showing that a particular region's online traffic is growing faster than anywhere else, that is insight. Suddenly, leadership isn't debating on gut feelings. They're acting on clear evidence and know what their next move is. Insights look different depending on who's asking. Take sales, for example. Executives want high-level trends. Directors and managers focus on customer behavior. Operations cares about the metrics that keep things running. Everyone needs insights, but always from their own angle. For data and business analysts, that means balancing multiple stakeholders that each have unique needs and expectations. A director may ask, “How are sales trending this quarter?” A revenue chart could satisfy them, but marketing might want to know
>
> **[1:33](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/explain-why-businesses-want-insights-30283048?u=76281980&t=93)** which campaign drove those sales, while operations needs to check if inventory can keep up. It's the same data with three very different questions. This shift, where data insights are the first task in any conversation, means that your ability to deliver insights is a skill in demand. When you can understand what businesses want and frame data to answer those needs, you become more than a number cruncher. You become a partner in [Decision-Making](../../Skills/Data%20Science/Decision-Making.md). I encourage you to listen closely for these asks in your own work. Notice the patterns. Notice the needs behind the questions. Therein lies your next big professional opportunity.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Decision-Making](../../Skills/Data%20Science/Decision-Making.md) (1)
> **Definitions:** means that (1), is a  (1)
> **Analogies:** picture (1), for example (1)

#### [Solve the problem of unstructured data](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/solve-the-problem-of-unstructured-data-30269053?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/solve-the-problem-of-unstructured-data-30269053?u=76281980&t=0)** Have you ever opened a giant spreadsheet and thought, ‘What am I even looking at?’ Rows and rows of numbers. Columns with strange labels. Missing values. Duplicates everywhere. It's overwhelming. And here's the point. Businesses have more data than ever, but without structure, it's nothing more than digital clutter. Organizations collect data from sales systems, customer apps, websites, social media. It pours in every second, but much of it sits raw, disconnected, and siloed. When data isn't structured, it can't tell a clear story. Analysts spend hours cleaning, combining, and decoding instead of delivering insights. Leaders get frustrated waiting for answers, or worse, they make decisions based on incomplete information. Think about a healthcare company gathering patient information. If one system lists “DOB,” another uses “Date of birth,” and a third says “Birthdate,” you've got chaos. Without standardization, no one can confidently analyze patient trends. Or imagine preparing a sales dashboard. Half your regions report “USD,” while the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) say just “$.” Unless that inconsistency is fixed, the dashboard shows inflated totals,
>
> **[1:35](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/solve-the-problem-of-unstructured-data-30269053?u=76281980&t=95)** and suddenly a leader thinks revenue doubled when it didn't. [Unstructured Data](../../Skills/Software%20Development/Unstructured%20Data.md) doesn't just cause confusion. It costs money and time. Lost productivity, duplicated efforts, and flawed insights all add up. Data scientists often say 80% of analysis is cleaning the data. That's because structure is the foundation of analytics. Without it, [Dashboards](../../Skills/Data%20Science/Dashboards.md) are incomplete, reports mislead, and businesses risk making the wrong moves. Picture a marketing team presenting campaign results. If the numbers don't match finance’s system, leadership may dismiss both. Not because the campaign failed, but because the data wasn't structured in the first place. Here's the main takeaway. Data without structure is just noise. Start spotting it in your own work. Ask yourself, “Where's the clutter? Where can structure make things clearer?” Each time you bring order to inconsistency, you move one step closer to turning chaos into clarity.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1), [Unstructured Data](../../Skills/Software%20Development/Unstructured%20Data.md) (1), [Dashboards](../../Skills/Data%20Science/Dashboards.md) (1)
> **CLI Commands:** make (2)
> **Env Vars:** dob (1), usd (1)
> **Analogies:** imagine (1), picture (1)

#### [Define the role of a data analyst](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/define-the-role-of-a-data-analyst-30266054?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/define-the-role-of-a-data-analyst-30266054?u=76281980&t=0)** When someone calls you a data analyst, what comes to mind? Maybe it's the image of being buried in spreadsheets. Maybe it's coding late into the night. Or just being seen as the numbers person on the team. But the role is so much more than crunching numbers. Analysts are the bridge between raw data insights and meaningful business action. Businesses rely on analysts to turn data into decisions. At its core, your role is to translate. You take messy, raw data and transform it into insights that leaders can act on. Picture a product team wondering if a new feature is worth keeping. Raw usage logs might show thousands of clicks. But as an analyst, you notice that while clicks are high, repeat use is low. That shifts the conversation from “it looks popular” to “users tried it once but didn't return.” Analysts don't work in isolation. Executives, marketing, finance, and operations all have their own questions. That's why technical skills aren't enough. You also need listening skills, curiosity, and the ability to reframe vague requests into clear, answerable questions. An executive might ask, “How are we doing?” That's broad. You might clarify, “Do you want overall revenue, customer retention, or product adoption?”
>
> **[1:35](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/define-the-role-of-a-data-analyst-30266054?u=76281980&t=95)** By reframing, you save time and deliver something useful. Analysts use tools like [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md), [SQL](../../Skills/Data%20Science/SQL.md), [Power BI](../../Skills/Data%20Science/Microsoft%20Power%20BI.md), and [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md), but tools are just the means, not the end. The real value comes from interpreting results and communicating them clearly. A dashboard showing declining sales doesn't help by itself. The insight comes when you explain sales dipped after we raised prices in Region A, while Region B held steady. That's the kind of clarity leaders act on. And ultimately, analysts are storytellers. You shape the narrative that makes numbers meaningful because decisions are made by people, and people connect with stories, not spreadsheets. At a quarterly review, you don't just list figures. You guide your audience. “Here's where we started. Here's what changed. Here's where we're heading. So here's the big picture.” Analysts aren't just data workers. They are decision enablers. The next time you're working with data, ask yourself, “Am I just presenting numbers? Or am I helping shape a decision?” The more you lean into that mindset, the more valuable you become.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (1), [SQL](../../Skills/Data%20Science/SQL.md) (1), [Power bi](../../Skills/Data%20Science/Microsoft%20Power%20BI.md) (1), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1)
> **Analogies:** picture (2)
> **CLI Commands:** python (1)
> **Env Vars:** sql (1)


### 2. Build Effective Dashboards

[↑ Back to Table of Contents](#table-of-contents)

#### [Design dashboards for stakeholder needs](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/design-dashboards-for-stakeholder-needs-30282071?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/design-dashboards-for-stakeholder-needs-30282071?u=76281980&t=0)** A dashboard is your first meaningful interaction with data in the analysis process. It's the interface that turns numbers into something you can explore, compare, and interpret. Without it, data sits in rows and tables. Useful, but hard to navigate. With it, you can uncover patterns and answer questions that lead to action. But here's the key. Not every stakeholder cares about the same questions. Executives want to see big-picture revenue trends. Marketing teams track which campaigns drive leads. Regional managers [Zoom](../../Skills/Software%20Development/Zoom.md) in on performance by territory. A dashboard works when it's designed for the people using it, highlighting the metrics that matter most for their decisions. Let's look at an example of how a dashboard brings these different perspectives together in one view. This dashboard was built in [Power BI](../../Skills/Data%20Science/Microsoft%20Power%20BI.md), and it provides a comprehensive overview of marketing and sales in the year 2024 for the fictional company Comsale Incorporated. Each section of the dashboard has been thoughtfully designed to deliver meaningful insights to professionals. It's similar to the design of a website. The most important information appears at the top while supporting details are revealed as you scroll down. At the very top, you'll find the total figures for each key metric: marketing spend, leads, conversions, and revenue.
>
> **[1:36](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/design-dashboards-for-stakeholder-needs-30282071?u=76281980&t=96)** Here you can also utilize important filters such as region to customize your view. Directly below the header, line and bar graphs display monthly trends for marketing spending and sales, allowing you to quickly spot patterns and seasonal trends. On the bottom left, the dashboard features a detailed breakdown by product, showcasing how each product performed in terms of sales and conversions. For those seeking more granular insights, a table is provided to filter data by city and [Marketing Strategy](../../Skills/Data%20Science/Marketing%20Strategy.md). This section is especially useful for drilling down into specific campaigns or geographic areas. This dashboard was built with both marketing and sales professionals in mind. Marketing teams can track how their investments impact sales and identify which channels are delivering the best results. Sales teams may use the product and regional breakdowns to focus their efforts more effectively, and executives or management can see the high-level numbers they need to know where things currently stand. Both groups can leverage the interactive slicers and filters to highlight the data that matters most to them. Remember, stakeholders don't need all the data, they need the right portion. That means choosing metrics that connect directly to decisions. Revenue. Conversions. Leads. [Dashboards](../../Skills/Data%20Science/Dashboards.md) succeed when they start with people, not visuals.
>
> **[3:10](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/design-dashboards-for-stakeholder-needs-30282071?u=76281980&t=190)** Now that you know how to align dashboards with stakeholder needs, I encourage you to ask your next audience, “What do you need this dashboard to help you decide?” Build for that and the results will follow.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Dashboards](../../Skills/Data%20Science/Dashboards.md) (2), [Zoom](../../Skills/Software%20Development/Zoom.md) (1), [Power bi](../../Skills/Data%20Science/Microsoft%20Power%20BI.md) (1), [Marketing Strategy](../../Skills/Data%20Science/Marketing%20Strategy.md) (1)
> **Analogies:** picture (1), similar to (1), such as (1)
> **CLI Commands:** find (1)
> **UI Navigation:** scroll down (1)

#### [Optimize dashboard layout and filters](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/optimize-dashboard-layout-and-filters-30267072?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/optimize-dashboard-layout-and-filters-30267072?u=76281980&t=0)** Have you ever opened a dashboard that felt like staring at a messy kitchen? Charts crammed into every corner. Filters buried. Numbers that don't match. Frustrating, right? That's because a great dashboard isn't just about showing data. It's about making the data easy to interact with so you can drill down, slice, and explore until you find the insight you need. Filters, slicers, and error handling are what turn a static dashboard into a dynamic one. They give different audiences the ability to view the same dataset from their own perspective. Executives can [Zoom](../../Skills/Software%20Development/Zoom.md) out to see overall performance, while managers can filter by product, region, or time frame to answer more specific questions. When these interactive features are missing or poorly designed, your audience has to dig through raw data or bounce between multiple [Dashboards](../../Skills/Data%20Science/Dashboards.md) just to find one answer. But when filters are clear and easy to use, the dashboard becomes a tool for discovery. Here is a sample dashboard built inside of [Power BI](../../Skills/Data%20Science/Microsoft%20Power%20BI.md), a popular [business intelligence](../../Skills/Data%20Science/Business%20Intelligence%20(BI).md) tool. This dashboard is an example that any business-level leader can acquire the insights they need to review and follow up. They only need to search and filter out the data.
>
> **[1:33](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/optimize-dashboard-layout-and-filters-30267072?u=76281980&t=93)** Let's say I am a sales director. I oversee the Eastern region, and I want to look at the performance of this group during the fourth quarter or the last three months of the year. First, I can go to the top level and select the East filter. This provides me with the data for the Eastern region, which includes New York and Boston. Before I continue, I will use this zoom feature to make the marketing and sales graphs more visible. To find out about the fourth quarter, I will go to the filters and select Advanced filtering. Then choose “is after.” Then type in “9/30/2024.” This will then filter out all the other dates except the last three months of the year. As a director, I want to look at the key trends and make inquiries. I want to explore each section, summarize what I am seeing, and inquire to my managers to see what occurred. Because I am in sales, I will focus on the sales numbers. I see lower numbers and sale leads and conversions during November. By city, I notice that the email category has the lowest numbers. Noting this,
>
> **[3:05](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/optimize-dashboard-layout-and-filters-30267072?u=76281980&t=185)** I will send a message to the managers at Boston and New York to inquire further. So remember, a dashboard isn't meant to be a static report. It's a living tool that responds to curiosity. With the right interactive elements, you empower every viewer to explore data from their own perspective and uncover insights that matter most to them.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Zoom](../../Skills/Software%20Development/Zoom.md) (2), [Dashboards](../../Skills/Data%20Science/Dashboards.md) (1), [Power bi](../../Skills/Data%20Science/Microsoft%20Power%20BI.md) (1), [Business intelligence](../../Skills/Data%20Science/Business%20Intelligence%20(BI).md) (1)
> **CLI Commands:** find (3), make (2)
> **UI Navigation:** go to (2), select the (1)
> **Definitions:** is an  (1)


### 3. Craft Compelling Data Stories

[↑ Back to Table of Contents](#table-of-contents)

#### [Build a compelling narrative](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/build-a-compelling-narrative-30264065?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/build-a-compelling-narrative-30264065?u=76281980&t=0)** Have you ever sat through a presentation filled with charts and left thinking, ‘Okay, but so what?’ Numbers alone don't stick. Stories do. From childhood bedtime tales to business boardrooms, stories help us connect, remember, and act. And when it comes to data, a strong narrative can turn information into impact. In this lesson, I'm going to show you how to build a narrative so you can transform numbers into stories people remember. A narrative is simply the storyline that connects your data points together. It has a beginning, middle, and end, just like any good story. Without a narrative, data is just a collection of facts. With a narrative, data becomes a journey. It helps your audience see not just what happened, but why it matters. For example, imagine you're sharing customer churn data. Instead of saying, “Our churn rate increased by 10%,” you might say, “Last quarter, new competitors entered the market. Our churn rose by 10%. Here's what we did to respond and what we'll do next.” That's a narrative. Every strong narrative has three parts. Context is your setup: where things stand today. Conflict is the problem or change your data reveals. Resolution is the insight or action
>
> **[1:34](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/build-a-compelling-narrative-30264065?u=76281980&t=94)** that addresses it. For example, let's say you are analyzing website traffic. The context is traffic has been steady for six months. The conflict is in the past two weeks, visits dropped by 20%. The resolution is the dip matches when our ad campaign ended. So restarting campaigns could bring traffic back. Your story has to resonate with your specific audience. Executives may want a high-level strategic narrative. Operations teams want details. For example, if your finance team hears that the revenue dipped, they will want details about the budget impact. If the marketing team hears the same, they will want campaign performance data. Both audiences care about the dip. But the narrative you build shifts depending on who's listening. A narrative isn't just about the pieces. It is also about the flow. One point should lead naturally to the next. An uneven story loses attention. A smooth flow keeps your audience engaged and makes your insights memorable. Think of a quarterly report. You might start with, “We grew 15% year over year.” Then flow into, “That growth came mainly from new customers.” Then resolve with, “To keep this growth, we need to focus on customer retention
>
> **[3:09](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/build-a-compelling-narrative-30264065?u=76281980&t=189)** next quarter.” Each idea builds on the last. Now that you know how to frame data with context, conflict, and resolution, I encourage you to practice turning one of your charts into a short story. Ask yourself, “What's the setup? What's the problem? What's the outcome?” Do this and you won't just present data. You will also inspire action.

> [!info]- Semantic Content
>
> **Analogies:** for example (3), just like (1), imagine (1)
> **Prerequisites:** setup (2)

#### [Visualize data with purpose](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/visualize-data-with-purpose-30270061?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/visualize-data-with-purpose-30270061?u=76281980&t=0)** Have you ever sat in a meeting where the slides were packed with charts, but none of them seemed to tell a clear story? That's what happens when visuals are used without purpose. Every chart should exist to answer a question or prove a point. In [Data Storytelling](../../Skills/Data%20Science/Data%20Storytelling.md), visuals are not decoration-- they're evidence. In this lesson, you'll see how to choose visuals that help identify problems, clarify what the data is showing, and provide evidence for your findings. The right chart can make an issue visible, turning confusion into clarity. Imagine I'm a regional marketing director, and I want to present my Q4 campaign results to executives. Overall, performance was strong, but there are areas that need improvement. I've noticed that our email channel underperformed in Boston and New York, especially during November and December 2024, when overall sales declined. Identifying where campaigns fall short-- and why-- is essential for improving results. Here's a sample slide where I've pinpointed the issue within the email channel. Right away you can see this slide focuses on the Eastern Region during the fourth quarter. Notice that it includes only three main visuals.
>
> **[1:34](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/visualize-data-with-purpose-30270061?u=76281980&t=94)** The first shows marketing performance across four channels, highlighting a 253% return on investment overall. This helps me emphasize that my campaigns are largely effective. The second visual zooms in on [Email Marketing](../../Skills/Data%20Science/Email%20Marketing.md) ROI, which shows a 21% loss, clearly identifying it as a problem area. Finally, the trend chart reveals a sharp decline in engagement and conversions during November and December, confirming the issue visually. After presenting what's happening and showing the evidence, it's time to recommend next steps to improve performance. In this example, the visuals didn't just display data: They exposed the problem. The comparison chart revealed where performance dropped and the trend chart confirmed why it mattered. That's the power of using visuals with purpose. When creating your own [Dashboards](../../Skills/Data%20Science/Dashboards.md) or presentations, remember, not every visual tells the full story. Some exist to uncover the issue and set the stage for what comes next. Start with clarity, focus on the problem, and let your visuals guide the conversation toward understanding.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Storytelling](../../Skills/Data%20Science/Data%20Storytelling.md) (1), [Dashboards](../../Skills/Data%20Science/Dashboards.md) (1)
> **CLI Commands:** make (1)
> **Env Vars:** roi (1)
> **Analogies:** imagine (1)

#### [Conclude with insights and action](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/conclude-with-insights-and-action-30268063?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/conclude-with-insights-and-action-30268063?u=76281980&t=0)** Too many presentations end before they make an impact. The charts are clear, the data is sound, but the story fades without a next step. Insight without action leaves an audience informed but unsure. A strong data story ends with direction. The conclusion is where evidence becomes strategy and analysis leads to decision. Numbers don't live in isolation. They connect to choices leaders must make. This is where the question becomes, “So what should we do?” Actions should be specific, realistic, and tied directly to evidence. Generic statements like “Improve sales” aren't enough. Clear data-driven recommendations move ideas forward. Let's dive back into the sample presentation. Imagine I'm a regional marketing director, presenting my Q4 campaign results to fellow directors and the Vice President of Sales and Marketing. I begin by sharing the overall results. “Our campaigns generated a 220% return on investment from marketing spend.” Great news that sets a positive tone. I also highlight that the eastern region achieved a 50% sales conversion rate. However, I point out a decline in sales
>
> **[1:33](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/conclude-with-insights-and-action-30268063?u=76281980&t=93)** during November, which signals where we need to focus next. Now I take a closer look at the Eastern Region. I break down performance by city, focusing on Boston and New York, and examine the subscription sales data. This is where I identify the issue: the email channel. Compared to other marketing channels, email only accounts for about 10% of total sales leads and less than 10% of all sales conversions. To support this, I show the data. Across four channels, we're seeing a 253% return on investment, but the email channel by itself shows a 21% decline. Then I display a visual that makes this even clearer: a chart showing the overall drop during the final months of 2024. After establishing the problem and supporting it with data and visuals, it's time to present my recommendations. I keep them focused, actionable, and tied directly to the insights I've just shared. In this case, I recommend ending the [Email Marketing](../../Skills/Data%20Science/Email%20Marketing.md) channel and reallocating that budget to stronger performers. Based on projections, that shift could generate an additional $57,000 in revenue. The way you deliver
>
> **[3:08](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/conclude-with-insights-and-action-30268063?u=76281980&t=188)** your conclusion shapes whether people act on it. Your tone should be confident, but encouraging. Use clear, simple language. End with a call to action, whether it's a decision, a next step, or a question for further inquiry. Now that you know how to summarize findings, connect visuals to decisions, and to recommend actions, I encourage you to practice with your own data stories. Next time you present, don't just stop at the charts. Make sure you end with clarity and confidence. Push your story all the way to the “What's next?” That's how you turn data into decisions-- and stories into impact.

> [!info]- Semantic Content
>
> **CLI Commands:** make (3)
> **Analogies:** imagine (1)


### 4. Choose the Right Format for the Job

[↑ Back to Table of Contents](#table-of-contents)

#### [Decide between a dashboard and a story](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/decide-between-a-dashboard-and-a-story-30281051?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/decide-between-a-dashboard-and-a-story-30281051?u=76281980&t=0)** Have you ever shared a dashboard with your team and heard, “Okay. But what's the story here?” Or told a great story in a presentation and someone asked, “Can you show me the data?” That happens because [Dashboards](../../Skills/Data%20Science/Dashboards.md) and data stories serve two different but equally important purposes. In this lesson, you'll see how to decide which format to use depending on your goal, audience, and context. Dashboards are for exploration. They help you ask what's happening and find patterns you didn't expect. A dashboard is like a living workspace. It updates in real time and helps you test a hypothesis on the fly. Use them when you're investigating performance, monitoring trends, or validating assumptions. Data stories, on the other hand, are for communication. They help you explain why it's happening and what to do next. Stories give shape to your insights, connecting cause, effect, and action. Use them when you're presenting findings, persuading a team, or guiding decisions. Here's a simple way to decide. Purpose: if you're exploring, use a dashboard. If you're explaining, use a story. Audience: If your audience wants to interact with the data, use a dashboard. If they want to understand your conclusion, use a story. And timeframe: if the goal is ongoing monitoring,
>
> **[1:35](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/decide-between-a-dashboard-and-a-story-30281051?u=76281980&t=95)** dashboard. If it's a one-time decision or presentation, story. Let's look at an example. Imagine you're a marketing manager reviewing campaign results. You start with a dashboard to compare regional performance and discover that engagement in the East dropped last quarter. That's exploration. Once you understand the what, you create a data story that explains why. Maybe budget shifts in ad fatigue. And what to do next: That's communication. The key is not to think of one as better than the other, but to use the right tool for the right job. Dashboards help you discover insights. Data stories help you deliver them.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Dashboards](../../Skills/Data%20Science/Dashboards.md) (3)
> **CLI Commands:** find (1)
> **Analogies:** imagine (1)
> **Best Practices:** the key is (1)

#### [Integrate dashboards and data stories](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/integrate-dashboards-and-data-stories-30273062?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/integrate-dashboards-and-data-stories-30273062?u=76281980&t=0)** You've built your dashboard. You've discovered your insights. Now comes the question: How do you bring it all together? [Dashboards](../../Skills/Data%20Science/Dashboards.md) help you explore data, and data stories help you explain what's happening. But when you combine these two parts, that's where data truly drives action. Adopting an integration mindset means seeing dashboards and stories as two stages of a continuous cycle of insight and action. Step one: explore. Use dashboards to uncover patterns and validate findings. Step two: explain. Turn those findings into a story that gives meaning and context. Step three: act. Use the story to guide decisions. And step four: evaluate. Return to the dashboard to measure results and refine your approach. For example, a data analyst might use [Power BI](../../Skills/Data%20Science/Microsoft%20Power%20BI.md) to identify key trends. Then share the story behind them through [PowerPoint](../../Skills/Cloud%20Computing/Microsoft%20PowerPoint.md) or teams. As new data arrives each quarter, they revisit the dashboard, reassess the narrative, and fine-tune the message. This creates a living loop where analysis and communication evolve together. The story doesn't always have to live outside the dashboard.
>
> **[1:33](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/integrate-dashboards-and-data-stories-30273062?u=76281980&t=93)** You can embed [Storytelling](../../Skills/Web%20Development/Storytelling.md) directly into visuals using clear labels, annotations, and concise written insights. Adding a note such as “Notice the spike in March from product promotion” or using color to highlight key trends helps your audience see not just what the data shows, but why it matters. In a business-use case, dashboards and stories work together to support ongoing improvement. When a company launches a new campaign, the dashboard monitors spend, leads, and revenue in real time, while the story interprets those numbers and recommends adjustments. As performance shifts, the dashboard updates and the narrative evolves, driving continuous progress. Successful integration requires both parts to be strong. If either is weak, the process suffers. An ineffective dashboard undermines the story, and a weak story renders even the best dashboard meaningless. To maintain trust, keep visuals aligned, ensure consistent context-- and update both whenever the data changes. Ultimately, dashboards and stories aren't competitors. They're partners.
>
> **[3:06](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/integrate-dashboards-and-data-stories-30273062?u=76281980&t=186)** Dashboards uncover the truth. Stories share it with intention and impact. By treating dashboards as living sources of truth and stories as evolving messages, you create a continuous loop of learning and action.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Dashboards](../../Skills/Data%20Science/Dashboards.md) (7), [Power bi](../../Skills/Data%20Science/Microsoft%20Power%20BI.md) (1), [Powerpoint](../../Skills/Cloud%20Computing/Microsoft%20PowerPoint.md) (1), [Storytelling](../../Skills/Web%20Development/Storytelling.md) (1)
> **Analogies:** for example (1), such as (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Share insights confidently](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/share-insights-confidently-30282072?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-analytics-dashboards-vs-data-stories-28285407/share-insights-confidently-30282072?u=76281980&t=0)** Data only makes an impact when it is understood and acted on. In this course, you've seen how to make that happen by choosing the right format to make your data heard. You explored why insights matter, how [Dashboards](../../Skills/Data%20Science/Dashboards.md) reveal meaning, and how stories inspire action. Then you discovered how to combine both into a continuous cycle of exploration, communication, and improvement. Now you are ready to move beyond analysis and share insights with confidence. When you present data, you are not just reporting. You are guiding, understanding, and shaping decisions. For further learning on dashboards and data stories, I recommend checking out this [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) Learning module on building dashboards in [Power BI](../../Skills/Data%20Science/Microsoft%20Power%20BI.md). It's a great way to get started with creating your own dashboards. [Canva](../../Skills/Web%20Development/Canva.md) also has a YouTube channel with excellent resources on [Data Storytelling](../../Skills/Data%20Science/Data%20Storytelling.md) such as this video. Finally, connect with me on [LinkedIn](../../Skills/Web%20Development/LinkedIn.md). I love to hear about your data journey and how this course helped you grow. As you take these skills forward, remember: clarity builds confidence. Lead with purpose, design with empathy, and tell stories that move people to act.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Dashboards](../../Skills/Data%20Science/Dashboards.md) (4), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Power bi](../../Skills/Data%20Science/Microsoft%20Power%20BI.md) (1), [Canva](../../Skills/Web%20Development/Canva.md) (1), [Data Storytelling](../../Skills/Data%20Science/Data%20Storytelling.md) (1)
> **CLI Commands:** make (2)
> **Analogies:** such as (1)


## Instructor

- [Madecraft](../../Instructors/Data%20Science/Madecraft.md)
- [Tom Themeles](../../Instructors/Data%20Science/Tom%20Themeles.md)

## Skills Covered

- Dashboards
- Data Analytics

## Path Context

### In [Become a Data Analytics Specialist](../../Paths/Data%20Science/Learning%20Paths/Become%20a%20Data%20Analytics%20Specialist.md)
← [Learning Data Analytics Part 2- Extending and Applying Core Knowledge](Learning%20Data%20Analytics%20Part%202-%20Extending%20and%20Applying%20Core%20Knowledge.md) | **5 of 10** | [Statistics Foundations 1- The Basics](Statistics%20Foundations%201-%20The%20Basics.md) →

## Appears In

- [Become a Data Analytics Specialist](../../Paths/Data%20Science/Learning%20Paths/Become%20a%20Data%20Analytics%20Specialist.md)

## Related Courses

_Courses sharing skills:_

- [Creating Interactive Tableau Dashboards](Creating%20Interactive%20Tableau%20Dashboards.md) — Data Analytics, Dashboards
- [Data Science and Analytics Career Paths and Certifications- First Steps](Data%20Science%20and%20Analytics%20Career%20Paths%20and%20Certifications-%20First%20Steps.md) — Data Analytics
- [Tableau and R for Analytics Projects](Tableau%20and%20R%20for%20Analytics%20Projects.md) — Data Analytics
- [Power BI Challenges- 15 Skills-Building Analytics Exercises for Data Professionals](Power%20BI%20Challenges-%2015%20Skills-Building%20Analytics%20Exercises%20for%20Data%20Professionals.md) — Data Analytics
- [Power Bi Dashboards For Beginners](Power%20Bi%20Dashboards%20For%20Beginners.md) — Dashboards

---

[↑ Back to top](#)