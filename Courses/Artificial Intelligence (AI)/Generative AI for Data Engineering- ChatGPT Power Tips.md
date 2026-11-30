---
type: course
cssclasses:
  - lle-course
  - lle-level-intermediate
slug: generative-ai-for-data-engineering-chatgpt-power-tips
url: "https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips"
duration_minutes: 68
duration: 1h 8m
level: Intermediate
updated: 12/12/2024
learners: 7976
skills:
  - Data Engineering
  - Artificial Intelligence (AI)
  - ChatGPT
  - Prompt Engineering
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/D4D0DAQFXQmNj82ohNw/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1732151706004?e=2147483647&amp;v=beta&amp;t=0BJqMC7BdeLMRy4P13hAme1XuUQfjlv94EmoCSSSFfQ"
linkedin_topic: Artificial Intelligence (AI)
learning_paths:
  - '[Explore AI for Data Engineering](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Explore%20AI%20for%20Data%20Engineering.md)'
prev_courses:
  - '[Using AI to Improve Ops for Your Data Organization](../Database%20Management/Using%20AI%20to%20Improve%20Ops%20for%20Your%20Data%20Organization.md)'
next_courses:
  - '[Introduction To Ai Native Vector Databases](Introduction%20To%20Ai%20Native%20Vector%20Databases.md)'
path_nav: '[{"path":"Explore AI for Data Engineering","position":4,"total":8,"prev":"Using AI to Improve Ops for Your Data Organization","next":"Introduction To Ai Native Vector Databases"}]'
path_count: 1
tags:
  - course
  - topic/artificial-intelligence
  - topic/database-management
  - topic/software-development
  - skill/data-engineering
  - skill/artificial-intelligence-ai
  - skill/chatgpt
  - skill/prompt-engineering
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Artificial%20Intelligence%20%28AI%29/Generative%20AI%20for%20Data%20Engineering-%20ChatGPT%20Power%20Tips.md)

