---
type: course
cssclasses:
  - lle-course
  - lle-level-advanced
slug: excel-working-together-with-power-query-and-power-pivot
url: "https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot"
duration_minutes: 51
duration: 51m
level: Advanced
updated: 3/6/2023
learners: 11551
skills:
  - Microsoft Power Query
  - Microsoft Excel
  - PowerPivot
exercise_files: true
thumbnail: "https://media.licdn.com/dms/image/v2/C560DAQFXhpiOALCbIg/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1678465355187?e=2147483647&amp;v=beta&amp;t=hNdr8S6uC6UbC_NBRRdFD79AjmI9mENRHcRJzk6qPGw"
linkedin_topic: Data Science
learning_paths:
  - '[Master Advanced Excel Data & Analytics Skills](../../Paths/Data%20Science/Learning%20Paths/Master%20Advanced%20Excel%20Data%20%26%20Analytics%20Skills.md)'
prev_courses:
  - '[Excel VBA- Process Modeling](Excel%20VBA-%20Process%20Modeling.md)'
next_courses:
  - '[Using Python with Excel](Using%20Python%20with%20Excel.md)'
path_nav: '[{"path":"Master Advanced Excel Data & Analytics Skills","position":3,"total":7,"prev":"Excel VBA- Process Modeling","next":"Using Python with Excel"}]'
path_count: 1
tags:
  - course
  - topic/data-science
  - skill/microsoft-power-query
  - skill/microsoft-excel
  - skill/powerpivot
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Data%20Science/Excel-%20Working%20Together%20with%20Power%20Query%20and%20Power%20Pivot.md)

