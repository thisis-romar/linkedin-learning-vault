---
type: course
cssclasses:
  - lle-course
slug: automating-your-work-with-custom-gpts-no-code-required-2025
url: "https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025"
duration_minutes: 31
duration: 31m
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/D4D0DAQESq__yB515XA/learning-public-crop_675_1200/B4DZYh4lm.GkAY-/0/1744325205095?e=2147483647&amp;v=beta&amp;t=jlXY9NN_fOrppFz2nF_0G_x5KIWvlG1rrzpjQfzMKMU"
linkedin_topic: Artificial Intelligence (AI)
learning_paths:
  - '[Applying Generative AI as a Business Professional](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Applying%20Generative%20AI%20as%20a%20Business%20Professional.md)'
prev_courses:
  - '[How to Boost Your Productivity with AI Tools (2023)](How%20to%20Boost%20Your%20Productivity%20with%20AI%20Tools%20(2023).md)'
next_courses:
  - '[Amplify Your Communication Skills with Generative AI](Amplify%20Your%20Communication%20Skills%20with%20Generative%20AI.md)'
path_nav: '[{"path":"Applying Generative AI as a Business Professional","position":3,"total":6,"prev":"How to Boost Your Productivity with AI Tools (2023)","next":"Amplify Your Communication Skills with Generative AI"}]'
path_count: 1
tags:
  - course
  - topic/artificial-intelligence
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Artificial%20Intelligence%20%28AI%29/Automating%20Your%20Work%20with%20Custom%20GPTs%20%28No%20Code%20Required%29%20%282025%29.md)

