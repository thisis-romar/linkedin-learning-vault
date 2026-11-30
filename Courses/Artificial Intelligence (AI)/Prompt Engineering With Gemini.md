---
type: course
cssclasses:
  - lle-course
  - lle-level-intermediate
slug: prompt-engineering-with-gemini-26255674
url: "https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674"
level: Intermediate
updated: 7/9/2025
learners: 4178
skills:
  - Artificial Intelligence (AI)
  - Prompt Engineering
exercise_files: true
thumbnail: "https://media.licdn.com/dms/image/v2/D4E0DAQExPVvaiVwKuw/learning-public-crop_675_1200/B4EZfmDFTWHYAc-/0/1751911257653?e=2147483647&amp;v=beta&amp;t=yhs_EU8x5NQTW7hP9n9B_Pec6u_Sr_rI9JwYDQCln3Q"
linkedin_topic: Artificial Intelligence (AI)
learning_paths:
  - '[[A Developer''s Guide to Google Gemini]]'
  - '[Getting Started with Prompt Engineering](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Getting%20Started%20with%20Prompt%20Engineering.md)'
prev_courses:
  - null
  - '[Top Ten AI Prompts](Top%20Ten%20AI%20Prompts.md)'
next_courses:
  - '[Exploring Million-Token Models with Google Gemini Pro 1.5](Exploring%20Million-Token%20Models%20with%20Google%20Gemini%20Pro%201.5.md)'
  - '[Introduction to Multimodal Prompting for Generative AI](Introduction%20to%20Multimodal%20Prompting%20for%20Generative%20AI.md)'
path_nav: '[{"path":"A Developer''s Guide to Google Gemini","position":1,"total":8,"prev":null,"next":"Exploring Million-Token Models with Google Gemini Pro 1.5"},{"path":"Getting Started with Prompt Engineering","position":3,"total":6,"prev":"Top Ten AI Prompts","next":"Introduction to Multimodal Prompting for Generative AI"}]'
path_count: 2
tags:
  - course
  - topic/artificial-intelligence
  - topic/software-development
  - skill/artificial-intelligence-ai
  - skill/prompt-engineering
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Artificial%20Intelligence%20%28AI%29/Prompt%20Engineering%20With%20Gemini.md)

