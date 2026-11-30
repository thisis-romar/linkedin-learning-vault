---
type: course
cssclasses:
  - lle-course
  - lle-level-intermediate
slug: prompt-engineering-with-gemini-2024
url: "https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024"
duration_minutes: 60
duration: 1h
level: Intermediate
updated: 4/17/2024
learners: 5380
skills:
  - Artificial Intelligence (AI)
  - Gemini
  - Google Gemini
  - Prompt Engineering
exercise_files: true
thumbnail: "https://media.licdn.com/dms/image/v2/D4E0DAQExPVvaiVwKuw/learning-public-crop_675_1200/B4EZfmDFTWHYAc-/0/1751911257653?e=2147483647&amp;v=beta&amp;t=yhs_EU8x5NQTW7hP9n9B_Pec6u_Sr_rI9JwYDQCln3Q"
linkedin_topic: Artificial Intelligence (AI)
learning_paths:
  - '[Develop Your AI Skills with Google Gemini and Google Cloud Platform](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Develop%20Your%20AI%20Skills%20with%20Google%20Gemini%20and%20Google%20Cloud%20Platform.md)'
prev_courses:
  - '[Google Gemini For Developers](Google%20Gemini%20For%20Developers.md)'
next_courses:
  - '[[Multimodal Prompting with Google''s Project Gemini]]'
path_nav: '[{"path":"Develop Your AI Skills with Google Gemini and Google Cloud Platform","position":2,"total":7,"prev":"Google Gemini For Developers","next":"Multimodal Prompting with Google''s Project Gemini"}]'
path_count: 1
tags:
  - course
  - topic/artificial-intelligence
  - topic/cloud-computing
  - topic/software-development
  - skill/artificial-intelligence-ai
  - skill/gemini
  - skill/google-gemini
  - skill/prompt-engineering
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Artificial%20Intelligence%20%28AI%29/Prompt%20Engineering%20with%20Gemini%20%282024%29.md)

