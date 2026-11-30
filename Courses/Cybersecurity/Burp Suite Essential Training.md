---
type: course
cssclasses:
  - lle-course
  - lle-level-intermediate
slug: burp-suite-essential-training
url: "https://www.linkedin.com/learning/burp-suite-essential-training"
duration_minutes: 90
duration: 1h 30m
level: Intermediate
updated: 10/6/2025
learners: 31944
skills:
  - Penetration Testing
  - Burp Suite
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/C560DAQH7Bk5AZAZFGg/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1643999879138?e=2147483647&amp;v=beta&amp;t=Ize4LkZTqwp7fAWDoFWf8Z_Vf3JwZSe-_OLz6rMcBHA"
linkedin_topic: Cybersecurity
learning_paths:
  - '[Become a Penetration Tester](../../Paths/Cybersecurity/Learning%20Paths/Become%20a%20Penetration%20Tester.md)'
prev_courses:
  - '[Advanced Pen Testing Techniques for Active Directory](Advanced%20Pen%20Testing%20Techniques%20for%20Active%20Directory.md)'
next_courses:
  - '[Stealth Penetration Testing with Advanced Enumeration](Stealth%20Penetration%20Testing%20with%20Advanced%20Enumeration.md)'
path_nav: '[{"path":"Become a Penetration Tester","position":7,"total":8,"prev":"Advanced Pen Testing Techniques for Active Directory","next":"Stealth Penetration Testing with Advanced Enumeration"}]'
path_count: 1
tags:
  - course
  - topic/security
  - skill/penetration-testing
  - skill/burp-suite
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Cybersecurity/Burp%20Suite%20Essential%20Training.md)