![Prompt Engineering With Gemini](https://media.licdn.com/dms/image/v2/D4E0DAQExPVvaiVwKuw/learning-public-crop_675_1200/B4EZfmDFTWHYAc-/0/1751911257653?e=2147483647&amp;v=beta&amp;t=yhs_EU8x5NQTW7hP9n9B_Pec6u_Sr_rI9JwYDQCln3Q)

# Prompt Engineering With Gemini

> In this course, Denys Linkov—the Head of ML at Wisedocs—dives into the capabilities of Google Gemini, a versatile AI model designed to enhance your daily workflows with its multimodal functionality. Discover how to brainstorm ideas, compose emails, generate comprehensive reports, and even summarize YouTube videos using the intuitive interface in Gemini. Gain hands-on experience with the included e

> [LinkedIn Learning](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674) | Intermediate | 4K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (1 videos)
  - [Learning prompt engineering with Gemini](#learning-prompt-engineering-with-gemini)
- [**1. Introduction to Gemini**](#1-introduction-to-gemini) (2 videos)
  - [Enabling Gemini](#enabling-gemini)
  - [Writing your first prompt](#writing-your-first-prompt)
- [**2. Using Gemini Day-to-Day**](#2-using-gemini-day-to-day) (10 videos)
  - [Brainstorming with Gemini](#brainstorming-with-gemini)
  - [Iterating with Gemini](#iterating-with-gemini)
  - [Improving your writing with Gemini](#improving-your-writing-with-gemini)
  - [Browsing the web with Gemini](#browsing-the-web-with-gemini)
  - [Introduction to Gemini apps](#introduction-to-gemini-apps)
  - [Planning a vacation with Gemini](#planning-a-vacation-with-gemini)
  - [Using deep research with Gemini](#using-deep-research-with-gemini)
  - [Using the Gemini Canvas to build a simple app](#using-the-gemini-canvas-to-build-a-simple-app)
  - [Challenge: Writing copy for your new activewear brand](#challenge-writing-copy-for-your-new-activewear-brand)
  - [Solution: Writing copy for your new activewear brand](#solution-writing-copy-for-your-new-activewear-brand)
- [**3. Advance Your Prompts to Improve Results**](#3-advance-your-prompts-to-improve-results) (6 videos)
  - [Improving prompting with examples and quotes](#improving-prompting-with-examples-and-quotes)
  - [Using completion sequences and few-shot learning](#using-completion-sequences-and-few-shot-learning)
  - [Using chain-of-thought reasoning and Gemini reasoning mode](#using-chain-of-thought-reasoning-and-gemini-reasoning-mode)
  - [Structuring your data with Gemini](#structuring-your-data-with-gemini)
  - [Challenge: Give Gemini a tricky problem](#challenge-give-gemini-a-tricky-problem)
  - [Solution: Give Gemini a tricky problem](#solution-give-gemini-a-tricky-problem)
- [**4. Multimodal Gemini**](#4-multimodal-gemini) (7 videos)
  - [Image recognition and augmentation with Gemini](#image-recognition-and-augmentation-with-gemini)
  - [Creative image generation with Gemini](#creative-image-generation-with-gemini)
  - [Generating short videos with Veo 3](#generating-short-videos-with-veo-3)
  - [Analyzing a multimodal document with Gemini](#analyzing-a-multimodal-document-with-gemini)
  - [Searching and summarizing a YouTube video with Gemini](#searching-and-summarizing-a-youtube-video-with-gemini)
  - [Challenge: Comparing two world wonders](#challenge-comparing-two-world-wonders)
  - [Solution: Comparing two world wonders](#solution-comparing-two-world-wonders)
- [**Conclusion**](#conclusion) (1 videos)
  - [Continuing your prompt engineering journey](#continuing-your-prompt-engineering-journey)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Learning prompt engineering with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/learning-prompt-engineering-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/learning-prompt-engineering-with-gemini?u=76281980&t=0)** - [Gemini](../../Skills/Software%20Development/Gemini.md) is [Google](../../Glossary/Service/Google.md)'s new [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) model with powerful multimodal capabilities and integrations. In this course, we'll learn how to complete a variety of tasks through Gemini, like brainstorming ideas, writing emails, putting together comprehensive reports, and even summarizing your favorite YouTube videos. With dozens of examples and exercises, you'll have plenty of opportunities to practice. I'm Denys Linkov, head of Machine Learning at Wisedocs, and I'm here to help you learn how to incorporate GenAI into your daily workflows. So let's get hands on with Gemini and start learning.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (3), [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2), [Google](../../Glossary/Service/Google.md) (1)
> **Speakers:** - gemini (1)


### 1. Introduction to Gemini

[↑ Back to Table of Contents](#table-of-contents)

#### [Enabling Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/enabling-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/enabling-gemini?u=76281980&t=0)** - [Instructor] I'm here on the [Gemini](../../Skills/Software%20Development/Gemini.md) website at gemini.[google.com](https://google.com). Let's get started and chat with Gemini. Let's click on the bottom where it says, ask Gemini and type in what is one plus one and hit Enter. All right, one plus one is equal to two. A simple prompt, but an important thing to validate with our models. I'm here on the public website, but if I want access to more powerful models, clicking on the top left here or other features, I should sign in and make an account. So let's go ahead and log into my [Google](../../Glossary/Service/Google.md) account. Now you can see here I'm logged into my Google account. You can see on the left-hand side, I have more models and I have this little pro icon, indicating that I'm on a pro plan. And before we continue, let's validate our [Privacy](../../Skills/Data%20Science/Privacy.md) policy with Gemini. We're going to go ahead and click on the bottom left in settings, and then we're going to hover over help. We're going to go ahead and click on Privacy. All right, so now we're in the Gemini Privacy Hub and the privacy hub will indicate how our data is being used. One thing to remember is that even though [gen AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) is powerful, it's important to understand what data policies are being used. In general, you should know that your data is being collected and may be reviewed for quality purposes. So I have that section open in this other tab. So you can see here how human reviewers improve [Google.ai](https://Google.ai). In bold, we see, please don't enter confidential information in your conversations or any data you would want a reviewer to see or Google to use to improve your [products](../../Skills/Software%20Development/Microsoft%20Products.md), services, and machine learning technologies and these policies are different for business accounts.
>
> **[1:34](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/enabling-gemini?u=76281980&t=94)** I have the AI tools for business open in a different tab. If we scroll down, we can understand the different capabilities that are offered with a business account. There's a confidentiality clause where your data is not used to train models, so a bit of a difference there. So let's go back to Gemini, and once again, let's ask Gemini what is one plus one? All right, great, it works in our logged in account. Now, if you're on a business account, you might need to ask your administrator to enable Gemini for you. In the next video, we'll get started with more advanced prompting techniques.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (9), [Google](../../Glossary/Service/Google.md) (5), [Privacy](../../Skills/Data%20Science/Privacy.md) (4), [Gen ai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1)
> **UI Navigation:** click on (3), scroll down (1)
> **URLs:** [google.com](https://google.com) (1), [google.ai](https://google.ai) (1)
> **Cross-References:** go back to (1), in the next (1)
> **CLI Commands:** make (1)
> **Speakers:** - [instructor] (1)

#### [Writing your first prompt](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/writing-your-first-prompt?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/writing-your-first-prompt?u=76281980&t=0)** - One of the nice things about [Gemini](../../Skills/Software%20Development/Gemini.md) is that there are many sample prompts that it can use. A prompt is a way to have a large language model, like Gemini, fulfill a task for you. I'm here on the Gemini website and I have Gemini 2.5 Pro enabled. We can click the dropdown and see the other models. These models might change through time, so don't be alarmed. At the bottom here we can see different prompts. So we have debate, free will, design and interactive kaleidoscope and evaluate arguments for universal healthcare. Let's choose the middle one. The other ones are a little bit heavy. So now Gemini is going to generate a kaleidoscope based on this prompt. It's going to code some stuff for us and we're going to be able to use it. Okay, this is pretty powerful. Now, we're not going to go in depth about this since we're just writing our first prompt, but you can see the power of Gemini. Let's go ahead and ask a different question. A question that I've always wondered is is Toronto warmer than New York? Let's hit enter. You can see here Gemini is generating some possible responses using this thinking mode. We can click on it to see the intermediate results or we can just look for the final answer. So in here it says, "New York City is warmer than Toronto," and we get a general breakdown of why this is the case. New York is further south than Toronto and it's in a different climate zone. And here we get an answer on winter. Okay, that's great. So here we have a comparison between Toronto and New York City. And to ask a follow-up question, let's say, "What is the average temperature in Toronto in January?
>
> **[1:38](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/writing-your-first-prompt?u=76281980&t=98)** Compare it to New York," and hit enter. We have a comparison here on the average temperature, the high and the low for Toronto and for New York, as well. We can see here that New York City is around three to four degrees Celsius warmer than Toronto, or five to seven degrees Fahrenheit. So this is great to hear. And with the next chapter, we're going to continue to build on this prompting progress, and we're going to use Gemini for our day-to-day tasks. The first task we're going to learn is how to brainstorm new ideas with Gemini.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (9)
> **UI Navigation:** dropdown (1), click on (1)
> **Versions:** 2.5 (1)
> **Cross-References:** next chapter (1)
> **Definitions:** is a  (1)
> **Speakers:** - one (1)


### 2. Using Gemini Day-to-Day

[↑ Back to Table of Contents](#table-of-contents)

#### [Brainstorming with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/brainstorming-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/brainstorming-with-gemini?u=76281980&t=0)** - [Instructor] So you have a writer's block. You're trying to brainstorm some ideas, but nothing's coming up. Let's consider using [Gemini](../../Skills/Software%20Development/Gemini.md) to help us out. I'm here in the Gemini app, and I'm going to be using Gemini 2.5 Flash for this task. Since I'm in a little bit of a rush and it's faster than pro, we can find these models in the top left. So let's say I'm having an ice cream fundraiser for charity. Let's go ahead and type in brainstorm five ice cream fundraiser ideas, and let's hit Enter. So we're going to get Gemini to generate some results for us. Okay, let's scroll through. So build your own Sunday bar, that sounds pretty fun. Ice cream flavor creation contest, okay, that'd be great. Ice cream social, ice cream delivery day and a partnership with a local ice cream shop, okay, that's pretty cool. I like these ideas, but I want to generate three that don't require too much prep. Some of these might require some coordination. So let's add, generate three ideas that don't need too much prep. Let's type that up. Generate three ideas that don't need much prep and hit Enter. Okay, scoop for a cause day. Partnering with a local ice cream shop, that might take a little bit of coordination. Ice cream topping bar, bring your own ice cream. Okay, that's quite easy and an ice cream novelty sale. So pre-packaged ice cream for sale, okay, that sounds pretty good. Now actually, I thought of a different idea. Let's do a local coupon book.
>
> **[1:34](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/brainstorming-with-gemini?u=76281980&t=94)** Let's ask Gemini to generate some sample image ideas that can be put into a coupon book. So let's type what are some potential illustrations for an ice cream coupon book? And let's say generate a list and hit Enter. All right, so here we have some ideas. We have a Classic Scoop, Melting Delight, Topping Extravaganza, and we have quite the list here, okay, this is great. Now as you're going through this exercise, you'll see that the responses will be different for you, but some of them might be the same. Now this is because larger language models don't consistently generate the same result. There's some randomness in there. Now, looking through these ideas, I like the seasonal themes. So let's do a summer fun theme and maybe the logos of the ice cream parlors where we got the ice cream from. So let's finalize this task by writing an email. So I'm going to create a new prompt and say, write me an email about our ice cream coupon book. We'll use the seasonal themes and have pictures of the local ice cream parlors. Okay, let's go ahead and click Enter. All right, here we go, now this looks like a pretty good starter email. We have a catchy subject line.
>
> **[3:06](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/brainstorming-with-gemini?u=76281980&t=186)** We have our introduction, we have our themes, and we have a call to action with the name of our parlors. All right, so now we have a template for sending our email. Now we can go ahead and replace the different parlors, depending which area we're in and be ready to send it off. In the next video, we're going to learn how we can iterate with Gemini and continue to go back and forth to generate new ideas and results.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (6)
> **Cross-References:** coming up (1), in the next (1)
> **CLI Commands:** find (1)
> **Versions:** 2.5 (1)
> **Exercise Files:** template (1)
> **Speakers:** - [instructor] (1)

#### [Iterating with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/iterating-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/iterating-with-gemini?u=76281980&t=0)** - [Instructor] I'm hosting an event about [Gemini](../../Skills/Software%20Development/Gemini.md) and [large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md), and I'd like some feedback from a colleague, but they're on vacation. So let's use Gemini to start. My goal is to iterate over an itinerary and get some feedback with Gemini. I've attached a starting itinerary in the exercise folder under chapter two. Let me show you how you can get there. I'm in the exercise files and I'm going to click on Chapter 02. Now, within that folder, let's click on 0202.txt. And here we have our prompt. Let's go ahead and select the prompt and copy it, and head over to Gemini. Now let's click Ask Gemini and paste in our prompt. So what's in our prompt? We see "I'm hosting an event and here's my itinerary." We go through the itinerary and then we see, "Can you provide some feedback on this event structure?" Okay, let's go ahead and click enter. As you can see here, we have a general overview from Gemini about this being a very tight event schedule. Now let's go ahead and see the more detailed feedback. So we see pacing and transitions. So very quick transition. We have lightning talk lengths, so 20 minutes for a lightning talk is on the longer side. Okay, I agree. Early lunch, 10:30 AM lunch. Yep, that's quite early. And that there's a lot of information before lunch. So, okay, so let's go ahead and see the suggestions for improvement. So we have transition times, talk lengths, we have a different lunchtime, a coffee break, and some flexibility. Okay, here we go.
>
> **[1:31](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/iterating-with-gemini?u=76281980&t=91)** And we have an alternate schedule. So opening remarks, keynote, break, lightning talk, two lightning talks, networking, maybe another session if we want one, and a lunch. All right, so that looks pretty good. Now as I'm iterating over the schedule, I've actually noticed that there's no breakfast. So let's go ahead and ask Gemini to add a slot for breakfast. "Can you add some time for breakfast?" And hit enter. Okay, here we go. Here's a new itinerary. An 8:00 AM breakfast. Okay, that's a little bit early. Let's say, "Can we make the breakfast start later?" Okay, so we have a conflict. Let's say, "Let's shift everything later." Now you can see here the large language models don't always get the intent that we want, right? We want a new schedule. So sometimes we need to iterate or update our prompts. So let's say "Let's have breakfast start at 9:00 AM."
>
> **[2:38](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/iterating-with-gemini?u=76281980&t=158)** Now this is something interesting that happens. When by default we have the [Google](../../Glossary/Service/Google.md) Calendar integration on, sometimes it'll create calendar invites for each of these events. So generally these look pretty good with the new timings, but I don't necessarily want calendar events yet. So this is Gemini being a little bit overeager. All right, so let's type out, "Just provide table, no calendar invites, and let's include two lightning talks after lunch."
>
> **[3:15](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/iterating-with-gemini?u=76281980&t=195)** Okay, here we go. So we have the new lightning talks with the new schedule. Now this looks pretty good. Now to wrap this up, let's generate an email based on the schedule. So let's write out, "Can you generate an email so that we can send this to our attendees?" And let's say "This email is for business executives." And hit enter. Okay, here we go. Here's an email. So we have a subject line. "Dear Executives." Our event agenda. And our call to action. Okay, this is a pretty decent email. I've undone my writer's block that I had before. I generated a schedule. Now I can continue refining this and send it out to our guests. All right, so in this video we've gone through and iterated with Gemini and gotten to the outcome that we wanted. We started off with the schedule, we improved it, and now we have this email to send. In our next video, we'll focus on improving our writing with Gemini.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (10), [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) (2), [Google](../../Glossary/Service/Google.md) (1)
> **Ports:** :00 (2), :30 (1)
> **UI Navigation:** click on (2), select the (1)
> **File Paths:** 0202.txt (1)
> **CLI Commands:** make (1)
> **Cross-References:** next video (1)
> **Exercise Files:** exercise files (1)
> **Definitions:** is a  (1)

#### [Improving your writing with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/improving-your-writing-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/improving-your-writing-with-gemini?u=76281980&t=0)** - [Narrator] So I wrote this article about remote work, but when I did so, I was a little bit tired. There's probably some mistakes in here. Today we're going to talk about how we can use [Gemini](../../Skills/Software%20Development/Gemini.md) to help us rewrite some content that we wrote. We have this file, 02_03.txt that's stored under chapter two of the exercise files. Let's go ahead and copy the contents and go back to Gemini. So this was what I had pasted earlier. So we have this article here, and let's add a prompt. I'm going to say, "Can you fix the grammar in this article?" And hit Enter. Okay, so if we're looking through, this generally looks better. Now let's ask Gemini to show the corrections that it made. "What corrections did you make?" Okay, here we go, this is pretty good. I can now see what was fixed. Prevalence, predict, would prefer, future tense here and so forth. Okay, this is great. Now let's say I want to use a more formal tone for this article. Let's say, "Change the article to have a more formal tone and hit Enter." Okay, so we have some larger words here, paradigm shift, incidents, [Confluence](../../Skills/DevOps/Confluence.md), and it generally sounds more like a corporate email. Now let's see what would happen if we made it less formal. Let's say, "Make this article less formal." And there we go, we see some different phrases being used,
>
> **[1:37](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/improving-your-writing-with-gemini?u=76281980&t=97)** like really exploded, jump on board and so forth. We also see some terms being bolded, so that's also an informal type of communication. So this is quite interesting. So with Gemini, we were able to correct the grammar and spelling in our article, make it formal or less formal. Now, before we send this off to our team, let's make sure to review our organization's policy, both for the data protection aspect and how confidential this email or article is, but also the type of language that we want to use in terms of the communication guidelines. Now, the next videos, we're going to go through and see some other powerful aspects of Gemini, like searching the web and using apps.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (5), [Confluence](../../Skills/DevOps/Confluence.md) (1)
> **CLI Commands:** make (4)
> **File Paths:** 02_03.txt (1)
> **Cross-References:** go back to (1)
> **Tools:** confluence (1)
> **Exercise Files:** exercise files (1)
> **Speakers:** - [narrator] (1)

#### [Browsing the web with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/browsing-the-web-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/browsing-the-web-with-gemini?u=76281980&t=0)** - [Instructor] One of [Gemini](../../Skills/Software%20Development/Gemini.md)'s advantages is the ability to leverage [Google](../../Glossary/Service/Google.md) Search. In this video, we'll cover how to do that. Let's start off with a basic prompt. So I really like blueberry muffins, so let's ask, "Find me three recipes to make a blueberry muffin." And let's hit Enter. All right, let's scroll down and see the different recipes. So we have a classic recipe here, some instructions. We have streusel topping. Okay, that sounds really good. I'm starting to get hungry. And we have a healthy option. Okay, thank you, Gemini. I should probably be a little healthier than just eating many, many muffins. Now, if we keep scrolling down, we'll see at the bottom this sources tab. So if I click Sources, we'll see all the sources that were being used to generate these recipes. So this is pretty useful. I can click on the link and go see that recipe. Let's close that. Now, if something doesn't look quite right, we can go down here and click these triple dots on More and say, "Double-check response." Now, what this is going to do is it's going to search the web and evaluate Gemini's statements. You can see here there's a little bit of a narration going on. And there we go. Now we can see, we can understand the results and see the additional contents that was provided and how to use it. Okay, this looks good. Now, let's say I want to compare these different recipes. Let's type in, "Compare the baking temperature for each of these recipes."
>
> **[1:36](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/browsing-the-web-with-gemini?u=76281980&t=96)** And hit Enter. Okay, here we go. So the classic blueberry muffins are at 190 Celsius or 375 Fahrenheit, and then the other two recipes are at 200 Celsius. Now, we have a recipe here, we have some comparisons. We can choose one. I think I'm going to go for the classic blueberry muffins. Now, this is great. Let's ask Gemini to give us the recipe for the classic blueberry muffins. "I want to make the classic blueberry muffins. Let's use that recipe." And hit Enter. And there we go, we have our results and we can start baking. Now, Gemini goes beyond just Google Search. There are number of different applications from the Google family that we can use and leverage those capabilities with Gemini.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (6), [Google](../../Glossary/Service/Google.md) (3)
> **CLI Commands:** make (2), find (1)
> **UI Navigation:** scroll down (1), click on (1)
> **Speakers:** - [instructor] (1)

#### [Introduction to Gemini apps](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/introduction-to-gemini-apps?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/introduction-to-gemini-apps?u=76281980&t=0)** - [Instructor] Integrated natively into [Gemini](../../Skills/Software%20Development/Gemini.md) are apps. Apps are a way to interact with different services to get more customized information. These apps include YouTube, [Google](../../Glossary/Service/Google.md) Maps, Google Flights, and many more. So, let's go ahead and enable Gemini Apps. We're going to head over to the bottom left-hand corner into Settings, clicking on the gear, now click again and go to Apps. We'll see a few different categories, and as time evolves, these apps might change. So, if your screen looks a little bit different, don't worry. So, we have Productivity here with [GitHub](../../Skills/Software%20Development/GitHub.md), to integrate our code repositories. We have Google Workspaces, these are on already, And we have travel for Google Flights, Hotels, and Maps. And finally at the bottom we have YouTube. So, everything that I want is enabled, so let's go ahead and go back to the top left and click on New chat. "How much does a flight from San Francisco to New York cost? Give me some prices for March," and hit enter. Now, you can see here we see results from Google Flights. We can see a table here. We have Alaska Airlines, United, and around five flight options. Okay, these are pretty good, but March was in the past, let's actually ask about June. "How about for June 10th," and hit Enter.
>
> **[1:36](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/introduction-to-gemini-apps?u=76281980&t=96)** Okay, here we go, we have some more options. We have some morning flights from United, JetBlue, and American, Frontier and so forth. Okay, now I actually like red-eye flights, which is a little bit surprising, so I see an American flight here. But let's ask, "Show me only red-eye flights." Let's say for, "June 10th." Okay, and here are the results. Now, if I actually want to book these flights, I can click on this table here, and it'll show me the results. So, let's close this and go back to Gemini. Now, let's open up a New chat on the left hand side, and let's use Google Maps. So, I live in Toronto and I want to see what kind of recommendations Gemini has for coffee shops. So, let's ask, "What are some coffee places near Yonge and Dundas?" That's a pretty popular area in Toronto, and let's a Enter. And you can see here, we're using the Google Maps App. So, we got some results. We have Dineen Coffee, Twilight Cafe & Bar, Mast Coffee, and all of these seem pretty close to the area that I'm interested in. Let's click on Twilight Cafe & Bar. We can see the website. Let's go to the Map. And there we go, we have a location, and we can see it's by Yonge and Dundas.
>
> **[3:11](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/introduction-to-gemini-apps?u=76281980&t=191)** All right, that looks great. Now, let's go ahead and try out one more App. I'm going to upload a file, and I'm going to choose TravelPlan.pdf. It's in Chapter Two of the Exercise Files. Let's click Open. Now, I can either directly upload this file, or I can integrate with [Google Drive](../../Skills/Software%20Development/Google%20Drive.md) and see the results. So, I've just uploaded it here, and let's ask, "What is my flight number?" And here we have the answer. If I go to this file, here on my desktop, we'll see, here's my Boarding Pass with my travel number, my boarding time, and so forth. All right, so this is great. So, Gemini was able to pull the correct information from the PDF and show me the results. So, as you can see here, we can use all these different apps, whether it's Google Flights, YouTube, Google Maps, or Google Drive to interact with our data and get the information that we need. Now, the next video, we'll continue to leverage apps. We're going to use Gemini to help us plan a vacation using Google Hotels and Flights.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google](../../Glossary/Service/Google.md) (10), [Gemini](../../Skills/Software%20Development/Gemini.md) (6), [Google Drive](../../Skills/Software%20Development/Google%20Drive.md) (2), [GitHub](../../Skills/Software%20Development/GitHub.md) (1)
> **UI Navigation:** go to (3), click on (3)
> **Cross-References:** go back to (1), next video (1)
> **Env Vars:** pdf (1)
> **Tools:** github (1)
> **Exercise Files:** exercise files (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Planning a vacation with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/planning-a-vacation-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/planning-a-vacation-with-gemini?u=76281980&t=0)** - [Instructor] In this video, we'll plan a Northern Lights vacation with [Gemini](../../Skills/Software%20Development/Gemini.md). Let's start off by asking, what are the best places to see the Northern Lights? What are the best places to see the Northern Lights? And let's hit Enter. Okay, we have a place in Norway, Sweden, Finland, Iceland, Greenland, more Norway and Scotland. Okay, that's Europe. North America, we have Fairbanks, the Yukon, Minnesota. Okay, that's pretty interesting, and some more options here. Okay, these are great to see. What's also nice here is I get the time of year to go, so September to March and December to February being the most favorable. Now, this makes sense, because the further north you go, the darker it is. In the winter, the days are shorter, so we don't want to be there when the sun's always up in the summer. Let's say, I want to go to Fairbanks in Alaska, so I want to go to Fairbanks in Alaska. Let's say, I want to go in October. So, in October, how much would flights for two cost from New York? Okay, so we have end of October here, we have a one-stop layover, So that makes sense. So let's say, I want to go for five to six days. Let's say, how much that would cost. So let's ask, how much would a hotel cost
>
> **[1:37](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/planning-a-vacation-with-gemini?u=76281980&t=97)** in Fairbanks from October 30th? And I'll say, we want to stay for five to six days, until November, let's say fifth. Let's say, for two people, at least three stars. Now, you can see we're connecting to [Google](../../Glossary/Service/Google.md) Hotels, and we see the prices here. So Pike's Waterfront Lodge, $175 a night, Clarion Hotel, $128, and some cheaper options at the bottom. Now, let's say, how much would the total cost be for the flight and the hotel stay at Pike's? Okay, so here, we have the prices for these days totaling $2,200, and the stay is $1,051, so we have $3,255. Okay, this makes a lot of sense. I now roughly know the price. This is a little bit over my budget of $3,000 for two people excluding food and other amenities, but we'll make it stretch. The Northern Lights are very cool. So this is how we can use Google Flights and Google Hotels as apps within Gemini to book our next vacation. In the next video, we'll see how Gemini can help us with even more thorough research on a topic using Deep Research.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (3), [Google](../../Glossary/Service/Google.md) (3)
> **UI Navigation:** go to (2)
> **CLI Commands:** make (1)
> **Cross-References:** in the next (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Using deep research with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-deep-research-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-deep-research-with-gemini?u=76281980&t=0)** - [Instructor] In the previous video, we learned about planning a vacation with Web Search. But what if we want to understand a more complex topic, like black holes? Thankfully, to help us understand our universe and other topics, [Gemini](../../Skills/Software%20Development/Gemini.md) and other [large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) have a feature called Deep Research. You can see it here in Gemini at the bottom, and it says Deep Research. If it's selected, it's going to be highlighted blue. Now this feature combines an initial research plan phase, an iterative search process, and finally a report. So let's go ahead and ask our question. (keys clicking) Can you tell me about the history of black holes? And let's hit Enter. As you can see here, we got a research plan, and Gemini here has a plan on which websites to research and how to synthesize this information afterwards. Now, once we approve this plan by clicking Start Research, it'll go ahead and analyze the results and then finally create the report. Let's click Start Research. All right, so we've opened up a new screen as we go through Deep Research with our question on the left hand side and the progress on the right hand side. Now this is pretty cool. You can see the websites that are popping up here. So we have Wikipedia, we have a NASA website, we have some other websites as well, and it's going through and using [Google](../../Glossary/Service/Google.md) Search to pull in the information and synthesize it together. Now to go through these different websites, it'll take a few minutes, so let's sit patiently and wait. As you might have noticed, this might have taken 5, 10, 15 minutes or even more,
>
> **[1:33](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-deep-research-with-gemini?u=76281980&t=93)** depending on the task that you ask. And we can see here we now have a report on the right hand side. So let's click Got It here to clear this menu and scroll down. So we have key milestones here about black holes, that's pretty interesting, early history, Einstein's contributions, those are great. Now let's keep scrolling. And you can see here we have Learn More with specific citations. So this is very helpful is that, as I'm reading through about black holes, I can go and visit the sources and double check the material. Okay, this is great. Now, this will take me some time to digest, but let's say I wanted to create some cue cards to learn the material about black holes. On the right hand side here, this is a Canvas feature, so we can actually do a number of different tasks with these results. We have the Export button here to export to Docs or to copy the contents. We also have this Create button where we can do a number of different tasks, so we can create a webpage, an infographic, a quiz, or an audio overview. That's really cool. Now in the next video, we're going to be creating this cue card application without knowing how to code by using the information from Deep Research to learn more about black holes.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (3), [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) (1), [Google](../../Glossary/Service/Google.md) (1)
> **Cross-References:** previous video (1), in the next (1)
> **Env Vars:** nasa (1)
> **UI Navigation:** scroll down (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (keys clicking) (1)

#### [Using the Gemini Canvas to build a simple app](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-the-gemini-canvas-to-build-a-simple-app?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-the-gemini-canvas-to-build-a-simple-app?u=76281980&t=0)** - In the previous video, we used deep research on the canvas to learn about black holes. And what if we wanted to make a little study application to continue our learning? Luckily, we can do that right here in [Gemini](../../Skills/Software%20Development/Gemini.md). So I have my research open from the last video about black holes, and I'm going to ask Gemini to build a simple app. Let's go to the top right hand side and click 'Create' and type in "Make a study application that shows cue cards about black hole facts." Let's click enter. All right, so on the left hand side, you can see that Gemini is generating some code for us and we can either see the code or we can see the preview. So if you're not familiar with [Web Development](../../Topics/Web%20Development.md), this is a combination of [HTML](../../Skills/Web%20Development/HTML.md) and [JavaScript](../../Skills/Software%20Development/JavaScript.md). HTML is a structure of the application, and JavaScript lets us have some functionality added on. Now you can see here we have the questions and answers. Okay. And then we have some styling here for this application. Now, let's go to preview. And let's click through the application. Okay, so we have our black hole facts, so we can click next. And we can click on the fact to get the result. Now, this is very cool. In less than a minute, we are able to come up with this application and go through with it. Now, let's say we want to add more facts. Let's say "Include more facts in the app" and hit enter. Okay, so we can see the code here
>
> **[1:38](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-the-gemini-canvas-to-build-a-simple-app?u=76281980&t=98)** and hopefully it includes more facts as part of this payload. In preview, you can see we have 18 facts instead of 14. So this is very cool. Now, you might've heard the term [Vibe Coding](../../Skills/Software%20Development/Vibe%20Coding.md) before, or we have a large language model build something for us and we just provide feedback and next steps. So this is what we basically did. We use deep research to come up with some initial information about black holes. We read that information between last video and this video, and then we generated some cue cards based on this information. Now, if you want to keep this code and run it on your own computer, you can click on code and then export this information. You can also share this application with your friends by going on 'Share' and clicking 'Share Canvas.' Now, this is going to give you a link that you can share publicly. And as you can see here, please share responsibly and know that this information will be on the internet. And there we go. We use Gemini's coding capability on top of the deep research to generate an application that we can use for studying. In the next video, we're going to recap this chapter with a challenge. See you there.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (4), [HTML](../../Skills/Web%20Development/HTML.md) (2), [JavaScript](../../Skills/Software%20Development/JavaScript.md) (2), [Web Development](../../Topics/Web%20Development.md) (1), [Vibe Coding](../../Skills/Software%20Development/Vibe%20Coding.md) (1)
> **UI Navigation:** go to (2), click on (2)
> **CLI Commands:** make (2)
> **Env Vars:** html (2)
> **Cross-References:** previous video (1), in the next (1)
> **Definitions:** is a  (2)
> **Speakers:** - in (1)

#### [Challenge: Writing copy for your new activewear brand](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/challenge-writing-copy-for-your-new-activewear-brand?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/challenge-writing-copy-for-your-new-activewear-brand?u=76281980&t=0)** (lively upbeat music)
>
> **[0:05](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/challenge-writing-copy-for-your-new-activewear-brand?u=76281980&t=5)** - [Instructor] Your challenge for this chapter is to use [Gemini](../../Skills/Software%20Development/Gemini.md) to help you write copy for a new website. You're launching a new activewear [E-Commerce](../../Skills/Web%20Development/E-Commerce.md) store, and that's really exciting. You want to have a successful launch, so make sure to iterate through your ideas, pick a brand voice that works, and come up with some clear webpage content. As a bonus, you can use Gemini to help you build a website with the Canvas feature. I've included a sample prompt under the Exercise Files under 02_09. Good luck.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (2), [E-Commerce](../../Skills/Web%20Development/E-Commerce.md) (1)
> **CLI Commands:** make (1)
> **Exercise Files:** exercise files (1)
> **Best Practices:** make sure to (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (lively upbeat music) (1)

#### [Solution: Writing copy for your new activewear brand](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/solution-writing-copy-for-your-new-activewear-brand?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/solution-writing-copy-for-your-new-activewear-brand?u=76281980&t=0)** - [Narrator] Let's dive into a solution for this copywriting challenge. So, let's head over to [Gemini](../../Skills/Software%20Development/Gemini.md). Now, for my brand, I've chosen to focus on excitement. Now, my first question is, what kind of copy do I actually need? I haven't built too many websites, so let's ask Gemini. Let's ask, what are some important pages for an activewear [E-Commerce](../../Skills/Web%20Development/E-Commerce.md) store? Okay, here we go. We have some answers. We have a homepage, product category pages, product pages, shopping cart, checkout, and so forth. Okay, this is quite comprehensive. Let's start off with the first one. So, let's start off with the homepage. So, let's say, generate some copy for the homepage. The brand is filled with excitement, and let's hit enter. Okay, option one, focus on energy and transformation. Unleash your inner dynamo. Okay, this is cool. What's option two? Emphasize joy and vibrant living. Life's too short for boring workouts. Let's go with option one. Okay, so let's say I want to use option one. Let's generate some product names based on this theme, and hit enter.
>
> **[1:39](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/solution-writing-copy-for-your-new-activewear-brand?u=76281980&t=99)** Okay, Dynamo Leggings, Surge High-Waist Tights, Kinetic Flow Pants. Okay, these sound very exciting. Okay, this is quite comprehensive. Now let's pick one of these [products](../../Skills/Software%20Development/Microsoft%20Products.md) and generate a page for it. So let's pick the Jolt Headband. So let's say write some copy for the Jolt Headband, and hit enter. Okay, once again, we have more options. Get your Jolt to power your focus. Okay, we have some bullet points here. Then option two is unleash your intensity, stay charged. Okay, let's say I like the second one more. So we'll say I like the second option. Now, here's the bonus part. Let's actually get Gemini to generate this page. Generate a webpage for the Jolt Socks with option two. Okay, so we weren't specific enough. We didn't select the canvas option, but we actually get a recommendation from Gemini. So let's click try now. All right, so we see this popping up now, and you can see here if you want to see more information, you can click show thinking as Gemini is planning out what it's going to do. Okay, let's go to the right hand side. Jolt Socks, okay, that looks cool. Product overview, details.
>
> **[3:15](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/solution-writing-copy-for-your-new-activewear-brand?u=76281980&t=195)** Okay, this is pretty good. So this is a pretty good starting point for our website. We have one product page. Now we can go back to our initial list of webpage and iterate with Gemini to generate more and more of the website. So I'd say we've successfully completed the challenge. We have new copy for our activewear brand, and we have the starting point for our website. And with that, we're one step closer to launching our activewear brand.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (6), [E-Commerce](../../Skills/Web%20Development/E-Commerce.md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1)
> **UI Navigation:** select the (1), go to (1)
> **Definitions:** short for (1), is a  (1)
> **Cross-References:** go back to (1)
> **Speakers:** - [narrator] (1)
> **Non-Speech:** (upbeat music) (1)


### 3. Advance Your Prompts to Improve Results

[↑ Back to Table of Contents](#table-of-contents)

#### [Improving prompting with examples and quotes](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/improving-prompting-with-examples-and-quotes?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/improving-prompting-with-examples-and-quotes?u=76281980&t=0)** - [Host] Let's improve our prompting by using examples and quotes. Let's ask a question that many of us are thinking about. What is the most reliable car? So let's type that out in [Gemini](../../Skills/Software%20Development/Gemini.md). What is the most reliable car? And hit enter. Now this is a very ambiguous question. So the answers we provide might be different depending on what sources are being cited. So here we get a preamble at the top for what is the most reliable car. We get some top brands, key factors, and then a list of different models. Okay, this looks pretty good, but let's ask a more specific question. For example, what is the most reliable car as rated by consumer reports in 2024? And hit enter. So here we go. We have a list here based on the scoring. And we have some more specific answers. Now going through the list, we see the usual companies that are well rated, Subaru, Lexus, Toyota, Honda, Acura, Mazda, with a bunch of Toyotas here at the top. Now this information is useful, but it's not necessarily structured in the way that I want. Let's say I only want a list of the top three cars. So let's say list the top three cars. Okay, we have a response, but we still have these preambles. So let's head over to the exercise files and get a prompt that can be even more specific. So let's copy the third prompt here.
>
> **[1:33](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/improving-prompting-with-examples-and-quotes?u=76281980&t=93)** We already use the first few and now we're going to paste it in. So here we're going to provide instructions to Gemini on what the format should look like. We have the list should look like car model A, car model B, car model C, only include the top three results. Make sure to follow this format. Do not include any other content. Our goal here is to remove this preamble and only get a list. Let's hit enter. All right, there we go. So we have a list of three different cars without any additional information. So this is quite useful when we want to make sure that the model follows the format that we want, so we provide instructions on how to do so. As always, when you're looking for a different car or using a large language model for research, the results might be different, so make sure to double check all the sources. In our next video, we're going to continue refining our prompts and output structure by using a technique called few-shot learning.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (2)
> **CLI Commands:** make (3)
> **Best Practices:** make sure to (2)
> **Cross-References:** next video (1)
> **Exercise Files:** exercise files (1)
> **Definitions:** is a  (1)
> **Analogies:** for example (1)
> **Speakers:** - [host] (1)

#### [Using completion sequences and few-shot learning](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-completion-sequences-and-few-shot-learning?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-completion-sequences-and-few-shot-learning?u=76281980&t=0)** - [Instructor] We want to use [Gemini](../../Skills/Software%20Development/Gemini.md) to help us classify a batch of reviews for our task. We want to make sure that all the text reviews are correctly classified. We can do this in a couple of ways. The first way is to provide a list of classifications we want to match against. So let's go to the exercise files and open up some reviews. So under O3_02, we have our first prompt. Let's go ahead and copy that, and paste it into Gemini. So you can see here, we have some instructions at the top, "Classify the following reviews." So we have great product, didn't work very well, and so forth. Now let's hit enter and see what we get. So as we saw earlier, we have this preamble at the top, then we have some bullet points with some classifications. Now this looks pretty accurate, but it's not in the format that we want. Let's head back to our exercise files and copy the second prompt. So let's paste it in. Now our second prompt says, classify the following reviews into these categories, and we give a list of categories, so we get exactly the information that we want. Let's click enter. Okay, this looks better. We have the categories, but we still have these justifications. So we have these brackets here, and we have bullet points. Now, we can use a new technique called few shot learning. Few shot learning is a technique where we show examples to the model to help with style and content production. So for example, here, if we just want promoter,
>
> **[1:34](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-completion-sequences-and-few-shot-learning?u=76281980&t=94)** we want to show the model that this is the exact format that we want. So let's go back to exercise files and copy the third prompt. And let's paste it in. Now you can notice in the prompt here that we have these triple pound signs that indicate the end of an example. So after great product, 10 out of 10: promoter, that's all we should output. Now we have some other reviews down here, and hopefully it follows the same format. Let's click enter. And there we go. We only got outputs for the remaining reviews, and they're in the format that we want. They're still in bullet points, which isn't ideal. So let's go back to our fourth prompt. Let's copy this in, and see the difference. So at the top here, we have, "Classify the following reviews into these categories," and we have our list of categories. We then say, "Output with the same format in plain text, do not include any other formatting." So we're trying to avoid those bullet points that we saw earlier. In this case, we specified what is the review and what is the classification, so we don't have to include those triple hashtags or triple pounds. So now we have five reviews that we want to classify, from I'm a pro user to dog. Let's click enter. There we go. We have the classifications that we want in the format that we want. We no longer have to worry about bullet points, or misclassifications, or justifications. So if few shot learning can be
>
> **[3:07](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-completion-sequences-and-few-shot-learning?u=76281980&t=187)** an amazing technique that we can learn to get the right format that we need with the right results. In the next video, we'll cover a technique called chain of thought reasoning. Sometimes we want Gemini to explain what it's trying to do, and make sure that it gets the right result.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (3)
> **Cross-References:** go back to (2), as we saw (1), in the next (1)
> **Exercise Files:** exercise files (3)
> **CLI Commands:** make (2)
> **Env Vars:** o3_02 (1)
> **UI Navigation:** go to (1)
> **Definitions:** is a  (1)
> **Analogies:** for example (1)

#### [Using chain-of-thought reasoning and Gemini reasoning mode](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-chain-of-thought-reasoning-and-gemini-reasoning-mode?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-chain-of-thought-reasoning-and-gemini-reasoning-mode?u=76281980&t=0)** - [Instructor] In many schools, we were taught to explain our steps to get an answer. It turns out this technique is quite useful for [large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md), including [Gemini](../../Skills/Software%20Development/Gemini.md). Today, we'll learn about a technique called chain of thought reasoning in a large language model context. This technique was popularized in a 2022 paper. Let's go ahead and open up our exercise files to grab the prompts. I'm here in chapter three with 0303.txt opened. Let's go ahead and copy our first prompt. Let's paste it into Gemini. So we're giving Gemini a complex counting problem. We're trying to count the number of legs on a property. So we have cows, chickens, and then we also try to give some misdirection with tables. So tables have legs as well. And we also have six flying ravens at our neighbor's place, so that's also misdirection. And then the final tricky part here is that I also wanted to count the number of legs from me, so I'm also on the property. In the previous video, we learned about formatting our answer in a very specific way. So I'm going to say, only provide the answer. Now. let's click Enter. Ninety-six. That doesn't look right. So from the cows and chickens, we should have 60 legs from the cows. We should have 12 times two for the chickens, so that's 84. We have the table legs here, so that's eight, so 92. And two from myself, so 94 legs in total. Now, if I refresh this answer, sometimes it'll gimme something else. 92, 92. I've seen 90 as well. We'll see if it pops up, 98.
>
> **[1:34](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-chain-of-thought-reasoning-and-gemini-reasoning-mode?u=76281980&t=94)** Okay, so Gemini's not doing a great job with this. So let's go back to our exercise files and grab the second prompt. Now, because this is a trickier problem, we can have Gemini output its intermediate thoughts similar to how we would reason through a problem step by step. So let's put in the second prompt and delete second prompt up here. Now, we've added this think step by step as a substitution for only provide the answer. So let's click Enter. Okay, there we go. So we have cows, chickens, tables, ravens, you, adding them up, and we get the answer. Okay, strange. Now, when I did this problem earlier, we actually got the right answer at the beginning, but here, Gemini actually tried to go back and correct itself. So that doesn't look right. Now let's try this again. We'll see if it's better on the first time. Okay, there we go. So, originally, it got the wrong answer, but now it corrected itself, so that's good to see. Now, if we actually create a new chat, and we paste the prompt, but remove the think step by step in this top part, we'll notice that Gemini does chain of thought reasoning by default. So starting in 2023, 2024, models started doing chain of thought reasoning as a built-in feature. Because you usually got higher performance, these models were trained with this technique in mind. So this technique helped them
>
> **[3:05](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/using-chain-of-thought-reasoning-and-gemini-reasoning-mode?u=76281980&t=185)** get better results with this format. Now, let's go back to our exercise files. Let's copy our third prompt and create a new chat. So let's paste in our prompt, and here we're going to combine chain of thought reasoning with viewshot learning. So we're going to use one example. So this is one-shot learning. So we have this question here, and we have our answer. So we have this answer where we walk through how many legs each animal and table has, and at the end we provide the results. Now, we ask a second question about donkeys and chickens as well, so let's hit Enter. So here we go. We have the intermediate calculations, and we've correctly identified that I'm at the property, but the rhinos and flying pigs are not. So if you encounter an even trickier problem, you can provide a few examples, whether one or two or even more, to get to the right answer. So, now, we have a new technique under our belt with chain of thought reasoning. In the next video, we're going to learn how we can format our responses in more structured formats.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (7), [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) (1)
> **Cross-References:** go back to (2), previous video (1), in the next (1)
> **Exercise Files:** exercise files (3)
> **File Paths:** 0303.txt (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Structuring your data with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/structuring-your-data-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/structuring-your-data-with-gemini?u=76281980&t=0)** - [Instructor] When we output data from [Gemini](../../Skills/Software%20Development/Gemini.md), we may want to get it in a certain format. One way to structure data is the [JSON](../../Skills/Web%20Development/JSON.md) format, A descriptive way of storing data and sending data that is popular in programming. Let's take a look here. On the right, we have a JSON object with the recipe name and cooking time. Part on the left is called the key, such as the recipe name. And on the right, we have the value, such as brownies. Let's go ahead and ask Gemini to generate us three sample recipes and we'll try to format it in the JSON format. Let's start off with plain text. So we'll go into Gemini and ask, "Generate three recipes," and hit Enter. So we have a lemon herb salmon, we have creamy tomato and spinach pasta, and we have a yogurt parfait. Okay, these sound really good. Now let's structure this in a JSON format. Let's say, "Output these recipes in a JSON format." Okay, here we go. We have the name, yields, prep time, cook time, ingredients, instructions, and so forth. Okay, this is a lot more organized than what we had before. Now we can also ask Gemini to provide certain information in a specific format. So let's say, "Only output the prep time in minutes, still in A-J-S-O-N format." Okay, here we go.
>
> **[1:31](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/structuring-your-data-with-gemini?u=76281980&t=91)** Now, if I don't like this prep time minutes as a key, I can say, "Make the key prep time and add another key that is unit." Here we go. So we have prep time and we have unit, and we also have the names so we don't forget which recipes that we're using. Now, with these new prompting techniques, we can have Gemini output our data in the format that we want. Now, this will help us structure our formatting, whether we want to create a spreadsheet or we're programming and want JSON formats. And in the next video, you'll be given a challenge to summarize your knowledge on prompting for everything we've learned so far.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [JSON](../../Skills/Web%20Development/JSON.md) (6), [Gemini](../../Skills/Software%20Development/Gemini.md) (5)
> **Env Vars:** json (6)
> **Definitions:** is called (1), is a  (1)
> **Analogies:** such as (2)
> **CLI Commands:** make (1)
> **Cross-References:** in the next (1)
> **Best Practices:** don't forget (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Give Gemini a tricky problem](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/challenge-give-gemini-a-tricky-problem?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/challenge-give-gemini-a-tricky-problem?u=76281980&t=0)** - [Instructor] Your challenge is to find a question that [Gemini](../../Skills/Software%20Development/Gemini.md) struggles with. I've typically found that [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) puzzles or counting problems can result in incorrect outputs. Then use a technique that we learned to get the right answer. [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) aren't perfect, so finding gaps in their capabilities is an important step to understanding them. Good luck.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (1), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1), [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) (1)
> **CLI Commands:** find (1)
> **Definitions:** is an  (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music plays) (1)

#### [Solution: Give Gemini a tricky problem](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/solution-give-gemini-a-tricky-problem?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/solution-give-gemini-a-tricky-problem?u=76281980&t=0)** - [Instructor] Let's review my solution for this problem. I chose a problem where we're going to ask [Gemini](../../Skills/Software%20Development/Gemini.md) to count letters. Let's head over to Gemini. Now you can find my prompts in the exercise files under 03_06. Let's copy the first prompt. Go back to Gemini and paste it in. So we're going to ask Gemini to count the number of letters in a phrase and provide reasoning. So the phrase is, I only have four bananas. Okay, here we go. So we have five letter As and I only have four bananas, and the reasoning, have has one A, bananas has three As. So we have one plus three equals four, that's right. But then it says four. Now Gemini keeps going in a few circles here. Hidden character is trying to justify its answer to get to five. Now, when I usually ask Gemini, it just incorrectly counted the results, but here it's trying to do some justifications. If we want to try again, we can hit the refresh button. So let's scroll to the bottom and hit Redo. Here we go, so we have five instances. We have one bolded here, two, three, four. Still incorrect but less rambling. Okay, let's use few-shot learning now to provide Gemini a framework to count the letters. Let's go to our second prompt and copy it.
>
> **[1:38](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/solution-give-gemini-a-tricky-problem?u=76281980&t=98)** So here we have answer using the following format. We have a question and an answer. And we have some reasoning. And we do this twice before asking a final question. Let's hit Enter. Three Cs Reasoning. There is one C in the beginning of cat, one C in the beginning of cactus, and one C in the middle of cactus. That's correct. So there we go. We've helped Gemini solve this problem of counting letters. Now, you might know this problem from counting the number of Rs in strawberry. It's a fairly common question that researchers and people use to see how good a large language model is. Now for that question in particular, some models still struggle. So large language model companies actually put it into the prompt. So there's different tricks to have models solve the questions. We can provide different prompting techniques, but at the end of the day, it's important to be able to find problems that [large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) can't solve. Now in the next chapter, we're going to learn about Gemini's capabilities beyond just text, venturing into the multimodal world.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (9), [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) (1)
> **CLI Commands:** find (2), cat (1)
> **Cross-References:** go back to (1), in the next (1)
> **UI Navigation:** go to (1)
> **Exercise Files:** exercise files (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 4. Multimodal Gemini

[↑ Back to Table of Contents](#table-of-contents)

#### [Image recognition and augmentation with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/image-recognition-and-augmentation-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/image-recognition-and-augmentation-with-gemini?u=76281980&t=0)** - [Instructor] [Gemini](../../Skills/Software%20Development/Gemini.md) is a multimodal LM, meaning you can input text, audio, images, or videos. Let's learn how we can leverage images and text together. I'm going to analyze an instruction manual about making a hot beverage. We can find it in our exercise files. So I'm in chapter four under 04_01 and here I have a prompt, let's copy that in, which asks, how much water do I need based on this image? How hot should it be? Only use information from the image. Next, I have this coffee_diagram.jpeg, so let's open it up, copy it, and paste it into Gemini. We can also upload it with the add files button, so let's go ahead and hit enter. So here we get an answer. "Based on the image, for the first method shown, you need 200 milliliters of water at 92 degrees Celsius. For the second method, you need 150 to 200 milliliters of water at 85." And looking at this, this looks great actually. We have the first method here, which has the temperature and the volume, and the second method as well. Now, the third and fourth method don't actually give us instructions, so we got all the information that we need. Now, multimodal models emerged in 2023 and got much more powerful in 2024 and 2025. If you tried to extract the information from the image in past models, you likely would've gotten some hallucinations, but in our case, we got some great results, and now this image extraction feature is pretty standard
>
> **[1:33](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/image-recognition-and-augmentation-with-gemini?u=76281980&t=93)** across most LM providers. So this is how we can use Gemini to interpret an image with a prompt for us. In the next video, we'll learn about multimodal outputs using the image generation capabilities of Gemini.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (4)
> **CLI Commands:** find (1)
> **Code Identifiers:** coffee_diagram (1)
> **Cross-References:** in the next (1)
> **Exercise Files:** exercise files (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Creative image generation with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/creative-image-generation-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/creative-image-generation-with-gemini?u=76281980&t=0)** - [Instructor] [Gemini](../../Skills/Software%20Development/Gemini.md)'s Image Generation can be a great way to create creative gifts. In this video, let's make a card for a friend's birthday. Let's start off with some brainstorming. We know that our friend likes dinosaurs and puns, so let's write out a prompt. Our prompt will be, "Generate for images of dinos and include a pun caption for each, and let's hit Enter. Now you can see here, we have the Generate Image modality that comes up, and we also get a tip. So we got the images here, but the text wasn't great, so not ideal. So let's provide feedback to Gemini. Let's say, "The text isn't clear in the images, provide puns separately." Let's fix my spelling there and Enter. Okay, so here we have the puns, but they're still separate from the images. Let's see the quality. What do you call a dinosaur that's a sleepy head? A dino-snore. Okay, that's pretty funny. So let's ask Gemini to generate this image as a cartoon with this caption. Let's copy this and let's say, "Generate an image for this pun that's a cartoon style with an overlay," and hit Enter.
>
> **[1:37](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/creative-image-generation-with-gemini?u=76281980&t=97)** Okay, that's a pretty funny image that we can use. So we can do here is download this image and we could put it in a [Google](../../Glossary/Service/Google.md) Doc to make our card. What we can also do is ask a follow-up question, say, "Make sure to include the text in the image." So now we have this caption. It's almost there, but still not fully correct. So let's go up and copy our pun and switch over to 2.5 Pro. So this should be a stronger model, so we should get a better result. Let's paste in our caption. Okay, this is much better. Let's make sure to include the initial question. "Make sure to include the question and punchline in the image," and hit Enter. Okay, that's great. So we learned how we could iterate with Gemini to refine our creative vision for this birthday card, and we switched models from 2.5 Flash to 2.5 Pro when the results weren't good enough. So let's download this image, and there we go. We'll now use it for our birthday card for our friend, and we can go beyond images. Gemini connects to the VO3 video model that Google has that you can find down here. In the next video, we'll learn how we can do video generation with Gemini.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (6), [Google](../../Glossary/Service/Google.md) (2)
> **CLI Commands:** make (5), find (1)
> **Versions:** 2.5 (3)
> **Best Practices:** make sure to (3)
> **Env Vars:** vo3 (1)
> **Cross-References:** in the next (1)
> **Speakers:** - [instructor] (1)

#### [Generating short videos with Veo 3](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/generating-short-videos-with-veo3?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/generating-short-videos-with-veo3?u=76281980&t=0)** - [Instructor] One of the amazing developments in 2024 was the ability of [gen AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) to generate realistic videos. Since then, the capability has continued to improve, and now [Google](../../Glossary/Service/Google.md)'s Veo 3 model is integrated as a preview into [Gemini](../../Skills/Software%20Development/Gemini.md). We can select this at the bottom of Gemini, clicking on Video. So, here we're going to describe a video. So, let's write a prompt out. Let's say generate a video of a T-Rex, we'll stick to the dino theme, roaming the planes, make it cartoon style. So, here we have an overview of what's going to happen. We're going to have an eight-second video generated. So, let's go ahead and click Enter. Now, this will take a little bit of time. You can see here it says this will take three to five minutes, so let's wait and check back once this is done. All right, here we go. Our video's ready. Let's hit Play.
>
> **[1:05](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/generating-short-videos-with-veo3?u=76281980&t=65)** That is extremely cool. There's also audio in here, so we've synchronized video with audio and the style that we want. So, this is pretty amazing. If you showed this to somebody a few years ago and said, AI can generate full videos, they'd look at you as if they seen this type of dinosaur. Now, for now, generating videos like this is very expensive, so you can only do a few at a time. But hopefully in the future, we'll be able to use this on a more regular basis. Now, in the next video, we'll focus on Gemini's ability to analyze more complex documents like PDFs.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (3), [Gen ai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Google](../../Glossary/Service/Google.md) (1)
> **CLI Commands:** make (1)
> **Cross-References:** in the next (1)
> **Speakers:** - [instructor] (1)

#### [Analyzing a multimodal document with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/analyzing-a-multi-modal-document-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/analyzing-a-multi-modal-document-with-gemini?u=76281980&t=0)** - [Instructor] PDFs can be complex documents. Let's ask [Gemini](../../Skills/Software%20Development/Gemini.md) to help us analyze two complex PDFs about travel. So let's head over to our exercise files under chapter 0404. We can see that we have two different documents. One about Toronto, one about New York. I've already uploaded them to [Google Drive](../../Skills/Software%20Development/Google%20Drive.md), and let's preview this Toronto document. It's pretty comprehensive. We have an overview of tourism and it spans more than 50 pages. So let's go into Gemini, click the plus sign and click add from Drive. I'm going to select Toronto Visitor Economy and New York City. Let's click insert. Now let's ask a question. How many people visited Toronto? All right, here we go. So we have in 2018, 27.5 million people visited Toronto. 9.5 are overnight visitors and 18.1 were day visitors. So we can go back to Google Drive and search this information. Let's search 27.5... Okay, here we go in the introduction. Let's click enter. And here we have the table where we see this information. Let's go back. We can click on sources and see. We have page four, page seven, and page ten. That's pretty awesome. So I didn't actually need to search my document. I could have used Gemini right there. Let's exit out of sources. Now let's ask a question about New York. How many people visited New York?
>
> **[1:37](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/analyzing-a-multi-modal-document-with-gemini?u=76281980&t=97)** And enter. Let's click on sources. And here we go, page five. So let's double check. We have 291 million visitors. So let's open up New York. And we have 291 here in 2022. Page five, and that matches up. Okay, great. So we can see here, we can ask questions about our documents, which include both text and images. So this is pretty impressive stuff. A few years ago we wouldn't get consistent answers, but now it's much better. So that's how we can analyze multimodal documents using Gemini. The next video, we're going to focus on video with summarization from YouTube.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (4), [Google Drive](../../Skills/Software%20Development/Google%20Drive.md) (2)
> **Versions:** 27.5 (2), 9.5 (1), 18.1 (1)
> **Cross-References:** go back to (1), next video (1)
> **UI Navigation:** click on (2)
> **Exercise Files:** exercise files (1)
> **Speakers:** - [instructor] (1)

#### [Searching and summarizing a YouTube video with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/searching-and-summarizing-a-youtube-video-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/searching-and-summarizing-a-youtube-video-with-gemini?u=76281980&t=0)** - [Instructor] I'm interested in buying a new phone, and I like the contents from YouTube reviews, but I'm in a rush. So let's have [Gemini](../../Skills/Software%20Development/Gemini.md) help me out. I'm going to search for phone reviews on YouTube. Let's go ahead and type out a prompt. "Can you help me find the top five phones using reviews from YouTube" and enter. Okay, here we go. We have some results. Now, we didn't actually search YouTube with the YouTube integration, so let's say "Please use YouTube." And we did the at, so we brought up the menu here. Let's it enter. So here we go. We have some reviews here and we have the YouTube videos linked, so we can see all these different videos here and click on them if we want. Now, let's say, looking through these video reviews and the initial list, I want to learn more about the Pixel 9. So let's say at YouTube, "summarize the review videos about the Pixel 9."
>
> **[1:13](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/searching-and-summarizing-a-youtube-video-with-gemini?u=76281980&t=73)** Now, sometimes you need to do the at YouTube, sometimes you don't. It's still an area of improvement for the models. Okay, here we go. So we had the YouTube icon spinning for a little bit, and we have these reviews. So we have five different reviews on the Pixel 9. So here we go. We have some pros and cons, and we have the different YouTube videos here. Now, here we have a disclosure that viewing these videos will be part of our YouTube history, so that's important to know on how these different apps integrate with one another. Okay, so these are great. I might watch them later. Now let's ask, "can you create a table with these summaries?" Okay, there we go. So this is pretty interesting. Now a feature I can use is also exporting to sheets. So this is going to create a spreadsheet in my [Google Drive](../../Skills/Software%20Development/Google%20Drive.md) so I can open it up for later. Let's click open sheets. And there we go. So I can now share these reviews with my friends or revisit them for later. One of the nice things about Gemini is I can natively search for this product here. So let's say "where are the cheapest Pixel 9s available?"
>
> **[2:35](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/searching-and-summarizing-a-youtube-video-with-gemini?u=76281980&t=155)** So we have some information here, different phone plans, and we have some links as well. All right, there we go. So we just learned how we could search YouTube and the web to find comparisons between different phones. We leveraged the multimodal capabilities of Gemini so that we can interpret the YouTube videos natively. In the next video, we'll use our [Multimodal Prompting](../../Skills/Artificial%20Intelligence%20(AI)/Multimodal%20Prompting.md) to create a new artifact using all the techniques we've learned in this chapter so far.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (3), [Google Drive](../../Skills/Software%20Development/Google%20Drive.md) (1), [Multimodal Prompting](../../Skills/Artificial%20Intelligence%20(AI)/Multimodal%20Prompting.md) (1)
> **CLI Commands:** find (2)
> **Cross-References:** in the next (1)
> **UI Navigation:** click on (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Comparing two world wonders](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/challenge-comparing-two-world-wonders?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/challenge-comparing-two-world-wonders?u=76281980&t=0)** - [Instructor] Your challenge is to use [Gemini](../../Skills/Software%20Development/Gemini.md) for a research project. Find two interesting world wonders, and put together a one page report about them, including text, sources, and images. You'll need to leverage your [Multimodal Prompting](../../Skills/Artificial%20Intelligence%20(AI)/Multimodal%20Prompting.md) skills and research skills. You can start your research with Gemini, and then work towards a finished product by using [Google](../../Glossary/Service/Google.md) Docs. Good luck.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (2), [Multimodal Prompting](../../Skills/Artificial%20Intelligence%20(AI)/Multimodal%20Prompting.md) (1), [Google](../../Glossary/Service/Google.md) (1)
> **CLI Commands:** find (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)

#### [Solution: Comparing two world wonders](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/solution-comparing-two-world-wonders?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/solution-comparing-two-world-wonders?u=76281980&t=0)** - All right. Let's start off by asking about the modern world wonders. We'll head into [Gemini](../../Skills/Software%20Development/Gemini.md) and say, "What are the modern world wonders?" All right, here we go. We have a list. We have the Great Will of China, Christ the Redeemer, Machu Picchu, Chichen Itza, the Colosseum, Taj Mahal, and Petra. Okay, so these sound pretty interesting. So now I want to do a comparison between the Great Wall of China and Machu Picchu. Let's click 'Deep Research' and start a new chat. And let's say, "Compare Machu Picchu to the Great Wall of China."
>
> **[0:48](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/solution-comparing-two-world-wonders?u=76281980&t=48)** Now, the deep research part might take a little while, so let's wait. All right. Here we have the plan that we saw from earlier. So we have a comparison here. This looks good. Let's click 'Start research.' Okay, we're here now in the canvas mode, which is great. And you can see here, we started to research the different websites. We started off with six websites, and this is going to increment throughout. All right, here we go. We have a report here... that compares Machu Picchu to the Great Wall of China. So this is pretty good. We got a built-in table, which is actually what we wanted. And we can scroll through. Let's go ahead and hit export. And export to docs. Okay, so we can keep this introduction here. And let's keep the table. We'll rev everything afterwards, right? This is great. So, in practice, we actually generated more information than we needed to, but this is something that we can revise and review with Gemini, So, we can go ahead and review this information and verify everything's correct. Now, we had one more task. We wanted to generate some images of Machu Picchu and the Great Wall of China. So let's go back to Gemini and create a new chat. Let's say, "Generate a cartoon image of Machu Picchu" and hit enter. I had a typo in here. Hopefully, Gemini recognizes it.
>
> **[2:25](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/solution-comparing-two-world-wonders?u=76281980&t=145)** Okay, there we go. So this image here, let's copy it. And we'll paste it in. Now, let's say, "Generate a cartoon image of the Great Wall of China."
>
> **[2:49](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/solution-comparing-two-world-wonders?u=76281980&t=169)** Okay, here we go. Let's copy this. Let's go ahead and paste this in. Now this image is a little less realistic. There's probably no [pandas](../../Skills/Software%20Development/Pandas%20(Software).md) that are standing up on the Great Wall of China, but that's okay. And at the bottom of our images, we have this AI watermark. So we know that these images are generated with AI. So overall, we've created our report. We have a few inaccuracies in the images, but we can iterate with Gemini to fix them. So we can consider this a draft of our final report. We'll need to go through and validate all our information and revise these images. Now, depending on your work environment or learning environment, this might be considered plagiarism. So make sure to double check your policies. So through this challenge, we learned a powerful technique to use Gemini to help us with research and to do everyday tasks.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (6), [Pandas](../../Skills/Software%20Development/Pandas%20(Software).md) (1)
> **CLI Commands:** make (1)
> **Cross-References:** go back to (1)
> **Definitions:** is a  (1)
> **Best Practices:** make sure to (1)
> **Speakers:** - all (1)
> **Non-Speech:** (upbeat music) (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Continuing your prompt engineering journey](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/continuing-your-prompt-engineering-journey?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/prompt-engineering-with-gemini-26255674/continuing-your-prompt-engineering-journey?u=76281980&t=1)** - Thanks for joining me to learn about [Gemini](../../Skills/Software%20Development/Gemini.md). [Google](../../Glossary/Service/Google.md) has some great resources on its website to continue your learning and keeping up to date. You can also follow me on [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) to stay up to date with [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) updates. You can also watch my other courses, like GPT Foundations or Getting Hands-on with GPT. GenAI is continuing to evolve, so let's keep learning and building.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2), [Gemini](../../Skills/Software%20Development/Gemini.md) (1), [Google](../../Glossary/Service/Google.md) (1), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (1)
> **Env Vars:** gpt (2)
> **Speakers:** - thanks (1)


## Instructor

- [Denys Linkov](../../Instructors/Artificial%20Intelligence%20(AI)/Denys%20Linkov.md)

## Resources

- Exercise files available

## Skills Covered

- Artificial Intelligence (AI)
- Prompt Engineering

## Path Context

### In [A Developer's Guide to Google Gemini](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/A%20Developer's%20Guide%20to%20Google%20Gemini.md)
**1 of 8** | [Exploring Million-Token Models with Google Gemini Pro 1.5](Exploring%20Million-Token%20Models%20with%20Google%20Gemini%20Pro%201.5.md) →

### In [Getting Started with Prompt Engineering](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Getting%20Started%20with%20Prompt%20Engineering.md)
← [Top Ten AI Prompts](Top%20Ten%20AI%20Prompts.md) | **3 of 6** | [Introduction to Multimodal Prompting for Generative AI](Introduction%20to%20Multimodal%20Prompting%20for%20Generative%20AI.md) →

## Appears In

- [A Developer's Guide to Google Gemini](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/A%20Developer's%20Guide%20to%20Google%20Gemini.md)
- [Getting Started with Prompt Engineering](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Getting%20Started%20with%20Prompt%20Engineering.md)

## Related Courses

_Courses sharing skills:_

- [AI Agents Made Simple- Your Zero-to-Hero Guide to Prompting for Work Automation](AI%20Agents%20Made%20Simple-%20Your%20Zero-to-Hero%20Guide%20to%20Prompting%20for%20Work%20Automation.md) — Artificial Intelligence (AI), Prompt Engineering
- [Prompt Engineering and AI Agents with ChatGPT](Prompt%20Engineering%20and%20AI%20Agents%20with%20ChatGPT.md) — Artificial Intelligence (AI), Prompt Engineering
- [Generative AI for Data Engineering- ChatGPT Power Tips](Generative%20AI%20for%20Data%20Engineering-%20ChatGPT%20Power%20Tips.md) — Artificial Intelligence (AI), Prompt Engineering
- [Multimodal Prompting with Google's Project Gemini](Multimodal%20Prompting%20with%20Google's%20Project%20Gemini.md) — Artificial Intelligence (AI), Prompt Engineering
- [Prompt Engineering with Gemini (2024)](Prompt%20Engineering%20with%20Gemini%20(2024).md) — Artificial Intelligence (AI), Prompt Engineering

---

[↑ Back to top](#)