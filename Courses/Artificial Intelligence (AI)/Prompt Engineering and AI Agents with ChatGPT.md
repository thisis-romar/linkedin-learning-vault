---
type: course
cssclasses:
  - lle-course
slug: prompt-engineering-and-ai-agents-with-chatgpt
url: "https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt"
duration_minutes: 27
duration: 27m
updated: 8/7/2024
learners: 626639
skills:
  - Artificial Intelligence (AI)
  - ChatGPT
  - Prompt Engineering
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/D4D0DAQHxdj3nqXxX6g/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1722897951098?e=2147483647&amp;v=beta&amp;t=B_aD9_PB1EVfR0JBbxk2vGM8NFRVaRYEohpGjfzK0_g"
linkedin_topic: Artificial Intelligence (AI)
learning_paths:
  - '[Getting Started with Prompt Engineering](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Getting%20Started%20with%20Prompt%20Engineering.md)'
prev_courses:
  - '[Introduction to Multimodal Prompting for Generative AI](Introduction%20to%20Multimodal%20Prompting%20for%20Generative%20AI.md)'
next_courses:
  - '[AI Agents Made Simple- Your Zero-to-Hero Guide to Prompting for Work Automation](AI%20Agents%20Made%20Simple-%20Your%20Zero-to-Hero%20Guide%20to%20Prompting%20for%20Work%20Automation.md)'
path_nav: '[{"path":"Getting Started with Prompt Engineering","position":5,"total":6,"prev":"Introduction to Multimodal Prompting for Generative AI","next":"AI Agents Made Simple- Your Zero-to-Hero Guide to Prompting for Work Automation"}]'
path_count: 1
tags:
  - course
  - topic/artificial-intelligence
  - skill/artificial-intelligence-ai
  - skill/chatgpt
  - skill/prompt-engineering
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Artificial%20Intelligence%20%28AI%29/Prompt%20Engineering%20and%20AI%20Agents%20with%20ChatGPT.md)

