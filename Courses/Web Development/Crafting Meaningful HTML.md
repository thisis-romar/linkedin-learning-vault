---
type: course
cssclasses:
  - lle-course
  - lle-level-intermediate
slug: crafting-meaningful-html
url: "https://www.linkedin.com/learning/crafting-meaningful-html"
duration_minutes: 103
duration: 1h 43m
level: Intermediate
updated: 2/1/2024
learners: 23509
skills:
  - HTML
exercise_files: true
thumbnail: "https://media.licdn.com/dms/image/v2/C4D0DAQGGGPRrXtqcCQ/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1578939393521?e=2147483647&amp;v=beta&amp;t=cKv6r7SvAbH7XCeHa-0NIV_x3LE-4jZPIkFv36npceU"
linkedin_topic: Web Development
learning_paths:
  - '[Advance Your Skills in HTML](../../Paths/Web%20Development/Learning%20Paths/Advance%20Your%20Skills%20in%20HTML.md)'
prev_courses:
  - '[HTML Essential Training](HTML%20Essential%20Training.md)'
next_courses:
  - '[HTML and CSS- Linking](HTML%20and%20CSS-%20Linking.md)'
path_nav: '[{"path":"Advance Your Skills in HTML","position":2,"total":11,"prev":"HTML Essential Training","next":"HTML and CSS- Linking"}]'
path_count: 1
tags:
  - course
  - topic/web-development
  - skill/html
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Web%20Development/Crafting%20Meaningful%20HTML.md)