![Generative AI for Data Engineering: ChatGPT Power Tips](https://media.licdn.com/dms/image/v2/D4D0DAQFXQmNj82ohNw/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1732151706004?e=2147483647&amp;v=beta&amp;t=0BJqMC7BdeLMRy4P13hAme1XuUQfjlv94EmoCSSSFfQ)

# Generative AI for Data Engineering: ChatGPT Power Tips

> This practical course helps you harness the power of ChatGPT to streamline your coding tasks, automate documentation, and enhance data workflows in PySpark and Databricks. Azure cloud solution architect Deepak Goyal shows you advanced prompt engineering techniques to generate precise and useful code, optimize SQL queries, and create insightful data visualizations. Plus, dive into essential securit

> [LinkedIn Learning](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips) | 1h 8m | Intermediate | 8K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (2 videos)
  - [Introduction to ChatGPT for data engineering](#introduction-to-chatgpt-for-data-engineering)
  - [Setting expectations](#setting-expectations)
- [**1. Prompt Engineering Basics**](#1-prompt-engineering-basics) (6 videos)
  - [Understanding prompt engineering](#understanding-prompt-engineering)
  - [Writing effective prompts for coding tasks](#writing-effective-prompts-for-coding-tasks)
  - [Common pitfalls and how to avoid them](#common-pitfalls-and-how-to-avoid-them)
  - [Refining prompts for better results](#refining-prompts-for-better-results)
  - [Using contextual prompts](#using-contextual-prompts)
  - [Combining multiple prompts for complex tasks](#combining-multiple-prompts-for-complex-tasks)
- [**2. Practical Applications of ChatGPT in Data Engineering**](#2-practical-applications-of-chatgpt-in-data-engineering) (6 videos)
  - [Generating data engineering code with ChatGPT](#generating-data-engineering-code-with-chatgpt)
  - [Automating documentation with ChatGPT](#automating-documentation-with-chatgpt)
  - [Debugging data pipelines using ChatGPT](#debugging-data-pipelines-using-chatgpt)
  - [Optimizing SQL queries with ChatGPT](#optimizing-sql-queries-with-chatgpt)
  - [Using ChatGPT for data cleaning scripts](#using-chatgpt-for-data-cleaning-scripts)
  - [ChatGPT for data analysis and insights](#chatgpt-for-data-analysis-and-insights)
- [**3. Advanced Applications in PySpark and Databricks**](#3-advanced-applications-in-pyspark-and-databricks) (3 videos)
  - [Generating PySpark code with ChatGPT](#generating-pyspark-code-with-chatgpt)
  - [Optimizing PySpark jobs using ChatGPT](#optimizing-pyspark-jobs-using-chatgpt)
  - [Using ChatGPT in Databricks notebooks](#using-chatgpt-in-databricks-notebooks)
- [**4. Security and Ethical Considerations**](#4-security-and-ethical-considerations) (3 videos)
  - [Data privacy and security with ChatGPT](#data-privacy-and-security-with-chatgpt)
  - [Ethical AI usage in data engineering](#ethical-ai-usage-in-data-engineering)
  - [Ensuring compliance and data governance](#ensuring-compliance-and-data-governance)
- [**Conclusion**](#conclusion) (1 videos)
  - [Next steps](#next-steps)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Introduction to ChatGPT for data engineering](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/introduction-to-chatgpt-for-data-engineering?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/introduction-to-chatgpt-for-data-engineering?u=76281980&t=0)** - [Deepak] Do you want to become a data engineer who think fast, code faster, and debug fastest? Then, how to use [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) effectively is the most important skills to have. This course is designed to prepare you to utilize the power of ChatGPT to become a top-notch data engineer. You will learn [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md), how to write context-based prompts, use ChatGPT for coding, debugging, optimize the code, and for documentation purpose. Hi, I'm Deepak Goyal, a Senior Certified [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) Solution Architect and Trainer. Join me to accelerate your career in the data world. Let's get started.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (3), [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md) (1), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1)
> **Speakers:** - [deepak] (1)

#### [Setting expectations](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/setting-expectations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/setting-expectations?u=76281980&t=0)** - [Narrator] It is important to understand that what is a prerequisite knowledge needed to learn this [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) for [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) course. The good news is that you just need basic knowledge around the ChatGPT and data engineering. In this course, we are going to start from learning how to write good prompts as a data engineer, and then we will jump to the ChatGPT directly to do it practically. I assume that you already have a ChatGPT account, and you know how to use it. It is not mandatory to have paid ChatGPT account. It will work for free account as well. Remember, it's not just a theory, but a practical driven course, so you can follow along with me.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (5), [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) (2)
> **Definitions:** is a  (1)
> **Prerequisites:** prerequisite (1)
> **Speakers:** - [narrator] (1)


### 1. Prompt Engineering Basics

[↑ Back to Table of Contents](#table-of-contents)

#### [Understanding prompt engineering](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/understanding-prompt-engineering?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/understanding-prompt-engineering?u=76281980&t=0)** - [Instructor] Did you know that the way you ask a question can completely change the answer? Welcome to the world of [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md), where mastering your question can help you to use the [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) to its full potential. Let's understand what is prompt engineering. You probably have used the ChatGPT for some code generation or might have used for finding out a error in your code for debugging purpose, or you might have used it for some kind of an optimization, but what if I told you that the quality of their responses depends largely on how you ask? That's exactly is prompt engineering. Let's understand it in little more detail. It's basically is the art and science of crafting prompts. When I say prompt, it means you can consider it as like question or an instruction which you are giving to the AI model. That is ChatGPT. The idea is simple. The better and the more detailed your prompts are, the better the response you will get. I mean, you can think like the ChatGPT is a junior data engineer in your team. If you give them the vague instructions, like, "Write [PySpark](../../Skills/Data%20Science/PySpark.md) script,"
>
> **[1:37](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/understanding-prompt-engineering?u=76281980&t=97)** you'd probably end up with something generic or an incomplete answer. But if you give them a specific task, like, "Write a PySpark script that reads a CSU file, remove the null values, and perform deduplication," now they exactly know what you want. In the world of [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md), efficiency and precisions are the key, and that's why the prompt engineering becomes more important. Whether you are automating a task, writing the scripts, or trying to optimize the workflow, what you are looking for is fast and accurate result, and prompt engineering can help you to get there. Let's take a real-world example. Suppose you're working on a time-sensitive project, and you need to clean up a dataset. Now if you ask the ChatGPT saying, "Help me clean my data," but don't you feel that this is too broad and to generic to ask from ChatGPT? However, instead of this, if you give a very targeted prompt, like, "Generate the [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) code to clean a dataset by removing duplicates, handling nulls,
>
> **[3:12](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/understanding-prompt-engineering?u=76281980&t=192)** and normalizing the column names," now you are going to get a response which is precise and very near to what exactly you are looking for. This is the heart of prompt engineering, transforming your broad and general requests into targeted and precise instructions. As I said that prompt engineering is a science as well, right? So your good prompt should contain some of these common components. For example, the clarity. Your prompt should be clear and specific as far as possible. For example, a way could be, "Write a Python function." Clear instruction would be, "Write a Python function that read the CSV and filter out rules with null values." Here we are giving the complete clarity in our instruction. Another one is context. Sometimes what you are asking has a context attached to it. When you are giving an instruction or asking a question, if you give the context, it helps the ChatGPT to understand your need in that specific context, and it will try to give you the answer accordingly. For example, if you're trying to optimize a PySpark job,
>
> **[4:50](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/understanding-prompt-engineering?u=76281980&t=290)** then you might be trying to optimize from the memory perspective, so you can specifically give the context like, "Optimize this PySpark job to reduce memory usage during the join operation." It might be possible that, you know, you're trying to optimize for the time context, so then you can change this prompt from the time context. Maybe saying, "Optimize to reduce the total execution time." Another thing would be is the constraint, that is, set the rule. Maybe you are expecting ChatGPT to write [SQL](../../Skills/Data%20Science/SQL.md) code for you, but you need it for very specifically ANSI standard. So you can push that just by adding that specific constraint, that I need in this specific format only. Well, the best thing about working with AI is its ability to iterate quickly. Sometimes it might be a situation that you cannot give a very complex prompt at the very start, so you can start with the basic prompt, and as you get the responses, you can keep on asking, making more changes in it, and that's how you can refine it for some sharper responses, and eventually, you will get your result.
>
> **[6:25](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/understanding-prompt-engineering?u=76281980&t=385)** Now you know what prompt engineering is and why it is crucial. In the next video, we'll take it further and explore how to write effective prompts for coding tasks. Let's see you there.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md) (8), [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (8), [PySpark](../../Skills/Data%20Science/PySpark.md) (4), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (3), [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) (1)
> **Env Vars:** csu (1), csv (1), sql (1), ansi (1)
> **CLI Commands:** python (3)
> **Analogies:** for example (3)
> **Definitions:** is a  (2)
> **Cross-References:** in the next (1)
> **Speakers:** - [instructor] (1)

#### [Writing effective prompts for coding tasks](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/writing-effective-prompts-for-coding-tasks?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/writing-effective-prompts-for-coding-tasks?u=76281980&t=0)** - [Instructor] Imagine having a coding assistant who understand exactly what you need and delivers code on demand. That's what [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) can be. Whether you are working with the [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md), [SQL](../../Skills/Data%20Science/SQL.md), or a [PySpark](../../Skills/Data%20Science/PySpark.md), knowing how to frame your prompts will save you hours of coding time and debugging. Let's break it down step by step with some real-world examples that you can apply right away. With working with the ChatGPT for coding task, the quality of your code output depends largely on how well you have defined your prompt. The clear and more precise your request, the better the response you'll get. Let's take an example. Imagine that you are writing a SQL query. Now someone can write a very basic prompt like, "Write a SQL query." We'll talk about an effective prompt. A effective prompt could be is you are giving the context. For example, "For [MySQL](../../Skills/Software%20Development/MySQL.md)," so here the context which you have given is the MySQL. So ChatGPT will understand that the query which you need to write is belongs to MySQL. So the syntax will be according to that. Then you are giving the exact information, like you want to select these specific column
>
> **[1:36](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/writing-effective-prompts-for-coding-tasks?u=76281980&t=96)** like customer_id, sum order_value, and you wanted to group it based on the customer_id. And then you have given the condition as well. So once you give this precise information, you will get the result which is very near to your accurate, and you don't have to put lot of time over it to fine-tune it further. Let's take in another example. Let's say you are writing a Python script. Your basic prompt would be, "Write a Python script to get the data from an API." Now again, this would have a some context that you weren't writing a script, and it should be an API calling, but you can make it more effective. How? You just say that, "Use the requests library." Now here you, you're restricting the ChatGPT to use a specific library. That is the requests library only, and you're saying that the API is a [GitHub](../../Skills/Software%20Development/GitHub.md). So again, it will write the code accordingly. And lastly, you are saying it, you need it as in [pandas](../../Skills/Software%20Development/Pandas%20(Software).md). So it will effectively use the pandas library as well. So when you give such an effective prompt, eventually, you will get the result in exactly the way you are thinking in your mind. Now you have understood how to write an effective prompt
>
> **[3:12](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/writing-effective-prompts-for-coding-tasks?u=76281980&t=192)** and its importance. Now let's just go to the next video, where we'll understand little more about our prompts.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (4), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (3), [SQL](../../Skills/Data%20Science/SQL.md) (3), [MySQL](../../Skills/Software%20Development/MySQL.md) (3), [Pandas](../../Skills/Software%20Development/Pandas%20(Software).md) (2)
> **CLI Commands:** python (3), mysql (3), make (1)
> **Env Vars:** sql (3), api (3)
> **Code Identifiers:** customer_id (2), order_value (1)
> **Analogies:** imagine (2), for example (1)
> **Cross-References:** next video (1)
> **Tools:** github (1)
> **UI Navigation:** go to (1)

#### [Common pitfalls and how to avoid them](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/common-pitfalls-and-how-to-avoid-them?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/common-pitfalls-and-how-to-avoid-them?u=76281980&t=0)** - [Instructor] Have you ever felt like you are just not getting the answers you need from [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md)? It's not always the AI's fault. The problem could be the way you are asking the question. Let's understand some of the common mistakes we can avoid while asking the question to the ChatGPT. Mistake could be asking too vague question. This is one of the most common mistakes people make when working with ChatGPT. For example, you have to ask for a [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) script. Rather than just asking a vague question, "Write a Python script", you can always add the more specification. What exactly you want to get out of this script, you can elaborate it more like you are reading a CSV file, you want this script to be smart enough to remove the rows with missing data, and you want to eventually save to a new file. So you can give a more specification. Problem number two could be is asking for too much in our one instruction or a one prompt itself. For example, you want an entire result like connect to an API, fetching the data, clean it, analyze it, and visualize in a graph. Now this will be too much information in a single prompt. Rather then, what you can do is you can break it down
>
> **[1:37](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/common-pitfalls-and-how-to-avoid-them?u=76281980&t=97)** further into a one step at a time. For example, you can say, first, let's connect to an API and [Fetch](../../Skills/Web%20Development/Fetch.md) the data. Maybe step number two, clean the data. Step number three would be analyze it. Step number four, visualize it. So sometimes it's not a right strategy to ask everything in a one shot. It would be better that we break it down into a multiple steps. Another mistake could be is not providing the context. When I say not providing the context, it means that you just say without having any further detail given. For example, "Optimize this [SQL](../../Skills/Data%20Science/SQL.md) query". Now, if I give you the query and I say just optimize the query, you can add a couple of context inside it, saying optimize for a [PostgreSQL](../../Skills/Software%20Development/PostgreSQL.md) database, which is having millions of records by indexing the date column. Now here you are specifically saying to our ChatGPT that this is the situation and please answer based on these circumstances. So it's important to provide the context because ChatGPT otherwise just assuming something on its own. Another mistake or I would say expectation is that you need a perfect code in a one go. Probably that might not be the case most of the time. It might be possible that you start
>
> **[3:14](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/common-pitfalls-and-how-to-avoid-them?u=76281980&t=194)** with a well-contexted and detailed prompt as well. And still after that, you won't get the exact expected output. In that case, probably you have to give the further prompts to try to refine it more so that you eventually end up with the exact information you are looking for. So sometimes it's not just a one prompt, but it might be the chaining of multiple prompts. Another mistake could be ignoring the iterations. As I said, not refining the prompt for a better result. You have to iterate. You have to try multiple times. Sometimes you have to chain the multiple prompts, or sometimes you have to try multiple options and see that in which you are getting the better results. Another realistic problem could be is you're not specifying the desired output format. For example, you wanted to have a prompt like, "Help me optimize this process." Now you are not clarifying it completely that in which specific language, in which specific library you want this problem to be solved. So it's important that you give a little bit output format as well that I need it in specifically in this language and in this specific format. For example, I said like, write a brief Python function using the [Pandas](../../Skills/Software%20Development/Pandas%20(Software).md). Now that we have covered the common mistakes
>
> **[4:50](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/common-pitfalls-and-how-to-avoid-them?u=76281980&t=290)** and we know how to avoid them, let's explore how we can combine the multiple prompts to handle the more complex task. See you into the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (5), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (3), [Fetch](../../Skills/Web%20Development/Fetch.md) (1), [SQL](../../Skills/Data%20Science/SQL.md) (1), [PostgreSQL](../../Skills/Software%20Development/PostgreSQL.md) (1)
> **Analogies:** for example (6)
> **CLI Commands:** python (3), make (1)
> **Env Vars:** api (2), csv (1), sql (1)
> **Documentation:** specification (2)
> **Cross-References:** next video (1)
> **Definitions:** means that (1)
> **Speakers:** - [instructor] (1)

#### [Refining prompts for better results](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/refining-prompts-for-better-results?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/refining-prompts-for-better-results?u=76281980&t=0)** - [Instructor] Have you ever got a response from [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) that was good, but not that great? And what if I told you that a few small tweaks could turn a decent result into exactly what you need? This is nothing but a refining of your prompts. Let's understand why refining is essential. Even when you craft a solid prompt, there is a chance that the ChatGPT won't give you the best result in the first try, and that is completely fine. ChatGPT's strength lies in its ability to improve its performance, to improve its responses based on your feedback. So rather than expecting perfection from the start, the real trick is knowing how to refine your prompts for a better result. You can imagine this like cooking a recipe. You might start with the right ingredients, but adjusting the heat or adding seasonings makes it just right. There are some situations where refining your prompt can make all the difference. For example, the response is close, is very near to what you're looking for, but not exactly the same what you want. You might be refining your prompt when your response comes out to be too generic,
>
> **[1:33](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/refining-prompts-for-better-results?u=76281980&t=93)** and you are looking for some specific information. You might need a specific format or a specific tool. For example, you are trying to get the [SQL](../../Skills/Data%20Science/SQL.md) queries, but that has to be written in a formatted way, right? So you got the SQL query, but not in a formatted manner. So in that case, probably you end up with refining your prompts. Let's take in a real world example. Imagine that you wanted to write a [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) script and you give a very contextual-based prompt, write a Python script to clean a data set by removing rules with null values. This all looks well, but if you refine this prompt specifically, like modify the Python script to handle the exceptions when the dataset is empty and print an error message. So probably this will solve your problem, plus specifically in the way you want it. Now you have understood how we can refine the prompts for better result. Now in the next video, we're going to see how we can use the contextual prompts to take the further advantage of the ChatGPT, and I'm sure you won't want to miss this one. See you there.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (4), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (3), [SQL](../../Skills/Data%20Science/SQL.md) (2)
> **CLI Commands:** python (3), make (1)
> **Analogies:** imagine (2), for example (2)
> **Env Vars:** sql (2)
> **Cross-References:** in the next (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Using contextual prompts](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/using-contextual-prompts?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/using-contextual-prompts?u=76281980&t=0)** - [Instructor] Sometimes refining the prompts is not only sufficient, you probably get better results by adding the context to it. Let's understand what are the contextual prompts? Contextual prompts are simply the prompts that gives ChatPGT a deeper understanding of the task by just providing extra background details. For example, when [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) understands the bigger picture, it probably can produce the responses that are more relevant and tailored to your specific problem. For example, a simple way of asking a question to ChatGPT is write a [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) script or a [PySpark](../../Skills/Data%20Science/PySpark.md) script to process the data. However, you can add the context by saying join customer orders and product detail on product ID, perform aggregation, and handle the null values. Now in this case, you are processing the data, but here, you are giving the context. So these are some kind of an extra background information which you can provide along with your prompts. The question comes why context matters. Basically, the ChatGPT is not a mind reader. ChatGPT does not understand what exactly you are thinking and what is your expectation
>
> **[1:35](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/using-contextual-prompts?u=76281980&t=95)** or what is the circumstances in which you are trying to fit this solution. Hence, when you provide the context to your ChatGPT prompt, it avoids giving you the (indistinct) or a one size fit all answer. Now the answer which you get from the ChatGPT is very specific to your problem. Another example could be just say like optimize this step. Now when I provide the context to it, probably it will look something like this. Optimize PySpark transformations for sales data with millions of rows to reduce memory usage. Now in this prompt, you are specifically providing that you are looking the optimization from the memory usage perspective. If you don't give it, probably try to optimize it based on the total execution time perspective, right? So adding the context always helps you to reach to a final answer in an easiest manner.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (6), [PySpark](../../Skills/Data%20Science/PySpark.md) (2), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1)
> **Analogies:** for example (2), picture (1)
> **CLI Commands:** python (1)
> **Speakers:** - [instructor] (1)

#### [Combining multiple prompts for complex tasks](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/combining-multiple-prompts-for-complex-tasks?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/combining-multiple-prompts-for-complex-tasks?u=76281980&t=0)** - [Instructor] Sometimes do you feel like your coding challenge are too complex for just one question? What if I tell you that [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md), through a series of prompts, helps you to solve those complex problem in a step-by-step manner? Seems exciting, right? Let's understand the combined prompts and why it is important. Think of a complex task, like building an end-to-end data pipeline or optimizing a machine learning model. It's not realistic to expect a perfect solution in just one prompt. By breaking down the task into smaller parts and guiding ChatGPT in every step, you probably end up with building a more accurate and tailored solution. I mean, combining the prompts probably is like conversation you are doing with your colleague. You ask for help for one part, then build on it as you progress, And this process is especially helpful in [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) perspective, like you are doing in ETL, multiple steps at a time. Let's take an example. Assume that you have to build an ETL pipeline. Now, rather than giving everything in a single shot, what you would do is you will take a one step at a time.
>
> **[1:40](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/combining-multiple-prompts-for-complex-tasks?u=76281980&t=100)** For example, first you want to extract the data. So you probably write a first prompt saying, "Write a script to connect to [REST](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) API and extract data in [JSON](../../Skills/Web%20Development/JSON.md) format." Probably this step is specifically doing the extraction. Similarly, on the step number two, you're probably doing the transformation. And then your third prompt would be as loading the data into the destination. Another example of chaining the prompts is optimizing your data engineering pipeline. Now imagine that a pipeline is there, and that is taking a longer time, and you want to optimize it. Now you can start optimizing in small, small things. For example, first you try to improve your joins, then you try to add the caching. Then you try to add the partitioning. Now this is how you can use the multiple prompts to get your final result. So now you understand how to break down a complex task in smaller steps. Now it's time to do the practical. So in the next video, we jump to our ChatGPT and see all this knowledge can work. See you there.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (3), [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) (2), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1), [JSON](../../Skills/Web%20Development/JSON.md) (1)
> **Env Vars:** etl (2), rest (1), api (1), json (1)
> **Analogies:** for example (2), imagine (1)
> **Cross-References:** in the next (1)
> **Speakers:** - [instructor] (1)


### 2. Practical Applications of ChatGPT in Data Engineering

[↑ Back to Table of Contents](#table-of-contents)

#### [Generating data engineering code with ChatGPT](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/generating-data-engineering-code-with-chatgpt?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/generating-data-engineering-code-with-chatgpt?u=76281980&t=0)** - [Instructor] So far in this course, we have learned how we can write a good [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) prompt. Now, it's time to do that in a very practical manner. So let's assume that I want to write a [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) script to clean the data from a CSV file where my column names are Customerid, name, address, and phone number. And I can just say Enter. Now, here, you can understand that we have tried to give a little bit of context that we want to write a script and we want to clean the data from CSV file, and I have given the exact column names. So now, you can understand that it has written an entire script for me. Maybe, if tomorrow I feel that, while I am doing this, I have not given a way on which I want to clean. For example, here you see, I've not given what to clean. I just gave the details. So ChatGPT has used its own knowledge and thought that there could be possibility
>
> **[1:36](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/generating-data-engineering-code-with-chatgpt?u=76281980&t=96)** that a phone number might not be a correct one. So it has added a logic to clean the phone number, right? So that's how it can do it. It might have also tried to remove the duplicates, so it has used the drop_duplicates method. So this is how it works. Sometimes, if you don't give the exact details, then your ChatGPT start assuming the thing. So, in this example, we got basic [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) code, but you will find that it might not be exactly doing what you expect because you have not furnished those information. So maybe you can just add it like this, "Change to add the null check for the name field."
>
> **[2:37](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/generating-data-engineering-code-with-chatgpt?u=76281980&t=157)** Now, in this case, you will find that it'll go and update your Python script to update the script for not null check on your name field.
>
> **[2:52](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/generating-data-engineering-code-with-chatgpt?u=76281980&t=172)** This is just a beginning of using the ChatGPT for data engineering. Let's move to the next video where we're going to see how we can take the leverage of ChatGPT beyond writing the code.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (5), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (2), [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) (2)
> **CLI Commands:** python (2), find (2)
> **Env Vars:** csv (2)
> **Code Identifiers:** drop_duplicates (1)
> **Cross-References:** next video (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Automating documentation with ChatGPT](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/automating-documentation-with-chatgpt?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/automating-documentation-with-chatgpt?u=76281980&t=0)** - [Instructor] You might understand how to write the code using the [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md). But code is not everything. Code without documentation is like a story without a narrative, which is hard to follow. And if I tell you that using ChatGPT, you can do the documentation of all your [Data Pipelines](../../Skills/Data%20Science/Data%20Pipelines.md) and your logics in just few seconds, probably that will excite you, right? So let's understand how we can use ChatGPT for the documentation purpose. Let's move to our ChatGPT. For instance, imagine that you have this code. Now, what I'm going to do is I will say to my ChatGPT, I have following code script. And then I give a command that, "Write a documentation for below script."
>
> **[1:10](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/automating-documentation-with-chatgpt?u=76281980&t=70)** And then I paste my entire script. And it just sent.
>
> **[1:22](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/automating-documentation-with-chatgpt?u=76281980&t=82)** Now, you will find that it is going to write an entire documentation for you, and in fact, for every step. If you don't want an documentation in this format, you can just say that, "Do inline documentation for the script."
>
> **[1:50](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/automating-documentation-with-chatgpt?u=76281980&t=110)** And now you will find that it is doing in documentation for each and every step of your script. Similarly, it's not just you do a documentation only for your [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) script. You can just write a [SQL](../../Skills/Data%20Science/SQL.md) query. For example, "Select * from Customer where country is = India." Now you can ask, "Write the documentation for above sql."
>
> **[2:33](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/automating-documentation-with-chatgpt?u=76281980&t=153)** And it will write the documentation for it. So whether you have a code written in terms of a Spark, or we have a code written in terms of SQL, or maybe you have your entire pipeline logic, you have written it, it can create an documentation for those entire artifacts.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (5), [SQL](../../Skills/Data%20Science/SQL.md) (3), [Data Pipelines](../../Skills/Data%20Science/Data%20Pipelines.md) (1), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1)
> **Documentation:** the documentation (4)
> **CLI Commands:** find (2), python (1)
> **Analogies:** for instance (1), imagine (1), for example (1)
> **Env Vars:** sql (2)
> **Speakers:** - [instructor] (1)

#### [Debugging data pipelines using ChatGPT](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/debugging-data-pipelines-using-chatgpt?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/debugging-data-pipelines-using-chatgpt?u=76281980&t=0)** - [Instructor] Have you ever spent hours to find out one error that is causing your data pipeline to get failed? What if you're going to have an assistant to help you identify and fix issues instantly? That is no one but [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md). ChatGPT can help you not only in developing, optimizing your code and logics, but it can also help you to debug your code and data pipeline logics to find out the error in a quickest manner. Let's just go back to our ChatGPT and see how this can help you. Imagine that I am getting this error, which is FileNotFoundError, no such file or directory. Now, this error is coming while I am reading a file in the [PySpark](../../Skills/Data%20Science/PySpark.md) code. I can write a prompt with this detail and say that identify the root cause of an error and give solution. I can say this to Chat GPT and let's see how ChatGPT respond. ChatGPT will go and try to identify
>
> **[1:34](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/debugging-data-pipelines-using-chatgpt?u=76281980&t=94)** what could be the possible root cause of this problem. For example, the root cause could be an incorrect file path. Maybe the file path which I'm giving might be wrong. Maybe file not uploaded or missing on that path. Maybe the wrong directory in the cluster, or maybe some issues with the file format, and for each of those problem, it is trying to give you some kind of solution. So ChatGPT can help you to give you some insights and some probable reason of that specific error, and at many times, this can help you to identify exact root causes. Let's take in another example. Imagine that I am getting this error, which is error column region must appear in GROUP BY clause or be used in aggregate function. Now, this error is coming while I am running a [SQL](../../Skills/Data%20Science/SQL.md) query.
>
> **[2:45](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/debugging-data-pipelines-using-chatgpt?u=76281980&t=165)** Again, we can ask to ChatGPT, "Give me the solution to this problem." Now, again, what ChatGPT is going do is ChatGPT is going to try to find out what could be the root causes and possible solution to that problem. For example, here, it is saying that if you are getting this error, then there is a very high chances that you have not included this is specific region column into your GROUP BY clause. So maybe you can think of adding this region column into your GROUP BY clause. These are some of the examples where ChatGPT can help you, but many times, you might encounter a situation where you have 100 line of a code and something is breaking somewhere. You can also copy, paste that exact 100 lines of the code and ask ChatGPT to find out the problem in that specific scenario, and it is going to give you almost exact reason of that specific error. Let's see you into the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (11), [PySpark](../../Skills/Data%20Science/PySpark.md) (1), [SQL](../../Skills/Data%20Science/SQL.md) (1)
> **Env Vars:** group (3), gpt (1), sql (1)
> **CLI Commands:** find (4)
> **Analogies:** imagine (2), for example (2)
> **SQL:** group by (3)
> **Cross-References:** go back to (1), next video (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Optimizing SQL queries with ChatGPT](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/optimizing-sql-queries-with-chatgpt?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/optimizing-sql-queries-with-chatgpt?u=76281980&t=0)** - [Instructor] Have you ever written a [SQL](../../Skills/Data%20Science/SQL.md) query that works, but takes forever to run? Performance matters, especially when dealing with the large data set. In this video, we are going to learn how [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) can help you in optimizing that specific SQL queries. Let's just go back to our ChatGPT and see how it can help to optimize queries. Let me start a new chat. Assume that I have this SQL query, which is select start from orders where customer ID equal to 12345. Now, this query is taking a lot of time to load.
>
> **[0:52](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/optimizing-sql-queries-with-chatgpt?u=76281980&t=52)** Now, we want ChatGPT to optimize this query,
>
> **[1:01](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/optimizing-sql-queries-with-chatgpt?u=76281980&t=61)** and let's just see how ChatGPT can respond. Now, when a query is taking more time to load, there could be multiple reasons, and ChatGPT is trying to find out all those possible reasons, and the solution for those problem. For example, it could be that there is no index available on customer ID column, so it is pointing out that you can think of adding an index and that could help you to improve the performance. It could also be possible that this specific ID, 12345, has lot of the records. It could be possible that this specific table has lots of columns. What we can do is, we can limit the number of columns to select rather than selecting all the columns. That could also reduce the amount of data to be processed and our total execution time can get reduced. Maybe you can think of partitioning the table, or you could also think about optimizing the specific data types. Long story short, it gives you all the possible reasons which you can look at it and tweak one at a time. Let's take another example.
>
> **[2:35](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/optimizing-sql-queries-with-chatgpt?u=76281980&t=155)** Imagine that I have this query. Now, this query is kind of a subquery. Let me ask ChatGPT to optimize this query. Now, if a query is a subquery, generally subqueries are little bit having the performance issues. Now, to avoid that performance issues, it smartly uses the JOIN, which is a recommended approach as well, it also guide us to think about adding the indexes to improve the performance, it also talks about using some of the technique like EXISTS rather than using the IN clause. So the idea is, this kind of help from the ChatGPT, you get all the pointers to look towards, and that can reduce down the amount of time which you need to put in analyzing what could be the root cause. Hence, you can use ChatGPT smartly in optimizing your code to reduce down the total execution time, and improve overall performance.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (8), [SQL](../../Skills/Data%20Science/SQL.md) (3)
> **Env Vars:** sql (3), join (1), exists (1)
> **Definitions:** is a  (2)
> **Analogies:** for example (1), imagine (1)
> **CLI Commands:** find (1)
> **SQL:** join (1)
> **Cross-References:** go back to (1)
> **Best Practices:** recommended (1)

#### [Using ChatGPT for data cleaning scripts](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/using-chatgpt-for-data-cleaning-scripts?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/using-chatgpt-for-data-cleaning-scripts?u=76281980&t=0)** - [Instructor] [Data Cleaning](../../Skills/Data%20Science/Data%20Cleaning.md) is one of the very crucial step in the [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) world because a dirty data can lead to an incorrect analysis, and poor decision making. Hence, if you are working as a data engineer, you come across this data cleaning activity multiple times. And the good news is [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) can help you in the data cleaning step as well. Assume that I have a situation, and I have to clean the data for my CSV file. I can think of writing a prompt something like this. "Write a [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) script using [Pandas](../../Skills/Software%20Development/Pandas%20(Software).md) to read A CSV file, removes rows with any null values, and drop duplicate rows." When you give the prompt something like this, which consists of all the rules that you want to apply, it creates an exact code for you. So here, you can see that it has first reading the file, then, it is using Drop Any to drop any null values. It is using drop duplicates to remove any duplicate values. So you can give an exact prompt what you are looking for, your data cleaning rule,
>
> **[1:36](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/using-chatgpt-for-data-cleaning-scripts?u=76281980&t=96)** and it can help you in writing that exact piece. Let's take in another example. This time, imagine that I have a column, and couple of rows have that column value as NAN. That is not a number. Now this is a not a valid value, and I want to replace this invalid value with a median of a column. Hence, I can think of writing the ChatGPT prompt something like this, where I'm saying that fill the NAN values with the median of the column. And like a good assistant, ChatGPT is going to write that specific logic for me, and give me the exact piece of a code. Similarly, let's say we are dealing with some of the strings. I have a situation where I have a country column, and I want to convert it into a completely lower case by removing, deleting, and trailing spaces. I can normalize this specific column by just writing this script, which can give me the exact code for it. I just wrote this ChatGPT prompt, and you will find that it will give the exact code
>
> **[3:15](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/using-chatgpt-for-data-cleaning-scripts?u=76281980&t=195)** for it here, it uses the string function to lower, and then using the strip function to remove that leading or trailing spaces. If you use ChatGPT smartly, it can definitely help you into a crucial step of data cleaning in your data engineering process. See you in the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Cleaning](../../Skills/Data%20Science/Data%20Cleaning.md) (5), [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (5), [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) (2), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1), [Pandas](../../Skills/Software%20Development/Pandas%20(Software).md) (1)
> **Env Vars:** csv (2), nan (2)
> **CLI Commands:** python (1), find (1)
> **Cross-References:** in the next (1)
> **Definitions:** is a  (1)
> **Analogies:** imagine (1)
> **Speakers:** - [instructor] (1)

#### [ChatGPT for data analysis and insights](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/chatgpt-for-data-analysis-and-insights?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/chatgpt-for-data-analysis-and-insights?u=76281980&t=0)** - [Instructor] Data analysis is the key to unlocking valuable insights, but it often requires time consuming exploration and interpretation. What if [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) could help you in doing so and extract actionable insights quickly? That would be awesome, right? Good news is yes, ChatGPT can help you in this as well. Let's just take an example. Assume that I have a file and I want to use the [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) script using [Pandas](../../Skills/Software%20Development/Pandas%20(Software).md) to identify the mean, median, and standard deviation for the sales amount present in that CSV column, how I can do it? Let's see how ChatGPT can help you in writing that piece of a code for you. I have given the prompt and you can see that ChatGPT is trying to write the answer for it. It using the mean function, median function, and the standard deviation function to do that specific analysis for me. Maybe you might be interested in doing it in a graphical manner, hence, you might be looking for some kind of a plotting. You can write a specific prompt, something like this.
>
> **[1:39](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/chatgpt-for-data-analysis-and-insights?u=76281980&t=99)** For example, write a Python script using matplotlib to create a histogram of the age column in a CSV file. Now ChatGPT can give you the piece of a code which helps you to plot this specific histogram and do your analysis. Sometimes while doing the exploration and analytics, you wanted to visualize the relationship between the multiple columns. For that, you can use a ChatGPT prompt, something like this where I am trying to identify the relationship between the advertising spend and the sales in the CSV file. I'm using this specific prompt to get that done. You can see that ChatGPT has done it for you. It has uses the scatter plot to create us plotting for you to identify that relationship. This is how you can smartly use ChatGPT for your exploration and interpretation of your data. I hope this is a very important skills
>
> **[3:16](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/chatgpt-for-data-analysis-and-insights?u=76281980&t=196)** as a data engineer. See you into the next video.
>
> **[3:29](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/chatgpt-for-data-analysis-and-insights?u=76281980&t=209)** I'm using this specific prompt to get that done. You can see that ChatGPT has done it for you. It uses the scatter plot to create plotting so you can identify that relationship. This is how you can smartly use ChatGPT for your exploration and interpretation of your data.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (10), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (2), [Pandas](../../Skills/Software%20Development/Pandas%20(Software).md) (1)
> **Env Vars:** csv (3)
> **CLI Commands:** python (2)
> **Cross-References:** next video (1)
> **Definitions:** is a  (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)


### 3. Advanced Applications in PySpark and Databricks

[↑ Back to Table of Contents](#table-of-contents)

#### [Generating PySpark code with ChatGPT](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/generating-pyspark-code-with-chatgpt?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/generating-pyspark-code-with-chatgpt?u=76281980&t=0)** - [Instructor] Handling [Big Data](../../Skills/Data%20Science/Big%20Data.md) efficiently requires the power of distributed processing, and that's where [PySpark](../../Skills/Data%20Science/PySpark.md) is needed. And if you are working as a data engineer, then you must aware of that this is a very common task which you need to do day in day out as a data engineer. Now let's understand how [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) can help us in doing so. Take an example, assume that I have a CSV file which contains the customer data, and I want to read this file using the PySpark, and want to filter the records which includes only the customers from USA and want it to see some of the sample rules, how I can write it? So I can write a prompt, something like this. And let's see how ChatGPT responds. You'll find that ChadGPT is giving us the exact code which you need to write to read the CSV file and use the filter to filter out the country based on our condition, and it is using that show function. So that's how ChatGPT can help you in giving the exact code snippet which you need to write to get this output. Let's take in another example.
>
> **[1:34](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/generating-pyspark-code-with-chatgpt?u=76281980&t=94)** This time, imagine that we wanted to do some kind of a data aggregation. I have a CSV file and I wanted to aggregate my sales data, how I can write the ChatGPT prompt? Let's just see. I can say something like this to ChatGPT. Write a PySpark script to read a CSV file containing sales data and calculate the total sales for each product category. Now you will find that PySpark code has been given by the ChatGPT in just few seconds. Here, it is using the group by function to do the aggregation for you. So even if you are a little bit skeptical about how exactly you should use a group by function, then you can take in help of the ChatGPT to write the logic for you. Now, in fact, even in this example itself, if we got the result and we want to save it as a Parquet file, I need a code for that. So I can write a prompt here itself and say that, now write this dataframe output to Parque file. And ChatGPT is going to give you that code snippet as well. So here you can see that,
>
> **[3:10](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/generating-pyspark-code-with-chatgpt?u=76281980&t=190)** it has given you the total_sales_dataframe.write.mode. And this is how PySpark can write a file. You have to just replace only the output path on which you wanted this dataframe to get written. This is how ChatGPT can be very useful in your PySpark code. Let's move to the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (9), [PySpark](../../Skills/Data%20Science/PySpark.md) (6), [Big Data](../../Skills/Data%20Science/Big%20Data.md) (1)
> **Env Vars:** csv (4), usa (1)
> **CLI Commands:** find (2)
> **Code Identifiers:** total_sales_dataframe (1)
> **Cross-References:** next video (1)
> **Definitions:** is a  (1)
> **Analogies:** imagine (1)
> **Speakers:** - [instructor] (1)

#### [Optimizing PySpark jobs using ChatGPT](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/optimizing-pyspark-jobs-using-chatgpt?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/optimizing-pyspark-jobs-using-chatgpt?u=76281980&t=0)** - [Instructor] Processing [Big Data](../../Skills/Data%20Science/Big%20Data.md) with [PySpark](../../Skills/Data%20Science/PySpark.md) is powerful, but it comes with its own set of challenges, for example, slow jobs, memory issues, and resource bottlenecks that can reduce the performance of your Spark code. However, the good news is [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) can help you in optimizing and improving the performance of your PySpark code as well. Let's see how it can help us. Imagine that you feel that performance can be improved by setting some of these Spark configuration. So you can think of writing a ChatGPT prompt, something like this saying, "Write a PySpark script to configure Spark settings for memory allocation and increase the number of partitions for a large data set," and you will find that ChatGPT has given you the exact configurations which you can change. For example, you can set executor memory, you can set driver memory, you can set shuffle number partitions, setting executor core, enabling dynamic allocation. So all these kind of configuration which can help you to improve that performance or tweak the performance has been given to you by ChatGPT. Maybe let's take in another example. Imagine that you feel that you have a piece of a data frame
>
> **[1:36](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/optimizing-pyspark-jobs-using-chatgpt?u=76281980&t=96)** that is utilizing multiple times, and you think that if we can cache this data frame, that can improve the performance. In that case, you wanted to cache it. However, you do not know how it can be written. Again, you can take the help of the ChatGPT. You can write a prompt, something like this, "Write a PySpark script to cache a data frame that is used multiple times in subsequent operation," and then you will find that ChatGPT give you exact piece of a code on how you can cache this data frame. If you want to cache the data frame, the code is dataframe.cache and that is what it has given to you. It also give you a little bit explanation that will help you to get more information around it. In fact, at some point, if you want to uncache or remove it from the cache, you can use the function called unpersist. That is, also, it is giving you. Another probable reason of your cod performing slow could be the data skewness, and if you feel that data skew could be one of a problem in your code as well and you have no idea on how you can tackle this data skewness, you can think of writing a prompt, something like this, "Write a PySpark script
>
> **[3:09](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/optimizing-pyspark-jobs-using-chatgpt?u=76281980&t=189)** to handle data skew in a join operation using this sorting technique," and then you'll find that ChatGPT is going to give you the exact detail on how you can use this sorting technique to remove your data skewness problem. That's how being a data engineer ChatGPT can be very useful in optimizing your PySpark code. Let's move to the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (8), [PySpark](../../Skills/Data%20Science/PySpark.md) (6), [Big Data](../../Skills/Data%20Science/Big%20Data.md) (1)
> **Analogies:** for example (2), imagine (2)
> **CLI Commands:** find (3)
> **Cross-References:** next video (1)
> **Prerequisites:** configure (1)
> **Speakers:** - [instructor] (1)

#### [Using ChatGPT in Databricks notebooks](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/using-chatgpt-in-databricks-notebooks?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/using-chatgpt-in-databricks-notebooks?u=76281980&t=0)** - [Instructor] If you're working as a data engineer and writing a code in a [PySpark](../../Skills/Data%20Science/PySpark.md), there's a very high chance that you might be using the Databricks because Databricks is very popular in the [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) world, and people use this a lot for writing the Spark and PySpark Logic. Now imagine that you are writing in the Databricks and you want to take in help of [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md). How you can do that? Let's see with an example. When you wanted to connect your Databricks with the [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md), there's a very common problem is mounting, and you want the help in that. In that case, you can think of writing a prompt, something like this. Generate a script to mount Azure Data Lake storage in Databricks using dbutils. Now ChatGPT can give you exact step by step code which you can use to mount the Azure Data Lake storage in the Databricks. So here, you can see that it gives you a configurable core where you can just give your storage account name, container name, mount point, and key. And based on all this information, you can go ahead and do the mounting. Then maybe in another scenario, you might be writing this Databricks code and you have mounted it and you are running it, but you come across a specific error. And if you want to sort this problem, you can again use ChatGPT prompt,
>
> **[1:34](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/using-chatgpt-in-databricks-notebooks?u=76281980&t=94)** something like this, you see, how can I troubleshoot a Py4J error in Databricks when running a PySpark job? So what you can do is you can copy paste your entire error and you can paste it here in the ChatGPT prompt and look for this solution from ChatGPT. Again, in this case, ChatGPT is giving you the solution based on the Databricks because I have added a context in my prompt saying that I am getting this specific error in the Databricks environment. This is how you can use the ChatGPT for the Databricks help as well.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (7), [PySpark](../../Skills/Data%20Science/PySpark.md) (3), [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (3), [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) (1)
> **Analogies:** imagine (1)
> **Warnings:** troubleshoot (1)
> **Speakers:** - [instructor] (1)


### 4. Security and Ethical Considerations

[↑ Back to Table of Contents](#table-of-contents)

#### [Data privacy and security with ChatGPT](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/data-privacy-and-security-with-chatgpt?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/data-privacy-and-security-with-chatgpt?u=76281980&t=0)** - [Instructor] In today's data-driven world, ensuring the [Privacy](../../Skills/Data%20Science/Privacy.md) and security of your data is not just about having a best practice in your project, but it is a kind of a mandatory thing for a lot of compliances or regulations like GDPR and CCPA. How do you safeguard your data while still leveraging the powerful analytics? Let's understand how [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) can be helpful in implementing the [Data Privacy](../../Skills/Data%20Science/Data%20Privacy.md) and security measures in your [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) projects. Data privacy and security are not only the ethical obligations nowadays, but also a legal requirement. Failure to protect sensitive data can result in severe consequences, including data breaches, legal penalties, and maybe the loss of customer trust. By implementing the robust privacy and security measures in your data engineering workflows, you can safeguard data, minimize the risk, and ensure compliances with data protection regulations. Let's take an example. Imagine I have some secret or confidential information and I want to mask this specific information. So how we can do that? We can think of writing a specific prompt,
>
> **[1:35](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/data-privacy-and-security-with-chatgpt?u=76281980&t=95)** something like this I can say. Write a [PySpark](../../Skills/Data%20Science/PySpark.md) to mask sensitive information in a data frame by replacing all but the last four digit of the credit card number column with asterisks. Now when you write this prompt and execute it, you will find that ChatGPT is going to give you exact code, which is going to mask the sensitive information. Here if you see an example, we have this as a credit card number, and you can see that it is using this specific code snippet like concat repeat star to mask this credit card number, and this is how exactly you can mask specific sensitive information in your column. In some cases, you may need to anonymize data to remove personal identifiable information, that is PII, while retaining its analytical value data. Anonymization can help you use data for analysis without compromising privacy. For that, we can think of writing a prompt, something like this. Write a PySpark Script to anonymize customer names in data frame by replacing them with a unique identifier. Now here you can see that.
>
> **[3:08](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/data-privacy-and-security-with-chatgpt?u=76281980&t=188)** Again, it is writing a code for you where it is generating an anonymized data. So this is how it is generating an anonymized data for you.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Privacy](../../Skills/Data%20Science/Privacy.md) (3), [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (2), [Data Privacy](../../Skills/Data%20Science/Data%20Privacy.md) (2), [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) (2), [PySpark](../../Skills/Data%20Science/PySpark.md) (2)
> **Env Vars:** gdpr (1), ccpa (1), pii (1)
> **CLI Commands:** find (1)
> **Definitions:** is a  (1)
> **Analogies:** imagine (1)
> **Best Practices:** best practice (1)
> **Speakers:** - [instructor] (1)

#### [Ethical AI usage in data engineering](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/ethical-ai-usage-in-data-engineering?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/ethical-ai-usage-in-data-engineering?u=76281980&t=0)** - [Instructor] AI is transforming [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md), but with the great power, comes the great responsibility. How you can ensure that the AI-driven data solutions are fair, transparent, and ethical? Let's understand this in more detail. AI [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) is about ensuring that AI systems are used in the ways that are fair, transparent, and respectful of individual rights. Unethical AI practices such as bias [Algorithms](../../Skills/Software%20Development/Algorithms.md) or misuse of the personal data can lead to discrimination, [Privacy](../../Skills/Data%20Science/Privacy.md) validations, and loss of trust. By focusing on ethical AI usage, we can build the data solutions that not only deliver the insights, but also uphold the ethical standards. One of the key ethical concern in AI is the biasing. Bias in the data can lead to the AI models that make unfair or discriminatory decision. Let's understand what could be the steps to mitigate that biasing in the data? Probably, you need to analyze the data set, perform the data auditing, you balance the data set. This can involve oversampling your underrepresented groups or undersampling the overrepresented groups.
>
> **[1:36](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/ethical-ai-usage-in-data-engineering?u=76281980&t=96)** Another thing could be having a fairness metric which can evaluate the model's performance across different demographic groups, and avoid using a feature that can introduce biasing. Example, race, gender, which is might be unnecessary in that. By taking these small steps, you can reduce the biasing in your data and build an AI model that are fair and more equitable. AI model, especially complex ones, are very similar to like a black box. It's difficult to understand how they are making their decisions. However, having the transparency and explainability can help in building the trust and [Accountability](../../Skills/Data%20Science/Accountability.md) for AI systems. Let's understand what are the different strategies that can be followed. Probably we can choose the simpler models. We can use the feature importance score to understand which specific feature is contributing to the most. We can also think of implementing the model-agnostic methods like LIME, local interpretable model-agnostic explanation, that basically explain the predictions for individual instances. You can also think of creating transparency report or build an interactive dashboard that allow users to explore the model's behaviors.
>
> **[3:11](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/ethical-ai-usage-in-data-engineering?u=76281980&t=191)** AI models often rely on vast amount of data and some of which may include your personal information that could have a conflict with the compliances like GDPR and CCPA. So probably we can take this step to avoid any breaching of those regulations like data minimization using the only data which is necessary, data anonymization, where you are not sharing the actual information, encryption, opting consent, and ensure compliances and especially implement the data access control, so only right people will have access to the right information. We can also establish the ethical guidelines for the AI usage in your project, like you can define your ethical principles, you could create an ethic committee, conduct an ethical assessments, and develop a very crystal clear policies what is accepted and what is unacceptable, provide trainings and awareness to the team, and do [Continuous Monitoring](../../Skills/Data%20Science/Continuous%20Monitoring.md) of these principles are followed or not. Ethical AI usage is crucial for [Building Trust](../../Skills/Data%20Science/Building%20Trust.md) and ensuring that AI systems are used responsibly. So while you making use of [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) in your project, try to ensure that you are following
>
> **[4:45](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/ethical-ai-usage-in-data-engineering?u=76281980&t=285)** the all AI ethical practices.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) (1), [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) (1), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1), [Privacy](../../Skills/Data%20Science/Privacy.md) (1), [Accountability](../../Skills/Data%20Science/Accountability.md) (1)
> **Env Vars:** lime (1), gdpr (1), ccpa (1)
> **Analogies:** such as (1), similar to (1)
> **CLI Commands:** make (1)
> **Speakers:** - [instructor] (1)

#### [Ensuring compliance and data governance](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/ensuring-compliance-and-data-governance?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/ensuring-compliance-and-data-governance?u=76281980&t=0)** - [Instructor] In a world governed by data, compliance is not just about following the rules. It is about building the trust and maintaining the integrity of your data practices. Let's understand why [Data Governance](../../Skills/Data%20Science/Data%20Governance.md) and compliance matters. Data governance and compliance are essential for managing data assets effectively. It's also important for protecting this sensitive information and maintaining the trust with customers and stakeholders. Non-compliance can result in legal penalties. It can also cause data breaches and reputation damages. By implementing the strong data governance practice and ensuring the compliance, you can safeguard the data, support [Data-driven Decision Making](../../Skills/Data%20Science/Data-driven%20Decision%20Making.md), and foster a culture of [Accountability](../../Skills/Data%20Science/Accountability.md). Implementation of data governance policies start with defining the data governance policies. So you should have very crystal clear policies defined throughout your organizations and the project, and it could be something like this. You should have a policy for data access that defines who could have access to a specific data, and to implement that, you can use the RBAC, that is role-based access control. You should also set the [Data Quality](../../Skills/Data%20Science/Data%20Quality.md) standards
>
> **[1:37](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/ensuring-compliance-and-data-governance?u=76281980&t=97)** to ensure accuracy and completeness of your data. You should also think about establishing the security protocols to protect your sensitive data from unauthorized access. You should think of developing [Data Privacy](../../Skills/Data%20Science/Data%20Privacy.md) policies that complies with regulations like GDPR and CCPA. You should also define the lifecycle of data from creation to the disposal to effectively manage your [Data Storage](../../Skills/Data%20Science/Data%20Storage.md). You should also set up the monitoring and auditing mechanism to track the data access, usage, and modification. By defining and implementing these data governance policies, you can ensure that data is managed responsibly, protected from the risk, and used effectively to drive decision making.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Governance](../../Skills/Data%20Science/Data%20Governance.md) (6), [Data-driven Decision Making](../../Skills/Data%20Science/Data-driven%20Decision%20Making.md) (1), [Accountability](../../Skills/Data%20Science/Accountability.md) (1), [Data Quality](../../Skills/Data%20Science/Data%20Quality.md) (1), [Data Privacy](../../Skills/Data%20Science/Data%20Privacy.md) (1)
> **Env Vars:** rbac (1), gdpr (1), ccpa (1)
> **Prerequisites:** set up (1)
> **Speakers:** - [instructor] (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Next steps](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/next-steps?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/generative-ai-for-data-engineering-chatgpt-power-tips/next-steps?u=76281980&t=0)** - [Deepak] That brings us to the end of the course. You did great in understanding and learning [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) for [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md), but we have only scratched the surface of the data world, so by no means is this the end. I encourage you to keep moving forward in your learning journey. You can start by taking my live data engineering program, Mission 100 [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) Data Engineer. You can find the program on my [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) profile page itself. Again, my name is Deepak Goyal and it has been both my pleasure and honor to teach you the skills of ChatGPT for data engineering. Thank you for watching, investing in yourself, and for allowing me to be a small part of your learning journey.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) (3), [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (2), [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (1), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (1)
> **CLI Commands:** find (1)
> **Speakers:** - [deepak] (1)


## Instructor

- [Deepak Goyal](../../Instructors/Software%20Development/Deepak%20Goyal.md)

## Skills Covered

- Data Engineering
- Artificial Intelligence (AI)
- ChatGPT
- Prompt Engineering

## Path Context

### In [Explore AI for Data Engineering](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Explore%20AI%20for%20Data%20Engineering.md)
← [Using AI to Improve Ops for Your Data Organization](../Database%20Management/Using%20AI%20to%20Improve%20Ops%20for%20Your%20Data%20Organization.md) | **4 of 8** | [Introduction To Ai Native Vector Databases](Introduction%20To%20Ai%20Native%20Vector%20Databases.md) →

## Appears In

- [Explore AI for Data Engineering](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Explore%20AI%20for%20Data%20Engineering.md)

## Related Courses

_Courses sharing skills:_

- [Prompt Engineering and AI Agents with ChatGPT](Prompt%20Engineering%20and%20AI%20Agents%20with%20ChatGPT.md) — Artificial Intelligence (AI), ChatGPT, Prompt Engineering
- [Prompting ChatGPT with Multimodal Techniques](Prompting%20ChatGPT%20with%20Multimodal%20Techniques.md) — Artificial Intelligence (AI), ChatGPT, Prompt Engineering
- [Better Relationships and More Sales- Using ChatGPT to Sell](Better%20Relationships%20and%20More%20Sales-%20Using%20ChatGPT%20to%20Sell.md) — Artificial Intelligence (AI), ChatGPT
- [AI Agents Made Simple- Your Zero-to-Hero Guide to Prompting for Work Automation](AI%20Agents%20Made%20Simple-%20Your%20Zero-to-Hero%20Guide%20to%20Prompting%20for%20Work%20Automation.md) — Artificial Intelligence (AI), Prompt Engineering
- [Power BI- Working Together with ChatGPT](../Data%20Science/Power%20BI-%20Working%20Together%20with%20ChatGPT.md) — Artificial Intelligence (AI), ChatGPT

---

[↑ Back to top](#)