![Prompt Engineering and AI Agents with ChatGPT](https://media.licdn.com/dms/image/v2/D4D0DAQHxdj3nqXxX6g/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1722897951098?e=2147483647&amp;v=beta&amp;t=B_aD9_PB1EVfR0JBbxk2vGM8NFRVaRYEohpGjfzK0_g)

# Prompt Engineering and AI Agents with ChatGPT

> Explore how OpenAI's updates transform prompt engineering with new agentic features. Learn to use variables and identifiers for reusable prompts and convert them into custom GPT agents. Master the @ mentioning system for task-specific GPTs, and discover advanced features like memory management, vision, audio processing, and custom instructions.

> [LinkedIn Learning](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt) | 27m | 627K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (1 videos)
  - [The new age of prompting](#the-new-age-of-prompting)
- [**1. Agentive Prompt Engineering**](#1-agentive-prompt-engineering) (7 videos)
  - [Prompting strategies for agentic behavior](#prompting-strategies-for-agentic-behavior)
  - [Personalizing your prompts with custom instructions](#personalizing-your-prompts-with-custom-instructions)
  - [Using memories to remember information](#using-memories-to-remember-information)
  - [Archiving reusable chats](#archiving-reusable-chats)
  - [Using variables and identifiers](#using-variables-and-identifiers)
  - [Converting prompts to custom GPTs](#converting-prompts-to-custom-gpts)
  - [Creating modular agentic GPTs](#creating-modular-agentic-gpts)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [The new age of prompting](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/the-new-age-of-prompting?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/the-new-age-of-prompting?u=76281980&t=0)** - [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) is only a couple of years old, having been released at the end of 2020, and a lot of people don't know how to take advantage of improvements in the platform since then. What's really changed is prompting. The original 3.5 version focused on answering text queries. Then, ChatGPT gained multimodal features with version four, so you can use documents, images, and other inputs. With the addition of the code interpreter, ChatGPT can write [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) code to process and visualize data for you. Today we have enhanced memory, [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) and the ability to modularize our prompting to create agentic behaviors. So if you're still prompting like it's 2022, it's time for an update. Let's do this.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (3), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1), [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) (1)
> **CLI Commands:** python (1)
> **Versions:** 3.5 (1)
> **Speakers:** - chatgpt (1)


### 1. Agentive Prompt Engineering

[↑ Back to Table of Contents](#table-of-contents)

#### [Prompting strategies for agentic behavior](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/prompting-strategies-for-agentic-behavior?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/prompting-strategies-for-agentic-behavior?u=76281980&t=0)** - I'm going to start by showing you my traditional prompting process and work on ways that we can make prompting more productive. I call my approach the four Ts: traits, tasks, tones, and targets. Let's say you're thinking about doing a podcast and you need to come up with some sample topics for an episode. You might try using a prop like this, "Give me some ideas for a podcast." [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) does a reasonable job with this, but the answer is pretty generic. It helps to remember that ChatGPT learned to mimic human chat conversations, but a real person you chat with will understand more context about who you are and what the conversation is about. ChatGPT, on the other hand, will only be able to complete the task with whatever information you've given it. Let's try to improve our prompt by adding the first T, traits. This is the role you want ChatGPT to pursue. Let's create a new chat and type in the following, "You're a talented and experienced top [artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) podcaster. Give me some ideas for my next podcast." You can see that I get much better results. Once I add the traits I want ChatGPT to mirror, it will give you more focused results. Let's move on to the next T, and that's the task I'm asking it to complete. The one I'm currently using is very vague. Your tasks should be as specific and focused as possible. Once again, I'll create a new chat and I'm going to try a different prompt here,
>
> **[1:34](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/prompting-strategies-for-agentic-behavior?u=76281980&t=94)** "You're a talented and experienced top artificial intelligence podcaster. Give me 10 ideas for the title of a new episode focusing on the future of AI." By adding more specific instructions here, like the number of ideas that we're looking for, titles, and the focus of the topic, you get better results. For some reason ChatGPT likes to use colons when I ask it to create titles. For traditional prompts, you might correct this by adding a follow-up prompt, but instead of creating a new chat, you can hit this pencil tool to edit the original prompt. I'll add some additional instructions to not use colons in the title. Now I'm getting much better results, but what if I don't like the options I got? You can use the regenerate icon rate here to get some different ideas. Let's click on that to see some more versions. Let's move on to another task, like adding a description for the episode. Since ChatGPT already knows about my traits, I don't need to repeat that. My follow-up will be, "I'm going with #3. Help me create a description. Make it one paragraph, three sentences, no more than 300 characters, and give me three different options." Sometimes when you're filling out [Forms](../../Skills/Web%20Development/Forms.md), you'll need to limit it yourself to a certain amount of characters, and you can include that in your instructions. Let's regenerate to get some different versions. The nice thing about ChatGPT is that anytime you regenerate, you can move back through your previous options using these arrows right here.
>
> **[3:11](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/prompting-strategies-for-agentic-behavior?u=76281980&t=191)** I'll be honest, I don't like ChatGPT's writing style. It just doesn't sound like me, so we need to use the next T, and that's the tone, which is the style of writing I would like ChatGPT to use. I'm going to edit the previous message and I'll add something to the end. I'll say use, "Straightforward and clear language, be concise, avoid hype, and use an informational style." This is closer to how I would write this, but I need to add one more T, and that's for ChatGPT to consider the audience for this podcast, which I call the target. Let's add some information about who this is for. Again, I'll edit this version of the prompt and I'll add some additional instructions at the end. I'll say, "The target audience is developers and data scientists who are looking for information that affects their careers." And you should notice a difference in the way that it is writing now. By using the four Ts: traits, tasks, tones, and targets, your prompts will yield better results and help you build reusable agentic prompts that are more effective.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (11), [Artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) (2), [Forms](../../Skills/Web%20Development/Forms.md) (1)
> **CLI Commands:** make (2)
> **UI Navigation:** click on (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - i (1)

#### [Personalizing your prompts with custom instructions](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/personalizing-your-prompts-with-custom-instructions?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/personalizing-your-prompts-with-custom-instructions?u=76281980&t=0)** - Custom instructions is one of those underutilized gems in [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) that will have a dramatic effect on the quality of your results. If you go to your account profile, then click on customized ChatGPT, you'll see a couple of text boxes where you can drop in some text. The first section says, what would you like ChatGPT to know about you to provide better responses. Here, you can enter things that you want ChatGPT to know about before it answers any of your prompts. If you look at the text of the sites, you'll see some thought starters, like, where are you based? What do you do for work, hobbies, et cetera. If it sounds familiar, it's because it's a description of your traits, which is one of our four Ts, but instead of applying it to just one conversation, it will use them for all your future chats. Here's the custom instructions that I use for myself. I'm a master course designer with 13 years of experience building online courses for [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) Learning and [Lynda.com](https://Lynda.com). I love technology and specialize in topics that can help others have profitable careers. I can confidently teach [artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md), full stack development, [GitHub](../../Skills/Software%20Development/GitHub.md), [Graphic Design](../../Skills/Data%20Science/Graphic%20Design.md) and [Web Design](../../Skills/Web%20Development/Web%20Design.md). I want to help people learn practical skills to improve their lives. Here's a tip. You can go beyond traits and add all types of information or set defaults that you want ChatGPT to remember for any future chats. Here's an example. Always use a 16 by nine aspect ratio when creating images with [DALL-E](../../Skills/Software%20Development/DALL-E.md) 3. If you have the paid plan, ChatGPT generates square images by default,
>
> **[1:33](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/personalizing-your-prompts-with-custom-instructions?u=76281980&t=93)** so I'm overriding that with this custom instruction, since I usually need wider generations. You can also teach ChatGPT any type of knowledge or trivia that you wanted to remember. Let's take a look at that. I'll say my dog's name is Mojo. He is a blue gray Boston Terrier. He was born on October 10th, 2019, and I just want to emphasize one more time that this will work for any new messages, so it won't be able to recall any of this information on chats that you've created previously. And we'll check this out by asking ChatGPT to draw a picture of my dog. Now you should note a couple of things. First, that it drew the image at the correct aspect ratio. Then it drew a reasonable picture of my dog remembering the breed, the age, and the color correctly. Let's go back to customized ChatGPT and take a look at the second box. This one says, how would you like ChatGPT to respond? Here's the prompt that I use. Avoid using verbose, indirect, or jargon heavy phrases, opt for straightforward, concise, and conversational language that is accessible and engaging to a broad audience. Strive for simplicity, clarity, and directness in your phrasing. It should directly engage the audience. Use matter of fact tone with fewer adjectives and a more straightforward approach. Please remain neutral. Once again, if this sounds familiar, it's because it's another one of our Ts, the tone. Most people learn to prompt by only focusing on the task at hand, but you can see that the traits and the tones are so important
>
> **[3:06](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/personalizing-your-prompts-with-custom-instructions?u=76281980&t=186)** that OpenAI programmed this special feature just for them. Notice that you can add up to 1500 characters for both of these boxes. You should definitely add some default traits and tones using custom instructions. It will make ChatGPT more accurate and also sound more like you.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (11), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (1), [Artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) (1), [GitHub](../../Skills/Software%20Development/GitHub.md) (1), [Graphic Design](../../Skills/Data%20Science/Graphic%20Design.md) (1)
> **UI Navigation:** go to (1), click on (1)
> **Analogies:** picture (2)
> **CLI Commands:** make (1)
> **URLs:** [lynda.com](https://lynda.com) (1)
> **Cross-References:** go back to (1)
> **Tools:** github (1)
> **Definitions:** is a  (1)

#### [Using memories to remember information](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/using-memories-to-remember-information?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/using-memories-to-remember-information?u=76281980&t=0)** - You can ask [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) to remember things for you. As you interact with the chatbot, it can automatically manage those memories, making ChatGPT more and more accurate over time. To reach out, go back to your profile picture, then choose Settings and look for Personalization. You can see a link to custom instructions from here as well, but then you can see that you can turn memory off and then on. ChatGPT is going to store this information in a hidden notebook that it considers as part of all your prompts. Memory isn't editable, but you can delete things that ChatGPT has remembered for you. Just click on the Manage button. You can see some of the items that ChatGPT has stored for me over time, and you can also add memories by just asking the tool to remember something. Let's try that in a new prompt. I'll say, "Remember that my default target audience is "developers and data scientists. "Use language my audience is "comfortable with, but don't explicitly "mention any job titles." When I enter this prompt, I should see a link that says Memory updated. If I roll over that link, you can see what it's stored in the memory system for me. There's also a direct link to manage your memories from here. Now it's going to take that into account as well on any new prompts that I do. You might be wondering what the difference is between memory and custom instructions. Memories are auto updated by ChatGPT over time, whereas custom instructions are managed by you so you have more control. Let's try this as the next prompt. I'll say, "Remember that my default target audience is
>
> **[1:35](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/using-memories-to-remember-information?u=76281980&t=95)** "technologists and new users who want "to learn more about [artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md)." I'll go ahead and submit that and you'll see that the memory has also been updated. You can see that instead of just adding this as an additional instruction, it replaced the one that was there. You can also ask ChatGPT what it remembers about you. Let's go ahead and type in "what do you remember about me?" And it'll give you a list of things that it has stored. This auto update behavior means that sometimes ChatGPT will add, modify, or even delete previous memories without you noticing it, so it's a good idea to check on them from time to time. You can also ask ChatGPT to forget something. Let's ask it to "forget instructions about my target audience." You'll see that memory has been updated and if I go to manage memories, that item will be gone. Memories are going to help ChatGPT get better and better the more you use it. Taking cues from your prompting to improve your results.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (10), [Artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) (1)
> **UI Navigation:** click on (1), go to (1)
> **Cross-References:** go back to (1)
> **Analogies:** picture (1)
> **Speakers:** - you (1)

#### [Archiving reusable chats](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/archiving-reusable-chats?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/archiving-reusable-chats?u=76281980&t=0)** - Archiving chats is another one of those underutilized gems that lets you store prompts in a special location, which is a great place to store chats, information or data you may want to reuse. Now, as you know, prompts are auto named by [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md). If you look next to one of the pre-prompts, you can see that there is an archive item right here. Let's go ahead and choose that. And you'll see that the prompt will disappear from the list. To find it again, go to your profile, and select Settings. And look for the archive chats section right here under the General tab. You can click on manage to see all of your archive chats, and you can see the one that I just archived at the very top. Now, if you want to go directly to an existing chat, you can simply click on one of these links. This will take you to the chat and give you an Unarchive button at the bottom. If you click on Unarchive, the prompt will appear at the top of the list. And now you can continue to work with this prompt as usual. Archiving puts prompts in an easy to find location that you can pull up whenever you need to use that prompt again. Since prompts are editable, archived prompts can be reused over and over by simply editing their messages. Let's go ahead and rename this prompt so that we can find it later. I'm going to call this PROMPT in capitals, and then a name like Brainstorm Episode. That's going to make it easier to find, but we can also make it more reusable if we edit the prompt. I'm going to edit this message and I'll remove the part that says,
>
> **[1:32](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/archiving-reusable-chats?u=76281980&t=92)** "Focusing on the future of AI." And I'll tell it that before you get started, ask me what the topic of the episode will be. That way it's going to ask me the topic of the episode and I can put that in here. And I can hit Enter. And it will try to give me some options. Now, sometimes you'll get this, "Which response do you prefer?" I'm going to just ignore that for now because my purpose is to create this reusable prompt, which I can now archive. And then anytime I want to reuse this, all I need to do is edit my topic right here and it will create some different responses for me. Let's go ahead and re-archive that, and now that goes back into my archive section. You can also archive prompts that include files with some information that you may want to process later. Now, I'm going to go to my [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) profile, and one of the features that I like about LinkedIn is the ability to save your profile as a PDF file. So I'm going to go to Resources, Save to PDF, and this will download a PDF with my profile information here. This is what that profile looks like. I can use that with ChatGPT as the beginning of a reusable prompt. I'll say, here's some information I want to use for prompting. Don't process it yet. Ask me what I need to do with it before going further, and now it's going to ask me what I want to do with this information. Now we can rename this prompt. I'll call it INFO, and then I'll say, this is My Bio. Next, I'm going to ask a simple question to create a placeholder. This is what I'll edit over
>
> **[3:03](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/archiving-reusable-chats?u=76281980&t=183)** and over when I unarchive this prompt to get different versions of my bio. For now, I'll just say that, "I want you to write a one sentence bio with this information." Now, whenever I want to reuse this information, I can just edit this message and ask for a longer bio. Let's go ahead and archive this and we'll use that later. Sometimes I've noticed that ChatGPT will not keep certain files for a long time. For more complex files, you may want to use [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md), which will cover later. However, this would work for someone on the free plan that doesn't have access to creating custom GPTs.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (3), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (2), [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) (2)
> **CLI Commands:** find (4), make (2)
> **UI Navigation:** go to (3), click on (3)
> **Env Vars:** pdf (3), prompt (1), info (1)
> **Definitions:** is a  (1), is an  (1)
> **Speakers:** - archiving (1)

#### [Using variables and identifiers](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/using-variables-and-identifiers?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/using-variables-and-identifiers?u=76281980&t=0)** - For powerful reusable prompts, you can ask [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) to create variables as well as internal identifiers that store information for later use. Let's take a look at an example of how that would work. Whenever I finish a live stream or a meeting, I end up with a lot of tabs pointing to websites that I want to feed into a link shortener so that I can have trackable short links for each episode. To create my short links, I use an app called Switchy. One of the features that I love about this particular app is that it allows you to bulk import a number of links using a comma separated value file, and then it processes those into custom short links for me. I've got a great Chrome extension called TabCopy that will grab the title and the link for all of my open tabs and create a text document that I can use in a prompt. I'm going to open that Chrome extension and copy all of these tabs into a document. Here's what that document looks like. I get a title as well as a link from the tab, and I want to clean up the title and make it simpler, as well as take care of some of the links that come in with a bunch of tracking information. Let's design that prompt. So I'll say, "Before you get started, ask me to add a file with or paste a link of titles and links, then execute the following prompt using the file." I want to ask it to rewrite the title to make it simpler. I'll say, "Rewrite the titles in this document and store them into a NEW_TITLE." Then I'll say, "Make the new title straightforward and informative."
>
> **[1:34](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/using-variables-and-identifiers?u=76281980&t=94)** I'm going to ask that we remove any part of the old title that identifies the company or the website. I want to keep my titles short, so I'll say, "Make sure NEW_TITLE is no more than 60 characters." I'm also going to ask it to not use the hyphen in the new title. Sometimes these titles will come in with hyphens in them. I'll also ask it to remove prefixes or postfixes in the titles that group information. I'm going to ask for a couple more things, including that it removes any tracking data from the links. I'll ask it to create a slug formatted like this. A slug is a simple version of a link, and I'm including a pound sign here because I want each one of the links to be formatted with a number. So I'm going to tell it to replace the number in the slug with a number starting at one, and it will increment those automatically for me. I'll say that the prefix for this project is going to be TFIT. My podcast used to be named "The Future in Tech". I'll also include an episode number. Let's go ahead and try this out. So, of course, it's going to want the list of titles and links, so I'm going to copy them from the list that TabCopy created for me, and I'll paste them all in here. Now I want the output to be a CSV file, so I'm going to modify my prompt, so I'll add that the output of this prompt is a CSV file with NEW_TITLE and SLUG. Let's go ahead and hit the Send button. Now, I'll need to re-paste the links again,
>
> **[3:12](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/using-variables-and-identifiers?u=76281980&t=192)** and you can see that it's generating the output for me, showing me the simpler titles, and then it creates a CSV file for me, which I can download. You can see this is looking pretty good. I can also modify this so that it asks me for the two variables. So I'll hit Edit Message here, and instead of hard coding the variables like this, I'm going to type, "Ask me to enter two variables. First, a prefix. Then once I enter that, ask me for an episode number and use that for the EP variable." It should ask me for the links again, let's go ahead and paste those. Now it wants a PREFIX for the SLUG, so I'll put in TFIT, and now it's going to ask me for the episode number. I'll just give it a different one. I'll say this is episode 50, and now it generates that for me. You can create some really advanced prompts by including variables and identifiers. Plus you can get ChatGPT to require certain information that feeds those variables by asking questions.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (2)
> **Env Vars:** new_title (3), csv (3), tfit (2), slug (2), prefix (1)
> **CLI Commands:** make (4)
> **Definitions:** is a  (2)
> **Speakers:** - for (1)

#### [Converting prompts to custom GPTs](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/converting-prompts-to-custom-gpts?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/converting-prompts-to-custom-gpts?u=76281980&t=0)** - [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) are only available to paid users, but they take prompting to the next level by letting you create your own versions of [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md). Let's take a look at how you can create custom GPTs with the agentic behavior we've been programming into our prompts. To create custom GPTs, you can click rate here and select my GPTs. Let's go ahead and hit the create a GPT. Now you can use either the create tab, which asks you a series of questions to help you build your GPT. However, since we're interested in more adjunctive behavior, I'm going to hit the configure button. It's divided into several parts. Because I'm not using the create tab, it's not going to generate artwork for us. I can upload some artwork myself, or I can ask [DALL-E](../../Skills/Software%20Development/DALL-E.md) to generate some art for me. But to generate that artwork, it's going to look at the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of the form, so I'm going to wait to do that a little bit later. First thing we'll need is a name for your GPT, so I'm going to call this short link preparer and I'm going to add a description. I'll put a tool to process links and prepare them for my link shortener. Next, the instruction section is where you would add the prompt that will control how the custom GPT behaves. I'm going to use the same prompt that I used in the previous video. I'll copy it from right here, and then I'll just paste the instructions right there. The conversation starters are buttons that will show up in your ChatGPT interface. I'm going to create a single button called Get Started. The knowledge section is where you can upload files
>
> **[1:33](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/converting-prompts-to-custom-gpts?u=76281980&t=93)** that relate to the current GPT. This can be more than just information for the GPT to use, but also a sample output of how you want the work to be done. Since I have a file that the previous prompt generated, I'm going to rename this sample export and then I'll feed this into my knowledge files. I'm going to modify my prompt and sometimes it's easier to click on this button right here to see this all in a single window. I'm going to add some instructions right here to make sure that it follows the format in the file I included called sampleexport.csv. Capabilities is where you can turn features on an off. If your custom GPT doesn't use a feature, you can click it off in here. Our tool is not going to need web browsing or image generation, but it is going to need the code interpreter in order to export files for us. If you want to, you can use ChatGPT to make a query to an external API and include that as part of your project. We're not doing anything that complicated for this project, so we don't need that right now. By default, conversations in custom GPTs help improve OpenAI's model, so you can click that off if you don't want that to happen. Now let's go back to the top and click on the plus button right here for the icon. I'm going to ask it to use DALL-E and it's going to automatically read information from the form and create an icon for us. You can also guide the icon that it creates for you by giving it some instructions, which you can delete later.
>
> **[3:09](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/converting-prompts-to-custom-gpts?u=76281980&t=189)** So I'm going to click right here and add some instructions for the icons. I'll go ahead and say when you create an icon using DALL-E, I don't want to use chain links, but use something that looks like a web browser. I'll go ahead and close and then ask it to use DALL-E again. Now that looks a lot better to me, so I'm going to remove that instruction since it doesn't really need it normally to process the links and I'll click the create button, and now I can choose how I want to share this GPT. I want it to be a personal GPT, so I'll say only me and I'll hit save. Now this GPT will be published and I can hit the view GPT button. Let's go ahead and try to use this. I'll click on the get started button and it should first ask me for the links. I'm going to copy them from this previous prompt that I've done before and I'll paste them in here. Now I want the prefix. I'll go ahead and use TFIT like before and next the episode number. I'll type episode 40 for this one. You can see that it did the links correctly and it gave me a file that I can download. Custom GPTs give you the option of preloading your prompt information as well as files and data. It can also give you access to features that will generate documents and can be shared with others to take care of tasks you do often.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) (5), [DALL-E](../../Skills/Software%20Development/DALL-E.md) (4), [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (3), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **Env Vars:** gpt (11), dall (4), api (1), tfit (1)
> **UI Navigation:** click on (3)
> **CLI Commands:** make (2)
> **Cross-References:** previous video (1), go back to (1)
> **File Paths:** sampleexport.csv (1)
> **Definitions:** is a  (1)
> **Prerequisites:** configure (1)

#### [Creating modular agentic GPTs](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/creating-modular-agentic-gpts?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/creating-modular-agentic-gpts?u=76281980&t=0)** - You can call [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) from any other chat by using the at symbol. That means that your custom GPTs can be modular tools that you can call upon to take care of tasks inside existing prompts. So if we take a look at this right here and I start a message with the at symbol, going to look through any custom GPTs that I have used in the past, including ones from the GPT store. And you could see that I can pick the GPT that I just created, and now I can use that as part of this message. So if I wanted to, I could paste the links right here. So now I can enter my prefix, the episode number.
>
> **[0:45](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/creating-modular-agentic-gpts?u=76281980&t=45)** And although it ended up being a little more detailed in how it showed you all of the transformations, it still generated the CSV file for me right here. So I'm going to create a similar custom GPT with slightly different behavior. I'm going to go back into my Short Link Preparer, and right here I can hit Edit GPT to take a look at my configuration. Now, what I want to do is just copy these instructions to create a new GPT. So I'm going to back out of this and then go to my profile, select My GPTs, and create a new custom GPT. I'm going to paste the instructions here. Now, this time I don't need it to generate a CSV file, so I'm going to replace this, and I'll ask it to show me a code block with this information. And I'm going to say the new title and then my prefix that I use for all of my short links as well as the SLUG. Now I do have a file that I wanted to use that I've created right here called youtube_links.txt. This is the format that YouTube links should be written in, so I'll make that the sample file for this project. I'm also going to add some instructions for the icon that I wanted to use for this one, so I'm going to say, "When you create an icon using [DALL-E](../../Skills/Software%20Development/DALL-E.md), use something that looks like a video player." Go ahead and hit Close for the instructions, and we'll fill out the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of the information for this one. I'll call it YouTube Link Preparer.
>
> **[2:19](https://www.linkedin.com/learning/prompt-engineering-and-ai-agents-with-chatgpt/creating-modular-agentic-gpts?u=76281980&t=139)** For the descriptions, I'll say, "Accepts a bunch of links and clean them up for YouTube." Again, I'll just say Get Started for the conversation starters. And I'm going to click right here to upload my YouTube links example, and then make sure that the code interpreter is on just like before. And once again, I'll turn off using this conversation to train [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md), and I'll go ahead and go back to the top and create the icon using DALL-E. That looks pretty good. I'll remove the instructions for the icons since I don't need it later. And I'll go through and create this for only me and save this. Now I can go to this GPT and use it just as before, or I can also use it as part of another conversation. I'll call it up. I'll say, "Use the same links and variables, then prepare them for YouTube using this custom GPT." Now, since it knew all the information about the links as well as the prefix and the episode number, it just went ahead and used that, and it gave me a nice code block that I can use to copy to YouTube. In addition to making your own custom GPTs, you can go to the Explore GPTs section and find thousands of other GPTs that others have created. Between the ability to create your own custom and modular GPTs, plus the thousands of GPTs available in the GPT store, you are ready to make [artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) agents make your life and work a lot easier.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) (4), [DALL-E](../../Skills/Software%20Development/DALL-E.md) (2), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1), [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (1), [Artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) (1)
> **Env Vars:** gpt (9), csv (2), dall (2), slug (1)
> **CLI Commands:** make (4), find (1)
> **UI Navigation:** go to (3)
> **File Paths:** youtube_links.txt (1)
> **Code Identifiers:** youtube_links (1)
> **Cross-References:** go back to (1)
> **Definitions:** means that (1)


## Instructor

- [Ray Villalobos](../../Instructors/Software%20Development/Ray%20Villalobos.md)

## Skills Covered

- Artificial Intelligence (AI)
- ChatGPT
- Prompt Engineering

## Path Context

### In [Getting Started with Prompt Engineering](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Getting%20Started%20with%20Prompt%20Engineering.md)
← [Introduction to Multimodal Prompting for Generative AI](Introduction%20to%20Multimodal%20Prompting%20for%20Generative%20AI.md) | **5 of 6** | [AI Agents Made Simple- Your Zero-to-Hero Guide to Prompting for Work Automation](AI%20Agents%20Made%20Simple-%20Your%20Zero-to-Hero%20Guide%20to%20Prompting%20for%20Work%20Automation.md) →

## Appears In

- [Getting Started with Prompt Engineering](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Getting%20Started%20with%20Prompt%20Engineering.md)

## Related Courses

_Courses sharing skills:_

- [Generative AI for Data Engineering- ChatGPT Power Tips](Generative%20AI%20for%20Data%20Engineering-%20ChatGPT%20Power%20Tips.md) — Artificial Intelligence (AI), ChatGPT, Prompt Engineering
- [Prompting ChatGPT with Multimodal Techniques](Prompting%20ChatGPT%20with%20Multimodal%20Techniques.md) — Artificial Intelligence (AI), ChatGPT, Prompt Engineering
- [Better Relationships and More Sales- Using ChatGPT to Sell](Better%20Relationships%20and%20More%20Sales-%20Using%20ChatGPT%20to%20Sell.md) — Artificial Intelligence (AI), ChatGPT
- [AI Agents Made Simple- Your Zero-to-Hero Guide to Prompting for Work Automation](AI%20Agents%20Made%20Simple-%20Your%20Zero-to-Hero%20Guide%20to%20Prompting%20for%20Work%20Automation.md) — Artificial Intelligence (AI), Prompt Engineering
- [Power BI- Working Together with ChatGPT](../Data%20Science/Power%20BI-%20Working%20Together%20with%20ChatGPT.md) — Artificial Intelligence (AI), ChatGPT

---

[↑ Back to top](#)