![Excel: Working Together with Power Query and Power Pivot](https://media.licdn.com/dms/image/v2/C560DAQFXhpiOALCbIg/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1678465355187?e=2147483647&amp;v=beta&amp;t=hNdr8S6uC6UbC_NBRRdFD79AjmI9mENRHcRJzk6qPGw)

# Excel: Working Together with Power Query and Power Pivot

> The Power Query and Power Pivot features in Microsoft Excel can make a powerful combination. Power Query enables you to discover, connect to, and import data, and Power Pivot lets you quickly model that data. In this concise course, Excel power user Joshua Rischin shows how to work seamlessly with Power Query and Power Pivot. Joshua walks step-by-step through using Power Query to select data, prep

> [LinkedIn Learning](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot) | 51m | Advanced | 12K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (2 videos)
  - [Getting the most out of your data](#getting-the-most-out-of-your-data)
  - [What you should know](#what-you-should-know)
- [**1. Understanding Power Query and Power Pivot**](#1-understanding-power-query-and-power-pivot) (1 videos)
  - [How Power Query and Power Pivot work together](#how-power-query-and-power-pivot-work-together)
- [**2. Using Power Query**](#2-using-power-query) (5 videos)
  - [Select your data](#select-your-data)
  - [Prepare your query](#prepare-your-query)
  - [Use a query to cleanse data](#use-a-query-to-cleanse-data)
  - [Enhance your query](#enhance-your-query)
  - [Prepare data for Power Pivot](#prepare-data-for-power-pivot)
- [**3. Using Power Pivot**](#3-using-power-pivot) (6 videos)
  - [Create your data model](#create-your-data-model)
  - [Import additional data](#import-additional-data)
  - [Build relationships](#build-relationships)
  - [Create lookups as new fields](#create-lookups-as-new-fields)
  - [Analyze data using PivotTables](#analyze-data-using-pivottables)
  - [Analyze data using PivotCharts](#analyze-data-using-pivotcharts)
- [**4. Using Power Query with Power Pivot**](#4-using-power-query-with-power-pivot) (5 videos)
  - [Scenario 1: Refresh source data](#scenario-1-refresh-source-data)
  - [Scenario 2: Updating queries](#scenario-2-updating-queries)
  - [Scenario 3: New reports](#scenario-3-new-reports)
  - [Scenario 4: New source data](#scenario-4-new-source-data)
  - [Scenario 5: Finessing reports](#scenario-5-finessing-reports)
- [**Conclusion**](#conclusion) (1 videos)
  - [Next steps](#next-steps)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Getting the most out of your data](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/getting-the-most-out-of-your-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/getting-the-most-out-of-your-data?u=76281980&t=0)** - [Josh] [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) continues to embrace the wonderful world of analytics. It seems like almost every day a new feature is being released, making it increasingly easy for even the novice user to take data and turn it into a powerful story. This story may be used to drive better performance or perhaps influence government policy setting. In this course, I'm going to show you how to quickly import data into an Excel workbook and then seamlessly reshape it using a query. And by the way, with Excel's [Power Query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) feature, you can easily achieve this without having to write a single line of code. We'll then cover how to merge different data sources together by creating a data model using Excel's Power Pivot. And finally, I'll show you how to take data from your model and turn it into an interactive visualization using some of Excel's powerful inbuilt tools. I'm Josh Rischin and I've been working with Excel for more than 20 years now, and I'm super passionate about helping individuals and enterprises make more evidence-based decisions by unlocking the value of their data. Now, I'm sure you're itching to get started. So, come and join me on this [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) Learning journey as we explore how to work together with Excel's Power Query and Power Pivot.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (7), [Power query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) (2), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (1)
> **CLI Commands:** make (1)
> **Speakers:** - [josh] (1)

#### [What you should know](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/what-you-should-know?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/what-you-should-know?u=76281980&t=0)** - [Instructor] Throughout this course, you'll notice that I'm using a desktop version of [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md). If you are too but are working with say an older version of Excel, then you may see a compatibility warning pop up when using some of the exercise files. If this happens, then simply go ahead and click on Close, and you're good to go. It's also worth mentioning that at the time of recording, the Excel add-ins that I demonstrate in this course, that is Power Pivot and [Power Query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md), were only available in the Desktop version of Excel. Unfortunately, these features were not available on the Mac release of the software. Both Power Query and Power Pivot are available in the subscription version of Excel. That is in [Office](../../Skills/Web%20Development/Microsoft%20Office.md) 365 or [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md). They're also both available in Excel 2019. Now the availability in previous versions of Excel varies. So I encourage you to check support.[office.com](https://office.com) for more details.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (7), [Power query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) (2), [Office](../../Skills/Web%20Development/Microsoft%20Office.md) (2), [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) (1)
> **URLs:** [office.com](https://office.com) (1)
> **UI Navigation:** click on (1)
> **Exercise Files:** exercise files (1)
> **Warnings:** warning (1)
> **Speakers:** - [instructor] (1)


### 1. Understanding Power Query and Power Pivot

[↑ Back to Table of Contents](#table-of-contents)

#### [How Power Query and Power Pivot work together](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/how-power-query-and-power-pivot-work-together?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/how-power-query-and-power-pivot-work-together?u=76281980&t=0)** - Previously just a simple spreadsheeting product, [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) now provides a seamless and complete end-to-end solution from source data to actionable insights via the generation of powerful reports. Now, in this course, we're going to specifically look at two amazing features, [Power Query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) and Power Pivot. They're designed to complement each other. But before we take a look at how this happens, let's just take a step back and look at these two features separately. Firstly, let's take a look at Power Query, which is also known as Get and Transform. Power Query is a data discovery tool. We can take source data from a huge range of both static and live data feeds, and we can then massage it into any view we may choose. We can merge different data sources together. We can extract custom views, we can even Unpivot data, and then go ahead and share our data with other users and all of this, using a code-free process known as Queries. Now let's go ahead and take a look at Power Pivot. Power Pivot is a fantastic way of enhancing your experience through something called a data model. A data model allows you to establish links between tables, just like a relational database. We can also create custom calculations, define KPIs, and then evaluate our experience using Excel's native [Pivot Tables](../../Skills/Data%20Science/Pivot%20Tables.md) and Pivot Charts, and all of this
>
> **[1:38](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/how-power-query-and-power-pivot-work-together?u=76281980&t=98)** without having to write complex formulas and look ups. So how does Power Query and Power Pivot work together then, you might be wondering. Well, it's as simple as this. Power Query is a data-staging process, or in most simple terms, getting your data ready for action. Power Pivot then consumes the data you've prepared and enhances it further, thus preparing it for analysis using Excel's standard features. And then the fun begins. As you start to analyze your data, you will no doubt come across several scenarios that will impact your work. This will include things such as new source data, changes to a query, adding a relationship and that kind of thing. If you've set your work up correctly, making these changes is a breeze and will be dynamically and automatically reflected throughout your work. And all this without having to perform any manual changes such as copying and pasting. Now I'm sure you're really keen to get started with all of this. So let's go ahead and get straight into it.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Power query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) (5), [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (3), [Pivot Tables](../../Skills/Data%20Science/Pivot%20Tables.md) (1)
> **Definitions:** is a  (4), known as (2)
> **Analogies:** such as (2), just like (1)
> **Speakers:** - previously (1)


### 2. Using Power Query

[↑ Back to Table of Contents](#table-of-contents)

#### [Select your data](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/select-your-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/select-your-data?u=76281980&t=0)** - Okay, it's probably stating the obvious that before using [power query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) or power pivot, we need data. Now there's an ever growing number of methods and data sources that are available to use in [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md). If we click on data here and then click on the dropdown next to get data, you can see the vast range of options that we have to select, but to make it easier to understand the concepts of power query and power pivot, I'm actually just going to go ahead and select from file and from tech slash CSV. And I'm going to open this local CSV file called EV sales for King County. You'll find this file in your exercise file pack. Now this file contains data from the Washington State Department of Licensing on electric vehicle sales since 2010. Now to make it a little bit easier, I edited this file to only retain data for the King County. Let's go ahead and select the data and then click on import. Now there's quite a fair bit of data here, so it may take a little while to open up the preview window. Well, you might be lucky and it appears in just a couple of moments. We have some default options at the very top here, we can then choose to transform the data before we even import it, but we can always come back to this later on. So I tend to just go ahead and click on load. Now there's roughly 150,000 rows of data that's been imported. So we may just need to be patient at this stage. And as you can see in just a couple of moments, the data has been included in our Excel file.
>
> **[1:35](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/select-your-data?u=76281980&t=95)** If we click on the data menu option here and then click on existing connections, you'll see that the connection has been identified in Excel. And at some stage down the track, we'll be able to update these data and it will automatically flow through into our workbook. Let's go ahead and click on cancel. And the last thing I tend to do at this stage is give the worksheet a more meaningful name, such as say, data and let's hit enter on the keyboard. And just like that you've connected to a data source using power query. You are now ready to start doing some pretty cool stuff with your data.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Power query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) (3), [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (3)
> **UI Navigation:** click on (7), dropdown (1), select the (1)
> **CLI Commands:** make (2), find (1)
> **Env Vars:** csv (2)
> **Analogies:** such as (1), just like (1)
> **Exercise Files:** exercise file (1)
> **Speakers:** - okay (1)

#### [Prepare your query](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/prepare-your-query?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/prepare-your-query?u=76281980&t=0)** - The best way to prepare our data is to set up something called a query. A query applies steps or mashes up our data, making it easier to analyze down the track. Let's head over to the Query Menu Option here, and then go ahead and select Edit. Clicking this button opens up the [Power Query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) Editor window, and you'll notice [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md)'s attempt at determining the data type for each column, such as the DOL transaction date here, which is the Department of Licensing transaction date. The calendar icon here identifies that we're working with a date field. When using the query editor, it's only a preview. So any edits that we make here don't actually impact the underlying source data, which is the CSV file. And in fact, when we run the query, it's only applying changes in our Excel data model, not the CSV data that we connected to earlier. Have a look on the right hand side here under Query Settings. You'll see that we already have some applied steps, but how'd this happen? We've only just imported the data. Well, when we actually imported our data a little bit earlier, Excel automatically created the start of a query for us. How neat is that? Let's now take a look at some cool ways that we can cleanse and prepare our data, making it ready to be used for analytical purposes.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (3), [Power query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) (1)
> **Env Vars:** csv (2), dol (1)
> **CLI Commands:** make (1)
> **Analogies:** such as (1)
> **Prerequisites:** set up (1)
> **Speakers:** - the (1)

#### [Use a query to cleanse data](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/use-a-query-to-cleanse-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/use-a-query-to-cleanse-data?u=76281980&t=0)** - [Instructor] Before we start using our data for analytical purposes, we really should clean it up first. Now, cleaning it up can mean many different things, everything from say changing column headings to splitting columns and that kind of thing. But how about we explore this a little bit further using a couple of examples. To make it easier to understand these concepts, make sure that you have the [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) file open for this movie, and then go ahead and click on query and then select edit, which opens the query editor. Now remember, when using the query editor here, it's only a preview. So any changes that we make don't actually impact the underlying data, which is the CSV file that we have linked to. Under home here, you'll see that we have quite a few different options here for editing and transforming our data. But what we're going to do is select transform to bring up some more advanced options. Now let's start by removing a few columns that we don't actually need in our data. For example, the VIN, which is the Vehicle Identification Number, is something that isn't really going to add a huge amount of value when it comes time to analyzing our data. So I'm simply going to select the column and have a look off to the right under applied steps as I hit delete under the keyboard. You'll see that a new applied step called Removed Columns has been included. Now it actually hasn't deleted the column from our underlying data, I only removed it from our preview here in the query editor. So let's say that we've made a mistake
>
> **[1:35](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/use-a-query-to-cleanse-data?u=76281980&t=95)** and we actually do want to include this column, simply click on the X next to Remove Columns. And you'll see that the VIN has reappeared once more. But I actually do want to remove this column. So I'm going to select it once more and then hit delete on the keyboard. And the applied step has been added once more. Now let's have a look at the sale price here. Once again, this is something that I don't think is going to add a huge amount of value because it appears to be incomplete. My guess is it wasn't a mandatory field at the point of [Data Collection](../../Skills/Data%20Science/Data%20Collection.md). So I'm simply going to select this column as well. Hit delete on the keyboard. Now you may wish to remove some other columns here because not all of them are going to add value when it comes time to analyzing the data. Now, the last thing that you may wish to do here is change some of the column headings, for example, the DOL transaction date, I don't think is going to help a huge amount. I think it would look a lot cleaner if we just had transaction date. DOL just stands for the Department of Licensing. And I think we can simply remove this acronym by hitting delete on the keyboard and then hitting enter. And you'll see that a new applied step has been added off to the right called Renamed Columns. Okay, to execute this query now, simply click on home and then select close and load. Now we have over a hundred thousand rows of data here, so it may take a little while to load, so be patient. But once done, you will notice that all
>
> **[3:10](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/use-a-query-to-cleanse-data?u=76281980&t=190)** of the query steps have been applied. The columns that we deleted, you can't see here. And the transaction date that had DOL before has been removed and it just says transaction date. At this point, I suggest that you save your work. The brilliant part about all of this is Excel has saved these steps. And so the more records that we have, for example, if they're added to our source data, seeing them appear here is as simple as hitting refresh, but don't worry. We'll go ahead and cover this further in another video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (2), [Data Collection](../../Skills/Data%20Science/Data%20Collection.md) (1)
> **Env Vars:** dol (3), vin (2), csv (1)
> **UI Navigation:** click on (3), select the (1)
> **CLI Commands:** make (3)
> **Analogies:** for example (3)
> **Definitions:** stands for (1)
> **Prerequisites:** before we start (1)
> **Speakers:** - [instructor] (1)

#### [Enhance your query](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/enhance-your-query?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/enhance-your-query?u=76281980&t=0)** - [Instructor] Once you've cleansed your data, did you know that there are tons of ways to enhance your query, making it even easier to analyze later on? Let's explore a few. Make sure that the [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) file for this video is open. And then go ahead and click on Query, and then Edit to open up the query editor. What you'll notice here is that for every transaction, there's a make and a model. For example, we have the Nissan Leaf. Now, I like to make it clear at a glance, which one you switch. So take a look at this neat feature. Let's go ahead and select the Make column, and go ahead and click on Transform. Now let's click on Format and then select Upper Case. You'll see that all of the makes have been changed from title case to upper case. And you'll see that the applied step has been created off to the right called upper case text. Now let's go ahead and look at the very first column, which is the clean alternative fuel vehicle type. If we click on the dropdown box here, which is the filter, you'll see that we only have two different values in this column. One being the battery electric vehicle, and the other being the plugin hybrid electric vehicle. Now, I don't know about you, but I don't really think that the acronyms in brackets add much value here. So how about we create a query step to remove them? To do this,
>
> **[1:32](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/enhance-your-query?u=76281980&t=92)** just simply make sure that the column is selected, and then go ahead and click on the dropdown box next to Extract. And then we're going to select Text before delimiter. And when the dialog box appears, simply type in a space, and then open brackets, and then click on OK. And have a look at what happens. The acronyms that we had in brackets have been removed and you'll see that a new applied step across to the right has been created, called the Extracted text before delimiter. And lastly, how about we go ahead and go create a new column that merges the make with the model? This is sometimes referred to as a concatenation. And the reason that we do this is we might just want to analyze the make and model as one column later on. To do this, let's go ahead and click on Add column, and then select Add custom column, which is this button right here. When the dialog box appears, let's go ahead and give it a more meaningful name than custom. We'll call it, say, make forward slash model. And then I'm just going to hit Delete on the keyboard to get rid of the default text that was there. And under the custom column formula, I need to do something that allows these different fields to be joined together. So simply double click on Make, and then type ampersand, double inverted commas, colon, space,
>
> **[3:07](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/enhance-your-query?u=76281980&t=187)** and you'll see that we have some custom texts that has been added in the middle. After the second double quotation, let's just click on ampersand, and then double click on model, and then go ahead and click on OK. And have a look at what happens here. A new column has been created, which has both the make and the model. How neat is that? Now let's go ahead and click on Home, then click on Close and Load. Now, it may take a couple of moments, because we have just over 150,000 rows of data. So be patient. But in just a couple of moments, the query that we have prepared has been applied to all of our data, including the new column that we've created, which is a concatenation of the make and the model. You'll see it all the way off to the right here. What you have just learned is how to make a few enhancements to your query. There are a ton more that you can do. So I suggest you take the time to play around with a few more.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (1)
> **UI Navigation:** click on (13), dropdown (2), select the (1)
> **CLI Commands:** make (12)
> **Definitions:** is a  (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Prepare data for Power Pivot](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/prepare-data-for-power-pivot?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/prepare-data-for-power-pivot?u=76281980&t=0)** - [Instructor] Once your data has been cleansed and prepared using [Power Query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md), I find that it's best to analyze it using Power Pivot. Power Pivot is designed to work seamlessly with Power Query, and preparing your data to be used in Power Pivot is a piece of cake. But before we get too excited and carried away here, there's just a couple of small steps we need to take care of first. I suggest that you have the [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) file for this video open. You'll see that what we have is a Power Query that's been prepared earlier. If we select Query and then click on Edit, the Power Query Editor window will open, and straightaway you can see that it's a relatively sophisticated query because we have quite a few applied steps. Okay, let's go ahead and close and load the query. And this won't take too long because we haven't actually made any changes. Okay, to use Power Pivot, you need to make sure that you can see the Power Pivot menu option. As you can see, it doesn't appear here because I've removed it for this video. Let's go ahead and right click anywhere at the very top here. Any of the menus will bring up this step. Once you've right clicked, select Customize this Ribbon, and under Customize this Ribbon main tabs, you should be able to say Power Pivot here. Let's go ahead and select the tick next to Power Pivot, and then click on OK. And if we select Power Pivot now, you'll see that various menu options have appeared. Once you can see these options, well then, guess what. Just like that, Excel is ready
>
> **[1:33](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/prepare-data-for-power-pivot?u=76281980&t=93)** to integrate your Power Query with Power Pivot.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Power query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) (5), [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (2)
> **UI Navigation:** click on (2), select the (1)
> **CLI Commands:** find (1), make (1)
> **Definitions:** is a  (2)
> **Analogies:** just like (1)
> **Best Practices:** it's best to (1)
> **Speakers:** - [instructor] (1)


### 3. Using Power Pivot

[↑ Back to Table of Contents](#table-of-contents)

#### [Create your data model](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/create-your-data-model?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/create-your-data-model?u=76281980&t=0)** - [Instructor] Let's say that you've created an [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) file and have connected with a data source using [Power Query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md). Now assume that you're ready to analyze your data and have decided that Power Pivot is the way to go, given it's seamless integration with Excel's Power Query. With Excel now set up and ready with Power Pivot, the first step is to create a data model. To do this, navigate to the Power Pivot menu and then just go ahead and click on Manage. This opens up the Power Pivot data model window. But before we go any further, we need to make sure that we are connected with the right data source. As you can see here, under existing connections, we don't have a Power Pivot data connection yet. We do have a workbook connection which is the query that we created a little bit earlier, but we need a Power Pivot data connection before we can start to use its full features. So let's go ahead and click on Close. And this step is really important. Rather than connecting with raw data, we must connect with the Power Query that we created a little bit earlier. So we're not going to connect with this data source here, not directly; we're going to create a link to it. So let's go ahead and select Query and then go ahead and click on Load To, and this is really important. We want to make sure that we select Only Create Connection and then we want to select Add this data to the Data Model. And now just go ahead and click on OK. When the warning message pops up, just go ahead and click on OK.
>
> **[1:32](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/create-your-data-model?u=76281980&t=92)** It's just a default warning that Excel's letting us know that we may lose some data if we make any changes. Now, it's a default warning and we can just go ahead and click on OK with confidence. Now, be patient at this point because it may actually take a few moments to create the data model. It's also connecting with about 150,000 rows of data. Once complete, let's head over to the Power Pivot menu and then go ahead and select Manage. And you'll see a preview of the data has been created, and this data looks similar to the Power Query. Now, to double check that we've created a connection correctly, let's go ahead and click on Existing Connections once more. And you'll now see that we have a Power Pivot data connection which is exactly what we expected to see. It's important to note here that the connection is a query rather than just data. This essentially means that we can make changes to the query down the track, and it will automatically flow through into the data model, but this is something that we'll come back to later on. And just like that, you have now created a Power Pivot data model.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (4), [Power query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) (4)
> **UI Navigation:** click on (7), navigate to (1)
> **CLI Commands:** make (4)
> **Warnings:** warning (3)
> **Definitions:** is a  (1), means that (1)
> **Analogies:** similar to (1), just like (1)
> **Prerequisites:** set up (1)
> **Speakers:** - [instructor] (1)

#### [Import additional data](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/import-additional-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/import-additional-data?u=76281980&t=0)** - [Instructor] To get the full value out of [PowerPivot](../../Skills/Data%20Science/PowerPivot.md), we need to import another data source and link the two together using something called a relationship. And we'll come to this in a moment. You'll notice here on the worksheet called LOC type that we have a simple table with two columns, location and type. The location is simply a list, a unique list of locations that match, or at least it should match what appears here in column K. If we go back now to the worksheet called LOC type, you'll see that we have a second column, which is called type, and this is simply a classification that I've created myself. And that's allowing me to tag the location as either being a city or a town. And eventually when we've linked to these two together, we'll be able to do some fancy slicing and dicing of our data. But before we can do that, we actually need to add this table into our data model. And this is really simple. Just go ahead and highlight columns A and B, select PowerPivot, and then go ahead and click on add to data model. When the dialog box appears, make sure that my table has headers has been selected because you can see that we have headers here. Go ahead and click on OK. And in just a couple of moments, the new table has been added to our data model. I suggest at this point changing the default name that has been created from table three to something a little bit more meaningful, such as location type, and then hit enter on the keyboard. And after a couple of moments,
>
> **[1:37](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/import-additional-data?u=76281980&t=97)** what you'll be able to do is go ahead and click on diagram view. And what you can see here is we now have two tables in our data model, the original query that we created earlier, and also the location type, which we just created then. You are now ready to link the two together using something called a relationship.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [PowerPivot](../../Skills/Data%20Science/PowerPivot.md) (2)
> **UI Navigation:** click on (3)
> **Env Vars:** loc (2)
> **CLI Commands:** make (1)
> **Definitions:** is called (1)
> **Analogies:** such as (1)
> **Speakers:** - [instructor] (1)

#### [Build relationships](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/build-relationships?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/build-relationships?u=76281980&t=0)** - With the [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) exercise file for this video open, make sure that you have the Power Pivot data model open by selecting Power Pivot, and then clicking on Manage. Now let's go ahead and click on Diagram View. And you'll see what we have here, two data sources in our data model. But before we can start making the most of Power Pivot's relational database features, we have to link these two tables together. Why, you might be wondering? Well, if we go back to the Data view here, what you'll notice is that we have a field called Type in the Location Type tab, but this field here doesn't appear anywhere in the EV Sales, but we want to include that field here somewhere so that we can do some deeper analysis later on. Luckily, we have a common field that can link the two together. And that's called City in this table called EV Sales. We're going to use this field to link the two tables together. In the Excel world, this is known as a lookup. In Power Pivot, it's called a relationship. And the brilliant part about it is we don't need to write any formulas. I'll show you how. Let's click on Diagram View. And what you'll see is we have the two data sources. What we want to do now is take the field called City and drag it over Location and let go of the mouse. Now, don't worry.
>
> **[1:32](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/build-relationships?u=76281980&t=92)** Even though these fields are given different names, they actually contain the same data elements, and we have linked the two tables together. Now, it's not overly easy to see this right now, but bear with me. We'll get there soon. And just like that, you have now created a relationship in Power Pivot.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (2)
> **UI Navigation:** click on (2)
> **CLI Commands:** make (1)
> **Cross-References:** go back to (1)
> **Exercise Files:** exercise file (1)
> **Definitions:** known as (1)
> **Analogies:** just like (1)
> **Speakers:** - with (1)

#### [Create lookups as new fields](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/create-lookups-as-new-fields?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/create-lookups-as-new-fields?u=76281980&t=0)** - [Instructor] Now that we've created a link between two data sources in [PowerPivot](../../Skills/Data%20Science/PowerPivot.md), wouldn't it be wonderful to see this all come together in one view, one table? Luckily this is incredibly easy using a feature in PowerPivot called custom calculations, or [DAX](../../Skills/Data%20Science/DAX.md), D-A-X, which stands for data analysis expressions. Now DAX can be used for doing all sorts of fancy things with your data, such as creating new calculations, new views, and that kind of thing, and all this without having to write complex formulas. I suggest you have the [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) file open for this video to follow along with me, and from the PowerPivot menu, go ahead and select manage. This opens up the data model. Once open, what you'll see is we have two tabs, one for the data source called EV sales, which is our raw data, and another called location type. Now, if we go ahead and select diagram view, you'll see that we've actually created a relationship that's allowing us to link these two tables together. And you'll see the green outline in each of the tables, and this shows the common identifier, the field that we're essentially using to link these two tables together. Now let's go ahead and select data view, and what you can see here in the EV sales tab, as we scroll across to the right, we actually don't have the location type just yet. We've created the relationship, but we don't yet have it in this table. To create it, let's simply go ahead to the very first blank column,
>
> **[1:33](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/create-lookups-as-new-fields?u=76281980&t=93)** which is called add column. And in the very first row, let's go ahead and create our very first DAX expression. Let's type equals, then start typing the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) related and open brackets. PowerPivot is now smart enough to recognize the relationship that we created earlier, which is simply called location type, and then type. So double-click on it, and then hit enter on the keyboard. Whoa, how about that? As you can see, in just one step, PowerPivot has added the location type to our master table. At this point, what I'd like to do is give the column a more meaningful name, such as say, location type, and then hit enter on the keyboard. Now there's so much more that you can do using DAX expressions, but this should give you a taste for exactly what they're all about.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [PowerPivot](../../Skills/Data%20Science/PowerPivot.md) (5), [DAX](../../Skills/Data%20Science/DAX.md) (4), [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (1), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1)
> **Env Vars:** dax (4)
> **Definitions:** stands for (1), is called (1)
> **Analogies:** such as (2)
> **UI Navigation:** double-click (1)
> **Speakers:** - [instructor] (1)

#### [Analyze data using PivotTables](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/analyze-data-using-pivottables?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/analyze-data-using-pivottables?u=76281980&t=0)** - [Instructor] Now that you've created a Data Model using Power Pivot and this being linked to a [Power Query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) that you created earlier, let's start to take a look at what the data is actually telling us. Using some of Excels standard inbuilt features. Now, there are quite a few options that we could use here, but I'd like to use PivotTables as a starting point. To do this, go ahead and click on Insert, then go ahead and select PivotTable. It's really important at this stage that we make sure that the Ready button is selected next to Use this workbook's Data Model. And instead of selecting the Existing Worksheet for the PivotTable, let's go ahead and select a New Worksheet and then click on, OK. And what you'll see here is the backbone of a PivotTable, under the PivotTable Fields, you'll see quite a few different options. The very first one here is actually the Query that we created earlier, and then the three tables that follow, are the tables from our data model. I strongly suggest that you use these because any modifications that you make to your Input data using the Query, and ultimately then through Power Pivot will be reflected here. I'll show you what I mean, let's go ahead and click on the EV Sales Table and scroll down and make sure that you can find the field called Transaction Year, drag the Transaction Year into the Rows section. Now let's go back to the PivotTable Fields and scroll down until you find the Location type,
>
> **[1:35](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/analyze-data-using-pivottables?u=76281980&t=95)** which will be right at the end. Let's go ahead and drag these field and put it under Columns. Now because we want a count of these results, it doesn't really matter which field we use, but I'm going to select one called Vehicle Primary Use, and I'm going to drag these into the Values section and Count should appear automatically. Okay, now let's go ahead and clean these table up a little bit. The first thing that I'm going to do is change the Tab name from Sheet2, to say Pivot, and then hit Enter on the keyboard. The next thing that I'm going to do is change the format of the numbers here from being essentially unformatted to being in Comma Format. And I'm going to reduce that these to zero decimal places. Okay, now let's go ahead and hide any blank records for the location type. As you can see, see there aren't too many here. If they were a lot, I thought be quite concerned about the quality of the data, but we don't have that many, so I feel quite comfortable in hiding them. There are actually a few ways to do this, but yeah, I found that the most robust way is to click on the Dropdown Box here next to Column Labels, then select a Label Filter and select Does Not Equal and then just go ahead and click on OK and you'll notice that the blanks aren't visible anymore. The last thing that we may wish to do is to add a filter to this table. Let's say that I'm only concerned
>
> **[3:08](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/analyze-data-using-pivottables?u=76281980&t=188)** about new electric vehicles sales rather than all. Let's go ahead and find the field under PivotTable Fields called New or Used Vehicle. Let's just go ahead and drag that into filters here. And then in column B, let's go ahead and select the Dropdown Box, click on the Plus so that we can see everything and click on New, then select, OK. What's you're now looking at is a summary of new electric vehicle sales per year separated between City and Town for the King County of Washington. Now this Lens looks pretty good to me and it's ready to be enhanced, even further using some Powerful Charts.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Power query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) (1)
> **UI Navigation:** click on (7), scroll down (2), dropdown (2), select the (1)
> **CLI Commands:** make (3), find (3)
> **Cross-References:** go back to (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Analyze data using PivotCharts](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/analyze-data-using-pivotcharts?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/analyze-data-using-pivotcharts?u=76281980&t=0)** - Data in a table is pretty cool, but nothing speaks louder than when this data is presented in a chart. It's far more engaging this way. So let's go ahead and do it. Make sure that the [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) file for this video is open and that you're on the pivot worksheet. Excel makes it dead easy to create a chart from an existing pivot table, such as this one. And we do this using something called a pivot chart. Make sure that the pivot table is selected, well that you've clicked anyway in the pivot table and then select pivot table analyze and then pivot chart. Excel knows automatically how to go at what chart it thinks we want to create. Sometimes this magic works perfectly, but on this occasion, I actually want to select an area chart, and then the second option here, which is called a stacked area. And then go ahead and click on okay. As you can see in just a matter of moments, the chart has been created. What I'm going to do now is move the chart and resize it just so that I can see a little bit more of the data. Now, as you can see the final year here, which is 2020, it looks a little bit strange. Now there wasn't a sudden decreasing EV sales. This is simply because at the time that we took our data snapshot, it was early on in the year 2020, we didn't have a complete year. Now you could always leave it like this, but I think that the optics look much better if we're working with complete years only. So let's go ahead and click on the dropdown box
>
> **[1:34](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/analyze-data-using-pivotcharts?u=76281980&t=94)** next to row labels, and simply de-select the 2020 and then click on okay. What you can see now at a glance is the trend of new EV sales in King County, Washington since 2010. And as you can see there's been a steady increasing sales in pretty much every year, right up until 2018. There was a small decrease in 2019. Now, as you can see both town and city sales have increased, but it's a little bit difficult to see whether one has increased by more than the other. So how about we go ahead and change the chart type to a 100% stacked area. This will make it easier to see the percentage of sales. Select change chart type, select 100% stacked area, and then go ahead and click on okay. Straightaway what we can see is that the percentage of new EV sales that is as a percentage of the total in each year has been relatively stable since 2012 with perhaps a very slight increase in city sales in recent years. Oh, and did you know that we can easily see these percentages in our pivot table instead of the rule sales figures? Simply go ahead and right click on any of the numbers, select value field settings, click on show values as, and under the dropdown box here, we want to select percentage of row total.
>
> **[3:08](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/analyze-data-using-pivotcharts?u=76281980&t=188)** And then click on okay. And just like magic the percentages appear instead of the rule sales figures. And just like that you have now created a powerful pivot chart using an existing pivot table. How easy was that?

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (3)
> **UI Navigation:** click on (7), dropdown (2), select the (1)
> **CLI Commands:** make (3)
> **Analogies:** just like (2), such as (1)
> **Definitions:** is called (1)
> **Speakers:** - data (1)


### 4. Using Power Query with Power Pivot

[↑ Back to Table of Contents](#table-of-contents)

#### [Scenario 1: Refresh source data](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-1-refresh-source-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-1-refresh-source-data?u=76281980&t=0)** - [Instructor] The data that we have sourced for our analysis here is a CSV file of electric vehicle sales from the Washington State Department of Licensing. Now, we've taken quite a simple snapshot at a point in time, but the reality is over time, this data will be added to as new transactions are recorded. So how does this impact our model, you might be wondering. Well, if we set things up correctly, any changes to the source data should be easily reflected in your work simply by refreshing the source data. Let's go ahead and see how this works. Make sure that you click on the data tab and then go ahead and click on queries and connections. And you'll see that a new pane has opened over on the right-hand side. Let's hover over the query, and what you'll see is a pop-up appear. As you can see under data sources, we have a CSV file, which is the EV sales that we imported a little bit earlier. The file location will be wherever you've downloaded the exercise file pack to, most likely your desktop. Now I'm just going to go ahead and close out of this view. Now, we don't have time to walk through the entire process of how to download a new CSV file, but let's say that you've decided to download a new file from the Washington State Department of Licensing and have placed it into the same folder where the existing CSV exists. To make sure that the new data flows through into your model, under queries and connections here, simply right-click on the query.
>
> **[1:37](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-1-refresh-source-data?u=76281980&t=97)** And then go ahead and click on refresh. And in a few moments, the new or updated data will appear. Now, be patient, as it may take some time for the new data to load. As you can see, it's finding all the rows, in this case about 156,000 of them, and in a few moments that will be complete. Now, to make sure that the new data flows through into all of your reports, under the data tab, simply click on refresh all, which is this icon here. And again, be patient, as this may take a couple of moments. And finally, if you don't want the hassle of having to manually do this in the future every time that the source data changes, simply go ahead and right-click on the query, and then go ahead and click on properties. You'll see here that we have a few options that we can change under the refresh control. Now, take the time to play around with some of the options here, but me personally, I like to leave the default options. But did you know that if you go ahead and select refresh data when opening this file, that from now on your model will be updated with any new source data automatically every time you open up the file, and this includes any [Pivot Tables](../../Skills/Data%20Science/Pivot%20Tables.md) and pivot charts that are feeding off your power pivot data model, too. So why not go ahead and check it out for yourself?

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Pivot Tables](../../Skills/Data%20Science/Pivot%20Tables.md) (1)
> **UI Navigation:** click on (5), right-click (2)
> **Env Vars:** csv (4)
> **CLI Commands:** make (3)
> **Definitions:** is a  (2)
> **Exercise Files:** exercise file (1)
> **Speakers:** - [instructor] (1)

#### [Scenario 2: Updating queries](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-2-updating-queries?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-2-updating-queries?u=76281980&t=0)** - Sometimes it's only when you start to analyze your data that you notice that something isn't quite right. This may be a problem with the actual source data, or it could be something as simple as needing to update the query. The brilliant part about [power query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) is, making a change to an existing query is extremely simple. And with power query and power pivot designed to seamlessly work together, any changes to reports and charts update automatically. Let's go ahead and take a look at the pivot worksheet. If we click on the drop down box next to row labels, you'll notice that we've manually excluded one of the years from our data, which is the year 2020. We did this because at the time we took our snapshot of data, it was an incomplete year and it was making the charts look a little bit strange. Now, if this was the only chart we were to ever produce in our model, then this would be okay. But over time, I'll guarantee you, that will only add to this with even more charts and reports. I mean, imagine having to manually filter out 2020 from every single report. Luckily there's a simple solution to all this and that's to update our query. But before we go ahead and do that, let's just add 2020 back into our chart. And then go ahead and click on, Okay. Now let's go to the data worksheet and go ahead and select query, and then edit. This opens up the query editor window.
>
> **[1:36](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-2-updating-queries?u=76281980&t=96)** Now to restrict the years coming through into our data table. Let's go ahead and add another step from the transaction year column, which is just here. Let's click on the dropdown box And under number filter. Let's go ahead and select less than. And type in the year 2020, and then go ahead and click on, Okay. And what you'll notice is a new applied step has been added called filtered rows. We filtered out 2020. Now let's go ahead and click on close and load. Be patient at this stage, as this step may take a couple of moments to process. Now let's go ahead and click on the pivot worksheet once more. select data from the menu options and then click on refresh all. Now be super patient once more, as this step may take a few moments. [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) is doing some serious crunching of data here, and once complete you'll notice that the year 2020 has disappeared. Now it's actually been cleared from the data behind our reports, which we can see by simply clicking on the data worksheet. And then let's click on the dropdown box next to transaction year and scroll down. As you can see the year 2020 doesn't appear. Now, don't worry It's still in the actual source data. We've just removed it from our query,
>
> **[3:11](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-2-updating-queries?u=76281980&t=191)** which means that wine appear` in our reports anymore. And just like that, you've made a simple change to a query that will automatically flow through now to all of your reports, as well as every new report and chart that you prepare from now on.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Power query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) (2), [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (1)
> **UI Navigation:** click on (8), dropdown (2), go to (1), scroll down (1)
> **Definitions:** is a  (1), means that (1)
> **Analogies:** imagine (1), just like (1)
> **Speakers:** - sometimes (1)

#### [Scenario 3: New reports](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-3-new-reports?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-3-new-reports?u=76281980&t=0)** - [Tutor] In my opinion, nothing highlights the value of a well designed and built Power Pivot and [Power Query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) data model, than creating new reports. Why? Because if this is done correctly, it should only take a minute or so to create a new report using your data. Let's see how. With the [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) file for this video open, head over to the pivot worksheet. What you're looking at here is a report from a data model that we've already prepared. And it's showing electric vehicle sales from the Washington State Department of Licensing. This report shows new sales by location type. But what if I want to see annual sales by say, make and model a vehicle. Go ahead and click on a blank cell anywhere in this worksheet, and then go to insert, and then select pivot chart. What's the most important thing to do here, is select use these workbooks existing data model, and go ahead and select new worksheet. Let's go ahead and click on OK now. Under EV sales here for King County, I'm just going to drag the transaction year and put it under axis. I'm then going to select new or used vehicle, and I'm going to drag that to filters. I'm now going to select electric vehicle fee paid, and drag that to values. And finally, I'm going to drag the make and model which appears at the bottom here to legend.
>
> **[1:39](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-3-new-reports?u=76281980&t=99)** Now let's go ahead and change the chart type by right clicking on it, selecting change chart type. And on this occasion I just want a simple line chart. Now click on OK. Let's go ahead and change the sheet name to say, make and model. Now let's move and resize the chart so that we can see a lot more of the data. Finally, let's go ahead and filter on new car sales only, so as to not skew our analysis with used car sales. To do this, click on the drop down box, expand all and go ahead and just select new and then click on OK. And just like that, we've built a trend analysis of new vehicle sales by make and model. Check out that large spike here in 2018 and 2019. If we go ahead and click on one of the data points, what you'll notice here is that we're looking at the sales of the Tesla Model three. As you can see, we've had some huge sales in 2018 and 2019. If you like, you can go ahead and expand this analysis by looking at just town sales, for example, from the location type. Now there's loads more things that you can do here. And the best part is, you can actually break the source data in this view.
>
> **[3:13](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-3-new-reports?u=76281980&t=193)** So why not have a play around? You'll never know what interesting insights you may discover.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Power query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) (1), [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (1)
> **UI Navigation:** click on (6), go to (1)
> **CLI Commands:** make (4)
> **Analogies:** just like (1), for example (1)
> **Definitions:** is a  (1)
> **Speakers:** - [tutor] (1)

#### [Scenario 4: New source data](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-4-new-source-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-4-new-source-data?u=76281980&t=0)** - [Instructor] Earlier in this chapter, we discussed the process for refreshing source data but we didn't actually have any new data in our CSV file. So how about we work through a real world scenario where the data has changed? Just make sure that you have 04_04 NewData open to follow along with me. Okay. If we now jump into File Explorer, specifically the exercise file pack that you downloaded earlier, you'll notice that there's a second CSV file called EV sales (King county) Chapter 4. This file contains approximately three years more data than the original file that we've been working with throughout this course hence why the file size is so much larger. In order for our model to point to this new data set, there's a couple of options but by far the easiest way is to go ahead and delete the original CSV file which is at the very bottom of the list here. And then let's edit the file name of the updated CSV file to remove the text at the end of the file that says Chapter 4.
>
> **[1:16](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-4-new-source-data?u=76281980&t=76)** And let's make sure we get rid of the space after the brackets too. Next, let's go ahead and jump back to the [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) file. And from the data menu here, click on Queries and Connections, and you'll notice that a pane opens to the right hand side of the screen.
>
> **[1:38](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-4-new-source-data?u=76281980&t=98)** From here, all we need to do is click on the refresh icon to the right hand side of the CSV file source.
>
> **[1:48](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-4-new-source-data?u=76281980&t=108)** And as you do, go ahead and watch the number of rows loaded change. Excel is now importing the latest data from the CSV file. And be patient here as this process might take a few moments. And there you have it. You'll notice that the number of rows jumped from roughly 156,000 to over 340,000. Great work. You've just updated the source data.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (2)
> **Env Vars:** csv (6)
> **CLI Commands:** make (2)
> **Cross-References:** earlier in (1), we discussed (1)
> **UI Navigation:** click on (2)
> **Exercise Files:** exercise file (1)
> **Speakers:** - [instructor] (1)

#### [Scenario 5: Finessing reports](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-5-finessing-reports?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-5-finessing-reports?u=76281980&t=0)** - [Instructor] With the 04_05 FinesseReports [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) file open go ahead and click on Data and then Queries and Connections.
>
> **[0:13](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-5-finessing-reports?u=76281980&t=13)** And when the pane opens to the right hand side of the screen, go ahead and click on the refresh icon. This just makes sure that we are working with the latest source data. We need to pause at this point whilst this processes. It will take a little while but you should see the number of rows increase to roughly 343,000. Great. The new source data has loaded. However, if we now go ahead and click on the pivot worksheet here, which contains our reports, you'll notice that we're still looking at the old data set which finishes in 2019. Now I know for a fact that this new data set contains data right up to 2022. So something's going on. You see, when we refreshed the source data just a few moments ago, we didn't actually refresh the pivot reports. This needs to be undertaken as a separate step. So let's go ahead and click somewhere in the pivot table and from the pivot table analyze menu that appears at the top, go ahead and select Refresh All. This updates all the charts and tables in our model. And again, you'll need to be patient as this processes. Now it might not look like anything has changed and that's because we need to perform one last step. When we first created this report, we applied a filter on the year.
>
> **[1:51](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-5-finessing-reports?u=76281980&t=111)** Let's actually go ahead and remove this by clicking on the dropdown box next to row labels here and then clicking on clear filter from transaction year. And you'll see that the table and chart have been updated to reflect the most recent year's worth of data. Awesome. However, on reflection, this data doesn't really do it for me. Certainly not in this view. Seeing the percentage split of city versus town EV sales is kind of useful, but I think seeing the raw numbers would be much better. So let's go ahead and change the pivot chart type from 100% stacked area to just a stacked area chart and click on OK. Lastly, we need to change the values type from percentage of row total to no calculation. To do this, let's go ahead and click on the dropdown box next to count of vehicle sales. Then select value field settings and from show values as, let's change from percentage of row total to no calculation and then click on OK. And this chart is really taking shape now. But how about we go ahead and change the number style to comma with zero decimal places. I'm just selecting the data fields here, clicking on the comma option here
>
> **[3:29](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/scenario-5-finessing-reports?u=76281980&t=209)** and then decreasing to zero decimal places. Now, I don't know about you, but I feel like this view is much more insightful.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (1)
> **UI Navigation:** click on (4), dropdown (2)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Next steps](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/next-steps?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/excel-working-together-with-power-query-and-power-pivot/next-steps?u=76281980&t=0)** - [Joshua] Thank you so much for taking the time to watch this course. What you have just learned is only a brief introduction on how using [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md)'s [Power Query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) together with Power Pivot can harness the value of your data. Now, new Excel features are being released all the time. And so I strongly suggest that you keep abreast of what's changing in this space. The one resource that I do recommend for this is to become part of [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md)'s [Office](../../Skills/Web%20Development/Microsoft%20Office.md) Insider program. By joining this program, you'll become an integral part of this growing collaborative community and, better yet, get ahead of the game by receiving early access to new features. And to truly reinforce your learnings from this course, I strongly suggest you try creating your own data model from scratch, using some high quality source data that you can find. Why not see what you can find on the open data network? And finally, I encourage you to connect with me on [LinkedIn](../../Skills/Web%20Development/LinkedIn.md). I'd truly love to hear your feedback on this course. Thanks again for watching.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (2), [Power query](../../Skills/Data%20Science/Microsoft%20Power%20Query.md) (1), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Office](../../Skills/Web%20Development/Microsoft%20Office.md) (1), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (1)
> **CLI Commands:** find (2)
> **Speakers:** - [joshua] (1)


## Instructor

- [Joshua Rischin](../../Instructors/Data%20Science/Joshua%20Rischin.md)

## Resources

- Exercise files available

## Skills Covered

- Microsoft Power Query
- Microsoft Excel
- PowerPivot

## Path Context

### In [Master Advanced Excel Data & Analytics Skills](../../Paths/Data%20Science/Learning%20Paths/Master%20Advanced%20Excel%20Data%20%26%20Analytics%20Skills.md)
← [Excel VBA- Process Modeling](Excel%20VBA-%20Process%20Modeling.md) | **3 of 7** | [Using Python with Excel](Using%20Python%20with%20Excel.md) →

## Appears In

- [Master Advanced Excel Data & Analytics Skills](../../Paths/Data%20Science/Learning%20Paths/Master%20Advanced%20Excel%20Data%20%26%20Analytics%20Skills.md)

## Related Courses

_Courses sharing skills:_

- [Excel- Power Query for Beginners](Excel-%20Power%20Query%20for%20Beginners.md) — Microsoft Excel, Microsoft Power Query
- [Excel- Filtering Data for Beginners](Excel-%20Filtering%20Data%20for%20Beginners.md) — Microsoft Excel
- [Excel- Tracking Data Easily and Efficiently](Excel-%20Tracking%20Data%20Easily%20and%20Efficiently.md) — Microsoft Excel
- [Excel for Business Analysts](Excel%20for%20Business%20Analysts.md) — Microsoft Excel
- [Complete Guide to Excel Statistics with Copilot](Complete%20Guide%20to%20Excel%20Statistics%20with%20Copilot.md) — Microsoft Excel

---

[↑ Back to top](#)