---
type: course
cssclasses:
  - lle-course
slug: vibe-code-your-way-to-a-full-stack-app-with-bolt
url: "https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt"
duration_minutes: 30
duration: 30m
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/D4E0DAQErpGUJP8F42g/learning-public-crop_675_1200/B4EZbVp80uGcAg-/0/1747341266505?e=2147483647&amp;v=beta&amp;t=8045qr00agtT1jMLhhN1yDG464uoyz_HO7uB12f7kuo"
linkedin_topic: Artificial Intelligence (AI)
learning_paths:
  - '[Learn Vibe Coding- Build Apps with AI-Powered Coding](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Learn%20Vibe%20Coding-%20Build%20Apps%20with%20AI-Powered%20Coding.md)'
prev_courses:
  - '[Structure Vibe Coding to Save Build Time](Structure%20Vibe%20Coding%20to%20Save%20Build%20Time.md)'
next_courses:
  - '[Build with AI- Beyond Pair Programming with AI](Build%20with%20AI-%20Beyond%20Pair%20Programming%20with%20AI.md)'
path_nav: '[{"path":"Learn Vibe Coding- Build Apps with AI-Powered Coding","position":3,"total":5,"prev":"Structure Vibe Coding to Save Build Time","next":"Build with AI- Beyond Pair Programming with AI"}]'
path_count: 1
tags:
  - course
  - topic/artificial-intelligence
  - topic/software-development
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Artificial%20Intelligence%20%28AI%29/Vibe%20Code%20Your%20Way%20to%20a%20Full%20Stack%20App%20with%20Bolt.md)