![Automating Your Work with Custom GPTs (No Code Required) (2025)](https://media.licdn.com/dms/image/v2/D4D0DAQESq__yB515XA/learning-public-crop_675_1200/B4DZYh4lm.GkAY-/0/1744325205095?e=2147483647&amp;v=beta&amp;t=jlXY9NN_fOrppFz2nF_0G_x5KIWvlG1rrzpjQfzMKMU)

# Automating Your Work with Custom GPTs (No Code Required) (2025)

> A GPT is a custom version of ChatGPT tailored by you to perform a specific task or meet a desired goal under parameters that you define. This course provides several examples of GPTs you can create in minutes to save time and automate your work. Create a GPT to analyze an archive of PDF files, extract text from images, or provide you with career coaching. The possibilities are endless.

> [LinkedIn Learning](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025) | 31m
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (1 videos)
  - [Create your own powerful GPTs](#create-your-own-powerful-gpts)
- [**1. Custom GPTs**](#1-custom-gpts) (5 videos)
  - [Analyze an archive of PDFs](#analyze-an-archive-of-pdfs)
  - [Extract text from images](#extract-text-from-images)
  - [Generate images for social media posts](#generate-images-for-social-media-posts)
  - [Career coach](#career-coach)
  - [GPTs for feedback](#gpts-for-feedback)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Create your own powerful GPTs](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/create-your-own-powerful-gpts?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/create-your-own-powerful-gpts?u=76281980&t=0)** - With a paid [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) subscription, you can create your own [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md). Using plain conversational language, you can create personalized versions of Chat GPTs to cater to your own unique tasks and goals, including configuring your GPT to access the web, or use [DALL-E](../../Skills/Software%20Development/DALL-E.md) to generate images. You can even upload your own files to your GPT to have it reference those files and resources when assisting you. Now, you may be aware that you can also search the GPT store, and find all kinds of custom GPTs that others have created and shared, and use them yourself. In this course though, we're going to focus on building your own GPTs for your own use. Now you can of course, share your GPTs with others once you've created them, but here, we're going to look at some examples of powerful GPTs you can build and customize for yourself right now. Now, this course does assume that you have some basic understanding of how to use ChatGPT and what A GPT is. And if you'd like more detailed coverage of what GPTs are, and what goes on behind the scenes when you create them, be sure to check out my colleague, Morten Rand-Hendriksen's course called, "Open AI ChatGPT: Creating Custom GPTs." Otherwise, let's jump in and start building our own GPTs.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (3), [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) (3), [DALL-E](../../Skills/Software%20Development/DALL-E.md) (1)
> **Env Vars:** gpt (4), dall (1)
> **CLI Commands:** find (1)
> **Warnings:** be aware (1)
> **Speakers:** - with (1)


### 1. Custom GPTs

[↑ Back to Table of Contents](#table-of-contents)

#### [Analyze an archive of PDFs](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/analyze-an-archive-of-pdfs?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/analyze-an-archive-of-pdfs?u=76281980&t=0)** - [Instructor] One of the biggest strengths of [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) is that you can upload and use your own content or data. Rather than creating a tool solely around web searching or content that's available elsewhere, if you have files or documents specific to your work or interests, you can create a GPT assistant to help you manage, interpret, generate reports, or do just about anything else you can imagine doing with your files or data. For example, here on my desktop, I have a folder of a year's worth of old [Newsletters](../../Skills/Web%20Development/Newsletters.md) in PDF format and I want to create a GPT to help me figure out what topics and information are covered in them and to be able to pull out specific information from this archive as needed. So we'll go back to [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) through the web interface. Currently, you can't create custom GPTs through the desktop or mobile apps. And here we'll click Explore GPTs on the sidebar. That brings us to the GPTs page. And here we can browse GPTs that other people have created and uploaded to the GPT Store. But in this case, we want to create our own, so we'll click Create. And from here we can create our GPTs in one of two ways, or in a combination of both ways. We have the Configure tab where we can name our GPT, add a description, and provide real language instructions on what it should do, how it should be behave, and so on. But the easier way to create a GPT, at least to get started, is to come back to the Create tab where you can build your GPT using just conversational language and letting the GPT builder ask you questions to refine your GPT. So, for example, down here on the left of the panel, I'll tell it, "I want to create an assistant
>
> **[1:34](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/analyze-an-archive-of-pdfs?u=76281980&t=94)** to analyze, report on, and extract the contents of a collection of PDF newsletters that I'll upload." So we'll send that.
>
> **[1:49](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/analyze-an-archive-of-pdfs?u=76281980&t=109)** It tells me it's come up with a name for this assistant, suggesting Newsletter Analyst. You can call it whatever you like. I'll just say "Keep that name." And next it's going to generate an image for our GPT. Again, I'm fine with that so I'll say "Keep it." Now after the name and image, you'll usually be asked some questions to help you refine what the assistant does, the tone it uses, the content it will focus on and so on. So you can use the prompts or questions it asks you, or you can just continue typing instructions on your own. Maybe in this case I'll say, "This assistant should focus on extracting key information, summarizing content, and identifying specific topics and trends across all the documents."
>
> **[2:48](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/analyze-an-archive-of-pdfs?u=76281980&t=168)** So the GPT builder has updated the information saying it's going to focus on that information and is asking, "Next, how do you want it to talk? Should it be formal, friendly, technical, casual and so on?" So we'll continue answering its questions. I'll say, "Keep the tone conversational. Provide factual analysis and avoid personal opinions. To ensure accuracy, ask the user for clarification in situations with unclear requests." Basically, you want to put yourself in the mindset of how you'll really use this tool and try to imagine the places where the GPT might not know what to do and try to provide instructions to cover those situations. Now since I'm working with my own documents, I need to upload them so the assistant can analyze them. So I'll click the plus button here to browse for my files. So you can see we can upload from [Google Drive](../../Skills/Software%20Development/Google%20Drive.md) or [Microsoft OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) if our files are online. But in this case, the files are on my computer, so I'll click upload from computer, and we'll browse out to the desktop. As of this recording, the largest number of files you can upload at once is 10. So I'm just going to select the first batch of files here. I'll choose open, and then we'll upload those. And while that's happening, we'll upload more files, and we'll just grab the second batch here. Now, it's currently analyzing the first batch. I'll just let it finish. And now upload the second batch.
>
> **[4:24](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/analyze-an-archive-of-pdfs?u=76281980&t=264)** And now it's just giving me this analysis of the second batch. I don't really need to read through all this right now. But let's go over to the Configure tab again. So if you want, you can update or change the name or description of the GPT from here, and you can read or edit the instructions that we've generated. So you're free to add or change the instructions from here, but you can also switch back to the Create tab at any time to do it conversationally. Notice we also have some conversation starters, which it suggested, and we can edit or delete or add to them as well. And we can see the conversation starters as they'll appear in the GPT here in the preview area. Now below that, we can see the files we've uploaded as knowledge. If we need to add more newsletters later, I can come in here and click upload files. And below that we can choose which of these capabilities we'll allow it to have. For example, if I want to strictly limit its knowledge to just the newsletters, I can uncheck web search. And in this case, I won't need to generate any graphics or presentation materials so I can uncheck Canvas. And I probably also don't need it to generate images with [DALL-E](../../Skills/Software%20Development/DALL-E.md) or to use the Code Interpreter, so we'll just uncheck that as well. So with these items unchecked, the knowledge will come primarily from the files we've uploaded. All right, so let's ask it some questions over here in the preview panel to test it out. So I might ask something like, "What is a commonly recurring topic throughout all of the newsletters?" So it takes a moment, it looks through all the newsletters and gives me the summary.
>
> **[6:00](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/analyze-an-archive-of-pdfs?u=76281980&t=360)** Or I might ask something like, "What were some of the [Web Design](../../Skills/Web%20Development/Web%20Design.md) related topics mentioned?"
>
> **[6:13](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/analyze-an-archive-of-pdfs?u=76281980&t=373)** And, again, we get a thorough summary, and it even asks me if I would like a list of the recurring tools or events in a downloadable format. So now I have this tool I can pull up at any time to ask questions about the content of my specific files. This is so much faster and useful than just using a simple find command in a PDF reader. And the possibilities are endless. You could upload the user manual for your car. So you can ask conversational questions about how to program the stereo instead of looking it up. Or upload your company's HR manual, so you can ask if decisions you're thinking of making are in compliance with the company's policies. Now, if we need to make any modifications, we can switch back to the builder side and add some more instructions. I'll go back to the Create tab. And from here, we can always just add more instructions by typing them in here at the bottom. So I might say "Keep the summaries concise." Maybe I'm thinking these summaries are a little too long, but to "Provide more detail when asked."
>
> **[7:12](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/analyze-an-archive-of-pdfs?u=76281980&t=432)** And once you're happy, you can click Create. And for this example, I'm going to save this GPT just for me. But if these newsletters contained info that my colleagues or others might want to be able to look into, I could choose anyone with the link or even make it public by putting it on the GPT store. But in this case, again, we'll just keep only me selected and click Save. And here I can click View GPT. And now we're looking at the GPT. And I can pull this up at any time by going to Explore GPT to My GPTs. So anytime I need to look into the contents of my newsletter archive, the GPT is ready for me. And if need be, I can come in and choose Edit GPT to continue refining it.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Newsletters](../../Skills/Web%20Development/Newsletters.md) (7), [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) (2), [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (1), [Google Drive](../../Skills/Software%20Development/Google%20Drive.md) (1), [Microsoft OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (1)
> **Env Vars:** gpt (20), pdf (3), dall (1)
> **Analogies:** for example (3), imagine (2)
> **CLI Commands:** make (2), find (1)
> **Cross-References:** go back to (2)
> **Prerequisites:** configure (2)
> **UI Navigation:** select the (1)
> **Definitions:** is a  (1)

#### [Extract text from images](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/extract-text-from-images?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/extract-text-from-images?u=76281980&t=0)** - [Instructor] Let's build a GPT that can pull text from an image. This can come in handy in all kinds of situations. Maybe you have a handwritten note that you want to convert into editable text, maybe you need to repurpose some text from a printed document that you took a photo of. We'll start again by going to Explore GPTs, and we'll come up and click Create to create a new GPT. And here under the Create tab, let's say we want to make an assistant to extract text from an image and convert it to plain text that can be easily copied and pasted elsewhere.
>
> **[0:38](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/extract-text-from-images?u=76281980&t=38)** The GPT builder offers to name it Plain Text Extractor. I'll just say, "That's fine." Next, it'll generate an image for our GPT. And again, I'll just accept that. But again, you can ask for it to refine the image or redo it if you like. So now it's asking me if I want to give this GPT a test run, but in this case, I do want to refine the assistant a bit. I should probably specify what kind of images we'll primarily be using. Maybe I wanted to explain to the user if it has problems. For example, if it has difficulty extracting text from a low resolution image or images of complex backgrounds, it should let the user know. So let's tell it, "This assistant should work for photos, screenshots, handwritten notes, or any other image where text is discernible. Alert the user if there are issues with the image that make it difficult to extract the text and offer suggestions on how to improve the results." So we will again take that information and refine our GPT. And maybe lastly, I'll just add, "Keep explanations brief, but offer to provide detailed guidance if requested by the user."
>
> **[2:04](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/extract-text-from-images?u=76281980&t=124)** All right, now before we test it, let's go over to the Configure area again. And here we can see the details of what we created. We can again change the name or description here if we want. And always be sure to read through the instructions and make any changes or refinements that you think might be necessary. If you're not sure what to write in here, you can always go back to the Create tab and make your changes conversationally instead. Again, we can edit, add, or delete conversation starters. Maybe I'll just leave two to keep things simple. And we don't need to upload any files that the GPT needs to know about ahead of time in this case. I probably also won't need web searching, Canvas, or [DALL-E](../../Skills/Software%20Development/DALL-E.md) image generation. I'll just leave them checked because we don't always have to uncheck these things if we don't need them. But let's come over here to the Preview area and try it out. I'll click the + button to upload a file I have on my desktop. So you can see this is a screenshot of a hotel room. We have the text over here on the left. You can see it's formatted in different sizes. We have some bold text, some metallic text, and so on. Let's see how [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) does with this. With it selected, I'll click Open and we'll send that. And I don't even need to type in a prompt because this is a custom GPT where I've already created instructions on what I wanted to do. You can see it successfully pulled the text out of the image without any line breaks, making it very easy to copy and then paste into another application. And ChatGPT is actually very good at discerning text.
>
> **[3:38](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/extract-text-from-images?u=76281980&t=218)** As long as you have a decently clear image, it should be able to do a pretty good job with scanned, photographed, or handwritten text. All right, so I'll go ahead and click Create and save this GPT for myself. And we can view the GPT. So if you ever find yourself in situations where you need to convert images of text into actual text you can edit or copy and paste, you'll probably get a lot of good use out of a text extraction GPT.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (2), [DALL-E](../../Skills/Software%20Development/DALL-E.md) (1)
> **Env Vars:** gpt (11), dall (1)
> **CLI Commands:** make (4), find (1)
> **Definitions:** is a  (2)
> **Cross-References:** go back to (1)
> **Analogies:** for example (1)
> **Prerequisites:** configure (1)
> **Speakers:** - [instructor] (1)

#### [Generate images for social media posts](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/generate-images-for-social-media-posts?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/generate-images-for-social-media-posts?u=76281980&t=0)** - [Instructor] With DALL E built into [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md), you can create [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) to generate images around requirements specific to your needs. Now, of course, you can use ChatGPT to generate images at any time without the need for creating a custom GPT, but by creating a custom GPT, you can create and save specific instructions on how the images should look or be generated. For example, maybe your organization uses a particular palette of colors in your communications, so you could instruct a GPT to always start from that color palette. For this example, let's say I frequently post instructional articles to [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) and I want to come up with some images to accompany my posts. So let's go to Explore GPTs and click Create. We'll go to the Create tab, and again, it's asking us what we'd like to make. So I'll say an assistant to generate images accompanying articles I write and post to LinkedIn.
>
> **[1:01](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/generate-images-for-social-media-posts?u=76281980&t=61)** Again, it's suggesting a name for this GPT. You're free to accept it or you can always come up with your own name. Maybe I'll just say to call it LinkedIn Article Images.
>
> **[1:17](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/generate-images-for-social-media-posts?u=76281980&t=77)** And as usual, it will now generate a profile photo for this GPT. I'll just say it looks good to me. And now it's going to ask me questions to help refine what this GPT does. Here's asking what kind of image styles or themes do you want to focus on or avoid. In this case, I'll say this assistant is for generating images to accompany articles that cover a wide range of topics, but often around the subjects of education and [Lifelong Learning](../../Skills/Artificial%20Intelligence%20(AI)/Lifelong%20Learning.md). It updates the GPT with this information. Next is asking how do you want it to talk to you, friendly and casual, professional and efficient, or something else. I'll say keep communications conversational and concise, but offer detailed explanations if asked by the user.
>
> **[2:20](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/generate-images-for-social-media-posts?u=76281980&t=140)** And as I've mentioned before, you don't have to answer all the questions it asks you here. It will help refine your GPT if you do, but if you have a sense of what you're going for, you can just start typing those instructions. In this case, I want to provide some detailed instructions on how I want the images it generates to look. Now, when it comes to the style of the image, that's entirely up to you. If I'm trying to establish a brand, I may want to have it stick to a certain look like asking it to generate images in earth tones or in a hand-drawn style. Or I may want to switch it up each time. So maybe in this case, I want a fairly cohesive look between all the images it generates for me. So I'll come down here and write, generated images should be relevant to the subject matter of the article. Images should be in a hand-drawn style, but the colors shouldn't be too vibrant. When creating representations of people embrace inclusivity and diversity. Include a short explanation of what the image is and why it's a good accompanying image for the article. Now obviously these are just some examples of instructions you can provide. You can of course write whatever parameters you want for your own images. Again, we can go to the Configure tab to see the instructions. And again, we can make changes here as necessary, but we'll just close that and I think we're ready to test this out. I have the text of an article I wrote here in Text Edit, and this is just in plain text and it's called Six Tips to Learn Any Software. So we'll just select all of that. I'll copy it and I'll come back and paste it in the preview area here in my GPT.
>
> **[4:03](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/generate-images-for-social-media-posts?u=76281980&t=243)** And notice I didn't even have to write a prompt because this is a custom GPT, it just goes to work doing what it's been designed to do. In this case, it's offering me a detailed suggestion for an image that might suit this article. It's suggesting a hand-drawn style illustration of a group of listeners sitting around a laptop. And as I instructed it to, it includes information on why this image will fit the article. So I'll say, generate that image.
>
> **[4:40](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/generate-images-for-social-media-posts?u=76281980&t=280)** And there it is. And of course, you're free to request changes or alternates. I could say something like, give me another option with fewer people in the image.
>
> **[5:00](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/generate-images-for-social-media-posts?u=76281980&t=300)** And there's the alternate. Now it's worth pointing out that we're kind of in a transition point with image generation and ChatGPT as I record this video you're watching. You can see here that it's let me know that this was made with the old version of image generation and that new images are coming soon. And this is referring to the new and much more improved image generation capabilities of ChatGPT that are coming soon, which does a much better job with things, especially text. Notice we do have some gibberish text here like recuing right here. And you might have this new image generator available to you by the time you're watching this video. But in this case, I'm capturing things before it's available in custom GPTs. Still, it did a pretty decent job and I might just have to tweak some things in an image editing program sometimes. And remember, you can always go back to your GPT to make revisions. For example, maybe I end up primarily using this assistant to generate banner images for my LinkedIn articles, which are ideally formatted at a 1200 by 627 pixel dimension. So I can come back here to create and add that instruction.
>
> **[6:13](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/generate-images-for-social-media-posts?u=76281980&t=373)** And now it's updated the GPT again for me. So there's my social image generator for LinkedIn articles.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (5), [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (4), [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) (2), [Lifelong Learning](../../Skills/Artificial%20Intelligence%20(AI)/Lifelong%20Learning.md) (1)
> **Env Vars:** gpt (12), dall (1)
> **CLI Commands:** make (3)
> **UI Navigation:** go to (3)
> **Analogies:** for example (2)
> **Cross-References:** go back to (1)
> **Definitions:** is a  (1)
> **Prerequisites:** configure (1)

#### [Career coach](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/career-coach?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/career-coach?u=76281980&t=0)** - [Instructor] So far we've been building [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) to take advantage of the ability to work with content that you provide, like images, PDFs, and articles. But of course, [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) also has its own immense knowledge base and the entire web at its disposal to help you with your projects, tasks and goals. You're not required to bring your own content to build GPTs. You can build an innumerable amount of GPTs to help you with advice, resources, guidance, and so on. Now, we've also seen that you can use plain conversational language to create your GPTs, like asking it to generate images for social media posts or to analyze the contents of documents. But you may not always know what instructions to give it or where there might be gaps in those instructions. So for example, let's build a GPT to help us with career guidance and let's see how the GPT builder can help us refine it into a useful and thorough tool. So I'll come over to Explore GPTs, we'll click create, we'll go to the create tab. All right, so I'm not a career coach myself, so how do I figure out how to write instructions to build this GPT? Well, let's start answering with the first question here of what would you like to make? So ask yourself, what do you want from this GPT? In this case, let's start with a GPT that acts as a career coach that I can check in with on a regular basis to see if I'm meeting my goals and potential in my job, offer guidance and encouragement.
>
> **[1:35](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/career-coach?u=76281980&t=95)** It's offering the name Momentum Coach. Again, we can name it whatever we like. I'll just say keep it and it will generate an image for this GPT. And again, I'll just say keep the image. Now the GPT builder is saying that it's ready for me to try my first check-in, but of course I do want to refine this more. Maybe I want to tell it that my goal is to move from an independent contributor into a management role. So I'll update the GPT with that information. I also want to tell it to avoid making assumptions about my career goals, avoid legal and financial advice unless asked and keep the tone professional, friendly, and encouraging.
>
> **[2:40](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/career-coach?u=76281980&t=160)** So again, the GPT builder is at the point where it thinks it is ready for testing, but to me it seems like it needs more refinement. But again, I'm not a career coach, so I've kind of reached the limit of what instructions I can think of to provide it. Now the great thing here is you can just ask it to tell you what to tell it. So I can say, what are some other questions I can answer to help refine what this assistant does?
>
> **[3:10](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/career-coach?u=76281980&t=190)** And it's now provided this detailed list of some ways I can further refine this GPT and I hadn't thought of several of these. So I can come up with some more instructions from this list or even ask it to expand on one of the items. For example number four here, are there any skills, behaviors, or experiences you're working to build right now? So I might ask it, what instructions can I provide to have the GPT check in on my personal development goal of improving my public speaking skills?
>
> **[3:45](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/career-coach?u=76281980&t=225)** And it gives me these lists of instructions I can add and even gives me a sample prompt. One of my current personal development goals is to improve my public speaking. Each week, ask me how I practiced, what I learned, and what I'll try next. Only offer exercises or tips if I ask for them. So if I want, I can just copy that right out of here, paste it in. And maybe I want to add to this when providing speaking advice based guidance on the methods taught by Dale Carnegie. So the basic idea is if you're not sure how to further refine or improve your GPT, just ask it. I could continue further refining it now, but let's leave it as is and let's create this. I'll save this for myself and we'll view the GPT.
>
> **[4:40](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/career-coach?u=76281980&t=280)** And maybe I'll just start with one of the conversation starters here. Like how do I know if I'm growing in my career.
>
> **[4:53](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/career-coach?u=76281980&t=293)** And it is pulling this information from its knowledge base. Again, we didn't provide any documents or other information for it to work from. So I can read what's provided here, I can continue the conversation or jump to a different topic, like what steps should I take for a career transition?
>
> **[5:17](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/career-coach?u=76281980&t=317)** I notice it already knows that I'm trying to transition into a management role, so it jumps right in.
>
> **[5:27](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/career-coach?u=76281980&t=327)** And here's a list of the advice it's giving me. So I can start having a career conversation from here and as long as I keep this conversation in my sidebar, I can continue the conversation over the coming weeks as necessary. So there's an example of a powerful and useful GPT you can build without providing any of your own materials or content.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Custom GPTs](../../Skills/Artificial%20Intelligence%20(AI)/Custom%20GPTs.md) (1), [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (1)
> **Env Vars:** gpt (14)
> **Analogies:** for example (2)
> **CLI Commands:** make (1)
> **Code Identifiers:** chatgpt (1)
> **UI Navigation:** go to (1)
> **Prerequisites:** required to (1)
> **Speakers:** - [instructor] (1)

#### [GPTs for feedback](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/gpts-for-feedback?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/gpts-for-feedback?u=76281980&t=0)** - [Instructor] Another helpful type of GPT you can create is an assistant that offers constructive feedback for your ideas, designs, business plans, and so on. You can tell the GPT to base its feedback on the latest trends in your industry, concepts covered in books by authors you admire, or by thought leaders from any time in history. It's a great way to get input or another set of, in this case, virtual eyes or ears, on your ideas. So for this example, let's build a GPT to provide feedback on logo designs. I'll go to explore GPTs, create, and we'll say, "I'd like to make a GPT that can provide feedback and constructive criticism on logo designs, and also offer to create alternative designs."
>
> **[0:52](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/gpts-for-feedback?u=76281980&t=52)** I'll say keep that name.
>
> **[1:02](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/gpts-for-feedback?u=76281980&t=62)** And sure, we'll keep that image. And now as usual, it's going to ask us questions to refine the GPT. It's asking what should this GPT emphasize or avoid when giving logo feedback or creating alternatives. And again, you can answer the questions as they're provided to you, or if you already kind of know what you want, you can just type it into the prompt field. I'll say, "The GPT should provide feedback on technical aspects of logo design, including color theory and [Typography](../../Skills/Data%20Science/Typography.md). It should also consider whether the logo will be effective across multiple platforms and media, such as social media, print media, and video. And it should offer to provide alternate designs of logos as well." I'll add, "keep it conversational, but technical jargon is fine when necessary."
>
> **[2:00](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/gpts-for-feedback?u=76281980&t=120)** And now that's been updated now for this assistant, the GPT will pull from the vast amount of design knowledge that Chat GPT has been trained on, but we can be a little more deliberate with our instructions. if I want to make sure the feedback is from a contemporary and informed place, I'll write something like, "offer critiques and suggestions that are both contemporary and informed. Reference current design trends, utilize insights from design blogs, social media, and recent publications. And be aware of advancements in design tools and software."
>
> **[2:36](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/gpts-for-feedback?u=76281980&t=156)** All right, now that it's been updated, let's go to the configure tab. And again, we can check out the name, description, and instructions. But here I'm going to scroll all the way down under capabilities, and we must definitely want to make sure that web Search and [DALL-E](../../Skills/Software%20Development/DALL-E.md) are enabled so the GPT can pull from the latest information as well as generate alternative logos for us. All right, let's try this out. I've got a logo on my desktop, so let's see what our GPT thinks about it. I'll click upload from computer. There's my logo as you can see there. And again, without any prompts, I'm just going to upload the image. And because this is a custom GPT with a set of instructions, it already knows what to do and it's offering me a breakdown of what works well and where there's room for refinement. And you can see it's quite thorough here. It's giving me a list of its strengths and here are some suggestions for improvement. I can tell that there's a wing design in there, there's a star at the center. And it gives me some other optional iterations that I might want to explore. Now I can ask it questions, maybe something like, "How is it in terms of [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md)?" And it gives me its assessment telling me things like the fine lines of the spokes may become invisible
>
> **[4:13](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/gpts-for-feedback?u=76281980&t=253)** or clutter when the logo is shrunk. At smaller scales the feathered wings might blur or appear as indistinct shapes and so on. And maybe I want to utilize its ability to generate an alternative for me. I'll say, "Generate an alternative logo for me that meets scalability requirements."
>
> **[4:46](https://www.linkedin.com/learning/automating-your-work-with-custom-gpts-no-code-required-2025/gpts-for-feedback?u=76281980&t=286)** And there it is. Now, as I mentioned before, we're kind of in a transition period with image generation in Chat GPT. You can see that it's made with the old version of image generation. And DALL-E doesn't do great with text creation yet. So you can see we kind of have some weird spacing here, but text and image generation will be improving very soon. And by the time you're watching this, you may be using the new image generator in Chat GPT. But in almost all cases, we wouldn't want to grab and use the logos that generates on their own, but instead we could use them as the basis or inspiration for a new design. So I'm pretty happy with this. We'll click create. Save this for myself, bearing in mind that we can share this with anyone who we want to share the link with. Or if we feel like this GPT could be useful to other people, you can upload it to the GPT Store. In this case, we'll just save it for Only Me. And there's our new custom Logo Critique Studio GPT. And again, this is just one example of the type of GPT you can create that can provide feedback and constructive criticism. And I'm sure you can come up with plenty of others that would come in handy for your own work and projects. Anytime you need an honest critique of your work.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [DALL-E](../../Skills/Software%20Development/DALL-E.md) (2), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (2), [Typography](../../Skills/Data%20Science/Typography.md) (1)
> **Env Vars:** gpt (18), dall (2)
> **CLI Commands:** make (3)
> **UI Navigation:** go to (2)
> **Definitions:** is an  (1), is a  (1)
> **Analogies:** such as (1)
> **Warnings:** be aware (1)
> **Prerequisites:** configure (1)


## Instructor

- [Garrick Chow](../../Instructors/Artificial%20Intelligence%20(AI)/Garrick%20Chow.md)

## Path Context

### In [Applying Generative AI as a Business Professional](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Applying%20Generative%20AI%20as%20a%20Business%20Professional.md)
← [How to Boost Your Productivity with AI Tools (2023)](How%20to%20Boost%20Your%20Productivity%20with%20AI%20Tools%20(2023).md) | **3 of 6** | [Amplify Your Communication Skills with Generative AI](Amplify%20Your%20Communication%20Skills%20with%20Generative%20AI.md) →

## Appears In

- [Applying Generative AI as a Business Professional](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Applying%20Generative%20AI%20as%20a%20Business%20Professional.md)

---

[↑ Back to top](#)