![Burp Suite Essential Training](https://media.licdn.com/dms/image/v2/C560DAQH7Bk5AZAZFGg/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1643999879138?e=2147483647&amp;v=beta&amp;t=Ize4LkZTqwp7fAWDoFWf8Z_Vf3JwZSe-_OLz6rMcBHA)

# Burp Suite Essential Training

> Burp Suite, the popular web application penetration testing tool, has quickly become one of the preferred choices of security professionals around the world. In this course, instructor Malcolm Shore provides you with an in-depth look at how to use Burp Suite to meet all of your pen testing needs.Explore the basics of the Burp Suite user interface as well as how to proxy web traffic and set up addi

> [LinkedIn Learning](https://www.linkedin.com/learning/burp-suite-essential-training) | 1h 30m | Intermediate | 32K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (3 videos)
  - [Learning how to use Burp Suite effectively](#learning-how-to-use-burp-suite-effectively)
  - [What you should know](#what-you-should-know)
  - [Course disclaimer](#course-disclaimer)
- [**1. Burp Suite Basics**](#1-burp-suite-basics) (5 videos)
  - [What is Burp Suite?](#what-is-burp-suite)
  - [Getting to know Burp Suite](#getting-to-know-burp-suite)
  - [Proxying web traffic](#proxying-web-traffic)
  - [Using Burp Suite as a proxy](#using-burp-suite-as-a-proxy)
  - [Setting up additional targets](#setting-up-additional-targets)
- [**2. Scanning**](#2-scanning) (4 videos)
  - [Crawling the website](#crawling-the-website)
  - [Finding hidden webpages](#finding-hidden-webpages)
  - [Understanding message content](#understanding-message-content)
  - [Finding missing content](#finding-missing-content)
- [**3. Man in the Middle**](#3-man-in-the-middle) (5 videos)
  - [Intercepting bank transactions](#intercepting-bank-transactions)
  - [Exploiting headers](#exploiting-headers)
  - [Inserting an SQL injection via Burp Suite](#inserting-an-sql-injection-via-burp-suite)
  - [Saving request messages for further exploitation](#saving-request-messages-for-further-exploitation)
  - [Injecting commands into messages](#injecting-commands-into-messages)
- [**4. Being an Intruder**](#4-being-an-intruder) (3 videos)
  - [Introducing the Intruder](#introducing-the-intruder)
  - [Manipulating cookies](#manipulating-cookies)
  - [The four Intruders](#the-four-intruders)
- [**5. Extensions**](#5-extensions) (3 videos)
  - [Using CO2 to integrate SQLMap](#using-co2-to-integrate-sqlmap)
  - [A first look at Burp AI](#a-first-look-at-burp-ai)
  - [Exploring issues with Burp AI](#exploring-issues-with-burp-ai)
- [**Conclusion**](#conclusion) (1 videos)
  - [Next steps](#next-steps)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Learning how to use Burp Suite effectively](https://www.linkedin.com/learning/burp-suite-essential-training/learning-how-to-use-burp-suite-effectively?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/learning-how-to-use-burp-suite-effectively?u=76281980&t=0)** - [Malcolm] With the dominance of cloud and [software as a service](../../Glossary/Concept/SaaS.md) delivery, web portals are now the dominant means of accessing applications. And we interact with them using the HTTP and HTTPS messaging protocols. In order to test web applications, we need to be able to manipulate those messages and [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) is the tool of choice for doing that. Learning how to use Burp Suite effectively is a key skill for all pen testers. I'm Malcolm Shore, and I spent a career helping governments and businesses protect their systems. I'd like to invite you to take this course and learn how to use Burp Suite in your web-based pen tests. Now let's get started with Burbs Suite Essential Training.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (3)
> **Env Vars:** http (1), https (1)
> **Definitions:** is a  (1)
> **Speakers:** - [malcolm] (1)

#### [What you should know](https://www.linkedin.com/learning/burp-suite-essential-training/what-you-should-know?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/what-you-should-know?u=76281980&t=0)** - [Instructor] This is a practical course, and we'll be using [Kali Linux](../../Skills/Cybersecurity/Kali%20Linux.md)-based tools to do testing. And we'll be targeting servers on both our VirtualBox test network, which we set up in learning Kali Linux, and on the [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) learning lab that was introduced in the Advanced Kali Linux course. You'll need to have a good working knowledge of Kali and some hands-on experience of testing. You should have a working knowledge of web testing tools, and you should have taken the [Ethical Hacking](../../Skills/Cybersecurity/Ethical%20Hacking.md) [Web Servers](../../Skills/Web%20Development/Web%20Servers.md) and Applications course. If you've taken the Advanced web testing course that would be an advantage.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Kali Linux](../../Skills/Cybersecurity/Kali%20Linux.md) (3), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (1), [Ethical Hacking](../../Skills/Cybersecurity/Ethical%20Hacking.md) (1), [Web Servers](../../Skills/Web%20Development/Web%20Servers.md) (1)
> **Prerequisites:** set up (1), you'll need (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Course disclaimer](https://www.linkedin.com/learning/burp-suite-essential-training/course-disclaimer?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/course-disclaimer?u=76281980&t=0)** - [Instructor] This is one of a series of Advanced [Penetration Testing](../../Skills/Cybersecurity/Penetration%20Testing.md) courses. And in addition to [Kali Linux](../../Skills/Cybersecurity/Kali%20Linux.md), it uses some third party testing software. While we've done our best to ensure that the tools we use and the sites we reference are legitimate, testing sites can be targets for hackers and we can't provide any assurance that these sites might not compromised when you visit them. Some of the sites which store the testing tools are detected as dangerous and may raise antivirus alerts when you visit them. The testing tools we use are extremely powerful. They may demonstrate some of the same signature characteristics as malware and malicious implants and may raise antivirus alerts when you try to download them. Again, we can't provide assurance that the software hasn't been compromised when you download it. And so as for any of software from the internet, you need to exercise due diligence and take personal responsibility for anything you load into your system. The testing is mostly carried out inside a virtual environment to contain any of unplanned effects of testing tools. And in the unlikely event that you do download malware, this will also help contain any impact.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Penetration Testing](../../Skills/Cybersecurity/Penetration%20Testing.md) (1), [Kali Linux](../../Skills/Cybersecurity/Kali%20Linux.md) (1)
> **Speakers:** - [instructor] (1)


### 1. Burp Suite Basics

[↑ Back to Table of Contents](#table-of-contents)

#### [What is Burp Suite?](https://www.linkedin.com/learning/burp-suite-essential-training/what-is-burp-suite-29767190?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/what-is-burp-suite-29767190?u=76281980&t=0)** - [Instructor] From accessing remote [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) to running modern on-premise applications, the interface of choice is now the web portal. With client access from a browser and [HTML](../../Skills/Web%20Development/HTML.md) as the standard way of interacting with applications, the use of web portals has helped make computing much more user-friendly. The web portal may be presenting just a static set of web pages. It may be presenting HTML web pages with active content, such as [JavaScript](../../Skills/Software%20Development/JavaScript.md), ASP, or [PHP](../../Skills/Software%20Development/PHP.md). The web portal may be presented directly from an HTML-capable application. Increasingly, data is provided through what are known as [REST](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) API services, which enables machine-to-machine interaction using web protocols. What all this means is that when we're engaged to do a penetration test, we're likely to be wanting to do a significant part of it on web-based services. To do this effectively, we need to have testing tools which understand web protocols and provide the capabilities we need to work with them. There are many web testing tools available, from the simple systems, such as WhatWeb; to dedicated web [Penetration Testing](../../Skills/Cybersecurity/Penetration%20Testing.md) tools, such as the Open [Web Application Security](../../Skills/Cybersecurity/Web%20Application%20Security.md) Project's Zed Attack Proxy. However, the tool of choice for the professional web pen tester is [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md). Burp Suite is a complete solution
>
> **[1:35](https://www.linkedin.com/learning/burp-suite-essential-training/what-is-burp-suite-29767190?u=76281980&t=95)** and an extendable framework for doing web penetration testing. It can scan a website and spider its way to discover every page. It can check the website for vulnerabilities. It can sit in between a user and a website as a proxy and monitor and manipulate traffic. It can be used to create and send test messages into websites and applications. PortSwigger provides a set of Professional Versions of Burp Suite plus a limited-functionality Community Version, which is free of charge. The Community Edition is a great tool to start with, but be aware that it doesn't have some of the advanced features in the Professional Edition. In particular, it doesn't come with active website scanning and the advanced AI capabilities that have been introduced into Burp Suite starting at the 2025 Edition.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (4), [HTML](../../Skills/Web%20Development/HTML.md) (3), [Penetration Testing](../../Skills/Cybersecurity/Penetration%20Testing.md) (2), [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) (1), [JavaScript](../../Skills/Software%20Development/JavaScript.md) (1)
> **Env Vars:** html (3), asp (1), php (1), rest (1), api (1)
> **Definitions:** is a  (2), known as (1)
> **Analogies:** such as (3)
> **CLI Commands:** make (1), php (1)
> **Warnings:** be aware (1)
> **Speakers:** - [instructor] (1)

#### [Getting to know Burp Suite](https://www.linkedin.com/learning/burp-suite-essential-training/getting-to-know-burp-suite-29768211?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/getting-to-know-burp-suite-29768211?u=76281980&t=0)** - [Narrator] Let's take a first look at the [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) tool and get familiar with what it offers. We won't go into too much detail here, as we'll be covering a lot of the tools' functions as we go through the course. The Burp Suite Community Edition comes as one of the tools pre-built into Kali, and we can find it in the Reconnaissance menu. In Kali's top ribbon, I've set up some favorite applications for quick access. One of these is Burp Suite Professional, which I've installed. For now, let's select Applications, Reconnaissance, and the Community Burp Suite from the top of the list. When Burp Suite starts, it asks what kind of project we want, and we'll accept the default temporary project. And we'll start Burp Suite using its default settings. The Community Edition only allows temporary projects, and we need to use the Professional version if we want to store projects on disk, which is usually required when doing a full customer website test. However, the temporary project will be fine for this first look at Burp Suite. Burp Suite creates a new project and opens the main screen. The Burp Suite menu is at the top left and offers six main menu items, Burp, Project, Intruder, Repeater, View, and Help. Below the menu is the Burp activity ribbon with the Dashboard selected. In addition, as we go through the course,
>
> **[1:33](https://www.linkedin.com/learning/burp-suite-essential-training/getting-to-know-burp-suite-29768211?u=76281980&t=93)** we'll see that we can call on a context menu to provide a shortcut to many of the functions we need. This gives us a number of ways of doing the same things in Burp Suite, and you'll develop your own style of use as you gain experience with it. At first entry, we're shown as running on a live passive crawl of all proxy traffic. This will enable Burp Suite to process traffic as we browse a website. Note that the community version of Burp Suite doesn't support active web scans, but we'll check out that capability in Burp Suite Pro later in the course. So let's go to Proxy. Open browser. And we'll go to [http://192.168.1.98](http://192.168.1.98).
>
> **[2:30](https://www.linkedin.com/learning/burp-suite-essential-training/getting-to-know-burp-suite-29768211?u=76281980&t=150)** And we see the Metasploitable site. We'll select Mutillidae. [OWASP](../../Skills/Cybersecurity/OWASP.md) Top 10. Injection. And if we go back and check the dashboard, we can see the requests we've sent to the web server. And to the right, a summary. Let's check out Target, Site map. The site map is the main screen we use when we're working with targets, and we can see our target web tree at the left and the message exchanges to the right of that. If we open the tree, we can see the mutillidae page appears in its own node. And if we open that, we can check what we've seen in the Mutillidae page. Below the message exchanges, we have the details of the request and response messages relating to the highlighted exchange. We can select the layout we want to use for these requests and responses, either horizontally or vertically, or as two tabs in the same panel. It's entirely personal preference as to how you work with this panel. To the right of these, we have the Inspector panel. The Inspector provides key extracts from messages to save us having to delve into the message itself. Let's take a look at Scope.
>
> **[4:05](https://www.linkedin.com/learning/burp-suite-essential-training/getting-to-know-burp-suite-29768211?u=76281980&t=245)** In Proxy mode, Burp Suite will capture all the traffic, but we might want to be more selective. The Scope setting allows us to define the scope of the work we're doing by including or excluding URLs, and will allow us to filter traffic based on that. This helps avoid clutter distracting us from the main messages we need to see. Let's click on Add. And enter [http://192.168.1.98](http://192.168.1.98).
>
> **[4:42](https://www.linkedin.com/learning/burp-suite-essential-training/getting-to-know-burp-suite-29768211?u=76281980&t=282)** Okay. And we'll limit traffic to just those messages. The final item in the Target functions is the Issues, which provides a handy reference to the issues that Burp Suite knows about and can highlight for us through its auditing. Moving on to Proxy, we have five items here, Intercept, HTTP history, [WebSockets](../../Skills/Web%20Development/WebSocket.md) history, Match and replace, and Proxy settings. Let's start with Proxy, Intercept. This is where we can choose to intercept and hold messages so that we can modify them prior to forwarding them onto the website or even dropping them entirely. We can see that interception is off. In the main panel, we can see that we have the option to open a browser in order to work with a target directly from Burp Suite, which we've done. We can also use Kali's browser and direct it through to Burp Suite. We'll see how to do that shortly. PortSwigger kindly provides some documentation links on this page in case we need help understanding how to set up and use a proxy, and you might like to take a look at those later. HTTP history and WebSockets history provide a record of each of the two message streams, retaining a record of all messages that have transited, even if they're out of scope. We can annotate these records if we want to take notes as we're working through the pentesting, and we can filter and sort the records as needed. WebSockets are connections
>
> **[6:15](https://www.linkedin.com/learning/burp-suite-essential-training/getting-to-know-burp-suite-29768211?u=76281980&t=375)** used to enable machine-to-machine interaction. They're set up via an HTTP connection establishment exchange, and then interact using their own style of message. Modern web applications that use WebSockets will typically use [JSON](../../Skills/Web%20Development/JSON.md) packets to exchange information. Burp Suite is able to work with this traffic by capturing [WebSocket](../../Skills/Web%20Development/WebSocket.md) exchanges, and then enabling replay. Match and replace is an advanced function that enables us to change parts and messages as they're passed through. This can be a useful feature once we've mastered the basics of Burp Suite. Proxy settings is where we set up the proxy port to listen on, or in fact, multiple proxy ports. We'll just be using a single proxy port, but Burp Suite has a very sophisticated approach to multi-proxying, which can meet the most demanding pentesting requirements. We can see that we're actively listening on port 8080. Burp Suite offers an extensive selection capability to enable us to select what we intercept based on specific parts of that message stream. If we scroll down, we can see that we set to intercept all traffic, except for files which have specific extensions. Below that, we see that we're also set to intercept server responses to our requests. The next panel down shows that we're configured to intercept WebSocket client-to-server and server-to-client messages. The next set of options
>
> **[7:49](https://www.linkedin.com/learning/burp-suite-essential-training/getting-to-know-burp-suite-29768211?u=76281980&t=469)** includes one we may find useful from time to time, which is to unhide hidden fields in a response, so that we can see everything on the page. Below that, we get a repeat of the automatic match and replace capability. There's much more to explore in the setting section, and once you've started using Burp Suite, you'll want to come back and tune options to your liking. We can see at the bottom left of the Burp Suite screen, there's links to the Event log and issues. If we select Event log, we get a screen showing any events that have been recorded during our session. When we click on issues, we find this is a Burp Suite Pro capability, so we'll check this out later in the course when we look at Burp Suite Pro. We'll be looking at the remaining capabilities of Burp Suite as we progress through the course. So we'll leave our first look here. Before we leave, let's touch quickly on the Collaborator. If we're using Burp Suite Professional, Burp Suite uses a collaboration server to support certain [Forms](../../Skills/Web%20Development/Forms.md) of analysis. The default is to use the public PortSwigger collaboration server. This means that when we're doing scans, Burp Suite will use the collaboration server address in a target request, and after sending the test message to the target, can query the collaboration server to check whether the target interacted with it. An example of where we might do this
>
> **[9:22](https://www.linkedin.com/learning/burp-suite-essential-training/getting-to-know-burp-suite-29768211?u=76281980&t=562)** is when checking for a blind [SQL](../../Skills/Data%20Science/SQL.md) vulnerability. PortSwigger has designed the collaboration server to be safe to use, but if using a public server is a concern for you, then you can disable it or configure your own private collaboration server.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (29), [Websockets](../../Skills/Web%20Development/WebSocket.md) (4), [WebSocket](../../Skills/Web%20Development/WebSocket.md) (2), [OWASP](../../Skills/Cybersecurity/OWASP.md) (1), [JSON](../../Skills/Web%20Development/JSON.md) (1)
> **UI Navigation:** go to (2), click on (2), open the (1), select the (1), scroll down (1)
> **Env Vars:** http (3), owasp (1), json (1), sql (1)
> **Prerequisites:** set up (4), configure (1)
> **CLI Commands:** find (3), node (1)
> **Definitions:** is a  (2), is an  (1), means that (1)
> **URLs:** [http://192.168.1.98](http://192.168.1.98) (2)
> **Versions:** 192.168.1 (2)

#### [Proxying web traffic](https://www.linkedin.com/learning/burp-suite-essential-training/proxying-web-traffic?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/proxying-web-traffic?u=76281980&t=0)** - [Malcolm] When we're testing websites, we'll often use a tool such as [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) to intercept web traffic and allow us to inspect the web messages, change them, and insert new ones. This is known as proxying. When we normally connect, traffic would go from our browser directly to the website. When we use Burp Suite as a proxy, that goes from the browser into Burp Suite and is then sent onto the web application. Burp Suite's set up to do this and includes its own browser so that we can work directly from Burp Suite. However, if you want to use an external browser such as Kali's Firefox, then all we need to do is to configure it to direct its web traffic to Burp Suite. Let's see how we do that. Let's open our Firefox browser in Kali. This by default will directly connect to the website. To change Firefox to go via our proxy, we select the options menu at the top right and preferences. And we scroll down to network settings. In settings with can see that we're currently set for no proxy. To proxy through Burp Suite we'll select manual proxy. We'll be running Burp Suite as a proxy in Kali, so the IP address for HTTP traffic is our local host, 127.0.0.1. I've already set the port to 8080, and we'll use the proxy settings for FTP and HTTPS traffic as well. We can click okay. And we're set up to use a proxy. Before we leave, let's take a quick look
>
> **[1:34](https://www.linkedin.com/learning/burp-suite-essential-training/proxying-web-traffic?u=76281980&t=94)** at how we might use Burp Suite to intercept web traffic from an [Android](../../Glossary/Sdk/Android.md) phone. We can get to the proxy settings by long press on the network name and selecting modify network, check show advanced options, and select proxy manual. And then we get the proxy setup screen. All we need to do now is to set the proxy address to the IP address of our server hosting Burp Suite set the port to 8080 and we're ready to proxy our mobile traffic.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (10), [Android](../../Glossary/Sdk/Android.md) (1)
> **Prerequisites:** set up (2), configure (1), setup (1)
> **Env Vars:** http (1), ftp (1), https (1)
> **Tools:** firefox (3)
> **UI Navigation:** select the (1), scroll down (1)
> **Analogies:** such as (2)
> **Versions:** 127.0.0 (1)
> **Definitions:** known as (1)

#### [Using Burp Suite as a proxy](https://www.linkedin.com/learning/burp-suite-essential-training/using-burp-suite-as-a-proxy?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/using-burp-suite-as-a-proxy?u=76281980&t=0)** - [Instructor] We've got [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) open, so let's check Burp's proxy settings. We'll select proxy, intercept. We'll turn off intercept. And we'll open the browser. And we now have Burp Suite's version of the Chrome browser running. And let's navigate to 10.2.20. And here we have the Metasploitable server. Back in Burp Suite at target, site map, we can see that we've captured the web traffic to and from Metasploitable. We can expand the web tree in the left-hand pane to see the pages that we've found. And some that are referenced from that and we can right click on the top URL to get a context menu. Note, there isn't an option to spider or crawl the website as the Community Edition only records what we visit when we're navigating a site. We can see the list of message exchanges at the top right and the request and response messages for the currently selected exchange are shown in the panel below. The top item in the list is the page we navigated to. And Burp Suite shows us the links that we can navigate to from that page. If we click on Mutillidae, we can see that it has the request ready to go but no response. We can send this request from within Burp Suite or we can go back to the browser, and click on the Mutillidae link. Now when we go back to Burp Suite,
>
> **[1:33](https://www.linkedin.com/learning/burp-suite-essential-training/using-burp-suite-as-a-proxy?u=76281980&t=93)** we can see that the Mutillidae request and some additional page requests have been logged as have a lot more pages that can be selected from the Mutillidae page. If we look at the response message, we can see that we've found a comment, which tells us the password to the database and suggests that no one will ever see it. An early win using Burp Suite. We've already seen that in the target scope settings, we can include or exclude URLs from our scope. However, there's another way to do this. We can select, for example, Mutillidae in the website tree and right click. And we have an option to add to scope. Let's do that. Burp Suite now pops up a message indicating that we can stop collecting out-of-scope items, and this will help us focus on the target information we're interested in. And we'll do that. Now if we check in target, scope, we can see that this is now included in the scope panel. Now, in the browser, when we select DVWA and go back to Burp Suite, we can see that we didn't collect the DVWA page because it's out of scope. Back in target, scope, we can manually add [http://2.20/dvwa](http://2.20/dvwa)
>
> **[3:04](https://www.linkedin.com/learning/burp-suite-essential-training/using-burp-suite-as-a-proxy?u=76281980&t=184)** to our sites of interest. We can visit that again in the browser and back in Burp Suite, we can see that we're now collecting DVWA traffic as well. At the dashboard, we can see that at the top right, we have a link to find out more about the Burp Suite Professional additional. Let's have a look at that. We're sent to the PortSwigger website and if we scroll down, we can see a brief summary of what's in the Community Edition and the extra features in the Professional Edition. Let's leave the Community Edition, and let's take a quick look at the Professional Edition. We'll select Burp Suite from the top ribbon and we see the Professional Edition starts up. We'll skip the update. Again, we'll take the temporary default project and the Burp Suite defaults. We can see the main dashboard screen pretty much as it is in the Community Edition. Let's switch off intercepts. Open the browser. And again, visit Metasploitable. 10.0.2.20. In our target site map,
>
> **[4:40](https://www.linkedin.com/learning/burp-suite-essential-training/using-burp-suite-as-a-proxy?u=76281980&t=280)** we can again expand 10.0.2.20 in the left-hand panel and we see the same messages and forward links that we saw in the Community Edition. However, if we right click, we can now see that we have options to passively and actively scan this host. Passive scanning just spiders or crawls the website, finding all the pages, while active scan tests for vulnerabilities as it does so. Let's actively scan. And we quickly see the pages being scanned and problems being registered in the right-hand issues pane.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (13)
> **UI Navigation:** click on (3), open the (2), navigate to (2), scroll down (1)
> **Env Vars:** dvwa (3), url (1)
> **Versions:** 10.0.2 (2), 10.2.20 (1), 2.20 (1)
> **Cross-References:** go back to (3)
> **CLI Commands:** find (1)
> **URLs:** [http://2.20/dvwa](http://2.20/dvwa) (1)
> **Analogies:** for example (1)

#### [Setting up additional targets](https://www.linkedin.com/learning/burp-suite-essential-training/setting-up-additional-targets?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/setting-up-additional-targets?u=76281980&t=0)** - [Instructor] We've already looked at Metasploitable, but it's useful to have a few systems to test against. The broken web application from [OWASP](../../Skills/Cybersecurity/OWASP.md) offers a number of useful web apps that we can use for testing. And it's available as a virtual machine appliance that we can download. I've downloaded it and imported it into VirtualBox. I've started up the broken web app, so let's browse to it. 10.0.2.22. And here we have the broken web application server. It incorporates a number of training and testing platforms, such as WebGoat, RailsGoat, the original Damn Vulnerable Web Application, a useful web testing trainer called Security Shepherd, and Mutillidae II, an updated version of the website that we looked at in Metasploitable. There's also a number of older real-world applications, such as OrangeHRM. The broken web application is a testing solution in its own right but also provides a useful target that we can use to exercise our skills with [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md). The Xtreme Vulnerable Web Application is a [PHP](../../Skills/Software%20Development/PHP.md) [SQL](../../Skills/Data%20Science/SQL.md) website, which we can run on our Kali system. Let's start up our Apache and [MySQL](../../Skills/Software%20Development/MySQL.md) services. Sudo service apache2 start.
>
> **[1:32](https://www.linkedin.com/learning/burp-suite-essential-training/setting-up-additional-targets?u=76281980&t=92)** Sudo service mysql start.
>
> **[1:40](https://www.linkedin.com/learning/burp-suite-essential-training/setting-up-additional-targets?u=76281980&t=100)** And then let's go to our web root and clone the XVWA application. Cd /var/www/[HTML](../../Skills/Web%20Development/HTML.md). And we'll sudo [Git](../../Skills/Software%20Development/Git.md) clone [https://github.com/s4n7h0/xvwa.git](https://github.com/s4n7h0/xvwa.git).
>
> **[2:14](https://www.linkedin.com/learning/burp-suite-essential-training/setting-up-additional-targets?u=76281980&t=134)** Okay, let's set up a user for XVWA and create the XVWA database. Sudo mysql -u root -e create database
>
> **[2:36](https://www.linkedin.com/learning/burp-suite-essential-training/setting-up-additional-targets?u=76281980&t=156)** xvwa. Sudo mysql -u root -e grant all privileges on *.* to xman@localhost
>
> **[3:14](https://www.linkedin.com/learning/burp-suite-essential-training/setting-up-additional-targets?u=76281980&t=194)** identified by xman. We now need to configure this account in XVWA. Sudo nanoxvwa/config.php.
>
> **[3:36](https://www.linkedin.com/learning/burp-suite-essential-training/setting-up-additional-targets?u=76281980&t=216)** And we need to change root to xman. And the password to xman. Okay. Now let's go to XVWA and complete the setup. Okay. We won't be using these targets in the course but you might want to use them for your own practice with Burp Suite.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [MySQL](../../Skills/Software%20Development/MySQL.md) (4), [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (2), [PHP](../../Skills/Software%20Development/PHP.md) (2), [Git](../../Skills/Software%20Development/Git.md) (2), [OWASP](../../Skills/Cybersecurity/OWASP.md) (1)
> **CLI Commands:** sudo (6), mysql (4), php (2), git (2), apache (1)
> **Env Vars:** xvwa (5), owasp (1), php (1), sql (1)
> **Prerequisites:** set up (1), configure (1), setup (1)
> **UI Navigation:** go to (2)
> **Definitions:** is a  (2)
> **Analogies:** such as (2)
> **File Paths:** nanoxvwa/config.php (1)


### 2. Scanning

[↑ Back to Table of Contents](#table-of-contents)

#### [Crawling the website](https://www.linkedin.com/learning/burp-suite-essential-training/crawling-the-website?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/crawling-the-website?u=76281980&t=0)** - [Instructor] Let's use [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) Professional Edition and take a deeper look at crawling a website. We'll switch off intercept, open the browser, and we'll visit 10.0.2.20, which is our Metasploitable2 server.
>
> **[0:28](https://www.linkedin.com/learning/burp-suite-essential-training/crawling-the-website?u=76281980&t=28)** In our site map, we can expand 10.0.2.20 in the left-hand panel and we can see our visited page and the forward links. Let's right click and open the scan panel. Here we can see the scan parameters we set to crawl and audit the URL 10.0.2.20 using HTTP and HTTPS. We'll not make any changes so let's select OK. And we can see the website tree is being populated.
>
> **[1:06](https://www.linkedin.com/learning/burp-suite-essential-training/crawling-the-website?u=76281980&t=66)** Back at the dashboard, we can see in the lower right pane that the crawler's started. We can scroll to see the crawl happening. Crawling a website takes a while, so we'll wait until this finishes. Once the crawl finishes, Burp Suite begins its audit. And we can see more problems appearing in the top right-hand issues pane. Back in the site map, we can see red dots starting to appear beside pages with high severity issues. If we click on mutillidae, we can see in the lower right pane that it's vulnerable to file path manipulation. We can also click on an issue in the top right-hand pane and get the details shown together with the relevant web page. The audit will take quite a while but let's see what we have so far. Let's take a look at the OS command injection and the web home entry. We can see not only the advisory in the lower pane but also two request and response messages.
>
> **[2:13](https://www.linkedin.com/learning/burp-suite-essential-training/crawling-the-website?u=76281980&t=133)** Sometimes we'll be doing authenticated scans or we'll have found credentials in some way. If we have credentials to use, we can add them. We do that, the scan page by selecting application login. And we can add a new application login, perhaps DVWA with the username of admin
>
> **[2:43](https://www.linkedin.com/learning/burp-suite-essential-training/crawling-the-website?u=76281980&t=163)** and password is password. This then allows Burp Suite to use the credentials when it sees the login form on the website. And allows further crawling of the pages behind the login page.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (3)
> **Env Vars:** url (1), http (1), https (1), dvwa (1)
> **UI Navigation:** open the (2), click on (2)
> **Versions:** 10.0.2 (3)
> **CLI Commands:** make (1)
> **Speakers:** - [instructor] (1)

#### [Finding hidden webpages](https://www.linkedin.com/learning/burp-suite-essential-training/finding-hidden-webpages?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/finding-hidden-webpages?u=76281980&t=0)** - [Instructor] It's not unusual to find a web server which has a number of web applications, each with their own route or has special administrative pages in the website, which are accessible only by direct reference and not linked at all to the main web route. As an example, [PHP](../../Skills/Software%20Development/PHP.md) web applications may have a standalone PHP info or my PHP admin page. Let's take a look at one of the servers at the main Hack The Box lab at address 10.10.10.191. This is a target called Blunder. We can use special tools, such as [Dirb](../../Glossary/Tool/Dirb.md), [Gobuster](../../Glossary/Tool/Gobuster.md) and DirBuster to look for hidden web pages but we also have this capability directly available in [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md). Let's take a look at how Burp Suite finds pages, which are not directly linked to the main web application. We'll switch off intercept, and then go to target, scope, and we'll add 10.10.10.191 to the target code. This will focus our search results. Okay, let's go back to proxy and open a browser. And we'll visit 10.10.10.191. Okay, let's go to the site map. Target, site map. We can expand the URL to see that we've got the main route page. And another page called bl-kernel.
>
> **[1:35](https://www.linkedin.com/learning/burp-suite-essential-training/finding-hidden-webpages?u=76281980&t=95)** There are also some other links visible on these pages which haven't yet been visited. Let's right click and select Scan. We'll just do a crawl using HTTP only to find all the pages linked from the route. Okay. We can see the crawl proceeding at the dashboard page.
>
> **[2:05](https://www.linkedin.com/learning/burp-suite-essential-training/finding-hidden-webpages?u=76281980&t=125)** Let's come back when we've finished the crawl. Okay, we've finished the scan and visited the pages we'd seen but we've not added any further folders. Now let's right click and select engagement tools, discover content. We need to configure the discovery, so let's select config. We'll set the depth to two, switch the internal lists off. And we'll select the custom directory list
>
> **[2:49](https://www.linkedin.com/learning/burp-suite-essential-training/finding-hidden-webpages?u=76281980&t=169)** or DirBuster's medium file. We'll also uncheck some of the extensions. And we'll go back to control, and set the session running. We can go to the site map shown on the discovery panel. And we see some additional entries start to be added. We quickly find another folder called icons. And we've also found one called admin. And if we go to the browser and look at our admin page, we see a BLUDIT login. And BLUDIT is a flat file [Content Management](../../Skills/Web%20Development/Content%20Management.md) system. As with the other website discovery tools, the success we get by doing content discovery very much depends upon the quality of the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) list we use and in some cases, the way in which we manipulate web content to form special purpose additional word list entries.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [PHP](../../Skills/Software%20Development/PHP.md) (3), [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (2), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (2), [Dirb](../../Glossary/Tool/Dirb.md) (1), [Gobuster](../../Glossary/Tool/Gobuster.md) (1)
> **Env Vars:** php (3), bludit (2), url (1), http (1)
> **CLI Commands:** find (3), php (3)
> **UI Navigation:** go to (4), select the (1)
> **Versions:** 10.10.10 (3)
> **Cross-References:** go back to (2)
> **Definitions:** is a  (2)
> **Analogies:** such as (1)

#### [Understanding message content](https://www.linkedin.com/learning/burp-suite-essential-training/understanding-message-content?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/understanding-message-content?u=76281980&t=0)** - [Malcolm] We'll be spending a lot of time looking at messages. So it's useful to really understand how [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) presents messages to us, and what's in them. Let's load some data by visiting Mutillidae on our meta exploitable server. We'll switch off intercept, open the browser, and we'll navigate to 10.0.2.20, Mutillidae.
>
> **[0:33](https://www.linkedin.com/learning/burp-suite-essential-training/understanding-message-content?u=76281980&t=33)** There were three panels we're interested in regarding messages. The contents panel shows the message exchange with the relevant server, the method and URL on the left and the timestamp, if we scroll to the right. In between, we have the response status, the length of the response, including the header, the type of content, and for [HTML](../../Skills/Web%20Development/HTML.md), the webpage title. Below that, we have the request and response panels, which we've already seen can be displayed as tabs side by side or vertically. The content is displayed in raw readable form as standard, but for the response message. We have the option of pretty form which adjusts the message content alignment, and render form, which shows it as processed HTML. The standard context menu is available as a right click on messages in the content panel. And through the action dropdowns in the request and response panels. The search entry box at the bottom of the request and response panels allow searching of the relevant panel for strings. For example, we can put in web and we see that web is highlighted in the message. The tools icon provides a couple of options we can use when searching, case and regular expression being two of the three.
>
> **[2:07](https://www.linkedin.com/learning/burp-suite-essential-training/understanding-message-content?u=76281980&t=127)** We can also open out the inspector. And this provides a quick look at key areas of interest, such as request attributes, request headers and response headers.
>
> **[2:27](https://www.linkedin.com/learning/burp-suite-essential-training/understanding-message-content?u=76281980&t=147)** We'll often be looking for information in the message body. For example, let's visit the Zero Bank, http:0.[webappsecurity.com](https://webappsecurity.com).
>
> **[2:54](https://www.linkedin.com/learning/burp-suite-essential-training/understanding-message-content?u=76281980&t=174)** And we can sign in using our credentials, the username is the username, and password is the password. Okay, let's go to pay bills, and let's make a payment to Sprint for $75.
>
> **[3:29](https://www.linkedin.com/learning/burp-suite-essential-training/understanding-message-content?u=76281980&t=209)** Let's see what this look like in Burp Suite. If we select Zero Bank in the lefthand list of websites and look down the content pane, we'll see we have a post transaction. When we select that, we can see the payment we made in the body of the message. Know that the input fields from the form are being sent as a string of our items concatenated with ampersands and each item being a keyword, an equal sign, and a value. This is a common way of standard HTTP data being sent. We need to be aware that what we get on the browser may not always be what's in the message. And Burp Suite provides a couple of ways for us to detect that. Let's take a quick look at an anonymous feedback service a small HTML file I've prepared for Carly. There's a copy of this in your exercise folder if you want to follow along. Let's open a [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) website Python minus M, simple HTTP server and we'll run it on port 80. Okay, let's take at that in Burp Suite's browser, 127.0.0.1/ and the file I've got is called heidi.html.
>
> **[5:08](https://www.linkedin.com/learning/burp-suite-essential-training/understanding-message-content?u=76281980&t=308)** Okay, we can send feedback anonymously. Let's put in feedback. I am blowing the whistle and then we'll submit. And we get a nice thank you back for our anonymous feedback. Let's do that again. But before we do that, we'll turn on intercept,
>
> **[5:39](https://www.linkedin.com/learning/burp-suite-essential-training/understanding-message-content?u=76281980&t=339)** and then we'll submit. When we look at the get, we can see that this is a get message with parameters. In this case, the feedback we entered and also our user ID 3487, even though we didn't put that in. Again, these are shown as two items concatenated by an ampersand, each one being a keyword equals and a value. Let's do that once again. And this time before we visit the site, we'll go to proxy options and under response modification we'll check and hide hidden form fields. Okay, now we'll refresh the Heidi page.
>
> **[6:34](https://www.linkedin.com/learning/burp-suite-essential-training/understanding-message-content?u=76281980&t=394)** I switch intercept off, so now when we go to 127.0.0.1/heidi.html
>
> **[6:45](https://www.linkedin.com/learning/burp-suite-essential-training/understanding-message-content?u=76281980&t=405)** we see there's another field on the form. It's a hidden field on the form, which has been populated with a value, but not displayed. We can also go back to our site map and look at the original get request for Heidi.html.
>
> **[7:10](https://www.linkedin.com/learning/burp-suite-essential-training/understanding-message-content?u=76281980&t=430)** And look at the response to the get request. And sure enough, in the form we can see an input type equal hidden and in this case with a fixed value, but it could be filled in with an active fingerprinting code. We may be interested in request message headers so that we can manipulate request parameters on a post message and to access the session IDs in some messages credentials are sent as an authorization header, and in others they may be part of the message body. There are also a number of specific attacks that can be performed on elements of the message header such as web cache poisoning and virtual host brute forcing.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (6), [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (4), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (2)
> **Env Vars:** html (3), http (2), url (1)
> **UI Navigation:** go to (3), open the (1), navigate to (1), click on (1)
> **Analogies:** for example (2), such as (2)
> **File Paths:** heidi.html (2), 127.0.0.1/heidi.html (1)
> **CLI Commands:** python (2), make (1)
> **Versions:** 127.0.0 (2), 10.0.2 (1)
> **Definitions:** is a  (2), is called (1)

#### [Finding missing content](https://www.linkedin.com/learning/burp-suite-essential-training/finding-missing-content?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/finding-missing-content?u=76281980&t=0)** - [Instructor] It's not always obvious what's being sent as messages when using [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md). Let's look at what happens when we are working with an example of a login page. We'll look at another Hack The Box target called Jerry on 10.10.10.95. When we scan this system we find it's got a website running on port 8080. Let's go take a look. Okay, we'll set our target scope to 10.10.10.95
>
> **[0:32](https://www.linkedin.com/learning/burp-suite-essential-training/finding-missing-content?u=76281980&t=32)** and we'll limit it to 8080.
>
> **[0:40](https://www.linkedin.com/learning/burp-suite-essential-training/finding-missing-content?u=76281980&t=40)** We'll go to Proxy, Intercept off, open a browser and visit the website 10.10.10.95:8080.
>
> **[0:59](https://www.linkedin.com/learning/burp-suite-essential-training/finding-missing-content?u=76281980&t=59)** We're presented with the default Tomcat webpage, and we have action buttons on the right for the website the manager and the host manager. Let's try the manager link. This request a user ID and a password. Let's put in tomcat tomcat. Okay, we get a failed login. Let's Cancel to retry. And we see a 401 error for incorrect credentials. So let's have a look at our site map. When we look at the site map, we just see a couple of 200 responses is the two top messages. There's no message sending our credentials with a failed response. However, if we look at the line above the messages panel, it indicates that four XX responses are hidden. Let's click on that line and we get a dropdown box in which we can configure what we want to see. Let's click Show all to make sure we're not missing anything, and Apply it. Now, if we click back in the messages panel, we now get all the messages showing including a 401 response. Let's have a look at it. We can see that it's a request to /manager/[HTML](../../Skills/Web%20Development/HTML.md) and the response
>
> **[2:35](https://www.linkedin.com/learning/burp-suite-essential-training/finding-missing-content?u=76281980&t=155)** is unauthorized. The message is flagged as a potential alert with a clear text submission of password, but it's not shown in the request. Let's go back to the webpage
>
> **[2:53](https://www.linkedin.com/learning/burp-suite-essential-training/finding-missing-content?u=76281980&t=173)** and select Manager again. We'll put in tomcat tomcat. But before we send this, we'll switch on interception, Proxy, Intercept on, and we'll sign in. Now when we send the login message, the /manager/html message pops up complete with an authorization at line four. Let's copy the authorization String.
>
> **[3:33](https://www.linkedin.com/learning/burp-suite-essential-training/finding-missing-content?u=76281980&t=213)** Copy, select Decoder, paste it into the box and decode as Base64. There we have our credential showing as separated with a colon. Let's go back to the browser and select the Manager App and we'll turn Intercept off. And this time we'll put bobcat bobcat and sign in and that failed. Okay, let's try again with kitty kitty
>
> **[4:34](https://www.linkedin.com/learning/burp-suite-essential-training/finding-missing-content?u=76281980&t=274)** but we fail there as well. Lets have a look at the site map again and we can see our 401 message. Let's see what happens when we do this using Kali's Firefox. We'll visit the site 10.10.10.95:8080,
>
> **[5:00](https://www.linkedin.com/learning/burp-suite-essential-training/finding-missing-content?u=76281980&t=300)** we'll select Manager App, and we'll enter the credentials bobcat bobcat,
>
> **[5:12](https://www.linkedin.com/learning/burp-suite-essential-training/finding-missing-content?u=76281980&t=312)** OK. And we get a rejection and we can Cancel the request, and we get the 401 Unauthorized response. Let's take a look at Burp Suite's site map.
>
> **[5:31](https://www.linkedin.com/learning/burp-suite-essential-training/finding-missing-content?u=76281980&t=331)** In this case, we see the request with its 401 response and we can see the authorization at the bottom of the packet and let's copy that. And decode it. And we can see bobcat bobcat. Okay, let's do that again and this time we'll try kitty and kitty, and we fail again. And when we go back to our site map and have a look, we can see we've still only got a 401 but this time we have a different authorization code. And when we have a look at that it's kitty kitty. Burp Suite has replaced our previous calls to /manager/html and only shows in the content panel is the last one. However, we can go to proxy, HTTP history and see the complete set of messages. We can see our early messages that we sent from Burp Suite, followed by four at the bottom which came from Firefox. If we check the bottom four,
>
> **[7:05](https://www.linkedin.com/learning/burp-suite-essential-training/finding-missing-content?u=76281980&t=425)** the top one shows a message without the authorization code followed by one with the authorization code. And let's copy that, go to Decoder, and we can see that's bobcat bobcat. And the bottom two the first has no authorization code and the second has the authorization code. And you can check the final authorization code and that's kitty. We've demonstrated a number of points but the fundamental learning is to know where to go if you're not seeing what you need to see in the main Burp Suite panel.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (5), [HTML](../../Skills/Web%20Development/HTML.md) (3)
> **UI Navigation:** go to (3), click on (1), dropdown (1), select the (1)
> **Versions:** 10.10.10 (4)
> **Ports:** :8080 (2), port 8080 (1)
> **Cross-References:** go back to (3)
> **CLI Commands:** find (1), make (1)
> **Tools:** firefox (2)
> **Env Vars:** http (1)


### 3. Man in the Middle

[↑ Back to Table of Contents](#table-of-contents)

#### [Intercepting bank transactions](https://www.linkedin.com/learning/burp-suite-essential-training/intercepting-bank-transactions?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/intercepting-bank-transactions?u=76281980&t=0)** - Changing the content of messages is very easy with [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md). We'll use the zero [Banking](../../Skills/Software%20Development/Banking.md) site as an example of how we do this. Let's navigate to the zero online banking site. It's HTTP, zero dot web app [security.com](https://security.com) and we'll log in with the credentials literally of username and password. Username, and password. I'll select transfer funds. I can see that I have a thousand dollars in my savings account. I'll transfer $10 from savings to brokerage.
>
> **[0:56](https://www.linkedin.com/learning/burp-suite-essential-training/intercepting-bank-transactions?u=76281980&t=56)** And a comment of a small donation. And continue. And we get a verification screen. I'll now go back to Burp Suite. I'll now set intercept on, and submit. The request message pops up in Burp Suite with the transfer amount of $10. I'll change that, to 99, and switch intercept off. Back in the bank, I can see verification that the transaction amount of $99 has been transferred. If we're using a public [wifi](../../Glossary/Standard/Wi-Fi.md) hotspot to do our banking, we're leaving ourselves open to a man in the middle attack, and to the attacker changing not only the amount we're remitting, but also the account it's going to.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (3), [Banking](../../Skills/Software%20Development/Banking.md) (3), [Wifi](../../Glossary/Standard/Wi-Fi.md) (1)
> **URLs:** [security.com](https://security.com) (1)
> **Env Vars:** http (1)
> **Cross-References:** go back to (1)
> **UI Navigation:** navigate to (1)
> **Speakers:** - changing (1)

#### [Exploiting headers](https://www.linkedin.com/learning/burp-suite-essential-training/exploiting-headers?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/exploiting-headers?u=76281980&t=0)** - [Instructor] Let's see how we can use [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) on message headers to gain information. We'll be using the Shocker system on Hack The Box for this test. Okay, let's visit the Shocker system on 10.10.10.56. And it's a bug. When we look at the site map, we don't have a great deal here. So let's do a scan. And we'll crawl to see what else we can see. And if we look at the dashboard, the crawl's started and it's completed. And there's nothing else there. Okay, let's now do a discovery with our engagement tools, discover content. We'll set the configuration to depth of two. We'll select a medium text directory list. And we won't know the testing for any extensions. So we just look for folders. And we'll start that. And wait and see what we get. Okay, so we very quickly get a cgi-bin folder. We might want to go into that in a little bit more detail. So let's stop this discovery and do another one focused just on cgi-bin. So we'll stop this. Engagement tools, discover content.
>
> **[1:36](https://www.linkedin.com/learning/burp-suite-essential-training/exploiting-headers?u=76281980&t=96)** This time we'll limit it to the cgi-bin folder. Again recurse to a depth of two. We'll just use the built-in short list for this test. And we'll look for folders but we'll also look for the CGI and the SH file extensions for files.
>
> **[2:08](https://www.linkedin.com/learning/burp-suite-essential-training/exploiting-headers?u=76281980&t=128)** Okay. And we'll set that running. And again wait and see what we get. Okay, we've now got a hit on a file user.sh. So let's close the content discovery. And go back to our browser and look for cgi-bin/user.sh.
>
> **[2:36](https://www.linkedin.com/learning/burp-suite-essential-training/exploiting-headers?u=76281980&t=156)** Okay, this comes back as an uptime test script result. Let's see what Burp Suite made of it in the site map. And it's a pretty straightforward call and response. There's a well-known attack on sites hosting Bash scripts called Shellshock and we can invoke it using a custom header. Let's see if this site's vulnerable. We'll right click on the GET exchange and send it to Repeater. Opening Repeater, we can send the message. And we get the response as we got before. We'll now replace the user agent with the special Shellshock string. Open, close bracket, curly open, colon, semicolon, curly, close and then echo, bin/bash -c whoami? And we'll send that and this time, we get back the username Shelly. We've been able to use the Shellshock attack to get command execution. The strange sequence of characters before echo is the Shellshock magic string. Let's change that to instead of whoami to cat /etc/password.
>
> **[4:15](https://www.linkedin.com/learning/burp-suite-essential-training/exploiting-headers?u=76281980&t=255)** And send that again. And we now have the full password file dumped out. We can also dump out Shelly's home folder
>
> **[4:30](https://www.linkedin.com/learning/burp-suite-essential-training/exploiting-headers?u=76281980&t=270)** with ls /home
>
> **[4:38](https://www.linkedin.com/learning/burp-suite-essential-training/exploiting-headers?u=76281980&t=278)** /shelly. And so we can now use the cat command to dump out the user text file and get the user flag.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (2)
> **CLI Commands:** cat (2), ls (1)
> **File Paths:** user.sh (1), cgi-bin/user.sh (1)
> **Tools:** bash (2)
> **API Endpoints:** get  (1)
> **Env Vars:** cgi (1)
> **Versions:** 10.10.10 (1)
> **Cross-References:** go back to (1)

#### [Inserting an SQL injection via Burp Suite](https://www.linkedin.com/learning/burp-suite-essential-training/inserting-an-sql-injection-via-burp-suite?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/inserting-an-sql-injection-via-burp-suite?u=76281980&t=0)** - [Instructor] We'll often see websites which are supported by [SQL](../../Skills/Data%20Science/SQL.md) [Databases](../../Skills/Software%20Development/Databases.md), either built into the platform or on a backend server. [SQLmap](../../Glossary/Tool/SQLmap.md) is a key tool to use on these sites to identify the [SQL server](../../Skills/Software%20Development/Microsoft%20SQL%20Server.md) and to determine whether it's exploitable. [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) and SQLmap are often used together. Let's see how we can use them as a tool set to gain access to an SQL database, using the Europa server which we have on our [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) learning lab. Let's make sure the Europa Corp admin portal, which we found using our previous reconnaissance, is in our host file. sudo nano /etc/hosts. And we'll add 10.10.10.22, admin-portal.europacorp.[htb](../../Glossary/Service/HackTheBox.md).
>
> **[1:04](https://www.linkedin.com/learning/burp-suite-essential-training/inserting-an-sql-injection-via-burp-suite?u=76281980&t=64)** And we'll save that. Okay. Now, in Burp Suite, let's set the target scope, and we'll add in [https://admin-portal.europacorp.htb](https://admin-portal.europacorp.htb).
>
> **[1:32](https://www.linkedin.com/learning/burp-suite-essential-training/inserting-an-sql-injection-via-burp-suite?u=76281980&t=92)** Okay, and proxy intercept off. Open a browser, and visit [https://admin-portal.europacorp.htb](https://admin-portal.europacorp.htb).
>
> **[1:56](https://www.linkedin.com/learning/burp-suite-essential-training/inserting-an-sql-injection-via-burp-suite?u=76281980&t=116)** The portal is looking for an email address and a password. Let's send in a request with a test email address and then check the message exchanges in Burp Suite. So we'll test@test.nz. And for the password, we'll put in password and log in.
>
> **[2:24](https://www.linkedin.com/learning/burp-suite-essential-training/inserting-an-sql-injection-via-burp-suite?u=76281980&t=144)** Okay. In our target site map, we can see we've recorded our login post. And when we check it out, we can see that our credentials are at the bottom of the message. So let's copy them. And we can use SQLmap to check the parameter string containing the credentials we're posting on the login [PHP](../../Skills/Software%20Development/PHP.md) form, and we can use the --data option to provide the data portion of the post and the -dbms option to force SQLmap to focus on the [MySQL](../../Skills/Software%20Development/MySQL.md) database. So we'll use SQLmap -u, and we're going to be going to https/admin-portal.europacorp.htb/login.php --data equals,
>
> **[3:39](https://www.linkedin.com/learning/burp-suite-essential-training/inserting-an-sql-injection-via-burp-suite?u=76281980&t=219)** and we'll drop in the string from the message,
>
> **[3:48](https://www.linkedin.com/learning/burp-suite-essential-training/inserting-an-sql-injection-via-burp-suite?u=76281980&t=228)** and --dbms equals=mysql. Okay. And we'll take the defaults. Okay, SQLmap's finished, and we can see that we've now identified three ways to inject SQL. Let's list out the databases. So we'll reissue the command and we'll ask it to list the databases.
>
> **[4:25](https://www.linkedin.com/learning/burp-suite-essential-training/inserting-an-sql-injection-via-burp-suite?u=76281980&t=265)** And we can see we have the information schema and the admin databases, and we can now see what tables are in the admin database. So we'll select the database as admin... And request the tables. And we have a users table. So again, let's set the table to users and just dump out the contents. And here we have our users and password hashes.
>
> **[5:11](https://www.linkedin.com/learning/burp-suite-essential-training/inserting-an-sql-injection-via-burp-suite?u=76281980&t=311)** Let's take this one step further. We know from SQLmap that there are five columns in the login query table. Let's select the login post request, right-click on it, and send it to the repeater. We'll go to the repeater and use the knowledge we got from SQLmap to inject a union command into our request. Let's insert, after the email address, "+or+1=1+limit+1+--+%20,
>
> **[6:00](https://www.linkedin.com/learning/burp-suite-essential-training/inserting-an-sql-injection-via-burp-suite?u=76281980&t=360)** and let's send that. And when we send this, we get to redirect. And if we follow the redirection... We can see that we're logged in to the website admin. We can take the actions and request in the browser in the original session. And if we copy the URL and paste it in...
>
> **[6:38](https://www.linkedin.com/learning/burp-suite-essential-training/inserting-an-sql-injection-via-burp-suite?u=76281980&t=398)** We've got the admin portal. We've successfully used Burp Suite to inject an SQL union command to circumvent the authentication and deliver admin website access.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [SQLmap](../../Glossary/Tool/SQLmap.md) (8), [SQL](../../Skills/Data%20Science/SQL.md) (4), [Databases](../../Skills/Software%20Development/Databases.md) (4), [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (4), [Htb](../../Glossary/Service/HackTheBox.md) (4)
> **Env Vars:** sql (5), php (1), url (1)
> **CLI Commands:** php (2), mysql (2), make (1), sudo (1)
> **UI Navigation:** select the (2), right-click (1), go to (1)
> **URLs:** [https://admin-portal.europacorp.htb](https://admin-portal.europacorp.htb) (2)
> **File Paths:** https/admin-portal.europacorp.htb/login.php (1)
> **Versions:** 10.10.10 (1)
> **Definitions:** is a  (1)

#### [Saving request messages for further exploitation](https://www.linkedin.com/learning/burp-suite-essential-training/saving-request-messages-for-further-exploitation?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/saving-request-messages-for-further-exploitation?u=76281980&t=0)** - [Instructor] We've looked at how we might obtain data that [SQLmap](../../Glossary/Tool/SQLmap.md) can use, but another way of working with SQLmap is to feed it a complete message. Let's see how we do this using another of the main Hack The Box servers, Falafel. Let's go to Falafel on 10.10.10.73.
>
> **[0:23](https://www.linkedin.com/learning/burp-suite-essential-training/saving-request-messages-for-further-exploitation?u=76281980&t=23)** And we're presented with the FalafeLover's website, with the login page. Let's go and try and log in. Okay, let's try some basics, like admin admin.
>
> **[0:43](https://www.linkedin.com/learning/burp-suite-essential-training/saving-request-messages-for-further-exploitation?u=76281980&t=43)** And we get a message, wrong identification admin. If we try that again with random random,
>
> **[0:58](https://www.linkedin.com/learning/burp-suite-essential-training/saving-request-messages-for-further-exploitation?u=76281980&t=58)** we get a message, try again. The first message is given for a valid user ID but incorrect password. And the second, when the user ID is incorrect. Okay, let's go to our target site map and look at the post message. And in the actions, select Copy to File.
>
> **[1:28](https://www.linkedin.com/learning/burp-suite-essential-training/saving-request-messages-for-further-exploitation?u=76281980&t=88)** And we'll copy that to falafel.text.
>
> **[1:38](https://www.linkedin.com/learning/burp-suite-essential-training/saving-request-messages-for-further-exploitation?u=76281980&t=98)** Now we can run our [SQL](../../Skills/Data%20Science/SQL.md) command using the request packet and the value, wrong identification, which indicates a valid response on username. SQLmap minus R for the request packets. Falafel.text, and minus minus string.
>
> **[2:05](https://www.linkedin.com/learning/burp-suite-essential-training/saving-request-messages-for-further-exploitation?u=76281980&t=125)** Wrong identification.
>
> **[2:13](https://www.linkedin.com/learning/burp-suite-essential-training/saving-request-messages-for-further-exploitation?u=76281980&t=133)** Okay, we found an injection. We can now run this, adding minus minus DBS to list the [Databases](../../Skills/Software%20Development/Databases.md). And we have Falafel and information schema. And again, we can look at our Falafel database,
>
> **[2:36](https://www.linkedin.com/learning/burp-suite-essential-training/saving-request-messages-for-further-exploitation?u=76281980&t=156)** and look at the tables. And we find a user's table. So let's dump that table. Minus T users, minus minus dump.
>
> **[2:58](https://www.linkedin.com/learning/burp-suite-essential-training/saving-request-messages-for-further-exploitation?u=76281980&t=178)** Okay, and we found the user IDs admin and Chris, together with their hashes. We won't go any further, but you could try cracking them if you're interested.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [SQLmap](../../Glossary/Tool/SQLmap.md) (3), [SQL](../../Skills/Data%20Science/SQL.md) (1), [Databases](../../Skills/Software%20Development/Databases.md) (1)
> **Env Vars:** sql (1), dbs (1)
> **UI Navigation:** go to (2)
> **CLI Commands:** find (1)
> **Versions:** 10.10.10 (1)
> **Speakers:** - [instructor] (1)

#### [Injecting commands into messages](https://www.linkedin.com/learning/burp-suite-essential-training/injecting-commands-into-messages?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/injecting-commands-into-messages?u=76281980&t=0)** - [Instructor] Previously, we looked at how to gain access to the admin console in Europa. Let's pick up from there. Let's select the Tools link. This brings up a script which is a template for creating a VPN connection. We can see there's a box to enter an IP address, and we can see in the script the places where this will be inserted. Let's put in an IP address, anything for this test, and then press the generate button below the script panel. 10.10.10.99 and Generate. We can now see the generated script. In itself, it's not much use to us, but let's look at the post message to tools.[PHP](../../Skills/Software%20Development/PHP.md).
>
> **[1:00](https://www.linkedin.com/learning/burp-suite-essential-training/injecting-commands-into-messages?u=76281980&t=60)** We can see the pattern shows IP address, which we expect to be replaced, and the IP address field is the IP address we typed in. This is, in fact, going to be processed in a PHP regular expression replacement function, preg_replace. There's a known feature, vulnerability, or back door, in preg_replace, which allows execution of PHP code. This is triggered by using the E command after the pattern. So we can replace the data we see with the string pattern equals thing one, E, and IP addresses system, and then a command plus text this thing too. In practice, we'll need to replace the two forward slashes in pattern with the two F hex representation. Let's go back and run the generator again, and this time we'll set Intercept on and catch the message, so we can replace the data. Proxy, Intercept on, and we'll go back and Generate. Okay, back in BurpSuite, we have the message intercepted. Let's replace the data with our replacement string pattern equals something, percent to F and E, and IP address equals system ls minus al,
>
> **[2:45](https://www.linkedin.com/learning/burp-suite-essential-training/injecting-commands-into-messages?u=76281980&t=165)** slash and text equals something.
>
> **[3:00](https://www.linkedin.com/learning/burp-suite-essential-training/injecting-commands-into-messages?u=76281980&t=180)** Okay, this string is 68 characters long, so we'll replace the content length with the value 68 and turn Intercept off. Okay, it's a bit messy, but we've got our root directory listing. And let's do that again, and this time we'll change the string to something E and IP address equals
>
> **[3:45](https://www.linkedin.com/learning/burp-suite-essential-training/injecting-commands-into-messages?u=76281980&t=225)** system ls minus al slash home,
>
> **[3:58](https://www.linkedin.com/learning/burp-suite-essential-training/injecting-commands-into-messages?u=76281980&t=238)** and text equals something. And the length this time is 72, and we can turn that off, and we find there's our home directory listing and there's just [John](../../Glossary/Tool/John%20the%20Ripper.md). We know that there's a user.txt in the home directory, so let's use cat to type it out. We'll leave BurpSuite to sort out the message length. So we've been able to inject commands into the message, and we've got the user token.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [PHP](../../Skills/Software%20Development/PHP.md) (3), [John](../../Glossary/Tool/John%20the%20Ripper.md) (1)
> **CLI Commands:** php (3), ls (2), find (1), cat (1)
> **Env Vars:** php (2), vpn (1)
> **File Paths:** tools.php (1), user.txt (1)
> **Code Identifiers:** preg_replace (2)
> **Versions:** 10.10.10 (1)
> **UI Navigation:** select the (1)
> **Exercise Files:** template (1)


### 4. Being an Intruder

[↑ Back to Table of Contents](#table-of-contents)

#### [Introducing the Intruder](https://www.linkedin.com/learning/burp-suite-essential-training/introducing-the-intruder?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/introducing-the-intruder?u=76281980&t=0)** - [Instructor] Let's have a look at the Intruder capability in BurpSuite. For this, we'll use the DAB server, which can be accessed at the main Hack The Box lab, and we'll test the website on port 80. Okay, let's turn Intercept off, and open the browser, and browse to 10.10.10.86. Okay, we get a login screen. Let's try admin, admin and see if we're lucky.
>
> **[0:37](https://www.linkedin.com/learning/burp-suite-essential-training/introducing-the-intruder?u=76281980&t=37)** Apparently not. Okay, let's see if we can brute force this with Intruder. We'll go to the Site map, we'll select the POST message, and under Actions we'll Send to Intruder. Okay, we'll now select Intruder, Positions. We can see the user ID and password in the bottom of the message, and we can see all the input fields have section markers around them. We'll click Clear to get rid of the section markers, and highlight our password entry, and press Add section marker. We'll next select Payloads. We now have to get a list of values to try as passwords. We have the Payloads in the top section of the screen followed by options for processing, and at the bottom we can do encoding of the payload, useful, for example, if we need it to be Base64 encoded. In this case, we'll keep things fairly simple. For our Payload we'll select Load, and then we'll select the file from user share [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) list [Metasploit](../../Glossary/Framework/Metasploit.md), unixpasswords.txt, and we load them. We won't do any payload processing,
>
> **[2:13](https://www.linkedin.com/learning/burp-suite-essential-training/introducing-the-intruder?u=76281980&t=133)** but let's just have a look at that. We'll select Add, and if we have a look at the payload processing options we can see various options that we have for processing, including prefixes, suffixes, and so on. However, for the moment, let's cancel that. If we check the Options tab, we can see we have quite a lot of control over how we attack the site and how we process the results.
>
> **[2:44](https://www.linkedin.com/learning/burp-suite-essential-training/introducing-the-intruder?u=76281980&t=164)** However, for now, we'll leave this as default and just click on Start the attack at the top. As we check, the responses are all coming back at 709 bytes, so we haven't yet found the password.
>
> **[3:07](https://www.linkedin.com/learning/burp-suite-essential-training/introducing-the-intruder?u=76281980&t=187)** Okay, we're finished, and as we scan through, we see that, in fact, they're all 709 bytes and we haven't found the password. Let's do that again, and this time we'll add some payload processing.
>
> **[3:28](https://www.linkedin.com/learning/burp-suite-essential-training/introducing-the-intruder?u=76281980&t=208)** Let's Add, and we'll select the rule type Modify case,
>
> **[3:38](https://www.linkedin.com/learning/burp-suite-essential-training/introducing-the-intruder?u=76281980&t=218)** and we'll select the sub-option To Proper name. This will capitalize the first character. Okay, let's run that again.
>
> **[3:54](https://www.linkedin.com/learning/burp-suite-essential-training/introducing-the-intruder?u=76281980&t=234)** Now, as we look down, we can see that entry 28, which is Password1, is 512 bytes. We can select that entry, and we can check the response packet, and we find that we've logged in and that we haven't been redirected. This is one of the options that we can set in the Options tab. If we go to Options,
>
> **[4:30](https://www.linkedin.com/learning/burp-suite-essential-training/introducing-the-intruder?u=76281980&t=270)** we currently Never follow Redirections. We can set that to follow Redirections, but, for now, let's go back to the browser and enter our credentials of admin and are newly found Password1, and we get access to the site.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1), [Metasploit](../../Glossary/Framework/Metasploit.md) (1)
> **UI Navigation:** select the (4), go to (2), open the (1), click on (1)
> **Env Vars:** dab (1), post (1)
> **File Paths:** unixpasswords.txt (1)
> **CLI Commands:** find (1)
> **Ports:** port 80 (1)
> **API Endpoints:** post  (1)
> **Versions:** 10.10.10 (1)

#### [Manipulating cookies](https://www.linkedin.com/learning/burp-suite-essential-training/manipulating-cookies?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/manipulating-cookies?u=76281980&t=0)** - [Instructor] Let's look at how we modify cookies with Intruder. We'll use the DAP Server again. We need to enable cookies through this test and these are set off by default in [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md)'s browser. So we'll go to proxy, switch intercept off and we'll open the browser. We'll select the browser options, settings, [Privacy](../../Skills/Data%20Science/Privacy.md) and security, cookies and other site data and we'll allow all cookies. Okay, we've already seen the main website, so let's log in to start our session. 10.10.10.86. And we can log in with admin. Password1. From a testing point of view, we didn't find anything useful in this main site. However, there is another website on port 8080. So let's check that out. And we'll go to 8080. And we get a message saying access denied: password authentication cookie not set. Let's have a look at the message in Burp Suite. So we go to target, and then look at the message on 8080. And we can see the request has a cookie in the header, specifying the session ID but no password. We'll have to do a bit of guessing. We'll guess we need a cookie entry
>
> **[1:32](https://www.linkedin.com/learning/burp-suite-essential-training/manipulating-cookies?u=76281980&t=92)** saying password equals. Let's go back to proxy, intercept and switch on intercept. And then in the browser, once more navigate to port 8080. Okay, we don't need to modify the cookie itself as the contents are included in the message. Instead, we can add another entry as though it had come from the cookie. So we'll put in password equals password1
>
> **[2:09](https://www.linkedin.com/learning/burp-suite-essential-training/manipulating-cookies?u=76281980&t=129)** and turn intercept off to sent the message. Back in the browser, we now have a new message. Access denied: password authentication cookie incorrect. It appears our guess that we need an input field called password was in fact correct. But the password isn't. Let's go back to the site map and select action, send to Intruder.
>
> **[2:41](https://www.linkedin.com/learning/burp-suite-essential-training/manipulating-cookies?u=76281980&t=161)** We'll select positions, and we'll clear the section, marks around the password values. We'll add that. We'll go to payloads once again. And this time, we'll use a runtime file. And we'll select the file as unix_passwords.txt. So this is doing exactly the same thing as loading it. Let's start the attack. Okay. As we look down the list, we can see we have the failed attempts to response, size of 491 bytes. But at entry 41, we have a response size of 707 for the password secret. When we select it, and select the response message, and then render it, we can see the message was able to successfully access the site and we have a TCP ticket test page. We won't go any further with this but to recap, we've been able to alter the value of a cookie being sent in the message and manipulate it to find the password to access the site.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (2), [Privacy](../../Skills/Data%20Science/Privacy.md) (1)
> **UI Navigation:** go to (4), select the (3), open the (1), navigate to (1)
> **CLI Commands:** find (2)
> **Ports:** port 8080 (2)
> **Env Vars:** dap (1), tcp (1)
> **Cross-References:** go back to (2)
> **File Paths:** unix_passwords.txt (1)
> **Code Identifiers:** unix_passwords (1)

#### [The four Intruders](https://www.linkedin.com/learning/burp-suite-essential-training/the-four-intruders?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/the-four-intruders?u=76281980&t=0)** - [Instructor] Let's revisit the intruder positions tab on the latest DAP test we've done. At the top, we have have a dropdown box, which says Sniper, and that's what we used. If we click on this, we can see there are three additional attack types. Battering ram, pitchfork, and cluster bomb. The default sniper attack which we've used supports a single payload. Sniper's ideally suited to a single field attack. If we put the payload on multiple fields, it will try each field in turn against the list with the other fields retaining the fixed value in the source message. The number of messages sent will therefore be the number of fields to test times the number of entries in the list. The battering ram attack extends the sniper and again supports just one payload. Where multiple fields are specified, each payload entry is applied concurrently to each field. In other words, all field values are set the same. This might be useful say for trying the same value in both a user ID and a password field. The number of messages sent will be just the number of entries in the list. The pitchfork attack uses multiple sets of payloads, one for each field to be tested. The attack will try the corresponding values in each of the payloads at the same time. So in the fifth message, the fifth entry from each payload set will be used against their respective fields. The number of messages will be equal
>
> **[1:33](https://www.linkedin.com/learning/burp-suite-essential-training/the-four-intruders?u=76281980&t=93)** to the number of entries in the smallest of the lists. The cluster bomb attack uses multiple sets of payloads, one for each field to be tested and tries every combination across all the fields. The number of messages is the product of the number of entries in each set. This can get very large very quickly. The intruder has additional ways of attacking sites. Let's go to the payloads tab. And we have a look at the payload type dropdown. We've used the simple list and the runtime file and note at the right of the payload set dropdown, we have a count of how many entries we'll be trying. Now let's take a look at the brute forcer. We can see that a panel appears, which allows us to select the character set in the minimum and maximum length to try. [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) will generate all the values for the brute force attack and we can see that this is over a million and a half. Let's rerun our attack on the cookie. We'll set the maximum length to six. Burp Suite gives up on estimating the number. Anyway, let's start the attack. We can see the password options being generated. It's going to take a long time to try even the passwords between four and six characters long, a very long time indeed. The intruder module is very sophisticated and there's a lot of options to try when using it. The best way for you to understand the extent
>
> **[3:05](https://www.linkedin.com/learning/burp-suite-essential-training/the-four-intruders?u=76281980&t=185)** of the intruder's capabilities is to try them out yourself on the additional test targets we've set up.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (2)
> **UI Navigation:** dropdown (3), click on (1), go to (1), select the (1)
> **Env Vars:** dap (1)
> **Definitions:** in other words (1)
> **Prerequisites:** set up (1)
> **Speakers:** - [instructor] (1)


### 5. Extensions

[↑ Back to Table of Contents](#table-of-contents)

#### [Using CO2 to integrate SQLMap](https://www.linkedin.com/learning/burp-suite-essential-training/using-co2-to-integrate-sqlmap?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/using-co2-to-integrate-sqlmap?u=76281980&t=0)** - [Instructor] Let's see how we install extensions into [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md). We'll go to the Extender tab and select BApp Store. There are a lot of extensions, and it's worth looking through them as you develop your Burp Suite skills to see which might be useful. One commonly used extension is CO2. This enables us to integrate [SQLmap](../../Glossary/Tool/SQLmap.md) into the Burp Suite menus. Let's install CO2. We now have a CO2 tab on the top menu. We need to go to CO2 and select Config. Enter /usr/share/sqlmap/sqlmap.py Enter /usr/share/sqlmap/sqlmap.py as the SQLmap path. Note that for [Linux](../../Skills/Network%20and%20System%20Administration/Linux.md), we need to have xterm installed. Okay, we'll click OK. We can install xterm simply with sudo apt install xterm. We can install xterm simply with sudo apt install xterm.
>
> **[1:16](https://www.linkedin.com/learning/burp-suite-essential-training/using-co2-to-integrate-sqlmap?u=76281980&t=76)** Okay, we're now ready to go. Let's revisit Falafel at 10.10.10.73. Let's revisit Falafel at 10.10.10.73. Let's revisit Falafel at 10.10.10.73. Try to log in with admin admin. If we go to the Target, Site map. On the post message, right-click Extensions, On the post message, right-click Extensions, CO2, Send to SQLmapper. CO2, Send to SQLmapper. The SQLmap attack is set to automatic for us. All we need to do is run it. We find the injection point in the site. We can now continue in xterm, as we did previously with the injection, from within Burp Suite, or if we want, we can take the generated SQLmap string and run it in our normal terminal.
>
> **[2:27](https://www.linkedin.com/learning/burp-suite-essential-training/using-co2-to-integrate-sqlmap?u=76281980&t=147)** By saying sqlmap and pasting the string. Again, we find the injection.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [SQLmap](../../Glossary/Tool/SQLmap.md) (9), [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (4), [Linux](../../Skills/Network%20and%20System%20Administration/Linux.md) (1)
> **CLI Commands:** sudo (2), apt (2), find (2)
> **Env Vars:** co2 (6)
> **Prerequisites:** install (6)
> **UI Navigation:** go to (3), right-click (2)
> **Versions:** 10.10.10 (3)
> **File Paths:** usr/share/sqlmap/sqlmap.py (2)
> **Tools:** terminal (1)

#### [A first look at Burp AI](https://www.linkedin.com/learning/burp-suite-essential-training/a-first-look-at-burpsuite-ai?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/a-first-look-at-burpsuite-ai?u=76281980&t=0)** - [Instructor] Suite Pro 2025 introduced AI into the product, providing a number of AI enhanced capabilities. There are five key capabilities included in the release. Explore issue, with this capability, we can use an AI agent to dig into and test any issues raised during target scanning. This quickly assesses whether an issue is an exploitable finding or not saving a substantial amount of research time getting up to speed on vulnerability specific issues, and developing and running the tests. Explainer, this capability allows us to understand any unfamiliar web technologies that we come across, saving, again, significant research efforts. False positive reduction is a family of capabilities. With access control being the first one to be introduced in this release, it enables smarter scanning in order to deliver fewer false positives. The auto login capability allows us to point Burp AI at a login screen and have it set up and record the login sequence, retaining it for use during its own testing. This saves us time creating the manual login scripts that we'd otherwise have to build. The [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) 2025 release also includes a Montoya API to enable us to build Burp Suite extensions, which leverage the Burp AI subsystem. Burp AI is an advanced capability within the commercial version of Burp Suite, so we won't go into all of these capabilities in depth.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (3)
> **Definitions:** is an  (2), is a  (1)
> **Env Vars:** api (1)
> **Prerequisites:** set up (1)
> **Speakers:** - [instructor] (1)

#### [Exploring issues with Burp AI](https://www.linkedin.com/learning/burp-suite-essential-training/exploring-issues-with-burpai?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/exploring-issues-with-burpai?u=76281980&t=0)** - [Speaker] Let's see how we use the AI Explorer. We've used the built-in browser to navigate to PortSwiggers Gin and Juice website, which is provided as a testing target for [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md), and we've run an active scan to check for vulnerabilities. At the dashboard, we can see there's a lot of issues flagged in the live audit panel and in the summary list, let's select one of the [SQL](../../Skills/Data%20Science/SQL.md) injection messages. In the lower panel, we can see the advisory details and we've also got a button at the right, which enables us to explore the issue. Let's do that. Okay, so now, the Burp Suite AI is taking over and exploring that issue for us. We're getting a commentary on where it's at as it reviews the issue and tests it. We'll let this run to completion. We're finished now, so let's run through the exploration details. We start by attempting to find information about the database user using a time-based blind injection. This results in a 500 error, so Burp AI then moves on to extracting table names from the current database using a Union select injection. This again results in a 500 error
>
> **[1:35](https://www.linkedin.com/learning/burp-suite-essential-training/exploring-issues-with-burpai?u=76281980&t=95)** and Burp Suite then generates a list of common table names and tries them. They all result in a 500 response code. Burp AI finally tries a group by injection, which also fails. At the top, we get a task summary, which indicates that attempts to exploit the vulnerability appear to be blocked and that we'll need to try deeper or alternative approaches if we want to continue. While this didn't deliver a positive result, it did save us time by not having to run these queries manually.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (3), [SQL](../../Skills/Data%20Science/SQL.md) (1)
> **CLI Commands:** find (1)
> **Env Vars:** sql (1)
> **Speakers:** - [speaker] (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Next steps](https://www.linkedin.com/learning/burp-suite-essential-training/next-steps?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/burp-suite-essential-training/next-steps?u=76281980&t=0)** - [Malcolm] I'd really like to thank you for joining me for this course. I hope you enjoyed learning about [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md). This course is an important step along your learning path, which leads to becoming a professional pen tester. Web is a major attack surface, and you've gained some good insights into how to test it. Burp Suite is the professional's tool of choice for web testing and a tool which you can now use effectively. There's always something new in [Cybersecurity](../../Topics/Cybersecurity.md). And if you're interested in learning more, then check out the full security segment of the library, where new courses are added regularly. You'll find courses on all aspects of security. I'd also like to invite you to go to my author page, where you can find some additional pen testing courses, as well as a wider coverage of cybersecurity. If you want to get hands on with [Android](../../Glossary/Sdk/Android.md), then do take a look at "Mobile Devices and Platforms" and "Securing Android Apps." If you're wanting to learn about security for the cloud, then "Cybersecurity for [Cloud Computing](../../Topics/Cloud%20Computing.md)" is for you. You'll also find courses on the security aspects of wireless, websites, and the [Internet of Things](../../Skills/Software%20Development/Internet%20of%20Things%20(IoT).md). Thanks again for joining me on this course, and I hope to see you again soon for more courses on pen testing and cybersecurity.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cybersecurity](../../Topics/Cybersecurity.md) (4), [Burp Suite](../../Skills/Cybersecurity/Burp%20Suite.md) (2), [Android](../../Glossary/Sdk/Android.md) (2), [Cloud Computing](../../Topics/Cloud%20Computing.md) (1), [Internet of things](../../Skills/Software%20Development/Internet%20of%20Things%20(IoT).md) (1)
> **CLI Commands:** find (3)
> **Definitions:** is an  (1), is a  (1)
> **UI Navigation:** go to (1)
> **Speakers:** - [malcolm] (1)


## Instructor

- [Malcolm Shore](../../Instructors/Cybersecurity/Malcolm%20Shore.md)

## Skills Covered

- Penetration Testing
- Burp Suite

## Path Context

### In [Become a Penetration Tester](../../Paths/Cybersecurity/Learning%20Paths/Become%20a%20Penetration%20Tester.md)
← [Advanced Pen Testing Techniques for Active Directory](Advanced%20Pen%20Testing%20Techniques%20for%20Active%20Directory.md) | **7 of 8** | [Stealth Penetration Testing with Advanced Enumeration](Stealth%20Penetration%20Testing%20with%20Advanced%20Enumeration.md) →

## Appears In

- [Become a Penetration Tester](../../Paths/Cybersecurity/Learning%20Paths/Become%20a%20Penetration%20Tester.md)

## Related Courses

_Courses sharing skills:_

- [Penetration Testing Essential Training](Penetration%20Testing%20Essential%20Training.md) — Penetration Testing
- [Stealth Penetration Testing with Advanced Enumeration](Stealth%20Penetration%20Testing%20with%20Advanced%20Enumeration.md) — Penetration Testing
- [Advanced Pen Testing Techniques for Active Directory](Advanced%20Pen%20Testing%20Techniques%20for%20Active%20Directory.md) — Penetration Testing
- [Penetration Testing Web Apps with Kali and Burp Suite](Penetration%20Testing%20Web%20Apps%20with%20Kali%20and%20Burp%20Suite.md) — Penetration Testing
- [Kali Linux for Advanced Pen Testing and Ethical Hacking](Kali%20Linux%20for%20Advanced%20Pen%20Testing%20and%20Ethical%20Hacking.md) — Penetration Testing

---

[↑ Back to top](#)