![Crafting Meaningful HTML](https://media.licdn.com/dms/image/v2/C4D0DAQGGGPRrXtqcCQ/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1578939393521?e=2147483647&amp;v=beta&amp;t=cKv6r7SvAbH7XCeHa-0NIV_x3LE-4jZPIkFv36npceU)

# Crafting Meaningful HTML

> HTML is a powerful tool kit that gives your code superpowers, if you choose to use them. Thanks to the built-in behaviors in HTML, you can reduce the amount of explicit code you need. Structure your documents so that they work well as well as look good, and you can make your content available to more people and more programs. In this course, Jen Kramer shows you how to craft semantic, meaningful H

> [LinkedIn Learning](https://www.linkedin.com/learning/crafting-meaningful-html) | 1h 43m | Intermediate | 24K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (3 videos)
  - [Craft meaningful HTML](#craft-meaningful-html)
  - [Working with CodePen](#working-with-codepen)
  - [Working with Visual Studio Code](#working-with-visual-studio-code)
- [**1. Convert Content to Semantic HTML Markup**](#1-convert-content-to-semantic-html-markup) (7 videos)
  - [Explore content and add it to CodePen](#explore-content-and-add-it-to-codepen)
  - [Identify major elements of a page](#identify-major-elements-of-a-page)
  - [Identify headings and paragraphs](#identify-headings-and-paragraphs)
  - [Enhance an article with emphasis and links](#enhance-an-article-with-emphasis-and-links)
  - [Ordered, unordered, and definition lists](#ordered-unordered-and-definition-lists)
  - [Challenge: First pass at article markup](#challenge-first-pass-at-article-markup)
  - [Solution: First pass at article markup](#solution-first-pass-at-article-markup)
- [**2. Build the Rest of the Webpage**](#2-build-the-rest-of-the-webpage) (9 videos)
  - [Move your code from CodePen to Visual Studio Code (VS Code)](#move-your-code-from-codepen-to-visual-studio-code-vs-code)
  - [Understand the head code](#understand-the-head-code)
  - [Add semantic navigation](#add-semantic-navigation)
  - [Add images, figures, and figure captions](#add-images-figures-and-figure-captions)
  - [Add footers with address, time, and date](#add-footers-with-address-time-and-date)
  - [Add quotes, line breaks, and citations](#add-quotes-line-breaks-and-citations)
  - [When to use div and span elements](#when-to-use-div-and-span-elements)
  - [Challenge: Identify semantic problems](#challenge-identify-semantic-problems)
  - [Solution: Identify semantic problems](#solution-identify-semantic-problems)
- [**3. Additional Important Semantic Elements**](#3-additional-important-semantic-elements) (5 videos)
  - [Controlling breaks with <wbr> or &shy;](#controlling-breaks-with-wbr-or-shy)
  - [Displaying code with <code>, <samp>, and <kbd>](#displaying-code-with-code-samp-and-kbd)
  - [Providing scripting alternatives with <noscript>](#providing-scripting-alternatives-with-noscript)
  - [Providing details with <details> and <summary>](#providing-details-with-details-and-summary)
  - [Understanding the misunderstood <hr>](#understanding-the-misunderstood-hr)
- [**Conclusion**](#conclusion) (1 videos)
  - [Next steps](#next-steps)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Craft meaningful HTML](https://www.linkedin.com/learning/crafting-meaningful-html/craft-meaningful-html-23412209?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/craft-meaningful-html-23412209?u=76281980&t=0)** - Semantic [HTML](../../Skills/Web%20Development/HTML.md) means HTML with meaning behind its elements. It's the UX of HTML, and good semantics mean good accessible user experiences. With accessibility at the forefront of developers' minds and with lawsuits about inaccessible websites in the news, there's never been a better time to learn the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of HTML. Let me show you how to improve accessibility and [user experience](../../Skills/Web%20Development/User%20Experience%20(UX).md). I'm Jen Kramer, and for over 20 years, I've been teaching students that the Hypertext Markup Language is about identifying the types of content on a webpage, not about providing the scaffolding for hanging CSS classes and [JavaScript](../../Skills/Software%20Development/JavaScript.md) events. So if you're ready, let's get started crafting some meaningful HTML.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (5), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1), [User experience](../../Skills/Web%20Development/User%20Experience%20(UX).md) (1), [JavaScript](../../Skills/Software%20Development/JavaScript.md) (1)
> **Env Vars:** html (5), css (1)
> **Speakers:** - semantic (1)

#### [Working with CodePen](https://www.linkedin.com/learning/crafting-meaningful-html/working-with-codepen?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/working-with-codepen?u=76281980&t=0)** - [Instructor] In this course, we'll be working with a product called [CodePen](../../Glossary/Tool/CodePen.md). CodePen is something of an industry standard at this point, it is a way that you can work with [HTML](../../Skills/Web%20Development/HTML.md), CSS, and [JavaScript](../../Skills/Software%20Development/JavaScript.md) online and where everyone can see your work. So I have some of the examples that we'll be using in this course available here through the CodePen editor. As you watch each of the videos, you'll see a website address, a URL come up on your screen. All you'll need to do is put that into your browser bar and that will take you to whatever it is that I happen to be talking about at that particular moment. Now, if you want you can go on ahead and just start typing in here. Hooray, I am editing this page. Which is grand, but if you want to actually save this work, what I would recommend that you do is hit the Fork button up here on the top. Forking is a term that indicates we're going to make a copy of this and then we're going to do something with it on our own. So if you just click the Fork button it's going to give you the option of signing in. Feel free to enter your username or email address and your password, you can also reset your password or you have the option of signing up for CodePen. Again, this would allow you to save your work if you want to do that. If you're not interested in signing up for the service it's totally fine, you can just edit here, you just won't be able to save your work as you go.
>
> **[1:34](https://www.linkedin.com/learning/crafting-meaningful-html/working-with-codepen?u=76281980&t=94)** Either way it works perfectly fine.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [CodePen](../../Glossary/Tool/CodePen.md) (4), [HTML](../../Skills/Web%20Development/HTML.md) (1), [JavaScript](../../Skills/Software%20Development/JavaScript.md) (1)
> **Env Vars:** html (1), css (1), url (1)
> **Definitions:** is a  (2)
> **CLI Commands:** make (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)

#### [Working with Visual Studio Code](https://www.linkedin.com/learning/crafting-meaningful-html/working-with-vs-code?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/working-with-vs-code?u=76281980&t=0)** - [Instructor] While this course starts in [CodePen](../../Glossary/Tool/CodePen.md), we will be moving into Visual Studio Code, also called VS Code. This is one of approximately one bajillion different editors that are out there and available for editing [HTML](../../Skills/Web%20Development/HTML.md) and CSS. CodePen is a really great product, but unfortunately, it doesn't allow us to see into the head of our document and we are going to need to take a look at the head of our document in order to completely understand all of the ramifications of semantics that we'll be looking at in this course. So once we work through some examples with CodePen, we're going to move that code here over to Visual Studio Code. If you want to use a different editor it's totally fine with me, whatever you're comfortable with is fine, but if you like to follow along with exactly what I use, this is the product that I'm using. So this is at code.[visualstudio.com](https://visualstudio.com), this is a [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) product, it's something of an industry standard, and we're going to start right here on the home page, there's a big button. I am using a Mac and so this says download for Mac, if you are using a PC, it's going to say download for [Windows](../../Glossary/Service/Windows.md). So I'm going to go ahead and click the download button, it's going to go ahead and download this program for me and then I'm going to go ahead and install it on my computer and you should go ahead and do the same thing. Once you've gone ahead and installed Visual Studio Code, VS Code as it's also called, just go on ahead and open it up, you should see a screen that's very similar to this one, and if you've got that then you're totally in the right place.
>
> **[1:33](https://www.linkedin.com/learning/crafting-meaningful-html/working-with-vs-code?u=76281980&t=93)** When we start using VS Code, I will walk you through everything you'll need to do at that point in time, but for now, if you download VS Code, get it installed, and see this screen, you're in great shape and you're ready to start the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of the course.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [CodePen](../../Glossary/Tool/CodePen.md) (3), [HTML](../../Skills/Web%20Development/HTML.md) (1), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Windows](../../Glossary/Service/Windows.md) (1), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **Tools:** vs code (4), visual studio (3)
> **Env Vars:** html (1), css (1)
> **Definitions:** is a  (2)
> **Prerequisites:** install (1), you'll need (1)
> **URLs:** [visualstudio.com](https://visualstudio.com) (1)
> **Analogies:** similar to (1)
> **Speakers:** - [instructor] (1)


### 1. Convert Content to Semantic HTML Markup

[↑ Back to Table of Contents](#table-of-contents)

#### [Explore content and add it to CodePen](https://www.linkedin.com/learning/crafting-meaningful-html/explore-content-and-add-it-to-codepen?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/explore-content-and-add-it-to-codepen?u=76281980&t=0)** - [Instructor] Before you start building a website, the very first thing you should do is look at the text that you're going to be given. All of the content that makes up that website. Typically, you'll be given this as a [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) document and it will have certain items marked in bold or with headings and so forth. To keep this experiment as straightforward as possible, I have set up all the content that we're going to be using to work with in this particular course as plain text so you don't have to have Word. So, if you take a look inside of your Exercise Files folder, look inside of the folder called "01-01," you'll find a file here called "Dressing up a Salad.txt." And if you open that up, it will open up in your computer's text editor. And what I would encourage you to do is just go ahead and pause the video and do a quick read of this information so that you have a sense of what this page is all about. If you don't actually read your content, you have no idea how you should mark it up. So go on ahead and give this a read and think about how you might identify different parts of this text. What are headings, what are paragraphs, what might be a list, what seems like navigation, what might be a site name. That type of thing. You don't have to know the tags, just sort of think about the functionality. Go on ahead and do that now. Okay, so hopefully you've identified a few elements in this document that stand out to you. You might see, as I said, headings or lists and paragraphs and that kind of thing
>
> **[1:34](https://www.linkedin.com/learning/crafting-meaningful-html/explore-content-and-add-it-to-codepen?u=76281980&t=94)** and we're going to mark all of those up. But the way we're going to do that is with CodePens. So what I'd like for you to do, is go on ahead and just copy everything you see here. Go ahead, highlight it all and then copy it on your computer. And then go ahead and open up a web browser. And you're going to go to [codepen.io](https://codepen.io). And if you're not logged in, you can log in. If you're not interested in saving your work, you don't have to log in. What you're going to do is over here in the upper left-hand corner where it says "Create a Pen," go on ahead and click on that and that's going to give you a pen. You can pull these things around. In this course, we're really going to spend all of our time up here in [HTML](../../Skills/Web%20Development/HTML.md), no time at all in [Java](../../Skills/Software%20Development/Java.md) Script, and almost no time in CSS. Go on ahead and paste in the text that you just copied from that text document, and that is our starting point for this course. You can go on ahead and hit Save after that. And [CodePen](../../Glossary/Tool/CodePen.md) will go ahead and save this into your account. You can give this a name as you wish. You can say this is "01-01: "Starting with CodePen" or anything else you want to call it that might help you find this later on and from this point forward we can start thinking about how to mark up our document.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [CodePen](../../Glossary/Tool/CodePen.md) (3), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (2), [HTML](../../Skills/Web%20Development/HTML.md) (1), [Java](../../Skills/Software%20Development/Java.md) (1)
> **CLI Commands:** find (2)
> **Env Vars:** html (1), css (1)
> **UI Navigation:** go to (1), click on (1)
> **File Paths:** salad.txt (1)
> **URLs:** [codepen.io](https://codepen.io) (1)
> **Exercise Files:** exercise files (1)
> **Prerequisites:** set up (1)

#### [Identify major elements of a page](https://www.linkedin.com/learning/crafting-meaningful-html/identify-major-elements-of-a-page?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/identify-major-elements-of-a-page?u=76281980&t=0)** - Now that we have our text here available to us in [CodePen](../../Glossary/Tool/CodePen.md), the first thing I want to do is set just a few critical tags that are important to understand this document overall. And the types of tag that usually we encounter for this type of thing are things like a header, maybe a section, maybe an article and maybe an aside. And I'll tell you about all of those tags as we go through this information. So, first of all, as you read this particular article hopefully you have realized that we have here a couple of things going on. First of all, we have this article called, Dressing up a Salad. So this is all about dressing up a salad, and it's about salad dressing and things to think about along the way. So there's all kinds of stuff going on here in the text. And, just before Dressing up a Salad, we have a little bit of introductory information here talking about our blog. And then before that looks like maybe a site name, the Two Trees Olive Oil. So, what I'm going to do here in order to get this started is I'm going to set a few of these things that'll help us identify what's going on here. For our site name, Two Trees Olive Oil. This typically goes in a tag called the header tag, and that's because this is the top of the web page. It always starts with header and it's going to end with slash header. This is our site name that's available here, and usually this is going to set by itself right? If you think about a fully styled website, maybe it's a logo or in some way it's really going to be branded so that you know that this is the name of the website.
>
> **[1:34](https://www.linkedin.com/learning/crafting-meaningful-html/identify-major-elements-of-a-page?u=76281980&t=94)** So, there's that. The next thing we can take a look at is the article itself. So Dressing up a Salad right here, clearly this is an article, and there is a tag called the article tag that goes with that. So we're going to stick in that Dressing up a Salad, that title along with all of the text that goes with it. That is all going to be part of this, and it looks like this articles going to end here after this, "trick to making a brilliant salad dressing," blah blah, "abundance of healthy foods and flavors." That looks like pretty much the end of the article right there. And so, I'm going to go ahead and end this article, but by ending that article there we have some other information that goes here. So, here's information about the author who wrote this article. Definitely it's related to the article, but it's really not part of it. It's sort of its own little piece of content here that needs to be kept with the article, but it can go at the bottom, it can go at the top sort of depends. So, there's that. There's also this little bit of text up here at the very top where we talk about our blog. All of this I'm going to wrap in a thing called a section. In other words, we're indicating that this information is all related. We have a section of information that's all about the blog. We have an article in here that's part of the blog. We might have several articles that'll be inside this section, and then this information here, definitely part of this as well. And then we're going to go ahead and close this section
>
> **[3:07](https://www.linkedin.com/learning/crafting-meaningful-html/identify-major-elements-of-a-page?u=76281980&t=187)** right here at the bottom. All right, and then this very last part down here at the bottom. This looks like we have some categories and then we have some words after it, beauty, environment, events, and health and so forth. These are probably categories of blog posts for this website. And so, this is in all likelihood, what's called an aside. In other words, this is information that supports the web page, but if it were to disappear we wouldn't lose our fundamental understanding of this web page. This is still helpful information. It's really great that it's there, but if it went away it would not be a monumental tragedy. So, that is how I would start to think about the design of this web page.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [CodePen](../../Glossary/Tool/CodePen.md) (1)
> **Definitions:** in other words (2), is an  (1), is a  (1)
> **Speakers:** - now (1)

#### [Identify headings and paragraphs](https://www.linkedin.com/learning/crafting-meaningful-html/identify-headings-and-paragraphs?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/identify-headings-and-paragraphs?u=76281980&t=0)** - [Instructor] Now that we have the major segments of the page in place, let's add some more elements inside of our article and our aside, and our section. The headings are going to indicate a hierarchy on the website, rather like an outline. H1, or heading one, is generally the name of the website and there's usually only one h1 on a page. After that, the other headings are usually numbered from two to six, with two being the most important and six being the least important. And, of course, we also have paragraphs and they're just that, they're just paragraphs of information. So, typically, there's only one h1 on the website, after that we're going to use our headings from h2, three, four, five, and six, depending on how many levels deep we have our content and one of the very most key things to think about here is that this is where you're going to actually start getting something of a visual here on this code pen. People often use the headings to size their text. And that is a big no no. You can always change the size of the text later with CSS, here we're very concerned about the meaning that we're communicating in this document. So let's go ahead and drop in some of these headings and the paragraphs. I'll start here at the top on line two with Two Trees Olive Oil. This is the name of the website, so we're going to give it an h1. It is the most important thing on the page, the name of the website And, then here, we have some additional information.
>
> **[1:36](https://www.linkedin.com/learning/crafting-meaningful-html/identify-headings-and-paragraphs?u=76281980&t=96)** We have Our Blog. You never want to skip a heading level as you put these in your document. So this is going to be an h2, and so there's that information about our blog. And, then after that, we have Our blog is the place for the latest news and information, well that is a paragraph right? So we'll go ahead and drop in a paragraph there. Okay, then after that, we have our article, which starts next right after that and our article has a title. And it will also get an h2, it's at the same level as that introductory text there in the section about our blog. That may be one way of doing this, the other way of doing it, is you could argue that this is an h3 because this is secondarily important to the blog, where the words Our Blog is going to be in charge of that whole section, we're going to have a series of articles, each of those will have an h3, so it just depends on what you want to convey semantically once again. So we'll continue through our document, we have paragraphs of information here. We then have Make your own salad dressing. Chances are, this is one size smaller, or one size lower than what you had previously there with Dressing up a Salad, so this is probably an h4. K, and then we're going to have a few more paragraphs. And the paragraph tag of course is just the letter p.
>
> **[3:10](https://www.linkedin.com/learning/crafting-meaningful-html/identify-headings-and-paragraphs?u=76281980&t=190)** You can open it and then you can close it. Then we have a section here called Homemade salad dressing is good for your health. Well that's probably about the same level as Make your own salad dressing, so this will also be an h4. And then we have some more paragraphs. We have a basic combination here, and a closing paragraph once again. Then we have Make it to your taste. Make it to your taste is probably, once again, an h4. K, then we've got some additional paragraphs going on here. And an additional paragraph here. And now, inside of this section here called Make it to your taste, we have a little introductory paragraph, and then we're going to talk about a bunch of different things. We're going to talk about Acids, Vinegars, Fruit juices, and some Sweeteners. And, these may not necessarily be at the same level as Make it to your tastes, here we are describing a whole bunch of different types of ingredients that we might have here. So, chances are Acids is a sub section of Make it to your taste, so here we're going to make this an h5.
>
> **[4:40](https://www.linkedin.com/learning/crafting-meaningful-html/identify-headings-and-paragraphs?u=76281980&t=280)** Sweeteners here, we're going to make that an h5. And I am skipping over the Vinegars and the Fruit juices for the moment, but we should probably put in a paragraph here for this paragraph that starts The two most common acids. Make sure we mark that up. Then under Sweeteners, we have this paragraph talking about sugar. Here under Spice, that's probably also an h5,
>
> **[5:17](https://www.linkedin.com/learning/crafting-meaningful-html/identify-headings-and-paragraphs?u=76281980&t=317)** and then we have another paragraph. And another paragraph, something of a closing paragraph there. And then that's the end of that article. So here we are, back here to the discussion of the particular author. I'm going to go ahead and add some text on top of this and I'm going to set it to be h3 because that's going to be at the same level as the article title up here on the top. So this is going to be About the Author. And then, the information here about our author is a paragraph. And then that would be the end of our section. As for the aside, this is really a list of various kinds of categories, and we have the Categories here itself. The Categories probably deserves a heading and it's probably an h2 because this is at the same level as the Blog area. So we have a section with an h2, we have an aside with the h2. Inside of the section, we have articles with an h3. So this is how we are showing the structure here of this document using headings and their various levels and using paragraphs. Now I know a lot of you are very curious about what this page is looking like and you can take a look at it over here on the side.
>
> **[6:51](https://www.linkedin.com/learning/crafting-meaningful-html/identify-headings-and-paragraphs?u=76281980&t=411)** You probably won't be really happy with the way it looks. Remember that again, this course is focusing very much on making sure that we craft [HTML](../../Skills/Web%20Development/HTML.md) that's meaningful. It does not cover the CSS portion of this to make this look beautiful. So, we are not going to spend a whole lot of time looking at this page. You can do anything with CSS to make it look how you want.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (1)
> **CLI Commands:** make (12)
> **Definitions:** is a  (4), is an  (1)
> **Env Vars:** css (3), html (1)
> **Speakers:** - [instructor] (1)

#### [Enhance an article with emphasis and links](https://www.linkedin.com/learning/crafting-meaningful-html/enhance-an-article-with-emphasis-and-links?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/enhance-an-article-with-emphasis-and-links?u=76281980&t=0)** - [Instructor] The next tags I'd like to take a look at include the strong tag, the M tag, and the A tag, which is for links. So first of all, let's talk about strong and M, and these two tags you may be familiar with already. They are two of the most abused tags in all of [HTML](../../Skills/Web%20Development/HTML.md). Typically, people use the strong tag for making things bold and the M tag for making things emphasized, but that's not how they're supposed to be used at all. So the strong tag is supposed to draw attention to these particular words, as they are super important and we must pay attention to them. See how I did that? Whereas the M tag is a voice stress, like, we refused to eat boring salad! So remember that strong and M are successors to things like the B and the I tags. The letter B for bold was a tag that made things bold back in the day, but it's not used for that purpose anymore. Likewise, don't use the M tag to make those things italic. Don't use I to make things italic, that has a different meaning also. If you want to make things bold or italic, you should be using CSS. So here in our text, we have some places where we'd like to emphasize some of the things that are being said here. So first of all, down here on line 15. Sure, the grocery store is full of salad dressings, but often they're full of preservatives that impact
>
> **[1:35](https://www.linkedin.com/learning/crafting-meaningful-html/enhance-an-article-with-emphasis-and-links?u=76281980&t=95)** the taste and nutritional value of the dressing. This is really important and I want to draw some attention to it, so I'm going to use the strong tag to do that. So I'm going to start by putting that strong tag here, right before the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) often, and I'm going to end it here, just before the period. I'm emphasizing that grocery store salad dressings are full of preservatives that impact the taste and nutritional value of the dressing. And then, up here on line 11, as you'll see here, as you read along, however, at Two Trees, we refuse to eat boring, tasteless salads. You can imagine it being said that way. You would not read it as, however, at Two Trees, we refuse to eat boring, tasteless salads. That would be so incredibly boring and tasteless. So let's put in a little bit of emphasis. At Two Trees, we refuse to eat boring, tasteless salads. So that would be the M tag, because we are emphasizing, vocally, the word refuse. So that's how you might go about using the M tag correctly. It will make the text italic, that is sort of beside the point. You can absolutely go and change that in your CSS. And then, last of all, let's take a look at how we might go about putting in a link. So here we have, on line 23, some text that refers to a basic combination and our bite-sized Caprese salad appetizer using mini mozzarella balls and cherry tomatoes,
>
> **[3:11](https://www.linkedin.com/learning/crafting-meaningful-html/enhance-an-article-with-emphasis-and-links?u=76281980&t=191)** although there's no link that goes to that. So I've gone ahead and found a recipe for that. Let's go ahead and put in that link, and I'm going to start it here, just before the word bite-size. When you're using links, you want to have the words that appear in the link be the thing that is describing to the place that that link will take you. You don't want to make words like click here or read more become the clickable words. To learn more information, click here! That is a terrible way of doing things. It is very difficult to understand what it is that you'll see if you just look at the words click here, so have some descriptive words for that link. I'm going to put in an ahref. A is the tag for the link, href is the attribute that's going to allow us to go somewhere, and the URL is [https://www.allrecipies.com/recipe/212896/caprece-appetizer](https://www.allrecipies.com/recipe/212896/caprece-appetizer).
>
> **[4:28](https://www.linkedin.com/learning/crafting-meaningful-html/enhance-an-article-with-emphasis-and-links?u=76281980&t=268)** And then we can say target=_blank, indicating that this is going to open in a new window. Because this is not the website that we're developing right now, you probably want that to go elsewhere, and so this is the bite-sized Caprese salad appetizers, slash A, here we go. And that is going to go ahead and give you a link. Anytime you put in a link, I always recommend that you test it, so if you scroll on down here in the version of the site where you can see this, I'm just going to right-click and say open it in a new tab. And there is the appetizer that I was referring to, so there it is. So once again, think carefully about your placement of the strong tags, the M tags, make sure that you are either trying to draw very important attention to something on the page you don't want people to miss, that's the strong tag. Maybe you are vocally emphasizing something in the text. We refuse to eat bottled salad dressing! That would be the M tag. And then, for your links, make sure that the words in between the starting and ending link tag are meaningful and describe where you are going.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (3), [HTML](../../Skills/Web%20Development/HTML.md) (1)
> **CLI Commands:** make (7)
> **Env Vars:** css (2), html (1), url (1)
> **Definitions:** is a  (2), refers to (1)
> **URLs:** [https://www.allrecipies.com/recipe/212896/caprece-appetizer](https://www.allrecipies.com/recipe/212896/caprece-appetizer) (1)
> **UI Navigation:** right-click (1)
> **Analogies:** imagine (1)
> **Speakers:** - [instructor] (1)

#### [Ordered, unordered, and definition lists](https://www.linkedin.com/learning/crafting-meaningful-html/ordered-unordered-and-definition-lists?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/ordered-unordered-and-definition-lists?u=76281980&t=0)** - [Instructor] There are three types of lists that are used on websites, the ordered list, the unordered list and what's called either a definition or a description list. You might be familiar with ordered and unordered lists. Sometimes we call these number lists and bullet lists because of how they appear in the browser, but we don't want to pick the list-type by its appearance, we need to pick it by its function. Once again, you can apply CSS to make an unordered list have numbers or an ordered list have bullets. We need to think about the function of the list before we pick out what kind that we're going to code. I'm going to scroll all the way down here to the bottom where we have our aside, we have our various categories here and then this is just a list of, perhaps categories for our various types of blog posts. Clearly that's a list of things. And while marketing may tell you that this has to go in a certain order, the truth of the matter is, we don't have to visit the Beauty page first and then follow that by the Environment page and then follow that by the Events page. We can go in whatever order we want to go to explore those categories or skip some all together. Therefore, this is best marked-up as an unordered list. The way that we go about doing that, is we're going to start with ul and we're going to end with /ul at the bottom of all of these items. And then each of these items, themselves, indent them a little bit,
>
> **[1:36](https://www.linkedin.com/learning/crafting-meaningful-html/ordered-unordered-and-definition-lists?u=76281980&t=96)** they are going to have an li around them, li stands for list item. And I often do this in a lazy way, I sort of close all my tags first, just copying and pasting all the way on down my list and then I'm going to start all of my tags, put those in place. If you do it in the other order, then you'll wind up getting a whole bunch of indenting going on and a lot of confusion in the part of the web editor, so do your last one first. This is going to create for us, if you take a quick peek over at the appearance, this is that traditional bulleted list, as it's so called. Remember those bullets only come from the browser style sheet. The important part here is the semantic meaning of the list, the unordered list. If I change this instead to an ol, ol and [CodePen](../../Glossary/Tool/CodePen.md) will automatically change the last tag for you, this becomes a numbered list, so in other words we have a series of numbers in front of all of those things. However, as I had mentioned, it's better marked-up as an unordered list because we don't have to do these things in a certain order. Alright, now let's take a look at the definition or description list, and I'm going to look at this bit of text here on vinegars and fruit juices. If you think about these words here, I'm going to reformat this a little bit in the form of a list, we have vinegars and then we have certain kinds of vinegars. We have apple cider, rice and balsamic vinegars.
>
> **[3:10](https://www.linkedin.com/learning/crafting-meaningful-html/ordered-unordered-and-definition-lists?u=76281980&t=190)** And we have fruit juice and we have kinds of fruit juice, lemon, lime, orange and grapefruit. Those two things go together. Vinegar is sort of the definition, it's the term that we're talking about and apple cider, rice and balsamic are various kinds of that vinegar. The way we would go about coding this is as follows. This is going to start with the dl tag and it will end with the /dl tag, or course, dl, definition or descriptive list. After that, then the very first [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md), the one that will describe the things that come after, is a dt, as in a definition term, so /dt. And then each of these items winds up becoming a dd. Apple cider, /dd and then rice, dd, /dd and balsamic, dd, /dd.
>
> **[4:24](https://www.linkedin.com/learning/crafting-meaningful-html/ordered-unordered-and-definition-lists?u=76281980&t=264)** Okay? And I'm just going to drop the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of that sentence and then we're going to go to fruit juices. This is now back to the dt again, cause that's the term. And then we're going to have lemon, as a dd, lime as a dd, and orange as a dd, and grapefruit, and I'll drop the rest of that sentence as well. The key here is that for each dt, there needs to be at least one dd, you may have more than one but there needs to be at least one matching dd. And that will form the basis of your definition list. If you're wondering what that looks like, if you take a quick peek over here in the view, you'll see we have vinegars, along with the types listed underneath, fruit juices with the types listed underneath here. Again, that's the default display, you can absolutely do some incredibly cool styling with definition lists to really draw attention to these and make it very clear the relationship between the term and the various types of things described by that term. Definition lists may be something that are not in your normal repertoire
>
> **[5:57](https://www.linkedin.com/learning/crafting-meaningful-html/ordered-unordered-and-definition-lists?u=76281980&t=357)** but they're incredibly helpful, useful and deserve your time and attention to master that in your [HTML](../../Skills/Web%20Development/HTML.md) repertoire.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (2), [CodePen](../../Glossary/Tool/CodePen.md) (1), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1), [HTML](../../Skills/Web%20Development/HTML.md) (1)
> **Definitions:** stands for (1), in other words (1), is a  (1)
> **CLI Commands:** make (2)
> **Env Vars:** css (1), html (1)
> **UI Navigation:** go to (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: First pass at article markup](https://www.linkedin.com/learning/crafting-meaningful-html/challenge-first-pass-at-article-markup?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/challenge-first-pass-at-article-markup?u=76281980&t=0)** - [Instructor] Ready for a little challenge now that you've had some introduction to some of these [HTML](../../Skills/Web%20Development/HTML.md) tags? Let's see if you can apply them to a new document. So I have a starting [CodePen](../../Glossary/Tool/CodePen.md) available for you. What I would like for you to do first is to read the text. Always start by reading the text. Think about what the text is saying, how it functions on the website, what's the purpose of the page, what kinds of content are present, and you might start thinking about how you would mark it up. Then I would like you to go through and mark the text up to create a meaningful, semantic document. And you want to consider some of the tags that I've talked about like h1 and all of its related headings. Paragraph, strong, and em. Various kinds of links, and ordered, unordered, and definition lists are all things that you can think about. Now in this particular document I've done this a little bit differently for you. Rather than envisioning this as a full web page, I've got this set up as an individual document. In other words, there aren't actually any parts to this page in terms of this being an article, or a section, or having a header, or anything like that. This is just, basically it's an article. It has a title and it has some text inside of it. So what I'd like for you to do is to think about how you might go through and mark this up as an article. And I will go ahead and show you my solution in the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (1), [CodePen](../../Glossary/Tool/CodePen.md) (1)
> **Env Vars:** html (1)
> **Cross-References:** in the next (1)
> **Definitions:** in other words (1)
> **Prerequisites:** set up (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat chime) (1)

#### [Solution: First pass at article markup](https://www.linkedin.com/learning/crafting-meaningful-html/solution-first-pass-at-article-markup?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/solution-first-pass-at-article-markup?u=76281980&t=0)** - [Instructor] So, how'd you do with that particular challenge? In this particular case, once again, remember I said this was an article and that we didn't have to consider anything else. That we're just going to mark this up all by itself. So, in that particular case, we don't need to worry about a header. We don't need to worry about the article tag. We don't need to worry about the section. We're just going to start marking this up, really starting with an H1. The title for the whole document. And, so, that's why I chose the H1 here for Olive Oil as a Natural Moisturizer. And, then, as I read through this, listening to the little voice in my head, the little drama queen I got living in there, it said have you ever wondered about the benefits of olive oil? Sure it has amazing health benefits when eaten, so I went ahead and mark that up as emphasized. And then of course it's not just for cooking anymore. That's like really important because people may not be a little weirded out by reading this article and it's talking about olive oil but it's also talking about hair and hands, and feet, and so forth. So then I went through the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of the document here. Because I started with H1. My next level heading is an H2. I have a paragraph and then I had what seemed like a list of tips that I might consider. And so I went ahead and marked those up as lists. And like wise for the hands and feet section paragraph. And unordered lists.
>
> **[1:32](https://www.linkedin.com/learning/crafting-meaningful-html/solution-first-pass-at-article-markup?u=76281980&t=92)** And then finally in face here I decided to make use of a link. And I went ahead and added that. A suggested recipe. So I went ahead and looked up a recipe for an olive oil eye makeup remover. You might have found this article or maybe you found something else, Or maybe you just skipped right over that. So some differences you may have in your document that I have in mine, you may have decided to go ahead and put an article tag around this whole thing. There's certainly nothing wrong with that. You may have started with H2 as your heading, up here on the top. And followed that up with some H3's, for hair, for hands and feet, and for face. And that would be acceptable too, in that particular situation your assuming that the H1 is the name of the website and it comes sooner in that particular document, that somewhere else there's that single H1 that exists. That isn't always true, sometimes the name of the website is actually an image it's a logo. And so therefore you start off with an H1 somewhere on the webpage. Something has to be the most important thing with that H1. So something that I see a lot out there on websites these days. People just skip over H1 entirely. And they just start with a whole bunch of H2's. That works only if something else is identified, just the H1 on the page. It's very important for accessibility reasons not to skip over heading levels. So make sure you start with the right level. Make sure you fill in all of the sub-levels correctly, And that you count one, two, three, four, five, six.
>
> **[3:07](https://www.linkedin.com/learning/crafting-meaningful-html/solution-first-pass-at-article-markup?u=76281980&t=187)** Rather than skipping from one to three to six back to two. That is not the correct way to manage your headings.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **CLI Commands:** make (3)
> **Definitions:** is an  (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 2. Build the Rest of the Webpage

[↑ Back to Table of Contents](#table-of-contents)

#### [Move your code from CodePen to Visual Studio Code (VS Code)](https://www.linkedin.com/learning/crafting-meaningful-html/move-your-code-from-codepen-to-visual-studio-code-vs-code?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/move-your-code-from-codepen-to-visual-studio-code-vs-code?u=76281980&t=0)** - [Instructor] Now that you know a little bit of the basics of [HTML](../../Skills/Web%20Development/HTML.md) that go in the body portion of the webpage, I want to move everything on over to VSCode. And the reason why is it's going to give us access to the head of the document, there's some things we need to talk about there. We're also going to wind up having to drop in some images, and the free version of [CodePen](../../Glossary/Tool/CodePen.md) won't allow you to work with images here directly within Codepen. You have to do some other things in order to make that work. So let's go on ahead and move this HTML that we've written so far into VSCode. So the way to do that is you're going to start here with the Codepen for this particular chapter. And we'll just go on ahead and copy the HTML that we have. Just highlight everything, and then you can just go to edit, copy. Then what I'd like you to do is open up VSCode and you can just grab your Exercise Files folder. If you just grab it and just drop onto the VSCode screen, notice how I don't want it just to go on half the screen. I want it to go on the whole screen. And this is going to go ahead and load in my exercise files, and I've got access to all of my folders here. It just makes things a little easier as you work through stuff. You can close this welcome screen. So now what we're going to do is we're going to make a new document. If you go to File, New File, this will go ahead and open up a new window for you.
>
> **[1:35](https://www.linkedin.com/learning/crafting-meaningful-html/move-your-code-from-codepen-to-visual-studio-code-vs-code?u=76281980&t=95)** The first thing you need to do is save this. So we're going to File, Save. And I'm going to call this salad.html. I'm going to save it directly on my desktop, and that's going to be where I'm just going to keep this as a working file. Go ahead and say save. It's very important that you save this file first, even though there's nothing in it, for this next step to work. If you don't save the file first, this next step will not work. In this next step what you want to do is type in exclamation point. And as you'll see here this is an Emmet Abbreviation. Emmet is short pan methodology. It's baked into VSCode. Go ahead and type that exclamation point and hit the tab key. And this is going to go ahead and write in the basic format of an HTML document. In other words, it comes in with a whole bunch of stuff in the head of the document, and then we have the body. Now inside the body we can go ahead and say Edit Paste. That's all that code that we just brought over from Codepen, and you'll just paste it here into the document. Once you've got that in place, go on ahead and hit save, and we'll be ready to move on here into our next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (5), [CodePen](../../Glossary/Tool/CodePen.md) (4)
> **Env Vars:** html (4)
> **CLI Commands:** make (2)
> **UI Navigation:** go to (2)
> **Exercise Files:** exercise files (2)
> **Definitions:** is an  (1), in other words (1)
> **File Paths:** salad.html (1)
> **Cross-References:** next video (1)

#### [Understand the head code](https://www.linkedin.com/learning/crafting-meaningful-html/understand-the-head-code?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/understand-the-head-code?u=76281980&t=0)** - All right so we just put our content from [CodePen](../../Glossary/Tool/CodePen.md) into a brand new fresh [HTML](../../Skills/Web%20Development/HTML.md) document. And I said this was so that you can see what's going on in the head of the document. So I wanted to talk through now what actually goes in the head of the document. What are all these lines of code that we have here. So, first of all, in the very first line of code here in Line one. This is a doc type declaration. When you see a doc type that looks like this, this indicates that this document is written with HTML5. As you can tell from the number, there have been other versions of HTML. There's been an HTML 4, and an HTML 3, and so forth. An HTML 5 is pretty much what everybody is using these days. It's been out about 10 years now. But you may occasionally see a different a doc type at the top of the document. Make sure this goes here that tells the browser exactly how to render your code. The second line, line 2, is the start of our HTML document and so it starts here with HTML. And if you scroll all the way down the bottom of your document you'll that it closes down here on line 84. So that is the HTML tag, and inside of it there's an attribute for the language. The language here is English, and the standard international format of the two letter abbreviation, 'EN'. If you were writing this webpage in a different language, you should definitely change that to say 'FR' for French, or 'ES' for Spanish. That would be where you would make that change. So make sure the correct language
>
> **[1:32](https://www.linkedin.com/learning/crafting-meaningful-html/understand-the-head-code?u=76281980&t=92)** of the content is reflected there in the HTML line. We then have a bunch of lines here that go inside of the head of the document. The head of the document is basically there for machines. So that they can see exactly what goes on. With this particular document and how it should be rendered. The meta character set here is the default character coding for the web. So it's what codes the alphabet and the numbers. If you're using a different language, maybe you're using Russian or you're using Chinese for example. Something with a different alphabet you may want to change this character set. The next line, this meta name equals viewport and this content type. This has to do with responsive design, and it is responsible for rendering the correct page width. If you ever been one of those pages on a mobile phone. That is the desktop version of the site. That you actually see on your mobile phone and you can't read it and it teensy tiny. It's probably missing this particular tag. That's what it's there for. The next line here is a uniquely [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) line of code, and it's here because of course VS Code is a Microsoft product. This is telling Internet Explorer, which is a type of web browser, to render the page at the highest support available. There's some debate on whether this tag is needed, but it's a Microsoft product and that's why it's here. 'IE=edge' indicates that it should render at the highest support available you may see different content here. That would render it say a lower version of Internet Explorer. But at this point
>
> **[3:06](https://www.linkedin.com/learning/crafting-meaningful-html/understand-the-head-code?u=76281980&t=186)** 'IE =" which is probably what you want. And then finally, we have title tag here which is the HTML title of the document. This is really critical to search engines optimization. It's critical for what words are going to show up in the tab of your web browser that you're looking at. And so we want to be sure that we put in something meaningful here in this spot. So let's go on ahead and type something meaningful for the title tag. So I'm going to say something like 'Two Trees Olive Oil'. Maybe 'Blog'. Maybe 'Dressing up a Salad'. And there's a lot of thinking on this for [search engine optimization](../../Skills/Data%20Science/Search%20Engine%20Optimization%20(SEO).md). Some people will tell you that if this should actually go in the reverse order. Dressing up a salad block two trees olive oil. It depends on you're thinking about this particular problem you can experiment with the search engine optimization. This isn't an exhaustive list of types of tags that you might find in the head of the document. There are some other ones that are pretty common like links to styles sheets or links to favicons. Some other things, but this is what comes with VS Code out of the box. And that's what all those lines are and what they do.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (10), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (3), [Search engine optimization](../../Skills/Data%20Science/Search%20Engine%20Optimization%20(SEO).md) (2), [CodePen](../../Glossary/Tool/CodePen.md) (1)
> **Env Vars:** html (10), html5 (1)
> **CLI Commands:** make (3), find (1)
> **Definitions:** is a  (4)
> **Tools:** vs code (2)
> **UI Navigation:** in the tab (1)
> **Analogies:** for example (1)
> **Speakers:** - all (1)

#### [Add semantic navigation](https://www.linkedin.com/learning/crafting-meaningful-html/add-semantic-navigation?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/add-semantic-navigation?u=76281980&t=0)** - The next thing I'd like to add to my webpage is a navigation bar and if we think about a navigation bar, what exactly is it? It's just a list of links, right? They don't need to be in any particular order, we don't need to visit one thing first and one thing second, it's just a list of stuff. So, if we think about that, it's navigation which is a list of links, in no particular order, all of those things put together just described exactly what our mark ups should be. Inside of your exercise files folder you'll find this document, navigation.txt. These are going to be our navigation items for this page. I'm going to go ahead and copy those and I'm going to now add this to my document. Now, where this navigation should go, probably at the top of the webpage. It could go inside of our header but it doesn't have to. It could also go outside of our header as it's own thing, either way is just fine. You'll find developers code navigation bars both ways sometimes inside of the header tag, sometimes by itself outside of it. Either is fine and acceptable, you can decide what you want to do. I'll go ahead and put it outside of my header tag just to show you how that works. And so now we can go ahead and mark this up as an unordered list, and we'll link to a bunch of dummy pages. So I'm going to go ahead and indent this a little bit, and we'll start this an unordered list
>
> **[1:36](https://www.linkedin.com/learning/crafting-meaningful-html/add-semantic-navigation?u=76281980&t=96)** and of course that unordered list is going to close down here after all of our items. Then inside of this, each one of these, is going to get an li and then vs code likes to go on ahead and make a closing tag so you may have to move those. Then we'll go ahead and to those an a href= and we're not going to link to anything in particular. And I'm not going to add any sort of target to this because I want it to link within the same tab. People expect their navigation not to go offsite or go to other pages so we'll need just that much for a link. You would fill in this hashtag or pound sign here with some sort of path to another page on your website. And then we can go ahead and put this in for all of our other navigation items. Once again, my methodology is to put in the closing tags first makes things a little easier on the copy paste, and then we'll go on ahead and put the opening ones in. And I'm just copying and pasting those in place. So, there we go, an unordered list indent that a little bit there. This is now an unordered list, it happens to be a bunch of links. But this particular group of links is very, very special, it's the main navigation for our webpage. And so, there is a tag that helps us differentiate this from any other navigation we have on the website and that is our nav tag. n-a-v. So we are going to put our nav tag
>
> **[3:12](https://www.linkedin.com/learning/crafting-meaningful-html/add-semantic-navigation?u=76281980&t=192)** all the way around our list just like that. And we can indent everything a little bit further and there you go. So, the nav tag is particularly important because that is an indication of where the main navigation is for this webpage. Now it's possible we might have other navigation on this webpage. A place that you might think of immediately as we scroll on down the page is here at the end where we have our categories and we don't necessarily have these set up as links but we could certainly go on ahead and do that. If we did set these up as links, would we need to put a nav tag around these? The answer is probably not because this isn't major navigation for this website. This is a list of links but it is not the main way that people are navigating around this website. So, personally I would not put a nav tag around these. However I will go on ahead and mark these up as links. So we are going to go ahead and put in a /a and then I can just go on ahead and copy that and drop that in here for these other items here in our categories. And then over here at the beginning, we'll just go on ahead and put in our a href= and the # and we'll go ahead and copy all of that
>
> **[4:49](https://www.linkedin.com/learning/crafting-meaningful-html/add-semantic-navigation?u=76281980&t=289)** and paste those in as well. So this nav tag is something you may see in a bunch of different places on your website. It's not necessarily a hard and fast rule that the navigation is only for the main navigation. There is some conflicting advice out there about how many times a nav tag should be used on the page but my tendency is to use it once on the page just to mark the main navigation of the website. Anything else, any other list of links like this, not really the navigation and so no navigation tag is required.

> [!info]- Semantic Content
>
> **Definitions:** is a  (4), is an  (1)
> **CLI Commands:** find (2), make (1)
> **File Paths:** navigation.txt (1)
> **Tools:** vs code (1)
> **UI Navigation:** go to (1)
> **Exercise Files:** exercise files (1)
> **Analogies:** just like (1)
> **Prerequisites:** set up (1)

#### [Add images, figures, and figure captions](https://www.linkedin.com/learning/crafting-meaningful-html/add-images-figures-and-figure-captions?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/add-images-figures-and-figure-captions?u=76281980&t=0)** - [Instructor] Next up, let's add some images to this document. We can add images just as images. You may already know how to do that even. Or we can add our images as a figure. Which is the right choice for your document? As always, it depends on the information you want to convey. And I'm going to give you an example of both approaches. So before we start, the first thing I'd like you to do is to go to folder number four inside of chapter two in your exercise files folder you will find two images in the begin folder. One is of salad dressing and the other is of Jennifer, who wrote this article. Go ahead and copy those images off to your desktop, in addition to that salad, that [HTML](../../Skills/Web%20Development/HTML.md) document that you're working with. And then we can go ahead and drop those images into our webpage. What we're going to do here is first of all that lovely picture of salad dressing, I would like to add here inside of my article. It's probably going to appear somewhere towards the top of this document. And honestly, this picture is just beautiful. It's very nice. It looks lovely. But it doesn't need a caption or anything else. It should be relatively obvious what this is a picture of given the title and the text that's here in this document. Where I'm going to put this just sort of depends on, in fact, a little bit of the page layout. I could drop it right here. So image src equals and then we're going to pick dressing.jpg. So I could put it here.
>
> **[1:36](https://www.linkedin.com/learning/crafting-meaningful-html/add-images-figures-and-figure-captions?u=76281980&t=96)** I could also take this same image and if I prefer, if I'm going to say for example float it with CSS, I could put it inside of the paragraph here, if that's a better placement for it. It honestly doesn't matter because this image is just pretty. I'm going to leave it where I have it and hopefully a lot of you just cringed as I was typing in that tag because I left off one incredibly important piece of information. What did I leave off? Oh, the so called alt tag as people call it. It's actually an attribute, an alt attribute. This is the text description of this picture. And this poor attribute has been so abused through the years. You'll find people that'll just say dressing.jpg or they'll say dressing.jpg 600 by 400 pixels. Sometimes it's this kind of information. This is not the purpose of the alt tag. The alt tag should be a text description of what goes on in this picture. Here we might say something like bowl of olive oil and lemon juice. Something like that because that is in fact what it is. If you start typing in your alt tag and your text starts scrolling off the screen, one of the things you'll see going on here now that we're in the article is our sentences have gotten ridiculously long on this page. By default, VS Code does not have [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) wrap turned on. You can turn on word wrap
>
> **[3:09](https://www.linkedin.com/learning/crafting-meaningful-html/add-images-figures-and-figure-captions?u=76281980&t=189)** by going to view, toggle word wrap, and that'll cause all of these sentences to wrap really nicely. Okay, so now we have a beautiful image here at the top of this document. But further down the page I'd like to add another picture. Down here, with about the author. And in this case I want to add a picture of our author, Jennifer Vespes. So there's a picture and then clearly this information here is a description of that picture to a large extent. We have a picture of Jennifer and then we have a little bit of her bio. So we could make the argument that this is in fact a figure. A figure is usually an image, an illustration or a diagram, or a code snippet, a whole lot of other things, that can be referenced in the main flow of the document but it can easily be moved elsewhere on the page. We could put it in an appendix. We could put it over to the sidebar. We could put it at top of the page, the bottom of the page. And we would not affect the main flow of the document. This fills all of those requirements. This is just author information. And so this is likely a figure. So the way we go ahead and start this, we're going to leave this as about the author. If you want a heading for this, that's totally fine. Then, after that, we're going to put in our figure tag. And, of course, that's going to close. And the figure tag is going to close after the description of Jennifer. The image itself is going to go right after the figure tag,
>
> **[4:43](https://www.linkedin.com/learning/crafting-meaningful-html/add-images-figures-and-figure-captions?u=76281980&t=283)** inside of it here. We'll just put in a standard image tag. So we're going to say image source equals and then we'll put Jennifer.jpg. And the alt here would be Jennifer Vespes.
>
> **[5:01](https://www.linkedin.com/learning/crafting-meaningful-html/add-images-figures-and-figure-captions?u=76281980&t=301)** And then we have this lovely description right here. This is actually the caption for the picture, right? So we're going to put in a fig caption tag right here. You can leave the paragraph in place. Figure captions may have multiple paragraphs, depending on what it's a picture of. The paragraph is just fine to stay there. And we'll close the figure caption just after the end of the paragraph. Then we can take this whole figure and we can indent it a little bit along with our h3. Make everything line up so nicely. And that would be how you'd go about adding a figure to your document. So you can either have an image by itself that's something pretty, maybe with no obvious description of it on a page. Other images are a little bit more complicated. You'll need to have a longer caption that goes with them. In which case, use the figure tag along with the figure caption.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (3), [HTML](../../Skills/Web%20Development/HTML.md) (1)
> **Analogies:** picture (12), for example (1)
> **CLI Commands:** find (2), make (2)
> **UI Navigation:** go to (1), toggle (1)
> **Definitions:** is a  (2)
> **Prerequisites:** before we start (1), you'll need (1)
> **Env Vars:** css (1)
> **Tools:** vs code (1)

#### [Add footers with address, time, and date](https://www.linkedin.com/learning/crafting-meaningful-html/add-footers-with-address-time-and-date?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/add-footers-with-address-time-and-date?u=76281980&t=0)** - [Instructor] One of the elements missing from this as a webpage now that we have site identity, we have a navigation bar, we have some text, we have images, we don't have a footer. Typically the footer is at the bottom of the webpage and it contains information like a disclaimer, links to [Privacy](../../Skills/Data%20Science/Privacy.md) policies, social media, contact information, and a copyright statement, all that stuff usually winds up in the footer. So, I've gone ahead and created a footer for you, here's some text from your exercise files. If you go ahead and take a look at the begin folder for chapter two video number five, you'll find this document. And what I'd like to do is add this to our document and mark the whole thing up. So if you go ahead and copy that text, then we'll go ahead and scroll down to the bottom of our document. Before slash body but after slash aside, so we're down here around line 98. We'll go ahead and paste in all of that text that we just had. So the first thing that we need to do is add here a footer tag. And shockingly that's just footer. And that we'll go on ahead and open and close with that tag. So we'll put that footer tag down here at the bottom after all of the text that we just added. Take a look at this for a moment, you might have some ideas of how this should be marked up pretty quickly. First of all, here's our copyright statement, that probably is just a paragraph. No big deal.
>
> **[1:36](https://www.linkedin.com/learning/crafting-meaningful-html/add-footers-with-address-time-and-date?u=76281980&t=96)** The site last updated, when did we last update the site? Some people like to include this information. So we'll go ahead and add that as well. Probably marked up as a paragraph. Down here at the bottom we have a little bit of a disclaimer; this is probably a paragraph as well. So that's pretty straight forward. We also have here, what looks like a couple of little links, this should be an unordered list, but it's not a list that requires a navigation tag. Anything that appears in the footer typically is just extra information. Here we have a link to the about page, contact page, and our privacy policy. So, we can just mark this up as a simple, unordered list. So once again opening and closing ULs, and this will be a list item, a slash A.
>
> **[2:36](https://www.linkedin.com/learning/crafting-meaningful-html/add-footers-with-address-time-and-date?u=76281980&t=156)** Href equals something. And the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) about. Then we can go on ahead and copy the ending tags, copy paste. Copy the beginning tags, copy paste. Lovely. Okay, then we get into some additional things that we might want to mark up that are probably tags you may not necessarily have encountered before. First of all, let's look at this address here. So this is the address for Two Tree Olive Oil and clearly this is for navigation purposes or whatever. We do actually have an address tag and that is the way this should be marked up because it's an address. So we're going to start the address tag and end it at the end of the address. All this contact information. Inside of this, in all likelihood, you're going to want to put in a couple of line breaks. The line breaks are done by the BR tag, one of the more overused tags that we have in [HTML](../../Skills/Web%20Development/HTML.md). The BR tag is designed for a purpose like this where an address is never written all on one line or almost never written all in one line. Usually there's a series of line breaks. Poems are like this as well. This is an appropriate place to use the line break tag. So we'll go on ahead and drop that in. Then we can go ahead and make a link to our email address. That would be a href equals
>
> **[4:11](https://www.linkedin.com/learning/crafting-meaningful-html/add-footers-with-address-time-and-date?u=76281980&t=251)** and then mail to: info@[twotreesoliveoil.com](https://twotreesoliveoil.com).
>
> **[4:23](https://www.linkedin.com/learning/crafting-meaningful-html/add-footers-with-address-time-and-date?u=76281980&t=263)** And then our closing tag is going to go on the other side of that. Before the BR. So this is the way you make an email link so when you click on the mail to link it will open up, hopefully, a blank email where you can enter your information and send email to that particular address and we can also make a clickable phone number. Something more people should do on their websites now that we have phone were we can click on it. The way you set that up is tel, and then colon, and then a plus sign with a one, at least in the United States, and then you can put in 1234567890 quote and bracket.
>
> **[5:10](https://www.linkedin.com/learning/crafting-meaningful-html/add-footers-with-address-time-and-date?u=76281980&t=310)** And then we'll end that tag over here. Slash A. So why the extra one? Well, landlines may still require you to enter one in order to call long distance and so what we have here is a phone number that could be used by a landline potentially. If you feel like pretty much the only people who are going to use this are people in the United States only and only using mobile phones, you might consider leaving that off, but this is going to work on a phone or on a landline and it'll work in the United States and out of the United States, so this may be a better way to mark that up. Something else we want to add, a couple of other things. Up here at the top where we've got our copyright statement, I'm going to add to this a couple of other things. First of all, I'm going to add the small tag. So this might be a tag you are unfamiliar with. The small tag was originally created back in the days when we didn't have CSS and it made text small, shockingly, but it has been repurposed now to indicate that this is side comments or fine print, like in a legal disclaimer or copyright statement, or something else. So it actually has nothing to do with the styling of the presentation, although you will find that most browsers will make this text a little bit smaller. It actually has more to do with: this is fine print on the website. With that same argument in mind, our disclaimer down here at the bottom should probably also have a small tag. So let's go on ahead and add that as well.
>
> **[6:48](https://www.linkedin.com/learning/crafting-meaningful-html/add-footers-with-address-time-and-date?u=76281980&t=408)** Also up here in our copyright statement, we've been a little lazy and put a C inside a parentheses to indicate a copyright symbol. That's actually not the correct symbol for copyright, we can look up the right symbol for copyright though. If you just simply do a [Google](../../Glossary/Service/Google.md) search for HTML copyright symbol, you will find, as comes up right here in our search results, the sign that you are looking for is indeed the copyright symbol and here's the code: ampersand copy semicolon. You can just copy that and drop that right on in here. There we go. So that'll give you the copyright symbol. And one final thing I would like to point you to here is the site last updated. Believe it or not we have another tag available to us called the time tag. And the time tag is designed for machines to be able to tell exactly when a site was last updated. There are approximately five bajillion ways to write a date. European formats, US formats, written out, in numbers, all kinds of craziness. So if we write it consistently so machines can read it, it becomes more useful to things like search engines and other various types of machines, robots. So the way we're going to add this is simply the time tag. So it's time, just like that, and the time will show up here on the other end. Then inside of the time tag, we'll add an attribute of datetime, all one word, and inside of this we'll say 2019-11-30,
>
> **[8:28](https://www.linkedin.com/learning/crafting-meaningful-html/add-footers-with-address-time-and-date?u=76281980&t=508)** which is one of the many formats. There are lots of different formats for date time that are all legitimate. You can also include, as the tag implies, an actual time of day, if you would like to include that. You can look all of these up in various kinds of documentation, I always recommend the Mozilla Developer Network, MDN, but there are many other resources out there online as well where you can look up this information. Wow so you thought this footer was just a whole bunch of a couple quick links and just a few paragraphs and we were done. No, look at this. We used a whole bunch of different tags to meaningfully mark up our footer. And it's no much more accessible to search engines, machines and to people with accessibility issues.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Privacy](../../Skills/Data%20Science/Privacy.md) (2), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (2), [HTML](../../Skills/Web%20Development/HTML.md) (2), [Google](../../Glossary/Service/Google.md) (1)
> **CLI Commands:** make (4), find (3)
> **Env Vars:** html (2), css (1), mdn (1)
> **UI Navigation:** click on (2), scroll down (1)
> **Definitions:** is an  (1), is a  (1)
> **URLs:** [twotreesoliveoil.com](https://twotreesoliveoil.com) (1)
> **Documentation:** mdn (1)
> **Exercise Files:** exercise files (1)

#### [Add quotes, line breaks, and citations](https://www.linkedin.com/learning/crafting-meaningful-html/add-quotes-line-breaks-and-citations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/add-quotes-line-breaks-and-citations?u=76281980&t=0)** - [Instructor] Next up, let's talk about adding quotations of various types to your documents. Remember that there's two parts to a quote. There's a thing that was said, and there's likely a person who said it. Our Two Trees Olive Oil example doesn't have any quotes in it, so I've set up some examples for you here in [CodePen](../../Glossary/Tool/CodePen.md). So I've got two quotations here from Shakespeare, and the first one is from "Hamlet." And we have a citation here that's going to go with that. If you take a look over at the shakespeare.[mit.edu](https://mit.edu) website, I've gone ahead and copied this little bit of Shakespeare from here. And you can see I have a full website address where that information came from. And so if we take a look over here, "Neither a borrower nor a lender be." And then of course I've got my William Shakespeare as the author, "Hamlet" as the name of the play, and where it came from, act one, scene three. So let's go ahead and mark this up, if this was something you wanted to include in your document. So we're going to use the blockquote tag, because this is a longer quotation that's likely going to stand alone. Particularly this being a play, the line breaks are really important to it, and this is probably going to stand out by itself. So we'll go on ahead and close our blockquote after that. Inside of this, we need to include our citation, so inside of the blockquote tag,
>
> **[1:32](https://www.linkedin.com/learning/crafting-meaningful-html/add-quotes-line-breaks-and-citations?u=76281980&t=92)** we're going to put in a cite attribute. And we can then link to the play. So all we have to do is copy our website address from here, and inside of the quotation marks, we can link to exactly where we got this information, in this case, this particular webpage. Now inside of that, we have our text. Clearly this is a paragraph. He's going to talk for some time. We're only citing a portion of this. And the paragraph's going to end here, but as I mentioned before, the line breaks are important. So we are going to use the br tag, because those are critical as well, those individual line breaks. All right, so there is the quotation. We have our blockquote tag. We know where it came from. We have the full thing that was said. Now who said it? Where does that come from? Well, William Shakespeare, "Hamlet," all of this, is called the footer of the blockquote, so we're actually going to use that same footer tag that we used previously in the Two Trees Olive Oil webpage. We're actually going to use it here in this quote. And then inside of that, we'll use the cite tag, so don't get confused. There's a cite attribute, and there's a cite tag. So in this case, the cite tag is going to identify the author and the name of the work. So this is William Shakespeare, "Hamlet."
>
> **[3:07](https://www.linkedin.com/learning/crafting-meaningful-html/add-quotes-line-breaks-and-citations?u=76281980&t=187)** And you'll close your citation tag here. Act one, scene three is helpful information, but it's not part of the citation necessarily, so it can go ahead and stay outside of the cite tag. If you wanted to include a link here, as well, what you'll notice in the display is that that link to the shakespeare.[mit.edu](https://mit.edu) website is not going to display anywhere in the blockquote here. It's merely in the source code, so if you actually want to have something that people can click on to see this whole thing, you would need to code an actual link somewhere. So we could, for example, say a href equals, there's the Shakespeare link again. And then say target equals underscore blank. Act one, scene three, for example. Slash a, and then that will give you an actual clickable link where you can go and refer to the text of the "Hamlet" play. Okay, so that's our first example here, this little bit of "Hamlet." Now for our second example, we're talking about "Romeo and Juliet," and I've rewritten the quotation here a little bit differently. It's just as if Juliet was speaking, so, "'Romeo, Romeo? Wherefore are thou Romeo?' pleaded Juliet." In this particular situation, we're going to mark this up a little bit differently. First of all, of course it is going to be a paragraph. This might be something that you read in a book,
>
> **[4:39](https://www.linkedin.com/learning/crafting-meaningful-html/add-quotes-line-breaks-and-citations?u=76281980&t=279)** but what was said is going to be marked up with the q tag. And usually, you take the quotation marks out when you do this. The reason why is, you can see over here in the display, is that those quotations that I had in before, the straight quote marks, using the q tag, it'll put in the beautiful, curly quotes, or the smart quotes, like [Microsoft Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) calls them. And it will look lovely here on the page. So the q tag is for an inline quote like this that is definitely not its own paragraph. So that is why we are using the q tag here instead of the blockquote tag. And you can certainly include that cite attribute again. So here is my citation from the Shakespeare play here again at the shakespeare.mit website, so I can include inside of my q tag again a cite, if I want. Just like that, so that we have appropriately accredited this particular quote to the right location. Obviously, once again, because we're using the cite attribute, there's nothing clickable here. If you want something clickable, you'll need to add that afterwards. So hopefully that explains to you the difference between the blockquote tag, which is designed for quotes that are of length, and the inline q tag, which is for shorter quotes that are not their own paragraph.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [CodePen](../../Glossary/Tool/CodePen.md) (1), [Microsoft Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1)
> **Definitions:** is a  (2), is called (1)
> **Analogies:** for example (2), just like (1)
> **URLs:** [mit.edu](https://mit.edu) (2)
> **Prerequisites:** set up (1), you'll need (1)
> **UI Navigation:** click on (1)
> **Exercise Files:** source code (1)
> **Speakers:** - [instructor] (1)

#### [When to use div and span elements](https://www.linkedin.com/learning/crafting-meaningful-html/when-to-use-div-and-span-elements?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/when-to-use-div-and-span-elements?u=76281980&t=0)** - (Narrator) Div and span, have no semantic meaning by themselves. Although it seems like everyone turns to these elements as some of their first choices in marking up a document. Div and span should be used, only when there's no other element available to convey meaning, or when the purpose of the element, is to hold a CSS class or in some way to group together other elements on a page. So let's see some examples of that in action. So once again, here I am in code pen. And I've given you a very simple example, here we have three paragraphs, there they are. We also have a little bit of CSS down here. I've already put in some classes for a class of warning, which will give things a red background with white letters. Also created a class of bold and a class of italic. So for example, let's just say that these three paragraphs are some kind of warning that we want to draw attention to on our web page. And we want to do that, making them red backgrounds, and white letters and so forth. One way that we can do that, would simply be to use the div tag. Remember the div tag is a black level tag, it's appropriate to ness block level elements like a paragraph inside of a block level tag, all we have to do is say div with a class of warning. (keyboard clicking) Then inside of that, we have our three paragraphs, and then we can go ahead and close our div. Okay, so that might be one possibility,
>
> **[1:35](https://www.linkedin.com/learning/crafting-meaningful-html/when-to-use-div-and-span-elements?u=76281980&t=95)** if this is the lengthy warning about the use of a very dangerous product. This may be exactly what we want to do, we want to highlight these paragraphs, and we want to make sure we draw a lot of attention to them. So a div with a class of warning is a great way to do that. The other possibility is that, we have a warning in one paragraph that we don't necessarily have in other paragraphs. And so for example, we could simply put a class of warning on one paragraph or another, but maybe not necessarily all of them. So that would be another way of making use of this. You could certainly take the same class of warning and apply individually to each of these paragraphs as well. It gives you a slightly different style in this particular situation, rather than having that unifying div that's going to make the whole thing fill in. Now, we actually have separate paragraphs, each of them with the warning applied that way. So the difference here simply has to do with how this looks, we've not changed the meaning of these paragraphs at all. We've not changed the meaning whether the div is there or not. The next thing I want to do is show you how to make your text bold and italic the right way. So rather than using those strong and M tags that I talked about earlier, you're going to actually use a span tag in order to do this correctly. So where it says, "Make me a italic here," this inside of the paragraph, we want this to go across just a few words here, we're going to use span because that is an inline element,
>
> **[3:08](https://www.linkedin.com/learning/crafting-meaningful-html/when-to-use-div-and-span-elements?u=76281980&t=188)** it goes across just a few words. It's only as big as its content, as opposed to a block level element which is as large as its containing element. In this case, these paragraphs are contained in the body tag, how big is the body tag, it's as big as the whole webpage. So the span tag is only as big as its content. That's what we need here. So here, I'm simply going to say span with a class of italic (keyboard clicking) and then we can close that span tag. So in this case, I'm making this text italic only because it looks pretty or I want to visually add some interest here for some reason, I'm not trying to change the meaning of the document. And so that is the reason that we would choose to use a span with a class of italic over the M tag, for example, likewise here, where it says "Make me bold," we can do that with span with a class of bold. (keyboard clicking) Make me bold, so once again, there may be some reason you want to make those letters bold, something of visual interest. But we're not trying to emphasize the meaning of this particular text or draw a whole lot of attention to it for whatever reason. This is simply a stylistic kind of thing. And in those situations you wanted to use a span tag instead. We're not drawing any sort of conclusions about the meaning of this document. So those are the reasons to be using div and span.
>
> **[4:42](https://www.linkedin.com/learning/crafting-meaningful-html/when-to-use-div-and-span-elements?u=76281980&t=282)** In other words, you can use these tags to hold a class or to group things together. But you're not implying anything about the overall meaning of the webpage when you make use of these tags.

> [!info]- Semantic Content
>
> **Warnings:** warning (9)
> **CLI Commands:** make (8)
> **Definitions:** is a  (2), is an  (1), in other words (1)
> **Analogies:** for example (3)
> **Non-Speech:** (keyboard clicking) (3)
> **Env Vars:** css (2)

#### [Challenge: Identify semantic problems](https://www.linkedin.com/learning/crafting-meaningful-html/challenge-identify-semantic-problems?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/challenge-identify-semantic-problems?u=76281980&t=0)** - [Instructor] Now that you've learned all of these fabulous new tags that you can incorporate into your documents it's time for another challenge. And in this particular challenge I've given you this starting [HTML](../../Skills/Web%20Development/HTML.md) document. It is unfortunately marked up the way I see many html documents marked up out there on the web today. So what I would like for you to do is I'd like for you to go ahead and read through the document. Notice I'm not putting in a web browser. I don't care what it looks like. This is about the html and how meaningful the html is to this particular document. Go on ahead and take a look at all this. Read through it and what I'd like for you to do is to think very carefully about how you could improve the mark up here in this document. There's, as always, never one right answer to all of this. But I will go ahead and give you my solution in the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (4)
> **Cross-References:** in the next (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)

#### [Solution: Identify semantic problems](https://www.linkedin.com/learning/crafting-meaningful-html/solution-identify-semantic-problems?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/solution-identify-semantic-problems?u=76281980&t=0)** - [Narrator] So how'd you do with that particular challenge? Hopefully you were able to put into use a lot of those fabulous [HTML](../../Skills/Web%20Development/HTML.md) tags that you didn't know about into this new document. As always, there are lots of solutions to this particular challenge. I'm going to give you my answers and I'll point out some areas where you might have a slightly different answer than I do along the way. So let's go ahead and get started. First of all, at the top of the document we have a header. The header has the name of the website inside of an H1 and then we have a nav bar. That nav bar is marked up with a nav tag because it's the main navigation for the website. It's in the form of an unordered list with all the links. And I put that nav bar inside of the header just to do something a little bit different this time. You could definitely leave that outside of the header as well as I did in an earlier example. Either way is fine, you'll see it both ways on the web. Next up is our article because clearly how we make our olive oil is an article here in our document. We've marked up our next heading with an H2 because we've already used H1 on the page. This is the next most important thing on the page and we don't skip levels. So there's our H2. And then you can go ahead and go through and mark things up. In this first paragraph though, bonus points to those of you who realized that all of the abbreviations that I have here in this paragraph need to be marked up as well.
>
> **[1:34](https://www.linkedin.com/learning/crafting-meaningful-html/solution-identify-semantic-problems?u=76281980&t=94)** I did not tell you about the abbreviation tag but it is another very lovely semantic tag that's out there and available. So this is the ABBR tag. All we need to do is wrap that around any abbreviation that appears on our web page and we'll give it the title attribute what that abbreviation stands for all spelled out. If you take a look at that in a web browser, I'm using Firefox here. Not all web browsers do this but Firefox does. When you roll your mouse over one of these abbreviations a little tool tip will come up and show you what these various abbreviations stand for. So that's really nice feature and it's good accessibility to go on ahead and do that. Moving on here, cultivating, harvesting, cleaning, these are all parts of the article. They are not at the same level as the title of the article so we mark them up as H3's. And we have paragraphs associated with those. And then it looks like we have a second article after that first one is possible and absolutely possible to have more than one article on a web page. So we're moving on to a second type of article. This is a frequently asked questions in a H2 because it's at the same level as the previous article. And then inside of that, oh my goodness, look at this. It's a description list that I have used here for my frequently asked questions. Why? Because there's a relationship between the question and the answer. So we have our question,
>
> **[3:07](https://www.linkedin.com/learning/crafting-meaningful-html/solution-identify-semantic-problems?u=76281980&t=187)** how does extra virgin olive oil compare to regular olive oil? And then we have an answer that comes after that. And as I'm looking at this, I'm realizing that I left off the abbreviation tags for a couple of those EVOO's so make sure you include those also. And then down here at the bottom, we had an aside, this likely wind up in a sidebar somewhere along the way, a few testimonials. I always prefer to put my testimonials in a sidebar, maybe it's just because people never click on a link that says testimonials. It'll all be good stuff, people don't go there to read it but if you put your testimonials throughout your document, then you have a better chance of people looking at them. So my testimonials are in H2, the same level as my article titles. Inside of that, we have people who are talking about the olive oil. What they said was paragraph and then we have who said it. So those are in the footer, we have person who said it and those are all contained inside of block quotes. Then finally at the bottom of the document we have a footer. The footer includes the address and includes our follow us with links to [Facebook](../../Glossary/Service/Facebook.md) and Twitter. And of course, our address is marked up appropriately here with the address tag. We've made a clickable phone number, we've made our email address clickable to send an email. And at the very bottom here, we have links to Facebook and Twitter. Those are in an unordered list but no nav tag because, again, it's not the main navigation for the website. So those are all the things that I did in this document
>
> **[4:41](https://www.linkedin.com/learning/crafting-meaningful-html/solution-identify-semantic-problems?u=76281980&t=281)** in terms of marking it up semantically. Now that it's in this state, your next stage would be to take all of the semantic mark up and we're going to start thinking about how to lay this out with CSS. At that point in time, you may wind up adding some divs or spans to this particular document if necessary. Otherwise, you could simply include any CSS classes inside of the tags that already exist. You can write very simple style sheets, leveraging the element selectors here. And style up this page in a very nice way. So that would be the next thing to do. In other words, always take your HTML, push it as far as possible first. Then you're going to layer on the CSS. And then if you are using it, then you would layer on the [Java](../../Skills/Software%20Development/Java.md) Script on top of that. So always push your HTML as far as possible. It leads to better accessibility and better readability and a much more meaningful document than marking everything up with a bunch of dibs and spans.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (3), [Facebook](../../Glossary/Service/Facebook.md) (2), [Java](../../Skills/Software%20Development/Java.md) (1)
> **Env Vars:** html (3), css (3), abbr (1), evoo (1), java (1)
> **Definitions:** stands for (1), is a  (1), in other words (1)
> **CLI Commands:** make (2)
> **Tools:** firefox (2)
> **UI Navigation:** click on (1)
> **Speakers:** - [narrator] (1)
> **Non-Speech:** (upbeat music) (1)


### 3. Additional Important Semantic Elements

[↑ Back to Table of Contents](#table-of-contents)

#### [Controlling breaks with <wbr> or &shy;](https://www.linkedin.com/learning/crafting-meaningful-html/2401501?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/2401501?u=76281980&t=0)** - [Instructor] In this next chapter, I'd like to take a look at some other tags that are still semantic [HTML](../../Skills/Web%20Development/HTML.md) and are very important but didn't conveniently fit into other parts of the course. I'm going to start here with the WBR tag, and words in the English language are often not too long, relatively speaking, however, every so often you'll encounter a really long [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md), like dichlorodifluoromethane, which is a bit longer than average. When that appears in the middle of a paragraph it looks fine, however, if it appears at the end of the line it may make the rag of your paragraph look a little bit odd. By the rag, I'm talking about the edge of the paragraph here. When we don't justify on both the left and the right-hand side, you expect to see a little unevenness on the right side of the paragraph here, but sometimes it can get worse than other times. So for example, here just the word chlorofluorocarbon is wrapping here onto the next line. You see the big space that that's causing there, but we can make this problem even worse as the screen changes size here, as it might do in a responsive design type of environment. So here we've got a great big huge gap where dichlorodifluoromethane wraps onto another line. So what are we going to do? Well, in the printing world, you'd add some hyphens, but we don't necessarily know where hyphens are going to be required and when they're not, and there's two possible ways to address this particular problem. One is with the WBR tag, which stands for word break opportunity, WBR, and there's also a special character called the shy hyphen, which is specified via the "&shy;"
>
> **[1:38](https://www.linkedin.com/learning/crafting-meaningful-html/2401501?u=76281980&t=98)** I'm going to demonstrate both of these for you so you can see the difference for both of these. So what you're going to do with the word break tag is you're going to indicate where the browser might break this word into syllables, and I picked dichlorodifluoromethane, even though it's kind of an odd thing to talk about in a non-chemistry course, because it is pretty clear where exactly we can break this. So for example, after dichloro, we could put in a WBR tag here. And I'm just going to go ahead and copy that. And then I'm just going to paste that a bunch of times. So dichloro, word break, difluoro, word break, methane. We can also do that here, at chloro, fluoro, carbon, just like that, word breaks in between chloro and fluoro and fluoro and carbon. And of course we'll need to do this again for dichlorodifluoromethane, once again in the second instance. And, so what this is going to do, you can just already see it updating here in my code pen, when it needs to wrap, it will in fact wrap that word to the next line. So, a rag is a little bit less dramatic, shall we say? So, as you see here, there's chlorofluorocarbon and so forth. As we changed the width of the page, then those breaks were going to happen. If the browser determines that that is a reasonable place to wrap a word onto the next line, it'll find the closest word break and do exactly that. Now, grammarians will notice that, in fact,
>
> **[3:13](https://www.linkedin.com/learning/crafting-meaningful-html/2401501?u=76281980&t=193)** this is lovely, but there's no hyphen here. And you may be bothered by that particular fact, 'cause of course you would like to have a hyphen there. So how do we go about doing that? So we don't have hyphens when they're not needed but we have them show up when they are needed. Well, and the way we're going to do that is with this shy hyphen character. I'm just going to go copy that same paragraph we just worked on and paste it right underneath here, but everywhere I have a WBR, I'm going to change this to "&shy;" just like that. And as I said, this is called the shy hyphen, it's kind of an alternative here to this word break tag, and what this is going to do, as I go through here and substitute all of those, we'll see them together. Likewise, as you can see already over here in the display view of my code pen, this will actually break the word and put in a hyphen where needed. So, as the page gets bigger, here we go, there's chlorofluoro hyphen, dichlorodifluoro hyphen, as opposed to the word break up here on the top where those hyphens don't occur. And this shy character's going to work exactly the same way as the word break tag, but it will put in a hyphen for you as well. So, which one of these approaches should you use? Well, it depends. Just like all great things in [Web Design](../../Skills/Web%20Development/Web%20Design.md). If the hyphen is important, then you should use
>
> **[4:48](https://www.linkedin.com/learning/crafting-meaningful-html/2401501?u=76281980&t=288)** the ampersand shy hyphen character. Otherwise, the WBR tag is going to give you a break in the word without the hyphen.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (16), [HTML](../../Skills/Web%20Development/HTML.md) (1), [Web Design](../../Skills/Web%20Development/Web%20Design.md) (1)
> **Env Vars:** wbr (6), html (1)
> **Analogies:** just like (3), for example (2)
> **Definitions:** is a  (3), is called (1)
> **CLI Commands:** make (2), find (1)
> **Cross-References:** next chapter (1)
> **Speakers:** - [instructor] (1)

#### [Displaying code with <code>, <samp>, and <kbd>](https://www.linkedin.com/learning/crafting-meaningful-html/2397633?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/2397633?u=76281980&t=0)** - [Instructor] Unsurprisingly, [HTML](../../Skills/Web%20Development/HTML.md) offers several tags for marking up code, keyboard inputs, and screen outputs. It's easy to confuse which tag is used for what. So if you're a coding person, here's what you need to know about marking up code with HTML. This is my starting code pen for this particular example. And as you see here, there are some instructions to do some work, and then there's some code inside of this pre tag, so here's what you're going to do. You're going to write an alert dialog box using [JavaScript](../../Skills/Software%20Development/JavaScript.md). You're going to use command option I to open up your browser's coding console. And then you're going to type in some code here, some JavaScript into that. Hit return, and then you're going to see a pop-up box that's going to show up after that. That's what our text is. And right now, this is just marked up with a series of paragraphs, except for our little bit of code right here, which uses the pre-tag, this is the pre formatted tag. And that tag indicates that whatever's inside of this should display exactly as written. Pre has been used for displaying code for a long time, but it's not specifically for that purpose. All this pre tag says is to display this code exactly as typed. You could use this pre tag for ASCII art for example, you don't have to use it just for code. So let's add some more meaningful tags that are typically used in the context of teaching and sharing code. So, first of all, here in the second paragraph, you'll notice that we have command option I. it's a, obviously a series of keys that you need
>
> **[1:35](https://www.linkedin.com/learning/crafting-meaningful-html/2397633?u=76281980&t=95)** to press together in order to open your browser's coding console. There is in fact, a tag for marking these up, it's the keyboard tag, KBD. And of course, you close that with a slash KBD. And so we'll go ahead and put that around each one of these, KBD slash KBD. Now, as you'll notice that by default, the keyboard tag itself causes this to display in just a monospace font, pretty much the same as the pre tag does here as well. This is your browser and what it is doing by default with the browser style sheet. You could make those keyboard buttons though look a little bit more keyboardy, all you have to do is just write a little style for that. So if we said, for example, KBD, we want these to look buttony. A good start is to always put a border on it. One pixel solid and maybe a nice shade of gray. We could give it a little bit of padding on all four sides. We could give it a border radius to give us a little bit of rounded corners. And then, you could probably leverage the box shadow property, which by default, this will just give you some black underneath here. You can blur out that drop shadow a little bit which I'm going to do here with this 10 pixels,
>
> **[3:08](https://www.linkedin.com/learning/crafting-meaningful-html/2397633?u=76281980&t=188)** so you know that blurs just a little bit. And then if that shadows still looks a little dark to you, you could give it a different color. All of this can be done in the same declaration right here in your CSS. So that'll make your keyboard buttons look a little bit more keyboardy. And we also have the return key specified down here on line 10, let's go ahead and add a keyboard tag around that as well. That pretty much covers the keyboard tag. Obviously, anytime you tell people to hit something on their keyboard, this is a good tag to use. Now let's focus on this code here just for a moment. You may very well want the code to display exactly like this, but technically speaking, you need to have a code tag in here to specifically mark this as code. Because after all, as I said, it could be just ASCII art or anything else where you want it to appear exactly the way you've typed it in. And we are taking this to the next level by specifying that this is code. So all you need to do here is simply add the code tag before and after that specific code just like that, and that will be fine. Now you might be wondering what happens if you just take the pre tag out here. Well, if you did that, everything would show up on one line altogether, it's definitely flagged as code here now semantically speaking, but it's not displaying the way that you want. So you probably want to keep both of those tags. Finally, down here at the bottom of our screen, we have the output here.
>
> **[4:45](https://www.linkedin.com/learning/crafting-meaningful-html/2397633?u=76281980&t=285)** What happens? Once you actually type all of this code into your console, this is going to generate a little pop-up window for you. And that pop-up window depends on what browser you're using, but if you're using Chrome like I am, it'll say at the top, something like [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) learning says, and then hello world, it'll look kind of like this. And there's actually a way of semantically marking this up as well. This is called the sample tag and the sample tag is what you use anytime you're specifying what will show up on the computer screen once you've asked someone to do something. So here we are, we've told them what to click on the keyboard, we've told them what code to type in, and now we're going to tell them what they're going to see on the screen when they've done all that successfully. So rather than marking this up with paragraph tag, let's mark it up with the S-A-M-P, sample tag, just like that. And you'll see down here at the very bottom of the display here, it says LinkedIn learning says, hello world, again, in that same monospace font. In fact, if you type this in and follow the instructions that are here, they do in fact work and do this exact thing. You'll discover that LinkedIn learning says will be on one line, hello world will be on another. So a good thing to do, if you want to break those is to use the BR, the line break tag in order to more specifically reflect what they will actually see when they see this pop-up window. So that's a whole pile of tags that are useful for talking about or teaching code in HTML. That would be the code tag, the sample tag,
>
> **[6:21](https://www.linkedin.com/learning/crafting-meaningful-html/2397633?u=76281980&t=381)** the keyboard tag, and the pre formatting tag.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (3), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (3), [JavaScript](../../Skills/Software%20Development/JavaScript.md) (2)
> **Env Vars:** kbd (5), html (3), ascii (2), css (1)
> **Analogies:** for example (2), just like (2), kind of like (1)
> **CLI Commands:** make (2)
> **Definitions:** is a  (1), is called (1)
> **UI Navigation:** click on (1)
> **Prerequisites:** you need to have (1)
> **Speakers:** - [instructor] (1)

#### [Providing scripting alternatives with <noscript>](https://www.linkedin.com/learning/crafting-meaningful-html/2402517?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/2402517?u=76281980&t=0)** - [Instructor] So many pages are powered primarily by [JavaScript](../../Skills/Software%20Development/JavaScript.md) these days. However, there are situations where people may disable JavaScript or have some other reason that they can't run the JavaScript on your website. What happens in those situations? Well, I've written a really simple, really basic sort of [CodePen](../../Glossary/Tool/CodePen.md) here, just a single line of JavaScript inside of some script tags. And this does in fact work. If you go in ahead and hit Return here, you will eventually see, you may have to hit Return a couple times but you'll eventually see, there we go, a little alert box coming up here that says, "Welcome to my website." And that's great because I have JavaScript turned on and that works just fine. But if I didn't have JavaScript turned on, what would this actually look like? Well, it would look like this over here. Absolutely nothing at all. In other words, I would get a webpage where I see nothing. I would not have no way of knowing whether it's the website is just broken, it didn't load, or whether I have something misconfigured on my computer. But probably the end result would be I would go away and not come back. In real life, your JavaScript example's going to be way more complicated than this but the end result may be the same. The user's going to see nothing and they have no idea why they see nothing and they have no idea how to fix the problem. So how can we get around this issue in a world where JavaScript is being used more and more in webpage design? And one way of doing this is with the noscript tag. So I'm just going to start this by commenting out this particular bit of script right here in my [HTML](../../Skills/Web%20Development/HTML.md).
>
> **[1:38](https://www.linkedin.com/learning/crafting-meaningful-html/2402517?u=76281980&t=98)** Otherwise, as I type, I'm going to get that little alert box coming up over and over again. It gets really, really annoying. So I'll uncomment that here at the end. I'm going to put in a noscript tag just like this, /noscript.
>
> **[1:55](https://www.linkedin.com/learning/crafting-meaningful-html/2402517?u=76281980&t=115)** And in between these noscript tags, you can put whatever you want. You can have as many additional HTML tags as you want or no tags at all. It's completely up to you. It can be an entire webpage. It can be just a few lines of text. Whatever it is, noscript will accommodate it. So I'm going to make a paragraph here that says, "Welcome to my website: Be sure to enable JavaScript
>
> **[2:24](https://www.linkedin.com/learning/crafting-meaningful-html/2402517?u=76281980&t=144)** "for best results, or call 1234567890 for assistance."
>
> **[2:38](https://www.linkedin.com/learning/crafting-meaningful-html/2402517?u=76281980&t=158)** And then we'll end our paragraph. So now, if I uncomment my script tag here on the top, there's my little alert. So right now I would see that because again, I have JavaScript turned on. I need JavaScript in order to run CodePen. But if I didn't have JavaScript enabled, I would see this text that would show up here inside of the no code tag instead. Note that just telling people to enable JavaScript may not actually be all that helpful. People don't know how to do that necessarily or there's some really good reason that JavaScript isn't available most likely. Give them some alternative for getting the job done. Give them an email address to contact or a phone number to call. That's a really good start because otherwise all they see is turn the JavaScript on and then, you know, the kingdom will open to you. Well, that's just not very welcoming and it's not accessible and it's not accommodating. Give people an alternative way to get in touch with you if they can't use your website. And this noscript box is a great way to get that done.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [JavaScript](../../Skills/Software%20Development/JavaScript.md) (15), [CodePen](../../Glossary/Tool/CodePen.md) (2), [HTML](../../Skills/Web%20Development/HTML.md) (2)
> **Env Vars:** html (2)
> **Cross-References:** coming up (2)
> **Definitions:** in other words (1), is a  (1)
> **CLI Commands:** make (1)
> **Analogies:** just like (1)
> **Warnings:** note that (1)
> **Speakers:** - [instructor] (1)

#### [Providing details with <details> and <summary>](https://www.linkedin.com/learning/crafting-meaningful-html/2402518?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/2402518?u=76281980&t=0)** - [Instructor] Next up, let's look at these frequently asked questions from the Two Trees Olive Oil Website. These could definitely be marked up a bit better than they are. We could use a definition list perhaps, to mark this up. The series of questions and answers and a definition list might be a good way of doing that. The question becomes our definition term while the answer would be the definition itself. But there is another structure we could use here though that would allow us to skim through the questions and give us a little interactivity in order to see the answer. This is the new details tag along with the summary tag. So let's start marking this up appropriately. And so the way this is going to work is as follows. What we're going to do is around the question and the answer, we are going to add a tag called details. And then after that answer we'll go on ahead and put in a slash details tag. And of course you can indent your [HTML](../../Skills/Web%20Development/HTML.md) inside of that and then we're going to do the same thing again here. Details slash details. And so if you notice here all I've done is just add these HTML tags. Look how much the view has changed. So now over here, just as details. When I click on it, it opens up like an accordion panel, is it not nice. And inside of that is our question and our answer. So that is the default configuration here
>
> **[1:33](https://www.linkedin.com/learning/crafting-meaningful-html/2402518?u=76281980&t=93)** for the details tag, it will display your information closed by default and it will display the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) details. Now that's awesome, that's super fun. But chances are a page where you just see a whole series of details is not really going to compel people to click on it. Wouldn't it be nice if instead we could actually see the question and people would click on it to have that open up and you could see the answer. While in fact that is do able, the way we do that is with the summary tag. The summary tag needs to be a first child of the details tag. In other words, right after details the summary needs to happen right here in this position. And slash summary. So the very first thing that's listed there is the summary. And then that will substitute for the word details as the actual in this case, a question. And when you click on it then you'll see the answer here underneath. So we can do that again for the second one as well. This becomes summary slash summary and then of course you have the answer underneath. Just like that. So the details tag will combine with summary is pretty exciting. It allows you to have accordion like functionality inside of your webpage without even implementing any [JavaScript](../../Skills/Software%20Development/JavaScript.md) at all and it can communicate this information in an accessible way with just HTML.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (3), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (2), [JavaScript](../../Skills/Software%20Development/JavaScript.md) (1)
> **UI Navigation:** click on (4)
> **Env Vars:** html (3)
> **Definitions:** in other words (1)
> **Analogies:** just like (1)
> **Speakers:** - [instructor] (1)

#### [Understanding the misunderstood <hr>](https://www.linkedin.com/learning/crafting-meaningful-html/2400519?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/2400519?u=76281980&t=0)** - The HR tag is one of those early tags you might learn in [Web Development](../../Topics/Web%20Development.md). Historically HR stands for horizontal rule. In other words, draw a horizontal line on the page. That's it, the line didn't mean anything but you could easily add a line wherever you wanted it. There's no semantic meaning behind a horizontal line however, and so for a long time developers stopped using HR in their documents in favor of putting in horizontal lines, using borders and CSS, which is a much better way to do this. Today, however, the HR tag has been redefined to indicate a change in theme. Within the same section or article, there may be different minor changes that happen. The HR tag indicates where those changes happen. For example, here we have a title for this portion of the page, which is a description of how olive oil is made. We can wrap a section tag around this, or even an article tag might be more appropriate as this might be a story about how to make olive oil. But just to keep this a bit more generic for the moment, let's just use section. So I'm going to go ahead and put that section tag here at the top section, here we go, this article goes on for some time, and then we have a closing section. Here we go. And we can indent everybody a little bit. Within this section, we have short instructions about what happens in each step of making olive oil. In other words, we have a thematic shift
>
> **[1:34](https://www.linkedin.com/learning/crafting-meaningful-html/2400519?u=76281980&t=94)** between each of these paragraphs, even though they're all related. The whole thing is the process of how to make olive oil, but first, we're going to talk about cultivating, then we're going to talk about harvesting. Then we're going to talk about cleaning, they're thematic changes. Therefore, an HR tag here is appropriate to indicate the change in theme. If you don't want to show the line, you can always restyle that to whatever you want or to nothing at all. And so let's go ahead and drop in some of these HR tags to demonstrate that. So, here we've talked about cultivating, now we're going to change our theme to harvesting. There we go. And then we're going to change our theme again here to cleaning, and so that is worth another HR tag at that point in time. Now, there's a bunch of things you could do now if you don't actually want that line to appear. So of course, obviously the simplest thing to do., is simply say HR, and then something like display none, which will hide that HR entirely. So it's there in the markup, and indicates the change in theme, but you don't actually see it displayed on the page. That's an easy choice there, just don't display it, or of course you could go to the other extreme which is make them look kind of exciting. So you could give them maybe a height of 20 pixels, you could give them border of none. That was the little box that you were seeing there, it was from a border, you could get rid of that. Then you could give it something like a background color. Let's just say yellow, get relatively inoffensive,
>
> **[3:10](https://www.linkedin.com/learning/crafting-meaningful-html/2400519?u=76281980&t=190)** obviously you could pick whatever color you wanted. Other things you could do here, you could put in some kind of background image, either tiled or not tiled that would fill up that particular space and help to divide things thematically you could put in a gradient. There's lots of ways you can write gradients with CSS, and drop that in websites like [cssgradients.io](https://cssgradients.io), are a way of easily making a gradient, and then you can just copy the code and drop it on in here. So there's lots of ways you can make your HRs look exciting and different with CSS, If you choose to display your HRs. Otherwise you can just hide them with display none.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Web Development](../../Topics/Web%20Development.md) (1)
> **Definitions:** in other words (2), is a  (2), stands for (1)
> **CLI Commands:** make (4)
> **Env Vars:** css (3)
> **URLs:** [cssgradients.io](https://cssgradients.io) (1)
> **UI Navigation:** go to (1)
> **Analogies:** for example (1)
> **Speakers:** - the (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Next steps](https://www.linkedin.com/learning/crafting-meaningful-html/next-steps?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/crafting-meaningful-html/next-steps?u=76281980&t=0)** - Hi, everybody, it's Jen Kramer. Thank you so much for watching Crafting Meaningful [HTML](../../Skills/Web%20Development/HTML.md). If you enjoyed this course, there's so much more to learn. I didn't have time to cover all of the HTML tags in this course, but there's some additional courses that may help you. I have a separate course called HTMl Tables which is all about crafting tables for data including marking them up and styling them and making them responsive across mobile devices. That may be something that's of interest to you. The other thing you might want to watch is my course on CSS Selectors, and this particular course will cover how to select things on a webpage. It doesn't all have to be classes. There's all kinds of interesting attribute selectors and descendant selectors, all kinds of interesting types of selectors out there that may be a better choice for you than putting classes all over your webpage to go with your newly semantic HTML. Thanks again so much for watching, and I look forward to seeing you in another course.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (4)
> **Env Vars:** html (3), css (1)
> **Speakers:** - hi (1)


## Instructor

- [Jen Kramer](../../Instructors/Web%20Development/Jen%20Kramer.md)

## Resources

- Exercise files available

## Skills Covered

- HTML

## Path Context

### In [Advance Your Skills in HTML](../../Paths/Web%20Development/Learning%20Paths/Advance%20Your%20Skills%20in%20HTML.md)
← [HTML Essential Training](HTML%20Essential%20Training.md) | **2 of 11** | [HTML and CSS- Linking](HTML%20and%20CSS-%20Linking.md) →

## Appears In

- [Advance Your Skills in HTML](../../Paths/Web%20Development/Learning%20Paths/Advance%20Your%20Skills%20in%20HTML.md)

## Related Courses

_Courses sharing skills:_

- [HTML- Structured Semantic Data](HTML-%20Structured%20Semantic%20Data.md) — HTML
- [Building Great Forms with HTML and CSS](Building%20Great%20Forms%20with%20HTML%20and%20CSS.md) — HTML
- [HTML & CSS- Creating Forms](HTML%20%26%20CSS-%20Creating%20Forms.md) — HTML
- [HTML- Metadata in the Head](HTML-%20Metadata%20in%20the%20Head.md) — HTML
- [HTML- Tables](HTML-%20Tables.md) — HTML

---

[↑ Back to top](#)