![Vibe Code Your Way to a Full Stack App with Bolt](https://media.licdn.com/dms/image/v2/D4E0DAQErpGUJP8F42g/learning-public-crop_675_1200/B4EZbVp80uGcAg-/0/1747341266505?e=2147483647&amp;v=beta&amp;t=8045qr00agtT1jMLhhN1yDG464uoyz_HO7uB12f7kuo)

# Vibe Code Your Way to a Full Stack App with Bolt

> This course shows you how to use Bolt, the AI-powered development tool that lets anyone build full stack apps using natural language. No IDE, no setup, just smart prompting in a browser. Whether you’re a seasoned developer who wants to prototype faster or a non-coder with an app idea, Bolt can help you get from idea to deployed app with ease. Plus it helps you brainstorm with AI in an interactive 

> [LinkedIn Learning](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt) | 30m
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (1 videos)
  - [What if you could build an app just by chatting?](#what-if-you-could-build-an-app-just-by-chatting)
- [**1. Using Bolt**](#1-using-bolt) (5 videos)
  - [Skip the setup and build apps faster](#skip-the-setup-and-build-apps-faster)
  - [Settings to know before building](#settings-to-know-before-building)
  - [How to chat with an AI in Bolt](#how-to-chat-with-an-ai-in-bolt)
  - [Sharing your projects with others](#sharing-your-projects-with-others)
  - [Features of the code and preview browser](#features-of-the-code-and-preview-browser)
- [**2. Vibe Coding with Bolt**](#2-vibe-coding-with-bolt) (2 videos)
  - [Vibe coding a project with the Bolt interface](#vibe-coding-a-project-with-the-bolt-interface)
  - [Adding a database with Supabase](#adding-a-database-with-supabase)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [What if you could build an app just by chatting?](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/what-if-you-could-build-an-app-just-by-chatting?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/what-if-you-could-build-an-app-just-by-chatting?u=76281980&t=0)** - You don't have to stop being a developer or become an expert to build faster with AI, and if you're curious what it's like, then I think Bolt is worth a serious look. The difference is that instead of setting up a repo, picking a stack, and wiring everything together, you can describe what you want with natural language and get a runable project in minutes. A single prompt is going to trigger everything, the file structure, UI components, backend logic, and even connections to services. You still have full access to the code, but you're starting from momentum instead of from scratch. This shifting tooling changes what we think of as the development flow, and [Vibe Coding](../../Skills/Software%20Development/Vibe%20Coding.md) tools help you focus on the problem, not on typing code. So if you're ready to see how fast you can go when setup isn't a bottleneck, then let's do this.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Vibe Coding](../../Skills/Software%20Development/Vibe%20Coding.md) (1)
> **Analogies:** it's like (1)
> **Prerequisites:** setup (1)
> **Speakers:** - you (1)


### 1. Using Bolt

[↑ Back to Table of Contents](#table-of-contents)

#### [Skip the setup and build apps faster](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/skip-the-setup-and-build-apps-faster?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/skip-the-setup-and-build-apps-faster?u=76281980&t=0)** - Bolt is a great tool for getting ideas off the ground, and it shines when you need to skip setup, and jump straight into shaping a solution. It can be used by experienced developers, or people who don't want to work with code. You can also use it for free with a generous tier, that lets you experiment with the product. You can sign in with [Google](../../Glossary/Service/Google.md) or with [GitHub](../../Skills/Software%20Development/GitHub.md). When I signed up with email and password, it also allowed me to sign up for a StackBlitz account, which is an online IDE, that's also made by the same company. Now this is going to give you some additional features, so it's going to be quite useful. I'll go ahead and put in my credentials right here, and I'll see that I'm signed in into my account. Like many other platforms, Bolt pricing is based on usage, which they manage through [Tokens](../../Skills/Web%20Development/Tokens.md), and although you can start using it for free, you can also buy tokens if your usage is going to become heavy. With a Free Plan, you get 150,000 tokens daily, and a million-token monthly limit, which sounds like a lot, but you'll run out of it quickly when you start building a real app. For just $20, you get 10 million tokens, and you could see the other plans that are available right here. You may be wondering what a token is? Think of it as a chunk of data, usually, a [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) or part of a word, that makes up what is known as a context window. AI tools use this context window to understand your request, and in the case of Bolt, output code. Non-text inputs like images, PDFs, or data, will also get converted into tokens, but they consume more tokens than text. Unlike other platforms that require you to choose
>
> **[1:34](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/skip-the-setup-and-build-apps-faster?u=76281980&t=94)** between many models, database services, or deployment targets, Bolt gives you one solid option for each. You can focus on solving problems, instead of configuring too many options. For advanced users, you can download the code, connect to GitHub, and build on top of what Bolt provides. You're accelerating the early stages of building, generating code quickly, and I think you'll be surprised by how much time you can save with Bolt.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Tokens](../../Skills/Web%20Development/Tokens.md) (6), [GitHub](../../Skills/Software%20Development/GitHub.md) (2), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (2), [Google](../../Glossary/Service/Google.md) (1)
> **Definitions:** is a  (1), is an  (1), known as (1)
> **Tools:** github (2)
> **Env Vars:** ide (1)
> **Exercise Files:** download the (1)
> **Analogies:** think of it as (1)
> **Prerequisites:** setup (1)
> **Speakers:** - bolt (1)

#### [Settings to know before building](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/settings-to-know-before-building?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/settings-to-know-before-building?u=76281980&t=0)** - Let's take a look at some of the settings that are available to you and can save you a lot of time. Plus, make Bolt easier to work with. Once you're signed in, you can look at the left side of the screen. As you get closer to it, a window will slide out, and from here you get a lot of different options. You could see all the previous chats that you've been making over time in reverse chronological order. Let's dive into a few of the settings here. The options in Bolt are super focused and practical. We'll make a couple of adjustments to help you understand how to control things with Bolt. Now, under the general tab, you can delete your chats, and that's a good way to start from scratch. You can also turn this feature on that lets you see the token usage while you're chatting. That's actually quite a good option, so if you could see right here, it's going to show you the monthly [Tokens](../../Skills/Web%20Development/Tokens.md) that are remaining. The appearance is super sparse right now. All you can do is choose the theme from light to dark or choose to follow whatever the system is currently set up for. The editor is also pretty sparse. All you can do is control the line wrapping. Although you don't need to look at the code, if you're going to be reading a lot of it, you may want to turn this feature on. Bolt is designed to be available for teams to use together, and there'll be some additional options in here that you can configure. You would have controls for administration, invite team members, or configure how things work. The next section is called tokens. This gives you a quick overview of how many tokens you've used and how many remain for the month. Also, it will let you have access to the billing
>
> **[1:33](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/settings-to-know-before-building?u=76281980&t=93)** and you'll see what your next invoice is going to be like, as well as look at how many tokens will be refilled on which date. In the applications section, you'll see that you can link both to services like Netlify, Supabase, or [Figma](../../Skills/Web%20Development/Figma%20(Software).md). These integrations are going to give you the option of using your own accounts, but if you don't have accounts, Bolt will in some cases let you use its own defaults to make things easier for you. Netlify allows you to deploy your app on the internet. You can also use custom domains. Supabase is a fantastic database. It's a clone of [Firebase](../../Skills/Web%20Development/Firebase.md) from [Google](../../Glossary/Service/Google.md). It's the sort of product that will allow you to create authentication on your applications. Figma is a design product and you can import your designs so that you can let Bolt try to replicate the designs. Feature previews is where you're going to find upcoming features that you can optionally turn on and off. You can see these two features that are available here, diffs, which are going to show changes to your code over time and dynamic reasoning, which lets the system turn on reasoning if it feels like it needs to do something that's a bit more complex. Now, although this is going to make the tool work a little better, it's also going to burn quite a few more tokens, so I'm going to leave the defaults on for right now. Next is a really important section called Knowledge. This sets up a series of special instructions for the AI so that it can remain focused throughout your prompts. This should be black by default,
>
> **[3:06](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/settings-to-know-before-building?u=76281980&t=186)** but once you start or create a project, it will fill up with some data for the current project. Let me show you how it works with a project that has already done this. I'm just going to pick this asteroids game that I made before. This will actually bring up the game, but what's important is to take a look at the settings once again, and we'll go to the knowledge section, and you'll see that this is prefilled with information about the project. It includes information about designing things really nicely as well as different libraries and fonts. One of the problems with [Vibe Coding](../../Skills/Software%20Development/Vibe%20Coding.md) tools is that they have the tendency to hallucinate and drift from your original prompts. This will help keep them focused on specific libraries and frameworks. You'll notice that there's also a global system prompt. This will be a prompt that affects all projects in your account, and you can add things in here like, for example, the kind of fonts that you want to use. Be careful with the global system prompts because they can easily overwrite things that you didn't mean to, which can cause the AIs to try to modify things like existing templates. I can add something in here that says, "Use Mona sans as a default font, Hubot sans for headlines," and that's going to attempt to install and use these fonts for my project. Let's go ahead and move on to network. This is a bit of an advanced option, but if you're making a lot of API calls, then turning on this request relay is a good option. This will fix potential course issues. Browsers have a safety setting that normally protects them from accessing external sources,
>
> **[4:41](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/settings-to-know-before-building?u=76281980&t=281)** but during development, that's exactly what you want to do, especially in a tool like Bolt. Backups are a way to roll back to a previous version of a project. This may be empty when you look at it on your account, but since I have worked on different versions of this asteroids game, you can see that I can load a previous version, and if I click on one of these, it'll tell me that I'm going to create a project based on a previous state, and if I want to, it will do what's called a fork. Basically leave the original project alone and create a new version of the project. I'm going to leave this alone. I don't need to do that, but that's how you roll back and create an alternate version of an existing project. So you don't really need to tweak everything in settings, but knowing what's there is going to save you lots of time and give you more control as you start building.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Tokens](../../Skills/Web%20Development/Tokens.md) (5), [Figma](../../Skills/Web%20Development/Figma%20(Software).md) (2), [Firebase](../../Skills/Web%20Development/Firebase.md) (1), [Google](../../Glossary/Service/Google.md) (1), [Vibe Coding](../../Skills/Software%20Development/Vibe%20Coding.md) (1)
> **Definitions:** is a  (5), is called (1)
> **CLI Commands:** make (4), find (1)
> **Prerequisites:** configure (2), set up (1), install (1)
> **Tools:** figma (2)
> **UI Navigation:** go to (1), click on (1)
> **Env Vars:** api (1)
> **Analogies:** for example (1)

#### [How to chat with an AI in Bolt](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/how-to-chat-with-an-ai-in-bolt?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/how-to-chat-with-an-ai-in-bolt?u=76281980&t=0)** - The bolt interface looks simple, but it's more than a place to just write prompts. It's similar to something like ChatGBT with a couple of extra additions. You might notice the menus are actually at the bottom of the screen, so clearly this has been for a chat first approach. You can include a screenshot or a drawing you've made with a rough example. I'm going to go ahead and add a simple prompt. I'll say I want to build an asteroid-style game. There's a button right here called Enhanced Prompt. This will let you take a basic idea and make it whole lot better, so let's go ahead and hit that and this amount of clarity will create a more comprehensive game. But let's go ahead and skip this for now and we'll take a look at some of the other options at the bottom. First, you have a series of buttons that let you do things like import from another platform like [Figma](../../Skills/Web%20Development/Figma%20(Software).md) or [GitHub](../../Skills/Software%20Development/GitHub.md). You can also see a number of different templates that you can use to start up a project, and right below that is a bunch of blank templates that let you use popular frameworks like [Next.js](../../Skills/Web%20Development/Next.js.md), View, and others. I'm going to build a project with something called shadcn, so I'm going to click this button right here. It takes you to a different screen and starts writing the code, but you can add a further description. I'm just going to tell it to surprise me. On the right-hand side, you can choose between the preview or the code view, but if you go into the code view, you can see the code that it's written for this project. The chat box is now down here at the bottom and it gets an extra little icon called Discussion Mode. If you click on this, you can add some questions about the project. Let's ask, "Can you tell me about the technical aspects
>
> **[1:34](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/how-to-chat-with-an-ai-in-bolt?u=76281980&t=94)** of this project?" and it goes through and explains what this app has done. Once again, notice that if you go to settings and you go to the knowledge section, you'll see that a project prompt has been built for this application. We can go ahead and add a follow-up instruction here. We'll say, "Can you give me links to the libraries that were used in this project?" And it's actually going to look up the libraries and give you a list of links here. Underneath that is a number of different suggestions about what to do next. Sometimes you'll see a link like this. If we click on it, you'll see that it'll switch into code view and show you what's happening here. Let's see what happens if we choose pros and cons. Notice that I have a button to report any issues with the project or undo what you have just done. If you want to, you can roll back the project to a previous state and that will say something like, "Roll back to checkpoint." Let's follow up with, "What should we do with this page next?" It's just going to come up with some suggestions and go ahead and take care of them. Let's go ahead and ask it to create some additional pages. We'll see if we can take a look at the code preview and you can watch it code some of the pages as it's doing things. If you want to, you can switch back to preview and you can see the page as it gets modified. Here's the finished page, but we can't really see the changes because there's not enough room in my browser. If I clicked on this right now, you could see that the menu does appear and we can click through different pages. I'm going to go ahead and ask it to "Make sure you show a hamburger-style menu at small sizes." And now you can see the hamburger right here.
>
> **[3:10](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/how-to-chat-with-an-ai-in-bolt?u=76281980&t=190)** And it created a slide-out menu that allows me to switch to these different pages on small devices. Occasionally you'll get a dialogue box like this that tells you a potential problem has been detected and there's a lot that you can do here. I can click on show problem to take a look at what is happening. If you want to, you can have the tool attempt to fix the problem automatically, or you can have a chat about the problem and that can be pretty useful to identify this as a developer. I can now even click on this fine dialogue content and it'll tell me where it is. Notice that I can hit search project and it's going to show me where those files are. I can then open the files and try to fix them manually, or I can just tell it to fix this bug automatically. Alright, and it looks like it did a good job fixing the issue. The more you work with these tools, the more natural it's going to feel shaping projects through conversations.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Figma](../../Skills/Web%20Development/Figma%20(Software).md) (1), [GitHub](../../Skills/Software%20Development/GitHub.md) (1), [Next.js](../../Skills/Web%20Development/Next.js.md) (1)
> **UI Navigation:** click on (4), go to (2), open the (1)
> **CLI Commands:** make (2)
> **Tools:** figma (1), github (1)
> **Definitions:** is a  (2)
> **File Paths:** next.js (1)
> **Analogies:** similar to (1)
> **Speakers:** - the (1)

#### [Sharing your projects with others](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/sharing-your-projects-with-others?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/sharing-your-projects-with-others?u=76281980&t=0)** - Once your project is up and running, you may want to decide how to share what you've done with others. At the top of the screen, you have some options for what you can do with your project. Here's where you can rename the project or control its visibility. Public lets your project be accessible by anyone. This doesn't mean that they'll be pointed to the website but to the project itself so that they can do something with the Bolt project as well as the code. If you make the project secret, then only people with the link will be able to get to it. And if you choose private, then only you and anyone on your team that you authorize will have access to this. Towards the right, you have integration, so you can expand the capabilities of your app. First is the payments integration with Stripe. This will let you add payments to your account. You do need to have a Stripe account in order to use this. And once you have that, you'll have to set up an API. Next, you can ask the AI to create a database for you, and this will be great for things like authentication and other features. Again, you'll need an account for this as well. Finally, this will give you access to [GitHub](../../Skills/Software%20Development/GitHub.md). This is a social platform for developers, and it's what coders call [Version Control](../../Skills/Web%20Development/Version%20Control.md), which is the ability to go through the history of your project and revert it back to an earlier version. It's something you're going to have to approve and make sure you have an account for as well. And once you do that, you can automatically create a repository from within Bolt. This will automatically sync anything in Bolt to your GitHub repo and push any changes that you have made. Finally, to the right, there's an option under Export. If you want to work with this project somewhere else,
>
> **[1:34](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/sharing-your-projects-with-others?u=76281980&t=94)** you can download a ZIP file of the project, and then you can open that in your favorite editor to continue to customize it yourself. There is also an option to open this up in StackBlitz. StackBlitz is the precursor to Bolt from the same company. This is an interactive playground and it can open up and run your Bolt project just fine. You can choose single-click deploy to host your project with Netlify as well. Now, this is similar to sharing the project, but it will let anyone have access to your app or website instead of the code. Once this is done, you can see that the app has been deployed, and this is now a website that you can give to anyone. If you've connected Netlify, this can be deployed to your own account or you can work with the temporary one that Bolt creates for the time being and later on move it to your Netlify account as well. Deployment is where Bolt shifts from just a [Prototyping](../../Skills/Software%20Development/Prototyping.md) tool to something like a launchpad, which gives you access to a project in the real world. Every part of Bolt is designed to stay out of your way and make smart decisions, like what's available for deploying, creating [Databases](../../Skills/Software%20Development/Databases.md), and publishing.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [GitHub](../../Skills/Software%20Development/GitHub.md) (2), [Version Control](../../Skills/Web%20Development/Version%20Control.md) (1), [Prototyping](../../Skills/Software%20Development/Prototyping.md) (1), [Databases](../../Skills/Software%20Development/Databases.md) (1)
> **CLI Commands:** make (3)
> **Prerequisites:** set up (1), you'll need (1), make sure you have (1)
> **Env Vars:** api (1), zip (1)
> **Tools:** github (2)
> **Exercise Files:** github repo (1), zip file (1)
> **Definitions:** is a  (1), is an  (1)
> **Analogies:** similar to (1)

#### [Features of the code and preview browser](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/features-of-the-code-and-preview-browser?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/features-of-the-code-and-preview-browser?u=76281980&t=0)** - Once your app is up and running, Bold gives you tools to dig into the code and make changes fast. You can see right here the preview as well as the code tab. On the preview tab you'll see a number of additional features. This one right here lets you reload the preview just in case you want to see the site reload from scratch. Next up here you can see a link to the currently open ports. There are like channels where you can preview what you've done. You can see that there's only one open right now, not something that you usually have to worry about. Now over here on the right, if you click on this full screen mode, it's going to hide the chat window and show you the website as it would look on a regular browser window. We can get out of it by clicking again on exit full screen, and you can see that there's another button that lets you open this up in a separate tab. Now this will have to be connected to the project, and you can even undock it and leave it off to the side if you want to. You can also look at the project in responsive mode. This will approximate how this will look on certain mobile devices. Let's go ahead and do this full screen, and you can see that I can make this either one of these three different premade sizes here, also control the [Zoom](../../Skills/Software%20Development/Zoom.md) ratio, and I can also choose responsive, which will let me control the width with this right here. I can click this off by exiting the responsive mode and go back to regular mode right there. There's one more item that's pretty interesting here called the inspector. This will let you choose a specific item in your layout and then do something with it.
>
> **[1:33](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/features-of-the-code-and-preview-browser?u=76281980&t=93)** So I'm going to click on this and notice that in the chat section, it highlighted this headline, and I can say, can you change this to digital platform? We'll hit the button. It found where it needed to be updated, and notice that it didn't just change it here, but it also modified it everywhere on the website. That was something I wasn't expecting, and it's quite cool that it did that. Now of course you've seen the code DAP before, but there's some features that are interesting right there. This is really meant for developers, but this code view is fully editable, so you can modify anything right here just by changing this, and there's even an option to do a custom chat on your selections. I'll say change the blazing fast paragraph text to make it more fun. Now, although that took a long time, and I could have done that quicker just by typing in the text, you can see that chat can be useful. Sometimes when you want to change something that you can find in your preview, say, for example, that I want to go to the features section, and I want to find this headline so that I can change it, it's a little difficult for me to know which module has this text in it. So I can just switch over to code, I can hit search and I can type that in or paste it, and you'll see that it highlights the Features.tsx file. And it's going to find the text, and I can click on that and I can see where it is right here. Whenever you're working with a file, you can see the path to that file right here and click on anywhere in there to see other files and folders in that same structure. Plus Bold also gives you access to a terminal.
>
> **[3:09](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/features-of-the-code-and-preview-browser?u=76281980&t=189)** There's already a terminal running right here. This is handling the preview, but I can hit this plus sign if I want to run another terminal and issue any terminal commands that I want. You can also hide the terminal if you don't want to look at it. You can totally use Bold without getting into any code, but over time knowing that you have the option to work in multiple modes will ease you into more powerful developer options that are accessible through the code.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Zoom](../../Skills/Software%20Development/Zoom.md) (1)
> **CLI Commands:** make (3), find (3)
> **Tools:** terminal (5)
> **UI Navigation:** click on (4), go to (1)
> **File Paths:** features.tsx (1)
> **Env Vars:** dap (1)
> **Cross-References:** go back to (1)
> **Analogies:** for example (1)


### 2. Vibe Coding with Bolt

[↑ Back to Table of Contents](#table-of-contents)

#### [Vibe coding a project with the Bolt interface](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/vibe-coding-a-project-with-the-bolt-interface?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/vibe-coding-a-project-with-the-bolt-interface?u=76281980&t=0)** - Let's work on something that is a little bit more realistic. It'll show you some of the caveats when using things like Bolt. You can find the files I'm using for this project in the exercise files, and it does contain some AI-generated images so you may see slight distortions. First I'm going to start by editing my system prompt just a little bit. I'm going to go to the Settings and go to the Knowledge section, and I'm going to remove this default for my system prompt. This is going to be a website for a restaurant and I wanted to have a little more flexibility as to what it picks for the font. We can always add it later. And what I want to do here is start with a simple template. I'm going to go with a [React](../../Skills/Web%20Development/React.js.md) template, which is this button down here. So we'll click on this React and it's going to start a project for us. Now it's not going to do much, it's just going to install the React template and then ask us to continue prompting. If you look at the code, you can see that it actually is doing a lot of work for us. Here's one of the issues with Bolt. You can't upload more than five things into it. In order to get around that, I'm going to hit this Export button and I'll open this up and StackBlitz. And what I want to do now is just open up this folder. This folder has a bunch of artwork as well as photos that I want to use for my website. And it also has some text that I want to include. But for right now, we're just going to take the artwork and the photos and then bring them back into our Bolt session. Now I'm going to create a new folder here, and on the web you can add images in a folder called public
>
> **[1:36](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/vibe-coding-a-project-with-the-bolt-interface?u=76281980&t=96)** and those will be publicly accessible at the main URL of the site that you're building. So I'll grab these two folders and I'll move them into this new public folder. And they're pretty small photos, so they're going to go up pretty quickly. That's fantastic. Now we need to bring this back into Bolt. So we'll go ahead and say Open in bolt.new. This will take me back into Bolt and I can close this other window. You can see the public folder is there with the artwork as well as my photos. So now we can create a more meaningful prompt. I've got this website text that somebody wrote for me and it's in a document file. There are some limitations as to how many things you can add into Bolt. There's also a limitation as to the size of the documents that you can add. If you take a look at this website doc .docx file, it's not really that big, it's 82 kilobytes, but this file just has a nice little logo and then just a bunch of text that's in different colors. I don't really need it to look nice. So I took all this text and I created a text file that doesn't have any formatting in it, it's just the text. If you're bringing in things like PDFs with a lot of photos, those are going to count towards your [Tokens](../../Skills/Web%20Development/Tokens.md) so be careful about importing too many things. Now you can drop up to five files in here, but you won't be able to upload an entire photos folder plus this artwork folder. That wouldn't even work, so keep that in mind when you're trying to import things. Let's go ahead and move back into our prompt. I'm going to add a prompt, I'm going to say, "Create a beautiful website
>
> **[3:09](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/vibe-coding-a-project-with-the-bolt-interface?u=76281980&t=189)** for a rustic style restaurant called The Lakehouse. Look in the public folder and use as many photos from that folder on the site. You can find logos in the public/artwork folder. Add them where they make sense and some patterns, but make sure you use a light version of the patterns. I'm also adding a Website.txt file I want you to use for the site." So now I need to upload that Website.txt file. We'll bring it in here as a document, so let me drop this in here and we'll hit the next arrow and we'll let this thing go to work. All right, this is looking pretty good. Let's take a look at it on full screen view and it added some of the content. I don't see that these pages are working. That's a good thing to do when you're looking at your project, just try clicking on everything. So we probably need menus, locations, events and about. I know that we have an about section, although this might be the about section. Let's go ahead and say that. Right, it looks like it's done with that much, so now we get menu section and the locations is here, special events as well as just these photos right here. Let's take a look at it in large view. So let's see if these are now connecting, that's great. I think the about probably needs to connect to our story or this needs to be rewritten, so let's go ahead and tell it to do that next. Looks like the about section is missing or it needs to point to our story. Right, let's take a look at what it's done.
>
> **[4:50](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/vibe-coding-a-project-with-the-bolt-interface?u=76281980&t=290)** And now the about section is going to our story and it looks a little more complete. I know from looking at my restaurant text that it's missed some other information here, including the work section. I'll say, "It looks like you've missed a lot of information in restaurant file. Can you add the missing menu items as well as some of the other info?" We'll see how it does. And so it does look like it added a lot more sections. Let's do one more change with this inspector. I want to go ahead and select this logo and just ask it to get rid of the logo here. Although it says it's removed the logo from the hero section's content, it doesn't look like it quite did it correctly. So let's see if we can get into the code to try to remove it again. We'll give it another chance and say, "Let's try refreshing the website." Looks like it's still there and let's just give it another chance. I'll go ahead and try to go to the code. I know that this is an image tag and I'm going to do a search for logo, and it can be either the logo or the logo-stacked. So let's see if we can find it in here. And there's the logo-stacked item, so let's see if we could just get rid of it by hitting the Delete button. We'll hit Save, we'll go to the Preview
>
> **[6:22](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/vibe-coding-a-project-with-the-bolt-interface?u=76281980&t=382)** and now that logo is gone. Let's see if we can fix the color of this logo 'cause I don't think that's particularly visible. So let's use that same inspector. Click on this and it just say, "Can you modify this logo to make it white?" And then we'll hit Send. Now it looks like this dropdown isn't quite working, so I'm going to say, "Can you fix the hamburger menu so that it's working?" And let's see if now if I click on this, it's still not quite letting me click on the dropdown. I'll just say, "I still can't click on the hamburger menu." I don't see it being clickable, so let me ask it if it's layered properly. And looks like that's working properly, but it seems like it should be on top of everything else. I'll say that it's working, but when it shows up, it looks like it's behind the hero section. Can you fix that? Right, that looks a lot better. Now, I could go on tweaking this further, but I think you see how I use the different features that we've been learning to take care of updating this site. I've been a developer for decades and I can tell you the amount of work that AI can do today is truly impressive. This same amount of work could have easily taken me a week to complete with traditional coding techniques.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [React](../../Skills/Web%20Development/React.js.md) (3), [Tokens](../../Skills/Web%20Development/Tokens.md) (1)
> **UI Navigation:** go to (5), click on (5), dropdown (2)
> **CLI Commands:** find (3), make (3)
> **Exercise Files:** template (3), exercise files (1)
> **File Paths:** website.txt (2)
> **Definitions:** is a  (1), is an  (1)
> **Env Vars:** url (1)
> **Warnings:** be careful (1)

#### [Adding a database with Supabase](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/adding-a-database-with-supabase?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/adding-a-database-with-supabase?u=76281980&t=0)** - Let's see if we can add a feature that sets the capabilities of AIs, like Bolt, apart. We're going to ask it to create a database and help us capture reservations. To do that, I'm going to go into Integrations and make sure that I add a database to this project. Now you need to have an account already set up at Supabase. So I'm going to create a new project, and I'll give this thing a project name, and I'll go ahead and add a password. Let's hit Let's Go, and it's going to create the project, set up the authentication, then make the database and finalize the setup. Now it looks like it ran into a problem, so I'll just ask it to try to fix the problem. If you want to, you can also of course read more about this. It looks like it's some sort of terminal error, so hopefully it'll be able to figure out what that is. All right, so it looks like our app is working fine, but now I want to make this Reserve a Table work. Notice that the Supabase icon is right here so that I do have a connection set up already. So let's go ahead and tell it to, "Let's make the Reserve a Table button work and store the information in Supabase." All right, looks like it created all the proper files to create the authentication. So now I need to say Apply Changes right here. All right, let's see if the Reserve a Table button is working. It looks like it brings up a form. And I'll say I'll arrive at 5:30 PM. It's great. Party size will be two people. I'll put my name and email right here
>
> **[1:34](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/adding-a-database-with-supabase?u=76281980&t=94)** and just a random phone number. Because there's many locations, it actually gave me a location menu. I'll just say Portland, Maine. And it looks like I can't quite get to the bottom here. So let's try making this a little bit bigger. We'll hit Reserve a Table and I may need to make this a little more responsive. So let's go ahead and fix that. I'll say "When I try to reserve the table, I can't scroll to the bottom of the form. Can you fix that?" We'll see what it does. All right, let's check out the Reserve a Table button now and it looks like it scrolls a lot better. That's great. Let's fill this out. So say Monday, I'll do 5:30, again, PM, and we'll say two people. All right, we'll go ahead and hit Make Reservation. It's going to submit this into Supabase and it's store that into our database. To see that, let's go ahead and go into Supabase. We can just click right here and select Go to Supabase. Okay, here is the project. So we'll click on Table Editor, and I'm going to click on the Reservations table. And you can see my reservation is already in there. Now you could vibe code some other pages that allow you to manage the reservation system here, but you could see the basics of how this tool works. It's really fantastic. A lot of people are concerned about what something like Bolt will do to the job market. But we've seen these sort of disruptions happen before,
>
> **[3:11](https://www.linkedin.com/learning/vibe-code-your-way-to-a-full-stack-app-with-bolt/adding-a-database-with-supabase?u=76281980&t=191)** like when the spreadsheet made work that used to take days start to take a second. At the time, many people thought that we'd end up with less accountants and analysts, but what happened instead was that, in a way, everyone became an analyst. Tools like Bolt are making it possible for anyone to build apps, and I think it's definitely going to change the world, but in a good way.

> [!info]- Semantic Content
>
> **CLI Commands:** make (6)
> **Prerequisites:** set up (3), you need to have (1), setup (1)
> **UI Navigation:** click on (2), go to (1)
> **Ports:** :30 (2)
> **Tools:** terminal (1)
> **Speakers:** - let (1)


## Instructor

- [Ray Villalobos](../../Instructors/Software%20Development/Ray%20Villalobos.md)

## Path Context

### In [Learn Vibe Coding- Build Apps with AI-Powered Coding](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Learn%20Vibe%20Coding-%20Build%20Apps%20with%20AI-Powered%20Coding.md)
← [Structure Vibe Coding to Save Build Time](Structure%20Vibe%20Coding%20to%20Save%20Build%20Time.md) | **3 of 5** | [Build with AI- Beyond Pair Programming with AI](Build%20with%20AI-%20Beyond%20Pair%20Programming%20with%20AI.md) →

## Appears In

- [Learn Vibe Coding- Build Apps with AI-Powered Coding](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Learn%20Vibe%20Coding-%20Build%20Apps%20with%20AI-Powered%20Coding.md)

---

[↑ Back to top](#)