![Prompt Engineering with Gemini (2024)](https://media.licdn.com/dms/image/v2/D4E0DAQExPVvaiVwKuw/learning-public-crop_675_1200/B4EZfmDFTWHYAc-/0/1751911257653?e=2147483647&amp;v=beta&amp;t=yhs_EU8x5NQTW7hP9n9B_Pec6u_Sr_rI9JwYDQCln3Q)

# Prompt Engineering with Gemini (2024)

> Gemini (formerly known as Bard) is a generative AI model from Google with powerful multimodal capabilities and integrations. In this course, Denys Linkov gives an introduction to Gemini, showing you how to perform a variety of everyday tasks like brainstorming ideas, writing emails, browsing the web, and even planning a vacation. He covers advanced prompts you can use to improve results, and illus

> [LinkedIn Learning](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024) | 1h | Intermediate | 5K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (1 videos)
  - [Learning prompt engineering with Gemini](#learning-prompt-engineering-with-gemini)
- [**1. Introduction to Gemini**](#1-introduction-to-gemini) (2 videos)
  - [Enabling Gemini](#enabling-gemini)
  - [Writing your first prompt](#writing-your-first-prompt)
- [**2. Using Gemini Day-to-Day**](#2-using-gemini-day-to-day) (8 videos)
  - [Brainstorming with Gemini](#brainstorming-with-gemini)
  - [Iterating with Gemini](#iterating-with-gemini)
  - [Improving your writing with Gemini](#improving-your-writing-with-gemini)
  - [Browsing the web with Gemini](#browsing-the-web-with-gemini)
  - [Introduction to Gemini extensions](#introduction-to-gemini-extensions)
  - [Planning a vacation with Gemini](#planning-a-vacation-with-gemini)
  - [Challenge: Writing copy for your new activewear brand](#challenge-writing-copy-for-your-new-activewear-brand)
  - [Solution: Writing copy for your new activewear brand](#solution-writing-copy-for-your-new-activewear-brand)
- [**3. Advance Your Prompts to Improve Results**](#3-advance-your-prompts-to-improve-results) (6 videos)
  - [Improving prompting with examples and quotes](#improving-prompting-with-examples-and-quotes)
  - [Using completion sequences and few-shot learning](#using-completion-sequences-and-few-shot-learning)
  - [Using chain-of-thought reasoning](#using-chain-of-thought-reasoning)
  - [Reformatting your data nicely](#reformatting-your-data-nicely)
  - [Challenge: Give Gemini a tricky problem](#challenge-give-gemini-a-tricky-problem)
  - [Solution: Give Gemini a tricky problem](#solution-give-gemini-a-tricky-problem)
- [**4. Multi-Modal Gemini**](#4-multi-modal-gemini) (6 videos)
  - [Image recognition and augmentation with Gemini](#image-recognition-and-augmentation-with-gemini)
  - [Creative image generation](#creative-image-generation)
  - [Analyzing a multi-modal document with Gemini](#analyzing-a-multi-modal-document-with-gemini)
  - [Searching and summarizing a YouTube video with Gemini](#searching-and-summarizing-a-youtube-video-with-gemini)
  - [Challenge: Comparing two world wonders](#challenge-comparing-two-world-wonders)
  - [Solution: Comparing two world wonders](#solution-comparing-two-world-wonders)
- [**Conclusion**](#conclusion) (1 videos)
  - [Continuing your prompt engineering journey](#continuing-your-prompt-engineering-journey)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Learning prompt engineering with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/learning-prompt-engineering-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/learning-prompt-engineering-with-gemini?u=76281980&t=0)** - [Gemini](../../Skills/Software%20Development/Gemini.md) is [Google](../../Glossary/Service/Google.md)'s new [Gen AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) model with powerful multimodal capabilities and integrations. In this course, we'll learn how to complete a variety of tasks through Gemini, like brainstorming ideas, writing emails, and summarizing your favorite YouTube videos. With dozens of examples and exercises, you'll have plenty of opportunities to practice. We'll review key differentiating features of Gemini, like native integrations with Google Suite, Maps, and Flights, allowing us to do comprehensive tasks like planning your next vacation. Oh, and Gemini can analyze images and videos too. I'm Denys Linkov, head of machine learning at Voiceflow, and I'm here to help you learn how to incorporate Gen AI into your daily workflows. Let's get hands on with Gemini and start learning.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (5), [Google](../../Glossary/Service/Google.md) (2), [Gen ai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2)
> **Speakers:** - gemini (1)


### 1. Introduction to Gemini

[↑ Back to Table of Contents](#table-of-contents)

#### [Enabling Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/enabling-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/enabling-gemini?u=76281980&t=0)** - [Instructor] I'm here on the [Gemini](../../Skills/Software%20Development/Gemini.md) website at gemini.[google.com](https://google.com). Let's get started and chat with Gemini. I'm going to go ahead and click on this Chat With Gemini button. Now you can see here there's a terms and [Privacy](../../Skills/Data%20Science/Privacy.md) agreement between you and Gemini Apps via [Google](../../Glossary/Service/Google.md). So please go ahead and read through this and make sure that you understand how your data is being used. Even though LMS are powerful, it's important to understand what the data policies are. In general, you should know that your data will be collected and may be reviewed for quality purposes. So if you're on a personal account, you can go ahead and hit Agree and go to the Gemini UI. And let's click Continue as well. All right, once we accepted the conditions, we'll be able to get started with Gemini. If you're on a business account, your administrator will need to enable Gemini for you, and this is how we enable Gemini. In the next video, we'll write our first prompt.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (9), [Google](../../Glossary/Service/Google.md) (2), [Privacy](../../Skills/Data%20Science/Privacy.md) (1)
> **CLI Commands:** make (1)
> **URLs:** [google.com](https://google.com) (1)
> **Env Vars:** lms (1)
> **Cross-References:** in the next (1)
> **UI Navigation:** go to (1)
> **Speakers:** - [instructor] (1)

#### [Writing your first prompt](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/writing-your-first-prompt?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/writing-your-first-prompt?u=76281980&t=0)** - [Instructor] One of the nice things about [Gemini](../../Skills/Software%20Development/Gemini.md) is that there are many sample prompts that you can use. A prompt is a way to have a large language model like Gemini fulfill a task for you. So let's write our first prompt in Gemini. Here on the screen, you can see here I have four different prompts. I'm going to go ahead and click on this landmark one. So I have a sample prompt here, and in the blue, I can actually change this value, but I'm not going to, I want to learn a little bit more about the Buckingham Palace and Big Ben. So I'm going to click enter and run. All right, here we go. So now we've generated a response and I've gotten some directions on how to walk from Buckingham Palace to Big Ben. We have a distance here, an average walking time, and a popular route. That's pretty cool. Now let's say I want to write my own prompt. How would I do that? I can go into the text box down here and write my own prompt. One of the things that I always wonder is, is Toronto warmer than New York? So I'm going to type that in as a prompt. Is Toronto warmer than New York? Hit enter. And here Gemini is going to generate a response for us. Okay, here we go. So Toronto is not warmer than New York, and we have a breakdown here, across summer and some of the other seasonal comparisons. That's pretty cool. So let's add a more specific prompt so we can ask a more specific question. Let's ask, is New York warmer than Toronto in the winter? So here we go.
>
> **[1:34](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/writing-your-first-prompt?u=76281980&t=94)** We have a more direct comparison between the temperature of New York City and Toronto based on the winter weather. So in the next chapter, we're going to build on this progress and we're going to use Gemini for our day-to-Day tasks. And the first thing that we're going to do is brainstorm some new ideas.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (5)
> **Cross-References:** in the next (1)
> **UI Navigation:** click on (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)


### 2. Using Gemini Day-to-Day

[↑ Back to Table of Contents](#table-of-contents)

#### [Brainstorming with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/brainstorming-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/brainstorming-with-gemini?u=76281980&t=0)** - [Instructor] So you have writer's block. You're trying to brainstorm some ideas, but nothing's coming up. Let's consider using [Gemini](../../Skills/Software%20Development/Gemini.md) to help us out. So let's say I'm having an ice cream fundraiser for charity. Let's go ahead and type in brainstorm five ice cream fundraiser ideas, and let's hit enter. So we're going to have Gemini generate some results for us. Okay, here we go. A scoopathon, create your own sundae bar, mystery flavor showdown, bingo, movie night. Okay, these sound pretty cool, but actually, let's add some more ideas here. I like the ideas, but I want to generate three that don't require too much prep. Some of these might require some coordination. So let's add generate three ideas that don't need too much prep and hit enter. Okay, here we go. We have a social, we have a relay race, and we have a guess the flavor game. I like these ideas, but actually, an idea came to mind thinking about this. I actually want to create a coupon book. So let's ask Gemini to actually generate some of the sample image ideas that we can put in a coupon book. So let's type in what are some illustrations we can add to an ice cream coupon book? Now, while this is loading, you might have noticed some of the ideas generated were different. That's because Gemini generates different responses to prompts, even though it's the same prompt. It's the nature of [large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md).
>
> **[1:35](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/brainstorming-with-gemini?u=76281980&t=95)** Okay, here we go. We have some options. So we have cute and playful, themed and appealing, some designed elements. Okay, this is pretty comprehensive. So reading through these options, let's go with something simple. I want some ice cream cones and maybe the store is where I'm getting the coupon books from. So let's finalize this task by writing an email. So I'm going to create a new prompt and say, write me an email about our ice cream coupon book,
>
> **[2:07](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/brainstorming-with-gemini?u=76281980&t=127)** and our goal is to sell 100 coupons for five local stores. Okay, let's edit my typo here. And even though if we make a typo, Gemini does a good job understanding what we're doing. Let's hit enter. Okay, here we go. We have our email, so we have a subject here. We have an introduction. We talk about some of the cool benefits we have here, that it's limited edition, that we're supporting local ice cream stores. This all sounds great, and now we have an email that we can use to send out for our fundraising efforts. This is a great way to brainstorm with Gemini. In the next video, we're going to learn how we can iterate with Gemini and continue to go back and forth to generate new ideas and results.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (7), [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) (1)
> **Cross-References:** coming up (1), in the next (1)
> **CLI Commands:** make (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Iterating with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/iterating-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/iterating-with-gemini?u=76281980&t=0)** - [Instructor] I'm hosting an event about [Gemini](../../Skills/Software%20Development/Gemini.md) and LLMs, and I'd like some feedback from a colleague, but they're on vacation. So let's use Gemini to start. My goal is to iterate over an itinerary, and get some feedback with Gemini. I've attached a starting itinerary in the exercise folder under 02_02. Let me show you how you can get there. I'm in the exercise files, and I'm going to click on Chapter O2, go into the dropdown, and open up O2_O2. Now, I'm going to go ahead and copy this prompt. Now, let's go back to Gemini and paste it in. Now, let's hit Enter. All right, we got some feedback from Gemini. Let's look at the improvements. So we have improvements on the target audience, transition, number of lightning talks and Gemini intro. Okay, and some additional questions. Let's go in and look at one specific piece of feedback about the number of lightning talks. If we scroll up, we suggested that we had our itinerary to include two lightning talks and then lunch at 10:30 AM. So one of the things that was provided was that there's only two lightning talks before lunch, and that might not be enough. So let's go ahead and improve that, and add two more Lightning talks. So let's say, "Can you add two more lightning talks to the schedule before lunch?" Okay, here we go.
>
> **[1:31](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/iterating-with-gemini?u=76281980&t=91)** We got some options here. And looking at these options, I like option number two. Let's push lunch later. So let's say, "Let's push lunch later."
>
> **[1:46](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/iterating-with-gemini?u=76281980&t=106)** Okay, here we go. We have the additional third and fourth lightning talk. That's pretty good. So looking at the schedule, I've actually noticed that there's no breakfast here. So let's go ahead and ask Gemini, "Update the schedule to have breakfast. We can start the event earlier." Hit Enter. Okay, here we go. And what's interesting here is that Gemini went ahead and gave us some more details. So rather than just a simple table we provided, it actually has added some recommendations. Okay, this is great. So now, we have a schedule. Let's figure out what we're actually going to do for the third and fourth lightning talk. So let's ask Gemini to say, "What topics would you recommend for the third and fourth lightning talk."
>
> **[2:50](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/iterating-with-gemini?u=76281980&t=170)** Okay, so we have some technology, creative, and communication categories and other possibilities. Let's do the case study. That sounds pretty interesting, and let's go ahead, and add the ethical considerations. So let's say, "Add the ethical considerations, and the case study to our schedule." Okay, here we go, we have a schedule here. That's great. So the final thing that we want to do is we want to generate a draft business email so that we can actually send this out to our attendees. In this case, we want to send it out to business executives. So let's write that prompt. "Can you generate an email to send to business executives for this event? Let's include a catchy name and a subject line."
>
> **[3:54](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/iterating-with-gemini?u=76281980&t=234)** Okay, here we go. We have our email here. Let's scroll through and see what we have. So generally, I like this email. One thing that I want to include is actually the itinerary. So let's go ahead and ask Gemini to put that back in. "Can you add the itinerary?" Oh, there's a typo. Fix that. "Into our email." There we go. We have our itinerary back in here, so that's great. Okay, so in this video we've gone through, and iterated with Gemini, and gotten to the outcome we wanted, where we started off with the schedule, we improved it, and eventually we got an email. In our next video, we'll focus on improving our writing with Gemini.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (12)
> **UI Navigation:** click on (1), dropdown (1), scroll up (1)
> **Cross-References:** go back to (1), next video (1)
> **Ports:** :30 (1)
> **Env Vars:** o2_o2 (1)
> **Exercise Files:** exercise files (1)
> **Speakers:** - [instructor] (1)

#### [Improving your writing with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/improving-your-writing-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/improving-your-writing-with-gemini?u=76281980&t=0)** - [Instructor] So I wrote an article about remote work, but when I did so, I was a little bit tired. So there might be some mistakes there. Today, we're going to talk about how we can use [Gemini](../../Skills/Software%20Development/Gemini.md) to help us rewrite some content that we wrote. We have this file in Exercise Files under Chapter 02 02_03. So let's go ahead and click on it and copy this article. So I'm going to paste it into Gemini, and I'm going to add a prompt asking Gemini to fix the grammar. Can you fix the grammar in this article? And of course, I misspelled grammar, so let's add spelling into that as well. And spelling. And I'm going to hit Enter. All right, so here we got some corrections on things that were either misspelled or something to make the introduction more powerful. So let's go ahead and scroll further down. And we can see here a list of changes made. We can see here that that's a typo. That's a typo here. Majority of worker. Prefer, would prefer. Okay, this is a great list of things that I missed while I was tired. Now, what we can also see is if we scroll up, we'll be able to hit Show drafts with our mouse. And here we get to see a number of different drafts that Gemini generated. We can see here that they're all a little bit different. So we have different formatting here with how things were corrected. We have in here some different phrasing.
>
> **[1:35](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/improving-your-writing-with-gemini?u=76281980&t=95)** Everything is bolded. But in general, Gemini preferred this version. So that's the one that it showed to us. So let's hide those drafts. All right, so I think that this language is a little bit clearer. Let's go ahead and ask Gemini to rewrite it to be more formal. So let's say, can you make it more formal?
>
> **[1:58](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/improving-your-writing-with-gemini?u=76281980&t=118)** So you can see here that it specified what the changes were under both the grammatical and some of the tonal changes as well. So we can see here, undergone an exponential increase to sort exponentially. We can also see that some of the words were changed to be more complex to make it sound more formal. We can see here that we changed async, which is a shortened form of asynchronous, to its full length. So Gemini helped us here by changing it to something more formal. Now, let's say we wanted to go in the opposite direction. We wanted to make it less formal. So let's ask Gemini, can you make this less formal? So let's scroll down and see what was used. So we got some informal phrasing. We added personal pronouns. We added exclamation points. This looks great. So we just used Gemini to improve our writing, both from grammatical and spelling perspectives, to also a tonal shift to make it formal or less formal. Now, an important thing to consider here is that you should review your company's or organization's policy on using Gemini for these kinds of communications. Every company's a little bit different, and we should always make sure to reread everything that [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) provides to us just to double check for any types of mistakes. [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) can make mistakes, so we need to double check. In the next videos, we'll be going through how we can use some of the more powerful aspects of Gemini like browsing the web or using extensions.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (11), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) (1)
> **CLI Commands:** make (8)
> **UI Navigation:** click on (1), scroll up (1), scroll down (1)
> **Definitions:** is a  (3)
> **Cross-References:** in the next (1)
> **Exercise Files:** exercise files (1)
> **Best Practices:** always make sure (1)
> **Speakers:** - [instructor] (1)

#### [Browsing the web with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/browsing-the-web-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/browsing-the-web-with-gemini?u=76281980&t=0)** - [Instructor] One of [Gemini](../../Skills/Software%20Development/Gemini.md)'s advantages is the ability to leverage [Google](../../Glossary/Service/Google.md) search. In this video, we'll cover how to do that. Let's start off with a basic prompt. Find me three recipes to make a blueberry muffin and hit Enter. Okay, here we go, we got some results. And we can go ahead and click on one of these and see we have some recipes, okay, that's great. One of the things that we can also do is we can click this little Google button that says Double check response. So this is going to search on Google and verify that the response matches what Gemini actually generated. Okay, so here we go, we got some results, and green means good that it could verify it. That's pretty good. So we use Gemini to find some results, and then we verified with a manual Google search. Now, sometimes you might get different results. They might be from YouTube or other social media platforms, so keep this in mind as Gemini generates different results for different people even at different times. Now, let's ask a question across all of these different blog posts. Let's ask about the temperature. What are the temperature differences between these recipes? And I'm going to ask in Fahrenheit or Celsius. And Gemini can actually discern what F and C mean in this case. Okay, so here we go, we have different results. So the first recipe and the third recipe
>
> **[1:33](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/browsing-the-web-with-gemini?u=76281980&t=93)** use 400 Fahrenheit or 204 Celsius. And then the second recipe uses a higher temperature at 425 and then, we reduce the temperature down to 350. So we can see here that Gemini helped us understand what are the different baking conditions and compare against these three blog posts. So that's how we can use Gemini in combination with Google search to do the task that we want to do. In the next video, we're going to talk about Gemini extensions, which further leverages capability to connect with different systems.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (8), [Google](../../Glossary/Service/Google.md) (5)
> **CLI Commands:** find (2), make (1)
> **Cross-References:** in the next (1)
> **UI Navigation:** click on (1)
> **Speakers:** - [instructor] (1)

#### [Introduction to Gemini extensions](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/introduction-to-gemini-extensions?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/introduction-to-gemini-extensions?u=76281980&t=0)** - [Instructor] Integrated natively into [Gemini](../../Skills/Software%20Development/Gemini.md) are extensions. Extensions are a way to interact with different services to get more customized information. So let's enable that. We're going to head over to the bottom left and click on the Settings icon. We can see that there's this little puzzle icon that says Extensions. Let's go ahead and click it. So in here we can see that we have five different extension options. Four of them are already enabled, like [Google](../../Glossary/Service/Google.md) Flights, Hotels, Maps, and YouTube. So let's head back to Gemini and use one of these extensions. I'm going to hit the plus up here for New Chat, and here we go. So I'm going to ask a question. How much does a flight from San Francisco to New York cost? Now you can see here that Gemini is going to leverage the Google Flights extension, as we can see here on the screen, and then we're going to get some results. So here we get a warning to double check these results. So let's read through them carefully. So for March 19th to 26th, we have a couple of different options, and then we can view these details on Google Flights. So let's scroll down and actually see which one of these works for us. I like flying red eyes, which is a little bit different than most people. So we have Alaska and Delta's options. Now to Gemini's earlier point, we can go ahead and click on Google Flights and we should be able to get the results here from this interface. So let's head back. One more thing that actually popped up here in Gemini is that we can do the @ symbol in front of an extension to automatically search it.
>
> **[1:35](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/introduction-to-gemini-extensions?u=76281980&t=95)** So if Gemini doesn't use that extension by default, we can make sure that it will in the next search. So let's dismiss it by clicking Got it. And now let's ask about May. I want to travel in May. How much do things cost? So we can ask, how much will these flights be in May? Let's say May 10 to 16th, and hit Enter. Okay, we have some options here. We have our table. This is great. And as always, we can double check with Google Flights. We see May 10th to 16th, and we see our departure times. Let's go ahead and close these two Google Flights and head back to Gemini. Now let's leverage the Google Maps extension. I live in Toronto, so I want to see what kind of recommendations Gemini has for coffee shops. So let's ask it. Can you find me a good coffee shop in the Yonge Dundas area in Toronto? So Yonge Dundas is a downtown area. It's very vibrant. You can think of it as a mini Times Square. So here we go. We have some Google Maps results and we got some recommendations for coffee shops. So we got the ratings on Google Maps, we have the links, we have the addresses. These are quite awesome. And we get a final recommendation based on the highest rating. Now the final extension that I want
>
> **[3:06](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/introduction-to-gemini-extensions?u=76281980&t=186)** to talk about is the workspace integration. So if we go back to Settings, and we go to Extensions, I'm going to scroll down and go to Google Workspace. I'm going to hit Enable. So the Google Workspace extensions has a separate policy, because you're enabling Gemini to access the data within your [Google Drive](../../Skills/Software%20Development/Google%20Drive.md). So make sure to read through these documents, but once you do, you can hit Connect. All right, so let's look for some information. Let's go back to New Chat and enter, I have a flight plan in my Google Drive. What's the flight number? So I've uploaded a file from this exercise folder. So under Chap 02, 02_05, and you can see here, it's right here, Travel Plan.pdf. And we got the flight number is AIR1234, which is something I made up. Now let's double check what this is in the actual document. So I'm going to click on Travel Plan, and here we go. We have my boarding pass, my travel number, and the boarding time and such. So Gemini was able to correctly identify and pull this information out of this PDF that I had sitting in Google Drive. That's pretty awesome. So this is how you can use extensions in Gemini. You can use them with both Google native features such as YouTube, Search, Flights, and Hotels, or you can use it to integrate with your own data so you can search and find the information that you need. And in the next video, we'll also leverage extensions.
>
> **[4:42](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/introduction-to-gemini-extensions?u=76281980&t=282)** We'll have Gemini help us plan a vacation using Google Hotels and Flights.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google](../../Glossary/Service/Google.md) (13), [Gemini](../../Skills/Software%20Development/Gemini.md) (12), [Google Drive](../../Skills/Software%20Development/Google%20Drive.md) (3)
> **UI Navigation:** click on (3), scroll down (2), go to (2)
> **CLI Commands:** make (2), find (2)
> **Cross-References:** in the next (2), go back to (2)
> **Env Vars:** air1234 (1), pdf (1)
> **Definitions:** is a  (2)
> **Analogies:** think of it as (1), such as (1)
> **Best Practices:** make sure to (1)

#### [Planning a vacation with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/planning-a-vacation-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/planning-a-vacation-with-gemini?u=76281980&t=0)** - [Instructor] In this video, we'll plan a Northern Lights vacation with [Gemini](../../Skills/Software%20Development/Gemini.md). Let's start off by asking, where are the best places to see the Northern Lights? And hit enter. Okay, here we go. We got some responses and we have recommendations for time of year, weather, and location. So let's scroll down. We can see that we have some North American recommendations, Fairbanks, Alaska, Yellowknife, Canada, Churchill, Manitoba, and we have Europe. We have Norway, Sweden, and Iceland. So we have some recommendations now. Let's go ahead and ask for these to be outputted in a table. Can you output best times to go in a table for each location? And hit enter. Right. Here we go. We got a summary of the best times to go. So September to April, August, mid-May, September, April, mid-November to February, and Greenland year-round. So I think the year-round might be a mistake because in some parts of the year, the sun is up the whole time. So we can see here that sometimes Gemini makes mistakes, and that's okay. But this is another example where we need to double check our answers. Okay, so let's say that I'm curious to go to Fairbanks, Alaska. I've never been. Let's figure out how much it costs to go there in October. So let's say, how much would a trip to Fairbanks cost for two people
>
> **[1:37](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/planning-a-vacation-with-gemini?u=76281980&t=97)** in October? Okay, we have some clarifying questions. Length of stay, accommodations, activities, and transportation. And we have a range here. So we have $2,000 to $8,000. Okay, that's pretty pricey. So let's ask about transportation. How much would tickets cost to fly from New York City to Fairbanks in October? All right, here we go. We have some flights here for different lengths. Usually it takes around 11 hours with a layover and costs around $580. Okay, let's ask about hotels. So how much would six nights in Fairbanks cost for a three-star hotel for two people? And hit enter. Okay, here we go. We have a response. We have some hotels here. It tells us the price per night. That's pretty great. Okay, let's wrap this up by summarizing. Let's say based on the top rated hotel and a flight from NYC, how much would a trip to Fairbanks cost in October? All right, here we go.
>
> **[3:14](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/planning-a-vacation-with-gemini?u=76281980&t=194)** We have the price for two people in a three-star hotel, which is $906. For two people we have $1,159. That's great. So our total trip would be around $2,000, excluding food, tours, and all that other fun stuff. So this is great. We used [Google](../../Glossary/Service/Google.md) Flights and Google Hotels as extensions in Gemini to book our next vacation. In the next video, we're going to do a challenge based on everything we've learned in this chapter to prompt Gemini to create an activewear store.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (4), [Google](../../Glossary/Service/Google.md) (2)
> **Env Vars:** nyc (1)
> **Cross-References:** in the next (1)
> **UI Navigation:** scroll down (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Writing copy for your new activewear brand](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/challenge-writing-copy-for-your-new-activewear-brand?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/challenge-writing-copy-for-your-new-activewear-brand?u=76281980&t=0)** - [Instructor] Your challenge for this chapter is to use [Gemini](../../Skills/Software%20Development/Gemini.md) to help you write copy for a new website. You're launching a new activewear [E-Commerce](../../Skills/Web%20Development/E-Commerce.md) store. How exciting! You want to have a successful launch, so make sure to iterate through your ideas. Pick a brand voice that works, and come up with some clear webpage content. I've included a sample prompt under the exercise files under Chapter 02 02_07. Good luck.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (1), [E-Commerce](../../Skills/Web%20Development/E-Commerce.md) (1)
> **CLI Commands:** make (1)
> **Exercise Files:** exercise files (1)
> **Best Practices:** make sure to (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)

#### [Solution: Writing copy for your new activewear brand](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/solution-writing-copy-for-your-new-activewear-brand?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/solution-writing-copy-for-your-new-activewear-brand?u=76281980&t=0)** - [Instructor] Now let's dive into a solution for this copywriting challenge. Let's head over to [Gemini](../../Skills/Software%20Development/Gemini.md). So for my brand, I've chosen to focus on excitement. Now, my first question is, what kind of copy do I actually need? I haven't built too many websites. So let's ask Gemini. I'm going to ask, what kind of pages are important for a eCommerce store? Hit Enter. Okay, here we go. We get a list. We get homepage, product page, category pages, and so forth. Let's actually focus on homepage and product pages. Those seem like the most important ones. So let's go ahead and generate some copy. So generate some copy for the homepage. The brand is filled with excitement. All right, here we go. We have some copy. So we have a headline, a subheading, our body, some differentiators. These are pretty interesting. One thing you might notice is that there are some brackets here for, fill in the brand name, fill in the adjective, et cetera. So let's ask Gemini to actually do this for us. Can you fill in the brand name and adjectives for this copy?
>
> **[1:32](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/solution-writing-copy-for-your-new-activewear-brand?u=76281980&t=92)** We got Gemini to say it doesn't want to necessarily produce these values, but we actually got the brand names and the adjectives here. So let's pick one. I like the Adrenaline Edge. That's very exciting. Now, Gemini generated one. It might have some similarities to real brands, but we're doing this as a exercise. So we're going to use Adrenaline Edge. So let's move on to actually generating the copy for this. So let's say, generate the copy for the homepage of Adrenaline Edge, an activewear company focused on excitement.
>
> **[2:14](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/solution-writing-copy-for-your-new-activewear-brand?u=76281980&t=134)** All right, here we go. This copy sounds very exciting. Talking about our wildest dreams, conquering peaks, and chasing exhilaration. That sounds extremely exciting and on brand. So let's go ahead to the next portion. Let's go ahead and generate some product names. Let's say, I want to sell some activewear. I'm thinking vests. What are some names for vest [products](../../Skills/Software%20Development/Microsoft%20Products.md)? And hit Enter. So we have some general names, like Surge Vest, Limitless Layer. We have specific ones for different types of activewear. So let's go ahead and choose the Peak Performance Vest. So I'm going to say, can you generate product copy for the Peak Performance Vest? All right, here we go. So we have some copy for all of this. We have all these different categories about you, about why you should wear this vest, and we have a very catchy final line of, Ready to reach your peak? So there we go. We got some copy for our main page. We iterated through a number of different names for our products, and then we generated some product copy for our favorite vest, the Peak Performance one. And there we go. For our challenge, we generated some cool descriptions that we can use for our website and hopefully get closer to launching our activewear brand.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (5), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (2)
> **Code Identifiers:** ecommerce (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 3. Advance Your Prompts to Improve Results

[↑ Back to Table of Contents](#table-of-contents)

#### [Improving prompting with examples and quotes](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/improving-prompting-with-examples-and-quotes?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/improving-prompting-with-examples-and-quotes?u=76281980&t=0)** - [Instructor] Let's improve our prompting by using examples and quotes. So let's ask a question that many of us are thinking about. What is the most reliable car? So let's type that out in [Gemini](../../Skills/Software%20Development/Gemini.md), "What is the most reliable car?" And hit enter. Alright, so here we got an answer. Gemini in this case tells us that there's no single definition, which is true, it's a very ambiguous question, but eventually provides us with some answers based on different car brands, different vendors such as Consumer Report or JD Power, and some other factors to consider. So Gemini is encouraging us to find more specific criteria to determine this. Now, this is different than [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md)-4, for example, which will provide you a more opinionated list based on the data that it's using. Okay, this is pretty good, but it's still pretty verbose. I want to get into some more detailed questions. So let's go ahead and ask Gemini a more specific question. Let's say, "What are the most reliable cars rated by Consumer Reports in 2023?"
>
> **[1:11](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/improving-prompting-with-examples-and-quotes?u=76281980&t=71)** All right, here we go. We have five of the most reliable cars with a link to the report, and these are looking like a lot of Toyotas. Okay, interesting. And then we get, again, this blurb at the end that says you need to know more information. You need to know your budget, driving habits, specific needs. Alright, so we have this list, but we have this verbose information. Let's say that we're strictly looking for a list. Now this involves a little bit of a longer prompt. So let's head over to our exercise files. Click on chapter three and on 03_01. Let's go ahead and copy this, and paste here. So in this prompt, we're asking about the most reliable car, listing the top three, and indicating the format. We're also telling Gemini that we do not want any other content. So this blurb at the end, we want to try to avoid this. If you've used [GPT-4](../../Skills/Artificial%20Intelligence%20(AI)/GPT-4.md) before, you might have noticed that this prompt might be a little bit shorter because GPT-4 follows content in a more specific way. But that's okay. Each large language model is a little bit different. So let's hit enter. And here we go, we got the results. It's clearly listed in a list-like format. We don't have any additional information. Now, sometimes when you run this, you might get a list of links because we did a [Google](../../Glossary/Service/Google.md) search. So every time it's going to be a little bit different. So this is how we can use examples and a specified format to get the results that we want. In our next video, we're going to continue refining our prompts and output structure by using a technique called few-shot learning.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (5), [GPT-4](../../Skills/Artificial%20Intelligence%20(AI)/GPT-4.md) (2), [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (1), [Google](../../Glossary/Service/Google.md) (1)
> **Env Vars:** gpt (2)
> **Analogies:** such as (1), for example (1)
> **CLI Commands:** find (1)
> **Cross-References:** next video (1)
> **UI Navigation:** click on (1)
> **Exercise Files:** exercise files (1)
> **Definitions:** is a  (1)

#### [Using completion sequences and few-shot learning](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/using-completion-sequences-and-few-shot-learning?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/using-completion-sequences-and-few-shot-learning?u=76281980&t=0)** - [Instructor] We want to use [Gemini](../../Skills/Software%20Development/Gemini.md) to help us classify a batch of reviews. For this task, we want to make sure all the classifications are correct. We can do this in a couple of ways. The first way is to provide a list of classifications we want to match against. I have some reviews here and the exercise files, I can copy them over. Let's go to our Exercise Files, click on 03_02 and grab the first prompt. And let's paste it into Gemini. All right, here we go. We got some classification. We got this in a table output, and we got some categories. We have Other, Positive and so forth. Now these aren't necessarily the classifications we want to see, so let's go ahead and ask a more specific labeling. So let's go ahead and go back to our Exercise Files and copy the second prompt. In this prompt, we've added a statement at the front. We say, classify the following reviews into these categories. We have Promoter, Neutral, Churned risk, churned, and Random. So let's hit Enter. All right, there we go. We now have a table with the categories and some reasons. In this case, we provided the labels that we want to have Gemini classify. But what if we wanted to provide some additional examples? We can use something called one-shot learning. One-shot means that we provide one example per class, in this case neutral, detractor, churned risk, promoter and so forth. So let's go ahead and copy the next prompt
>
> **[1:34](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/using-completion-sequences-and-few-shot-learning?u=76281980&t=94)** and go further down and paste it in. So you can see here we have the actual review and then the classification. And then for the next example, we separate it with these three pound signs. Let's go ahead and hit Enter. Okay, there we go. So we got the reviews that did not have the output and we got the categories. Now in this case, we got some additional text here. We have this table, we have the reason, we have some notes and so forth. Now, one of the things that you might have noticed is that Gemini did not follow the exact format. It tried to provide the information in the clearest way possible to the user. This is some of the differences between [GPT-4](../../Skills/Artificial%20Intelligence%20(AI)/GPT-4.md) and Gemini is that, Gemini often in its chat version, which is the one we use on the website, provides additional formatting that we didn't ask for. So let's head back to our prompts and pick our fourth prompt, and let's paste it in. In this case, we provide the different categories. We provide the review and classification and additional information to say, output this as plain text and do not include any other formatting. So we're being very direct with Gemini in what we want to see and what output we want to see. So let's hit Enter. And there we go. We got the reviews that we to see that were unlabeled and we got the classifications. We got in the raw format that we want to see as text and not a table and with no notes.
>
> **[3:08](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/using-completion-sequences-and-few-shot-learning?u=76281980&t=188)** So by being more direct with Gemini and providing those few shot examples with additional instructions, we were able to get the exact result we wanted. So the next video we'll go through why Gemini explains all these things and how we can leverage this technique called chain-of-thought reasoning to get the explanations we want about why the prompts resolve in the way that they do.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (9), [GPT-4](../../Skills/Artificial%20Intelligence%20(AI)/GPT-4.md) (1)
> **Exercise Files:** exercise files (3)
> **Cross-References:** go back to (1), next video (1)
> **UI Navigation:** go to (1), click on (1)
> **CLI Commands:** make (1)
> **Env Vars:** gpt (1)
> **Definitions:** means that (1)
> **Speakers:** - [instructor] (1)

#### [Using chain-of-thought reasoning](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/using-chain-of-thought-reasoning?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/using-chain-of-thought-reasoning?u=76281980&t=0)** - [Instructor] In many schools, we are taught to explain our steps to get an answer. It turns out this technique is quite useful for LLMs, including [Gemini](../../Skills/Software%20Development/Gemini.md). Today, we'll learn about a technique called chain of thought reasoning. In an LLM context, this technique was popularized in a 2022 paper. Let's go ahead and open up the exercise files. I'm under chapter 03 03_03. Let's go ahead and copy this prompt in. Our challenge for Gemini today is to have it solve a tricky counting problem. We propose a question about counting the feet of animals, in this case, cows, chickens, and flying ravens. Let's go ahead and see how Gemini answers with just this prompt. Now, here we go. Let's validate it for accuracy. So Gemini correctly calculated the number of legs for cows and chickens, but unfortunately, it ignored the information about tables. In this [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) problem, we assume that we want to count the legs of tables. However, it did correctly ignore the information about ravens, since the raven is at your neighbor's place. Now, as you can see here, Gemini solved this problem in a step-by-step fashion. That's because at the end of our prompt, we said think step-by-step. This is the chain of thought reasoning. We helped Gemini break down the problem into different sub-problems. In this case, Gemini did not answer the question correctly, so let's give it another example. We're going to try one-shot learning plus chain of thought learning. Let's open up another chat tab by clicking on the left
>
> **[1:34](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/using-chain-of-thought-reasoning?u=76281980&t=94)** and go back to our exercise files and copy our second prompt. We scroll up to the top. We can see here we have our question, and we have our answer. This sample answer will hopefully demonstrate to Gemini how to solve this type of problem. We go through the number of legs each animal has. We have cows, chickens, tables, and ravens, and then we tell Gemini how to add this all up. Now, it looks like I missed the end of the prompt. Let's go back to the exercise files. So I missed these two lines. Easy to forget. Let's go ahead and paste this in, and at the end here, we have our final calculation. So now below that final calculation, we have another question. We're asking about donkeys and chickens and asking about rhinos and flying pigs. Let's go ahead and hit enter. All right, what kind of answer did we get? So Gemini actually says that we're following the same approach as before, which is excellent, so we have 48 legs from the donkeys, six legs from the chickens, 12 legs from the tables, and then we ignore our neighbor's animals. So in total, we get 66 legs, which is the correct answer. So there we go. We've learned how to prompt Gemini to solve more complex questions by using chain of thought reasoning along with few-shot learning. In the next video, we're going to learn how we can format our responses in structured formats.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (11), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1)
> **Cross-References:** go back to (2), in the next (1)
> **Exercise Files:** exercise files (3)
> **Env Vars:** llm (1)
> **UI Navigation:** scroll up (1)
> **Speakers:** - [instructor] (1)

#### [Reformatting your data nicely](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/reformatting-your-data-nicely?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/reformatting-your-data-nicely?u=76281980&t=0)** - [Instructor] When we output data from [Gemini](../../Skills/Software%20Development/Gemini.md), we may want to get it in a certain format. One way to structure data is in the [JSON](../../Skills/Web%20Development/JSON.md) format, a descriptive way of storing and sending data that is popular in programming. You can see here on the right we have a JSON object with a recipe name and a cooking time. The part on the left is called the key, such as recipe name. And on the right we have the value such as brownies. So let's go ahead and ask Gemini to generate us three sample recipes. We'll do it in plain text first. Generate three sample recipes. Okay, we can scroll through and see that we have three recipes. We have a lemon and herb chicken, we have a tomato pasta, and we have a spicy mango salsa. Now let's generate these recipes in a JSON format so that it could be a little bit more structured. So let's go ahead and type, "generate three sample recipes "output them in a JSON object." Let's correct my typo here and hit enter. All right, here we go. So we have the name and ingredients and instructions as the keys, and then we have the corresponding values. Now we can also ask Gemini to provide certain information. So let's go ahead and ask Gemini to include preparation time in minutes. "Include preparation time in minutes as a field."
>
> **[1:42](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/reformatting-your-data-nicely?u=76281980&t=102)** Right, here we go. We have preparation time now as a key and 10 minutes as a field. That's great. Now what you'll notice here is that the 10 doesn't have quotes around it because it's a number. That's just the way that JSON handles this kind of information. And there we go. We've learned how to have Gemini generate data in a structured way, and in the next video you'll be given a challenge to summarize your knowledge on prompting for everything we've learned so far.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (5), [JSON](../../Skills/Web%20Development/JSON.md) (5)
> **Env Vars:** json (5)
> **Analogies:** such as (2)
> **Cross-References:** in the next (1)
> **Definitions:** is called (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Give Gemini a tricky problem](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/challenge-give-gemini-a-tricky-problem?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/challenge-give-gemini-a-tricky-problem?u=76281980&t=0)** (techno music)
>
> **[0:05](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/challenge-give-gemini-a-tricky-problem?u=76281980&t=5)** - [Instructor] Your challenge is to find a question that [Gemini](../../Skills/Software%20Development/Gemini.md) struggles with. I've typically found that [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) puzzles or counting problems can result in incorrect outputs. Then use a technique that we learned to get to the right answer. [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) aren't perfect, so finding gaps in their capabilities is an important step to understanding them. Good luck.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (1), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1), [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) (1)
> **CLI Commands:** find (1)
> **Definitions:** is an  (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (techno music) (1)

#### [Solution: Give Gemini a tricky problem](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/solution-give-gemini-a-tricky-problem?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/solution-give-gemini-a-tricky-problem?u=76281980&t=0)** - [Instructor] Let's review my solution for this problem. I chose a problem where we're going to ask [Gemini](../../Skills/Software%20Development/Gemini.md) to count letters. There are many other problems that you could have chosen, but I chose this one. So my challenge to Gemini was to count the number of A's in the phrase "four bananas", and provide some reasoning. So let's head over to the exercise files, click on 0306, and copy the first prompt. And paste it in. Alright, so Gemini got the correct answer, which is four A's. But unfortunately, it didn't calculate it properly. There is no "an" in this phrase. So let's figure out a more reliable way to get the correct answer. Let's go back to our exercise file and copy prompt number two. And let's paste it in. Okay, so we're using a Few-shot learning technique here, and what we have is a question, an answer, and reasoning, and then we separate the example out with these hashtags. Let's hit enter. If we go back to our question, we asked, "How many C's are in 'the cats eat cactus'?" So we got our reasoning, we have three C's in the phrase. We have cat, which has one C, and we have cactus, which has two C's. So therefore, we have a total of three C's. So that's great. We're able to use Few-shot learning to get to the correct answer. So in this chapter we focused on text techniques.
>
> **[1:33](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/solution-give-gemini-a-tricky-problem?u=76281980&t=93)** In the next chapter, we're going to learn about Gemini's capabilities beyond text, venturing into the multimodal world.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (4)
> **Cross-References:** go back to (2), in the next (1)
> **Exercise Files:** exercise files (1), exercise file (1)
> **CLI Commands:** cat (1)
> **UI Navigation:** click on (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 4. Multi-Modal Gemini

[↑ Back to Table of Contents](#table-of-contents)

#### [Image recognition and augmentation with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/image-recognition-and-augmentation-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/image-recognition-and-augmentation-with-gemini?u=76281980&t=0)** - [Instructor] [Gemini](../../Skills/Software%20Development/Gemini.md) is a multimodal LLM, meaning you can input text, images, or videos. Let's learn how we can leverage images and texts together. I'm going to analyze an instruction manual about making a hot beverage. We can find it under our exercise files. Let's go to chapter 04, 0401, and open up this image. Going to copy it and paste it into Gemini. I'm also going to grab the prompt, which is under 0401.txt. Let's copy this in and paste it. Now this is called a multimodal prompt because we have both text and an image. So let's go ahead and hit Enter. Now you can see here I've specified how hot does this water need to be and how much do we need. I've also asked to only include information from the image. All right, so based on the image, we need 200 milliliters of water, which looks right here at the top, and that the water should be heated to 92 degrees. So that's pretty good. We got the information extracted from the image. Now, Gemini can be a little overzealous with providing additional context, even though we asked it in the prompt not to. So in some of your answers you might get this additional information and sometimes you may not. That's just the nature of LLMs, the responses are always a little different. So we got this additional context about making light roast coffee or dark roast, so we got a little bit more context here. So this is how we use Gemini
>
> **[1:33](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/image-recognition-and-augmentation-with-gemini?u=76281980&t=93)** to interpret an image with a prompt for us. In the next video, we'll learn about the image generation capabilities of Gemini.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (5)
> **Definitions:** is a  (1), is called (1)
> **File Paths:** 0401.txt (1)
> **CLI Commands:** find (1)
> **Env Vars:** llm (1)
> **Cross-References:** in the next (1)
> **UI Navigation:** go to (1)
> **Exercise Files:** exercise files (1)

#### [Creative image generation](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/creative-image-generation?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/creative-image-generation?u=76281980&t=0)** - [Instructor] [Gemini](../../Skills/Software%20Development/Gemini.md)'s image generation can be a great way to create creative gifts. In this video, let's make a card for a friend's birthday. Let's start off with some brainstorming. We know that our friend likes dinosaurs and puns, so let's write out a prompt. "Generate four images of dinos and include a pun caption for each." And hit Enter. All right, here we go. So we have four images here. We have a Stegosaurus that's a grill-osaurus. It's pretty funny. We have the Tricera-ballers, they're dino-mite. That's pretty cool too. We have the Brachiosaurus is a real garden-saurus, always keeping things green. That one is okay. Don't be fooled by their sharp teeth, these Velociraptors are quite tea-rific. Okay. I like this basketball one. I personally like basketball, and I know my friend does as well, so let's use this. Let's say, "I like the Tricera-ballers image, let's make it a cartoon." And you might notice there I made a typo, but Gemini should be able to correct that. Okay, here we go. Which one do I like? I like this bottom one right here. So let's go ahead, and we can copy this image. And I have a [Google](../../Glossary/Service/Google.md) Doc ready here for a birthday card. So let's paste in this image. That's great.
>
> **[1:32](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/creative-image-generation?u=76281980&t=92)** And let's scroll up and grab our caption. And we can paste it in. So there we go. We've created a basic birthday card for our friend incorporating their interests of dinosaurs, puns, and basketball. That's pretty cool. In the next video, we'll focus on Gemini's ability to analyze more complex documents, like PDFs.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (3), [Google](../../Glossary/Service/Google.md) (1)
> **CLI Commands:** make (2)
> **Cross-References:** in the next (1)
> **UI Navigation:** scroll up (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Analyzing a multi-modal document with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/analyzing-a-multi-modal-document-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/analyzing-a-multi-modal-document-with-gemini?u=76281980&t=0)** - [Instructor] PDFs can be complex documents. Let's ask [Gemini](../../Skills/Software%20Development/Gemini.md) to help us analyze two PDFs. I have my [Google Drive](../../Skills/Software%20Development/Google%20Drive.md) extensions enabled, as we can check here in the settings and extensions. And scroll down and see [Google](../../Glossary/Service/Google.md) Workspaces. So I'm going to analyze two different files: one from Toronto and one from New York City. We're going to focus on two visitor PDFs. So let's head over to our exercise files. Under chapter 04, 04_03, and we can see here we have two PDFs: one about New York tourism and one about Toronto. Let's go back and open up our Google Drive. As you can see here, I've already uploaded these two documents, so let's go back to Gemini and click new chat. All right, so let's go ahead and ask Google Drive, which is our enabled extension: How many people came to Toronto? And hit enter. As you can see here, Gemini's analyzing Google Workspaces. It provided us information about how many people visited Toronto in 2018 and some additional information on overnight visitors and daytime visitors. It also provided us these documents that it used. Okay, that's great. Now let's ask a question about how many people came from the US. We'll go on Google Drive: How many people visited Toronto from the US? Now I'm using this at Google Drive just to guarantee
>
> **[1:37](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/analyzing-a-multi-modal-document-with-gemini?u=76281980&t=97)** that the Google Workspaces extension gets called. You can also just call it without it. Okay, we had 1.9 million visitors to Toronto came from the United States. Okay, that's pretty cool. Now we can always go ahead and double check if this is true. We can go to our Google Drive and click this document. We can scroll down and try to figure out where this information is. Okay, so this information tells us that there are 1.9 million overnight visitors that came from the US, but in total we actually had 2.3, so it's important to double check our answers. So what Gemini provided was actually true, but it only considered overnight visitors. And we can also ask: Which page is this information located on? All right, it told us page 10. Let's double check that. There we go. We have page 10 down here. So what we actually could have done is we could have asked this question first rather than manually checking and then know where to scroll to. So let's go back up and back into Gemini. Now let's ask a question about New York City. How many visitors went to NYC in 2019? And hit enter. Right, that's great. And we can go ahead and click this link now. Once again, we can scroll through or we can go ahead and ask Gemini. Which page is this information on?
>
> **[3:16](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/analyzing-a-multi-modal-document-with-gemini?u=76281980&t=196)** In this case, Gemini didn't get it right. For certain documents, this information can be complex, and it's important to understand the limitations in future versions, or in Gemini Ultra, it might do a better job of analyzing these types of relationships between pages and information. So let's go ahead and ask a meta question. When were the Toronto and New York City documents uploaded into Google Drive? And hit enter. So Gemini got half of the question correct. I uploaded the document on February 22nd for both the Toronto and New York City one. When you're running this exercise, you might have got the correct answer for both. I've got that in the past and past filmings, but in this case, sometimes it gets it wrong. And there we have it. This is how we can use Gemini to analyze multimedia documents. Sometimes it gets it right, sometimes not so much. In the next video, we'll focus on summarizing videos from YouTube.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (10), [Google Drive](../../Skills/Software%20Development/Google%20Drive.md) (7), [Google](../../Glossary/Service/Google.md) (3)
> **Versions:** 1.9 (2), 2.3 (1)
> **UI Navigation:** scroll down (2), go to (1)
> **Cross-References:** go back to (1), in the next (1)
> **Env Vars:** nyc (1)
> **Exercise Files:** exercise files (1)
> **Speakers:** - [instructor] (1)

#### [Searching and summarizing a YouTube video with Gemini](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/searching-and-summarizing-a-youtube-video-with-gemini?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/searching-and-summarizing-a-youtube-video-with-gemini?u=76281980&t=0)** - [Lecturer] I'm interested in buying a new phone and like the contents from YouTube reviews, but I'm in a rush. So, let's have [Gemini](../../Skills/Software%20Development/Gemini.md) help us out. I'm going to search for phone reviews on YouTube. Let's go ahead and type out this prompt. "Can you help me find the top five phones using reviews on YouTube? List out the phone names." And hit enter. All right, here we go. So, this is the YouTube contents I got as of February 2024. We have the S24, the iPhone Pro Max, the Pixel 8 Pro, OnePlus Open, and Razr Plus. Okay, these are great. So, I've had both iPhones and androids. Let's compare the iPhone 15 Pro Max with the Pixel 8 Pro. "Compare the iPhone 15 to the Pixel 8 using YouTube."
>
> **[1:03](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/searching-and-summarizing-a-youtube-video-with-gemini?u=76281980&t=63)** Right. Here we go. We have a comparison here with two videos, so potentially I can go ahead and click on them. It'll open up the YouTube links. Let's ask Gemini to actually provide the comparison. "Can you list the pros of each?" All right, and here we go. We have a comparison using the videos that were linked. So, we have a comparison of the cameras here, which is pretty interesting, and at the end we're told that the best phone depends on our priorities. I haven't had a Pixel before, so let's give it a try. Another thing we can do is actually search the web for deals. "Can you find deals for Pixel 8s online?"
>
> **[1:47](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/searching-and-summarizing-a-youtube-video-with-gemini?u=76281980&t=107)** All right, there we go. We have the [Google](../../Glossary/Service/Google.md) store, Amazon Best Buy, and other retailers. We just learned how we could search YouTube and the web to find comparisons between different phones. We can do this to compare a number of different things on YouTube or just do a general YouTube search. In the next video, we'll use our [Multimodal Prompting](../../Skills/Artificial%20Intelligence%20(AI)/Multimodal%20Prompting.md) to create a new artifact using the techniques we learned in this chapter.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (2), [Google](../../Glossary/Service/Google.md) (1), [Multimodal Prompting](../../Skills/Artificial%20Intelligence%20(AI)/Multimodal%20Prompting.md) (1)
> **Code Identifiers:** iphone (3), iphones (1)
> **CLI Commands:** find (3)
> **Env Vars:** s24 (1)
> **Cross-References:** in the next (1)
> **UI Navigation:** click on (1)
> **Speakers:** - [lecturer] (1)

#### [Challenge: Comparing two world wonders](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/challenge-comparing-two-world-wonders?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/challenge-comparing-two-world-wonders?u=76281980&t=0)** - [Instructor] Your challenge is to use [Gemini](../../Skills/Software%20Development/Gemini.md) for a research project. Find two interesting world wonders and put together a one-page report about them, including text, sources, and images. You'll need to leverage your [Multimodal Prompting](../../Skills/Artificial%20Intelligence%20(AI)/Multimodal%20Prompting.md) skills and research skills. You can start your research with Gemini and then work towards the finished product by using [Google](../../Glossary/Service/Google.md) Docs. Good luck.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (2), [Multimodal Prompting](../../Skills/Artificial%20Intelligence%20(AI)/Multimodal%20Prompting.md) (1), [Google](../../Glossary/Service/Google.md) (1)
> **CLI Commands:** find (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)

#### [Solution: Comparing two world wonders](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/solution-comparing-two-world-wonders?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/solution-comparing-two-world-wonders?u=76281980&t=0)** - Let's start off the solution by asking about information about the modern world wonders. Let's say, can you tell me about all the modern world wonders? So let's scroll down and see what we get. We have the Great Wall of China, Chichen Itza, Petra, Machu Picchu, Christ the Redeemer, the Colosseum, the Taj Mahal, and some other world wonders. Okay, I'm curious about the Great Wall of China and Machu Picchu. So let's ask for information about them. Can you compare Machu Picchu with the Great Wall of China? And hit enter. All right, here we go. We have some information about these world wonders. Now let's ask [Gemini](../../Skills/Software%20Development/Gemini.md) to summarize them for me. Let's say, can you summarize this information into a table with three facts each, and hit enter. All right, here we go, we have our information here. Now, the cool thing that we can do with Gemini is we can actually export this into a [Google](../../Glossary/Service/Google.md) sheet. Let's go ahead and do that. All right, let's open the sheet.
>
> **[1:35](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/solution-comparing-two-world-wonders?u=76281980&t=95)** All right, here we go, we have our sheet of information. Let's copy it and add it into a Google Doc I've created. So I have the title here, "World Wonders Research Project", hit enter and paste in my spreadsheet. So now I have my little table of the landmark and our facts. Let's arrange this a little bit differently. Now, this information is great, but actually I want some citations to make sure that I know that this information is credible. Let's ask Gemini. Can you add citations to each of these facts? All right, here we go, we have our facts with our citations. Now, the first citation was invalid, so let's ask it to try again. Can you retry citation one? All right, here we go. So let's go ahead and re-export this to our Sheets. Open Sheets, and copy this information and replace it in our document. Paste unlinked. And spread it out. And let's copy our citations in. Going back to Gemini and copying citations. Now, as part of this project,
>
> **[3:07](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/solution-comparing-two-world-wonders?u=76281980&t=187)** I want to add some generated images about these two different world wonders. So let's ask Gemini to generate me two cartoon styled images for each of these world wonders. Generate two cartoon styled images, both the Great Wall of China and Machu Picchu. Oh, made a typo there. Let's fix that, and hit enter. All right, here we go. We have our Great Wall of China and Machu Picchu. Let's ask for this Machu Picchu one to be a little bit more cartoonish. Can you regenerate the Machu Pichu photo to be more cartoon styled? So here we're iterating with Gemini, improving our prompts and getting to the result we want. Alright, let's use this top right image. You can copy it here, paste below, and do the same thing for the Great Wall of China. Scroll up, and paste it in. And I'm going to make these smaller to fit into our report.
>
> **[4:32](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/solution-comparing-two-world-wonders?u=76281980&t=272)** And let's add these into our table as another column. So I'm going to right click, insert column on the right, say, photo is our caption, copy our photo in for Machu Picchu and for the Great Wall. All right, there we go. Now let's add one more piece of information. Let's say that this report was generated with Gemini, so I'm going to type out the images, citations, and facts were generated with Gemini for this report. And let's make that bold and let's [Zoom](../../Skills/Software%20Development/Zoom.md) out a little bit to 50%. So there we have it. We've created a world wonders research project by using Gemini to learn about the different world wonders, picking Machu Picchu and the Great Wall of China generating facts and citations and generating some images. Now this project should be considered a draft. We should go through each of these links and validate that the facts here are true. We should also disclose that this information was generated with Gemini. Depending on your work environment or learning environment, this might be considered plagiarism. This is a powerful way to use Gemini to help us with research and do everyday tasks.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gemini](../../Skills/Software%20Development/Gemini.md) (11), [Google](../../Glossary/Service/Google.md) (2), [Zoom](../../Skills/Software%20Development/Zoom.md) (1)
> **CLI Commands:** make (3)
> **UI Navigation:** scroll down (1), open the (1), scroll up (1)
> **Definitions:** is a  (1)
> **Speakers:** - let (1)
> **Non-Speech:** (upbeat music) (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Continuing your prompt engineering journey](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/continuing-your-prompt-engineering-journey?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/prompt-engineering-with-gemini-2024/continuing-your-prompt-engineering-journey?u=76281980&t=1)** - Thanks for joining me to learn about [Gemini](../../Skills/Software%20Development/Gemini.md). [Google](../../Glossary/Service/Google.md) has some great resources on its website to continue your learning and keeping up to date. You can also follow me on [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) to stay up to date with [gen AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) updates. You can also watch my other courses, like "Building AI-Powered Apps" or "Getting Hands-on with [GPT-4](../../Skills/Artificial%20Intelligence%20(AI)/GPT-4.md)." Gen AI is continuing to evolve, so let's keep learning and building.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Gen ai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2), [Gemini](../../Skills/Software%20Development/Gemini.md) (1), [Google](../../Glossary/Service/Google.md) (1), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (1), [GPT-4](../../Skills/Artificial%20Intelligence%20(AI)/GPT-4.md) (1)
> **Env Vars:** gpt (1)
> **Speakers:** - thanks (1)


## Instructor

- [Denys Linkov](../../Instructors/Artificial%20Intelligence%20(AI)/Denys%20Linkov.md)

## Resources

- Exercise files available

## Skills Covered

- Artificial Intelligence (AI)
- Gemini
- Google Gemini
- Prompt Engineering

## Path Context

### In [Develop Your AI Skills with Google Gemini and Google Cloud Platform](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Develop%20Your%20AI%20Skills%20with%20Google%20Gemini%20and%20Google%20Cloud%20Platform.md)
← [Google Gemini For Developers](Google%20Gemini%20For%20Developers.md) | **2 of 7** | [Multimodal Prompting with Google's Project Gemini](Multimodal%20Prompting%20with%20Google's%20Project%20Gemini.md) →

## Appears In

- [Develop Your AI Skills with Google Gemini and Google Cloud Platform](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Develop%20Your%20AI%20Skills%20with%20Google%20Gemini%20and%20Google%20Cloud%20Platform.md)

## Related Courses

_Courses sharing skills:_

- [Getting Started with the Google Gemini API](Getting%20Started%20with%20the%20Google%20Gemini%20API.md) — Artificial Intelligence (AI), Google Gemini, Gemini
- [Building with Google Gemini Advanced and Ultra](Building%20with%20Google%20Gemini%20Advanced%20and%20Ultra.md) — Artificial Intelligence (AI), Google Gemini, Gemini
- [Multimodal Prompting with Google's Project Gemini](Multimodal%20Prompting%20with%20Google's%20Project%20Gemini.md) — Artificial Intelligence (AI), Google Gemini, Prompt Engineering
- [AI Agents Made Simple- Your Zero-to-Hero Guide to Prompting for Work Automation](AI%20Agents%20Made%20Simple-%20Your%20Zero-to-Hero%20Guide%20to%20Prompting%20for%20Work%20Automation.md) — Artificial Intelligence (AI), Prompt Engineering
- [Prompt Engineering and AI Agents with ChatGPT](Prompt%20Engineering%20and%20AI%20Agents%20with%20ChatGPT.md) — Artificial Intelligence (AI), Prompt Engineering

---

[↑ Back to top](#)