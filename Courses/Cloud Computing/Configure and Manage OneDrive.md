---
type: course
cssclasses:
  - lle-course
  - lle-level-intermediate
slug: configure-and-manage-onedrive
url: "https://www.linkedin.com/learning/configure-and-manage-onedrive"
duration_minutes: 55
duration: 55m
level: Intermediate
updated: 7/6/2023
learners: 11777
skills:
  - Microsoft OneDrive
  - System Configuration
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/D560DAQEzegTPSdUacQ/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1687470645209?e=2147483647&amp;v=beta&amp;t=e8AG9I-OQiX0ONqeyObeM6Oem6l2rRe2G2zYr38MLos"
linkedin_topic: Cloud Computing
learning_paths:
  - '[Optimizing Enterprise Security and Productivity Using Microsoft 365](../../Paths/Cloud%20Computing/Learning%20Paths/Optimizing%20Enterprise%20Security%20and%20Productivity%20Using%20Microsoft%20365.md)'
prev_courses:
  - '[Windows 10- Security](../Network%20and%20System%20Administration/Windows%2010-%20Security.md)'
next_courses:
  - '[Configure and Manage SharePoint Online](Configure%20and%20Manage%20SharePoint%20Online.md)'
path_nav: '[{"path":"Optimizing Enterprise Security and Productivity Using Microsoft 365","position":8,"total":11,"prev":"Windows 10- Security","next":"Configure and Manage SharePoint Online"}]'
path_count: 1
tags:
  - course
  - topic/cloud-computing
  - topic/network-and-system-administration
  - skill/microsoft-onedrive
  - skill/system-configuration
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Cloud%20Computing/Configure%20and%20Manage%20OneDrive.md)

![Configure and Manage OneDrive](https://media.licdn.com/dms/image/v2/D560DAQEzegTPSdUacQ/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1687470645209?e=2147483647&amp;v=beta&amp;t=e8AG9I-OQiX0ONqeyObeM6Oem6l2rRe2G2zYr38MLos)

# Configure and Manage OneDrive

> OneDrive is a core Microsoft 365 service that provides cloud storage and file sharing capabilities across an entire organization. If you’re looking to learn more about how to get started implementing OneDrive for your business, join IT expert and instructor Ed Liberman as he covers the key tasks an IT team needs to know to successfully configure and manage OneDrive. Along the way, get tips for man

> [LinkedIn Learning](https://www.linkedin.com/learning/configure-and-manage-onedrive) | 55m | Intermediate | 12K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (2 videos)
  - [Welcome to OneDrive](#welcome-to-onedrive)
  - [What you should know](#what-you-should-know)
- [**1. Creating a Trial Microsoft 365 Account**](#1-creating-a-trial-microsoft-365-account) (3 videos)
  - [Create a free Microsoft 365 E5 trial account](#create-a-free-microsoft-365-e5-trial-account)
  - [Microsoft final setup procedures](#microsoft-final-setup-procedures)
  - [Deleting Microsoft 365 trial account](#deleting-microsoft-365-trial-account)
- [**2. Implementing OneDrive for Business**](#2-implementing-onedrive-for-business) (3 videos)
  - [OneDrive for Business overview](#onedrive-for-business-overview)
  - [OneDrive deployment](#onedrive-deployment)
  - [Managing OneDrive](#managing-onedrive)
- [**3. Managing OneDrive Storage**](#3-managing-onedrive-storage) (2 videos)
  - [Managing storage space](#managing-storage-space)
  - [Configuring data retention](#configuring-data-retention)
- [**4. Managing OneDrive for Business**](#4-managing-onedrive-for-business) (4 videos)
  - [Managing sharing](#managing-sharing)
  - [Managing sync settings](#managing-sync-settings)
  - [Managing device access](#managing-device-access)
  - [Add or remove admins for a OneDrive account](#add-or-remove-admins-for-a-onedrive-account)
- [**5. Monitoring OneDrive for Business**](#5-monitoring-onedrive-for-business) (2 videos)
  - [Activity reports](#activity-reports)
  - [Usage reports](#usage-reports)
- [**Conclusion**](#conclusion) (1 videos)
  - [Continue learning OneDrive](#continue-learning-onedrive)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Welcome to OneDrive](https://www.linkedin.com/learning/configure-and-manage-onedrive/welcome-to-onedrive?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/welcome-to-onedrive?u=76281980&t=0)** - Does your company need a [Cloud Storage](../../Skills/Cloud%20Computing/Cloud%20Storage.md) platform? If so, [OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) for Business is just the tool you need. In this course, you're going to learn how to configure and manage OneDrive. I'll show you how to manage your OneDrive storage and retention and keep things running smoothly. My name is Ed Liberman, and I've been teaching people about [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) and [Windows Server](../../Skills/Network%20and%20System%20Administration/Windows%20Server.md)-related [products](../../Skills/Software%20Development/Microsoft%20Products.md) since the 1990s. So please join me as we learn all about OneDrive. Let's get started.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Onedrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (4), [Cloud Storage](../../Skills/Cloud%20Computing/Cloud%20Storage.md) (1), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Windows Server](../../Skills/Network%20and%20System%20Administration/Windows%20Server.md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1)
> **Prerequisites:** configure (1)
> **Speakers:** - does (1)

#### [What you should know](https://www.linkedin.com/learning/configure-and-manage-onedrive/what-you-should-know?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/what-you-should-know?u=76281980&t=0)** - [Instructor] For this course, it is not expected that you have any specific prerequisite knowledge. Now, it certainly would be helpful if you have any prior experience working with [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md), but it certainly is not required in order to be able to succeed in this course. Now, if you want to follow along with the demonstrations that I'm going to walk you through, it's real easy. All you need is a computer that has access to the internet. That's it, because this is all going to be done through Microsoft 365, and it's all done in a web browser. Now, additionally, if you look at chapter one, this is where I take you through creating a trial Microsoft 365 account. This is a great way to learn, something you can set up, it won't cost you anything, and I'll show you exactly how to do it. And if you do all that, then you should be able to go ahead and follow along with everything that I'm going to go over with you in this course.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) (3)
> **Definitions:** is a  (2)
> **Prerequisites:** prerequisite (1), set up (1)
> **Speakers:** - [instructor] (1)


### 1. Creating a Trial Microsoft 365 Account

[↑ Back to Table of Contents](#table-of-contents)

#### [Create a free Microsoft 365 E5 trial account](https://www.linkedin.com/learning/configure-and-manage-onedrive/create-a-free-microsoft-365-e5-trial-account?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/create-a-free-microsoft-365-e5-trial-account?u=76281980&t=0)** - [Instructor] One of the things that I really appreciate that [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) does to help you with learning about their [products](../../Skills/Software%20Development/Microsoft%20Products.md) is they pretty much always give you the ability or some mechanism to allow you to try out their products for a certain amount of time for free before you have to actually purchase the product. And [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) is no exception. They give you a free 30-day trial. So, I want to show you how to go ahead and set up that 30-day free trial in case you want to go ahead and use it to learn here. So, here I am in my browser on the screen I just have a search engine and I'm going to go ahead and I'm going to actually search exactly what it is that I'm looking for, which is Microsoft 365 E5, which is an enterprise version that has everything that we need and then free trial. And when I do this search, the first option is the one that we want. It's one straight from [microsoft.com](https://microsoft.com). Kind of ignore what it actually says here. This isn't exactly, we're not upgrading, but when I click on it, you'll see it is going to take me to the actual product page. It says Microsoft 365 at the top. You'll also see [Office](../../Skills/Web%20Development/Microsoft%20Office.md) 365 E5 a little bit further down. The names get a little fuzzy, because they jump around with what Office 365 versus Microsoft 365 is, but this is the product that we want. And in the lower right-hand corner you'll see there's an option for free trial. So, I'm going to go ahead and click on that free trial and it says, let's go ahead and get started. First thing you need to do
>
> **[1:32](https://www.linkedin.com/learning/configure-and-manage-onedrive/create-a-free-microsoft-365-e5-trial-account?u=76281980&t=92)** is you need to enter an email address. So I'm going to go ahead and put in landonhotel and some random numbers here that I have @[outlook.com](https://outlook.com). I just created this email address just for this course. And you also may want to go ahead and do this where you go ahead and create like a free email address somewhere. You can do it anywhere, [outlook](../../Skills/Cloud%20Computing/Microsoft%20Outlook.md) or Gmail or whatever. And the reason why is, 'cause this email address needs to not be tied to any other Microsoft or Office 365 product. And if you're just trying to learn, you may want just a dummy email address to go with it. So I'm going to go ahead and click on Next. It's going to go ahead and check it out and it's going to say, oh, look at that. Looks like you need to create a new account. You don't have one yet. So, I'm going to set up that account, put in a little bit information about myself, put in my first name, my last name. I'm going to put in and believe it or not, a fictional phone number. It's kind of like the, in the movies where you use 555, that's just a fake phone number. The reason why is, 'cause I don't need anybody, actually, calling me to say, "Hey, did you want to try Microsoft 365 for real?" As far as the company name, Landon Hotel is the name of my company. Company size, I'll say 50 to 249. That's more than we need to demonstrate anything that we're going to do here. I am in the United States and I'm going to leave the checkbox cleared, which talks about sharing my information with partners so that they can solicit their products to me. I don't need that in a fictional learning environment.
>
> **[3:06](https://www.linkedin.com/learning/configure-and-manage-onedrive/create-a-free-microsoft-365-e5-trial-account?u=76281980&t=186)** If it were production, I might go ahead and check the box, but here we want to leave that unchecked. I'll click on Next. Now, it takes me to a tell us about yourself screen where, basically, we need to know you're real. So, it's going to want to text or call a verification code to you. And in order to do that, you can no longer have the fictional phone number. You have to put in a real phone number. And don't worry, I've done this before. You can put your real phone number in here and they still will not solicit to it. This is just for verification purposes. Now, I'm going to not do this in front of you, for [Privacy](../../Skills/Data%20Science/Privacy.md) reasons, so I don't give my phone number out to everybody. So, I'm going to enter it in. If you're following along, you enter it in, do the verification code and I'll be right back with you. All right, so I went ahead and entered my phone number and the verification code and now it takes me to an another screen talks about how you'll sign in. And it's going to create the first user on this trial account. So, what it did is it just took my name, Ed Lieberman, and put it together as a username, and then it took my company name Landon Hotel and put random numbers behind it, which is exactly what I want. So, you'll see here I have a domain of LandonHotel483. All right, good. And then I need to put in a password to go ahead and sign in as this particular user. So, I have to enter it twice. And if they match, then you don't get an error. So, I'm going to go ahead and click on Next. Takes just a moment while it signs me in and sets everything up. And now you can see here it says quantity and payment. First month is free Office 365 E5 trial. How many do we want?
>
> **[4:37](https://www.linkedin.com/learning/configure-and-manage-onedrive/create-a-free-microsoft-365-e5-trial-account?u=76281980&t=277)** And right now we're going to stick with just the one license. You'll notice it does say maximum of 25 during the trial. And I'll explain a little bit more about that as we get deeper into this. And then you need to add a payment method. So, I'm going to click on that and I do want to point something out to you here. And that is, you'll notice that it's asking you for a credit card and everything else, and it's like, well, wait a minute, this is supposed to be a free trial. Why is it asking for a credit card? Well, Microsoft has moved to a position that you have to go ahead and put in the credit card in order to get the free trial going, but as long as you cancel within the first 30 days they will never charge that card. So, you can go ahead and feel safe putting this information in. I've done this and I've never had my card charged. Now again, for privacy and security reasons, I'm going to not do this in front of you. So, I'm going to go ahead and I'm going to enter in all this information to fill out this form and click Save and then I'll be right back with you. All right, so I have entered in all the credit card information and saved it. Now, on the next screen, of which I scrolled down a little bit, and I apologize that I have this extra little notepad window open. It's basically covering up the privacy information. But you can see here, up above it, it says sold to LandonHotel. And then there's a summary of what it is. It says by clicking start trial, you're agreeing to their agreement. Does tell you in 30 days you will be charged the $38. It'll show you exactly what date you're going to go ahead and get charged, and that you have the ability to cancel in the admin center to avoid those charges.
>
> **[6:10](https://www.linkedin.com/learning/configure-and-manage-onedrive/create-a-free-microsoft-365-e5-trial-account?u=76281980&t=370)** And I am going to show you in another video how to do that. So, I'm going to go ahead and click on Start Trial. And it takes just a moment here, while they go ahead and set up the account. And there you go. Thanks for using the Office 365 E5 trial blah, blah, blah, blah, blah, blah, blah. Start using it. And when I click on that, it will again go through and configure just a couple of things. But you'll notice it's taking me right into the admin portal, which is what we use to, actually, administrate and manage Microsoft 365.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) (6), [Office](../../Skills/Web%20Development/Microsoft%20Office.md) (5), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (4), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (3), [Privacy](../../Skills/Data%20Science/Privacy.md) (3)
> **UI Navigation:** click on (8), checkbox (1)
> **Prerequisites:** set up (3), configure (1)
> **URLs:** [microsoft.com](https://microsoft.com) (1), [outlook.com](https://outlook.com) (1)
> **Analogies:** kind of like (1), it's like (1)
> **Definitions:** is an  (1)
> **Speakers:** - [instructor] (1)

#### [Microsoft final setup procedures](https://www.linkedin.com/learning/configure-and-manage-onedrive/microsoft-final-setup-procedures?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/microsoft-final-setup-procedures?u=76281980&t=0)** - [Instructor] Before we can begin to use [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md), there are a few final installation steps. So let's go through them here. I just created the trial account and this is the screen it takes me to the first time you go to the admin portal, and it says, "Install Microsoft 365." So it gives you the option where it says you can download and install Microsoft 365 for your device now, so if you want to do so, it says select an option below. So here I could actually click on this if I wanted to go ahead and download [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md), [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md), [PowerPoint](../../Skills/Cloud%20Computing/Microsoft%20PowerPoint.md), et cetera. I don't need to do that on this machine, so I'm going to simply just click continue. Now it's asking as far as the domain if you have your own, actual domain out on the internet that you want to tie in with this trial account, then you can add the domain here and then there are some steps to go ahead and configure DNS to get it connected. Because this is just a learning environment, I'm going to go ahead and click on "no," I'm going to use the default domain that it created for me, which was Landon Hotel with some random numbers dot on [microsoft.com](https://microsoft.com). That's the one I'm going to use. I'm going to click "use this domain," now it gives me the option of adding users and assigning licenses, and you'll notice down at the bottom it says, "do this later," right? Meaning right now, if I don't fill out anything here, do this later is an option. And that's just to point out that you can always add users later. It's also showing you here that the total number of licenses you have is 25. I had actually mentioned that before, in the previous video,
>
> **[1:33](https://www.linkedin.com/learning/configure-and-manage-onedrive/microsoft-final-setup-procedures?u=76281980&t=93)** where on a trial account that is the maximum amount of licenses that you can have. But you'll notice it says that I only have 24 of those 25 remaining. And the reason why is because the first user account, which was the Ed Lieberman account, was already created. You have to have the one. And so that's the one license that's already been used. In the event that I want to go ahead and add additional users, I can do it here. So I'm going to go ahead and type in "user one," for instance, and I'll put in "u one" for the actual username, and it does @Landonhotel@[onmicrosoft.com](https://onmicrosoft.com). I apologize for the little popups that keep happening as I hover over different boxes. That's just [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) trying to be helpful. But I can add that user, and as soon as I add that user, you'll notice that at the bottom where it said "do this later," it now says "add users and assign licenses." So you can do this or you can not do it, you can do it later or you can do it here. I'm going to go ahead and I'm going to add a few users, right? I'm going to do user one, I'll do user two, and I'll do user three; "U three." Okay, so now I've got three users that I'm going to add. There's a checkbox here, it says, "Send passwords of new users to my email address." I don't want that in this particular environment. This is just a testing environment. I'm just creating these users to show you it can be done. So I'm not going to bother myself with getting that email. I'm going to click "add users and assign licenses," Oh, and by the way, before I click on this, I do want to mention to you
>
> **[3:06](https://www.linkedin.com/learning/configure-and-manage-onedrive/microsoft-final-setup-procedures?u=76281980&t=186)** there is nowhere for me to assign a password here. It's only going to be random passwords that will be assigned here. Whereas, if you add users manually after the fact, you can actually assign the password to the users. All right, so I'm going to click "add users and assign licenses." So now it's saying, Hey, what about sharing the sign-in information for these users you just created? What are the options? Well, I could go ahead and send an email or I could download and that would be with a CSV file, okay, with the username and temporary passwords, I could also print out those usernames and temporary passwords, I could also go ahead, and by the way, when I said send email, that would be if I put in an alternate email address for these particular users. Again, presenting if this was real world, if you had actual users with actual email address, you could do that there. But I'm again, not going to worry about this. I'm just going to simply share credentials later, because I'm not worried about the credentials for these particular users. Now it's asking how do you want to connect to your domain? And this is what I was talking about, whether you have a real production domain that you want to use, or whether you're going to use the built-in [onmicrosoft.com](https://onmicrosoft.com) domain. If you use the built-in one, there's nothing to do, just click continue. There would be different information here if you were using an actual domain. To show you how to configure the DNS records to allow everything to point and work with Microsoft 365. So I'll click on continue and look at that, set up is complete.
>
> **[4:39](https://www.linkedin.com/learning/configure-and-manage-onedrive/microsoft-final-setup-procedures?u=76281980&t=279)** Great job, blah, blah, blah. It is actually saying here that, it says, however, I'm trying to skip to the part that matters. "However, we weren't able to update the DKIM for this particular domain." That tends to happen, of course, when you're using the built-in on Microsoft one. It does tell you what you can do, you can wait 48 hours for everything to fully update, tells you how to do it. We're not going to worry about any of that. Everything is set up that we need. You can also rate the experience if you want. You can also check if it's okay for Microsoft to contact you, but the bottom line is you want to basically skip all that and click at the very bottom, where it says "go to the admin center." I'm going to click on that now. And just like that, I am now fully installed and ready to begin managing my Microsoft 365 trial account.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) (5), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (4), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1), [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (1), [Powerpoint](../../Skills/Cloud%20Computing/Microsoft%20PowerPoint.md) (1)
> **UI Navigation:** click on (5), go to (2), checkbox (1)
> **Prerequisites:** install (2), configure (2), set up (2)
> **Env Vars:** dns (2), csv (1), dkim (1)
> **URLs:** [onmicrosoft.com](https://onmicrosoft.com) (2), [microsoft.com](https://microsoft.com) (1)
> **Analogies:** for instance (1), just like (1)
> **Cross-References:** previous video (1)
> **Definitions:** is an  (1)

#### [Deleting Microsoft 365 trial account](https://www.linkedin.com/learning/configure-and-manage-onedrive/deleting-microsoft-365-trial-account?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/deleting-microsoft-365-trial-account?u=76281980&t=0)** - [Narrator] Once you get to the point that you are done playing around in [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md), you have a couple of options. If you decide you want to move forward and continue using Microsoft 365, you don't have to do anything, it will begin charging you after 30 days. But if you don't want to pay for this trial account, then you have to go ahead and make sure that you delete the account before the 30 days is up, okay? You have to actually cancel the subscription. So I'm going to show you how to do that here. So here in the admin center, the item that you want to look for is billing. If for some reason you don't see an option for billing, it is possible because some things are pinned, but not everything. If you ever are looking for something throughout the entire course that you don't see on your screen, down near the bottom of this list here, you have Show All. And when you click on Show All, you'll get all the different options, all right? So the one we want is billing. And I'm going to click the little down arrow to expand it. And then the item we want is Your [Products](../../Skills/Software%20Development/Microsoft%20Products.md). So here with my products, you can see that we have the [Office](../../Skills/Web%20Development/Microsoft%20Office.md) 365 E5 Trial. And you'll also notice for subscription status it says active, it renews and it gives the date that it will renew. So let's go ahead and let's see how we would go ahead and cancel that. So if we wanted to full out cancel it, right? Like let's say we've done everything we're going to do and we want to cancel it,
>
> **[1:32](https://www.linkedin.com/learning/configure-and-manage-onedrive/deleting-microsoft-365-trial-account?u=76281980&t=92)** there's these three dots where it says more actions to the right of the name of the product. And when I click on it, there's an option for cancel subscription. And if I click on that, it says, when you cancel the subscription that it will be turned off immediately. It says you can still access the information for 30 days, but after that, everything disappears. Basically, there's not a whole lot you have to do here to try to cancel this subscription. You just have to give it a reason. There's a list of reasons as to why you might want to cancel and then you click cancel subscription. Now, I'm not going to do that here because I'm not ready to cancel it just yet on my end, but I also want to show you that there's something else that we can do. There's a little section right above where it says, tell why you're canceling. It says if you want to cancel it before it renews again you can also turn off recurring billing, right? And there's a link, but I'm going to show you manually how you can get to that. All right, so let's close that, again with the three dots. Edit recurring billing. Here it says, this subscription will be bought, and again, the date in my instance is April 19th. Okay, so it says we have recurring billing on and the subscription will be bought on that date. All I have to do is turn it off. And by the way, you'll notice something disappeared when I did that, when it was on, you get to choose a payment method. You could add different credit cards if you want to change what credit card it's charging to or whatever. But when you go say, no,
>
> **[3:04](https://www.linkedin.com/learning/configure-and-manage-onedrive/deleting-microsoft-365-trial-account?u=76281980&t=184)** I'm going to turn off recurring billing, well you don't need to select a payment method and that will give you extra confidence that you're not going to get charged. Okay, so if I turn that off it will not bill you after 30 days. It'll just stop working after 30 days. All right, just expires. So I'm going to click on save. It says it updated successfully. I did not do anything. The screen is refreshing itself, and I want you to notice that now it says, Office 365 E5 Trial. And now instead of saying, active and will renew on a certain date, now it says expires on that date. So that will help make sure that you don't accidentally forget to cancel the account before the 30 days are up. Now, for me personally, if I want to really make sure that I'm not being charged, well, then I'm going to go ahead and make a note in my calendar to come in here and manually cancel the subscription the way I showed you in the first place. All right, so that's what you can do to help make sure that you don't inadvertently get charged on a trial account that you were just trying to learn from.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) (2), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (2), [Office](../../Skills/Web%20Development/Microsoft%20Office.md) (2)
> **CLI Commands:** make (5)
> **UI Navigation:** click on (4)
> **Speakers:** - [narrator] (1)


### 2. Implementing OneDrive for Business

[↑ Back to Table of Contents](#table-of-contents)

#### [OneDrive for Business overview](https://www.linkedin.com/learning/configure-and-manage-onedrive/onedrive-for-business-overview?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/onedrive-for-business-overview?u=76281980&t=0)** - [Narrator] [OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) for Business is a fairly simple to use [Cloud Storage](../../Skills/Cloud%20Computing/Cloud%20Storage.md) platform that was designed for use for all businesses, ranging from the smallest business to the largest enterprise business. OneDrive will connect users to both their personal and shared files in [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md), which will help enhance their collaboration capabilities within the various Microsoft 365 applications. So with OneDrive, you can access those files whether they are your own files or ones that have been shared with you. And you can access them on all of your devices, whether it be a mobile device, a Mac, a PC, or maybe even just simply any web browser from anywhere. You can securely share files with people either inside or outside your organization by using their email address, even if they don't have a [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) Services account. So this common sharing experience is available if you're using the web, mobile or desktop versions of OneDrive. Document co-authoring is available in the [Office](../../Skills/Web%20Development/Microsoft%20Office.md) web apps, the Office mobile apps, and the Office desktop apps. And this can help you to maintain a single working version of any file that multiple users want to collaborate on. Finding content in your OneDrive is simplified through the intelligence of Microsoft Graph Application programming interface, or API.
>
> **[1:35](https://www.linkedin.com/learning/configure-and-manage-onedrive/onedrive-for-business-overview?u=76281980&t=95)** This technology will simplify finding what's important by providing file recommendations based on your relationship to other people, how you receive the files, and when you last access them. And OneDrive has many security and compliance features enabling you to meet some of the strictest compliance requirements that are out there. All right, so you can see from all of these features why OneDrive for Business makes sense, whether you are a small organization who may be more interested in sharing outside the organization, all the way up to a very large enterprise environment where you need a high level of security and collaboration. That is basically, in a nutshell, what we have with OneDrive for Business.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Onedrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (8), [Office](../../Skills/Web%20Development/Microsoft%20Office.md) (3), [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) (2), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (2), [Cloud Storage](../../Skills/Cloud%20Computing/Cloud%20Storage.md) (1)
> **Env Vars:** api (1)
> **Definitions:** is a  (1)
> **Speakers:** - [narrator] (1)

#### [OneDrive deployment](https://www.linkedin.com/learning/configure-and-manage-onedrive/onedrive-deployment?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/onedrive-deployment?u=76281980&t=0)** - [Instructor] If you're going to deploy [OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) into your organization, it's a good idea that before you do, you want to make sure that the environment is equipped and ready to handle this OneDrive deployment. Now, this is pretty straightforward and pretty simple, but you do need to look at a couple things. First, you want to make sure that your client and app requirements are met. Now, the good news is that OneDrive is available for most operating systems and browsers and requires minimal [Hardware](../../Topics/Hardware.md), but you do have to make sure that those minimums are actually met. Another thing to keep in mind is that OneDrive is going to involve certain network utilization, so you want to make sure that you take a look and assess the impact that OneDrive will have on your network to make sure that, well, number one, your network can handle it, and number two, and maybe more importantly, that your current network utilization is not adversely impacted by the deployment of OneDrive. If you're going to use Multi-Geo, you have to understand that OneDrive Multi-Geo allows organizations to specify a preferred data location from available locations around the world for each user's OneDrive for data residency requirements. So you want to make sure that's all in place. And then we have a hybrid OneDrive scenario where this will allow a seamless navigation to OneDrive in the cloud from both [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) On-Premises,
>
> **[1:38](https://www.linkedin.com/learning/configure-and-manage-onedrive/onedrive-deployment?u=76281980&t=98)** as well as [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md). Now, when you deploy hybrid OneDrive, the OneDrive links in the SharePoint server ribbon and app launcher will point to OneDrive in Microsoft 365. If your users have files in the on-premises OneDrive, they may have trouble accessing them unless they've bookmarked the old URLs. So it's very important that you have an actual migration plan for these files before you deploy a hybrid OneDrive. So, like I said, it's not a whole lot that you have to put into preparation, but even though they're just very basic steps, it's very important to know that your deployment preparation steps are done. Now, when it comes to actual deployment, there are several options available. First of all, you could install OneDrive apps and sync clients manually. Now, this isn't particularly scalable, but you always have this available as an option. Keep in mind that on some devices, this process might be as simple as installing an app, whereas with others, you might need to actually delete older versions of OneDrive first. So again, it's somewhat straightforward there. You also can install OneDrive on [Windows](../../Glossary/Service/Windows.md) devices by using scripting methods. So you can use a couple of Windows [Powershell](../../Skills/Network%20and%20System%20Administration/Powershell.md) scripting options to either install or to update the OneDrive sync client
>
> **[3:15](https://www.linkedin.com/learning/configure-and-manage-onedrive/onedrive-deployment?u=76281980&t=195)** on individual computers. You can deploy and configure OneDrive through Windows Autopilot. Windows Autopilot provides a simple way to deliver PCs to users. It's an alternative to the traditional system imaging you typically perform when provisioning a new computer or repurposing an existing computer for a user. Rather than using deployment tools such as System Center Configuration Manager, you can register your hardware information in [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) and use a deployment profile to control out-of-the box experience and register the device in [Azure Active Directory](../../Skills/Cloud%20Computing/Microsoft%20Entra%20ID.md). You could also use Intune to deploy the mobile apps for iOS and [Android](../../Glossary/Sdk/Android.md) and to deploy the new OneDrive Sync client. And finally, you can use something that I mentioned you may not want to use, but you could use System Center Configuration Manager, or SCCM, to deploy the new OneDrive sync client as well to the mobile apps for iOS and Android. All right, so these are the variety of deployment options that are available to you.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Onedrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (22), [Windows](../../Glossary/Service/Windows.md) (4), [Hardware](../../Topics/Hardware.md) (2), [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) (2), [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) (2)
> **CLI Commands:** make (6)
> **Prerequisites:** install (3), configure (1)
> **Code Identifiers:** ios (2)
> **Warnings:** keep in mind (2)
> **Env Vars:** sccm (1)
> **Tools:** powershell (1)
> **Analogies:** such as (1)

#### [Managing OneDrive](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-onedrive?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-onedrive?u=76281980&t=0)** - [Instructor] When it comes to the actual configuration and management of [OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md), can actually be a little bit confusing now is to where exactly you would go do this? So let me show you. Here, in the [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) admin center, if I click Show all, which allows me the ability to scroll down and see all my various admin centers, you'll notice we do not see an entry for OneDrive. Additionally, if I click on All admin centers, which is what you're supposed to do if you don't see an admin center you're looking for, you'll notice on this list we do not have anything for OneDrive. [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) has eliminated the OneDrive admin center. So where do we do things when it comes to OneDrive? Well, since OneDrive is really just component of [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md), really, you'll see here on the SharePoint admin center on the description, it says you can manage sites, sharing, storage, and more for SharePoint and OneDrive, okay? So the OneDrive management now takes place from the SharePoint admin center. So I will click on SharePoint. This opens up the SharePoint admin center. And in this admin center, there are some places where we will find OneDrive management. One of the most obvious places is if I click on Settings,
>
> **[1:37](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-onedrive?u=76281980&t=97)** you'll see here that there are a bunch of SharePoint settings, but then down below it, there's a bunch of OneDrive settings. So I'm not going to go into any of this right now. We'll cover it in other videos. But this is basically the main thing that I want you to know is that you will manage OneDrive from the SharePoint admin center.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Onedrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (11), [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) (8), [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) (1), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1)
> **UI Navigation:** click on (3), scroll down (1)
> **CLI Commands:** find (1)
> **Speakers:** - [instructor] (1)


### 3. Managing OneDrive Storage

[↑ Back to Table of Contents](#table-of-contents)

#### [Managing storage space](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-storage-space?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-storage-space?u=76281980&t=0)** - [Narrator] Managing storage and storage limits in [OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) is a pretty simple thing to do, but you do have to know where to go do it and how to do it. And I will tell you that interestingly enough, you can do it in multiple places. So let me go ahead and walk you through this real quick. First of all, here in the [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) admin center I am going to go down to the settings selection and click on that. And in the bottom section where we have all our OneDrive settings, you'll notice we have one that says storage limit says it sets the default storage limit for your users. I'm going to click on that. As I said in the beginning, pretty simple and straightforward. Not a whole lot to know. There's just one option here. Enter the value that you want for your default. It defaults to one terabyte. If we want to change that, we can do so. I'll put that to 2048. Now it's two terabytes, click save, just like that. The default storage limit for all users is now two terabytes. Told you it was simple. But let's take a look at this in a little bit more detail. If we want to do this for a specific user, right? So maybe you have one user that specifically needs more or maybe you want to restrict them and allow them to have less. Well that would be done through the [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) admin center. So let's flip over there now. Here in the Microsoft 365 admin center, I'm going to expand users and click on active users. And then I'm going to go ahead and click on an individual user.
>
> **[1:36](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-storage-space?u=76281980&t=96)** So here's my account, and then over on the right, you click on the OneDrive tab. So what do we have here? Well, first of all, there's a storage used section where it says 0% and zero megabytes have been used of the 1024 gig. And you might be saying to yourself right now wait a minute, that's one terabyte. I thought we changed the default for everybody to two terabytes. Well, believe it or not, we did change that. And we can see that down in the bottom section where it says OneDrive settings for your organization, storage space, 2048 or two terabytes per user. Now, the reason that I'm still set up with 1,024 is because my OneDrive was set up before we made the change. So there's a couple things I want to show you here. First of all, down where it says OneDrive settings for your organization, manage default storage. If I click on this link, watch what happens. It opens a new tab and it takes me right back to the SharePoint Admin center. It's already selected settings and already selected the storage limit setting, which is right here. I'm all ready to go ahead and make that change if I want. Okay, so I'm just going to go ahead and close that tab. We don't need to do that. I just wanted to show you that you can also get to it that way. The other things we can do is up top where it says storage used, I can click on edit. This now takes me into the edit storage limit where it's going to go ahead and show me again that I'm using zero of 1,024. And my options for storage limit is either same as the organization's default
>
> **[3:10](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-storage-space?u=76281980&t=190)** or I can change it to some other storage limit. Now I want to show you two things here. First of all, if I click to maximum storage and then click back to same as organization's default and the default has changed from what we had originally, I can click save. And now it has changed this Ed Lieberman account from one terabyte to two terabytes. See, we can see that here. Okay. So that's one change you could make to a user. The other change you could make to a user is to actually do a different maximum storage. Maybe I set this one to 4,096, which is four terabytes click on save, and now it shows me I'm set to 4,096 or four terabytes, if I hit cancel out of that window, you can also see that here. It says set to 4,096. So that's how you can modify things for an individual user. And overall that's how you configure storage limits in OneDrive.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Onedrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (7), [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) (2), [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) (2)
> **UI Navigation:** click on (8)
> **CLI Commands:** make (3)
> **Prerequisites:** set up (2), configure (1)
> **Definitions:** is a  (1)
> **Analogies:** just like (1)
> **Speakers:** - [narrator] (1)

#### [Configuring data retention](https://www.linkedin.com/learning/configure-and-manage-onedrive/configuring-data-retention?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/configuring-data-retention?u=76281980&t=0)** - [Instructor] One other area of [OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) [Storage Management](../../Skills/Cloud%20Computing/Storage%20Management.md) that we can take a look at is the area of data retention. So, here in the [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) admin center, if we go down to our Settings, down near the bottom in the OneDrive section, you'll see there's an option for OneDrive Retention. It says this is the default OneDrive retention for deleted users, so I'll click on that. And not very complicated, it says, "Days to retain deleted user's OneDrive." So a user, let's say leaves the company, gets deleted from the system, how long are we going to hold onto their OneDrive information? Default is 30 days. You could go ahead and you could change it to anything you want, right, anywhere from 30 to 3,650 which I believe is about 10 years. So imagine that somebody leaves the company, you're going to hold onto their data for 10 years. Who knows, you may want to do it. But anyway, you literally just type in a new amount, like let's say 60 days, click Save, good to go. Now, I actually don't want to do that. I'm going to leave it at 30, I'm going to hit Cancel. I don't want to make any changes here, but that's all you would have to do. But what do we actually mean when we say retention of this data? How does that actually work? Well, in order to see that, we have to go over to our [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) admin center. So let's go there now. And here, we're going to go ahead and expand Users and click on our Active users so that I can show you if I click on an account, and I'm actually going to click on another account, not my own, and you'll see why in a minute, I'm going to click on SPO Admin.
>
> **[1:32](https://www.linkedin.com/learning/configure-and-manage-onedrive/configuring-data-retention?u=76281980&t=92)** You'll see there's an option up near the top that says "Delete user." See, I couldn't do that on the Ed Lieberman account because the Ed Lieberman account is the original account and I'm also logged in as that account, so I can't delete myself while I'm logged in. When I click Delete user, you'll see that there are some options, and one of them, I'll check the box right now so you know which one I'm talking about, is give another user access to this user's OneDrive files for 30 days after the user is deleted, and then you have to actually say who that user is. So let's say I'm going to do myself. So what I'm basically doing here is saying that when I delete this user, so when I delete SPO Admin, delete the account, take the OneDrive files from that account and let Ed Lieberman have access to those files for 30 days in case we need any of that, okay? And all I would've to do is click on Delete user. Now, I'm not going to do that, okay, because I want that user to be here. But that is what we mean by data retention. So that's pretty much it. That's how you manage data retention for your OneDrive accounts.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Onedrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (9), [Storage Management](../../Skills/Cloud%20Computing/Storage%20Management.md) (1), [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) (1), [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) (1)
> **UI Navigation:** click on (6)
> **Env Vars:** spo (2)
> **CLI Commands:** make (1)
> **Analogies:** imagine (1)
> **Speakers:** - [instructor] (1)


### 4. Managing OneDrive for Business

[↑ Back to Table of Contents](#table-of-contents)

#### [Managing sharing](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-sharing?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-sharing?u=76281980&t=0)** - [Instructor] Let's take a look and see how we manage sharing in [OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md). Now, this is done through the [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) Admin Center. And unlike some other things that we've seen, you will not find it in the settings. If I click on settings, you don't find anything here for sharing specifically. That is actually found under the policies section where, if I expand that, you'll see there's an option for sharing. So I will click on that, and this is where you see that we can control our sharing for actually both SharePoint and OneDrive. Remembering that OneDrive is just a component of SharePoint. So right at the top here, we have external sharing, content can be shared with, and there are four choices. Anyone, which is the default setting, which means users can share files and folders with pretty much anyone and they don't even have to sign in. You can do it to new and existing guests, which means the guest must sign in or provide some kind of verification code. You could do existing guests, which means only guests that are already in your organization's directory. Or the least permissive amount would be only people in your organization, right? We have most permissive at the top, least permissive at the bottom. And this is just a slider. This little dot, you click it and you drag it, and you take it to whatever level you want for your external sharing. There is something you need to know, however, and that is that your OneDrive setting can never be more permissive than your SharePoint setting. So if I take my share SharePoint setting and I bring it down a notch, watch what happens.
>
> **[1:35](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-sharing?u=76281980&t=95)** The OneDrive notch goes with it. And if I try to bring that one back up, I can't do it. I can still go down. I can make it less permissive, but I can't go higher than the SharePoint setting. But notice when the SharePoint setting goes up, OneDrive doesn't go with it 'cause it can be more permissive than OneDrive. So I would have to take OneDrive and move it up manually as well. So please understand how these sliders work. Now, if I scroll down a little bit, first of all, you'll see there's more external sharing settings. And if I expand that, what do we have? Limit external sharing by domain, if I check that box, I can then add domains that specifically are allowed to be shared with if you want to limit it to just that. You could also say allow only users in specific security groups to share externally. Check that box, you have to actually select the security groups that can do that. Guests must sign in using the same account to which sharing invitations are sent. There's nothing else to do if that box is checked, other than just keeping in mind that wherever the invitation was sent, the guest must sign in using that same account. The only check box that's checked by default is allow guests to share items they don't own. If you want guests to be able to share anything, you could uncheck that box. Guest access to a site or OneDrive will expire after a certain number of days. If you check that box, you can enter how many days that their access will expire. And the last check box here is people who use a verification code must re-authenticate after a certain number of days,
>
> **[3:08](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-sharing?u=76281980&t=188)** and you enter the amount of days. Okay, so those are the options that we have available. Continuing on down, we have our file and folder links. It says choose the type of link that's selected by default when users share files and folders in SharePoint and OneDrive. Okay, it defaults to anyone with the link. You could change it to only people in your organization or you could even go with specific people, which means only the people that the user specifies will actually have access to the link. Then we have choose the permission that's selected by default for sharing links. Are we letting people edit or is it going to be view only? It defaults to edit. Choose the expiration and permission options for Anyone links. If there's Anyone link, you can say these links expire after a certain number of days, and you can say that these links have what level of permission, view and edit or view only. Files, folders, view, edit, upload, or view only. And then finally, we have three more check boxes. They're all checked by default, which is whether you or not you want to show owners the names of people who viewed their files in OneDrive, letting site owners choose to display the names of people who viewed the files and pages in SharePoint, and if you want to use short links for sharing files and folders. This is all pretty straightforward and it's all written in pretty plain English, but this is how you configure sharing. And if you make any changes, you just simply click save and sharing has been configured for your OneDrive and, believe it or not,
>
> **[4:44](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-sharing?u=76281980&t=284)** for your OneDrive and SharePoint accounts.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Onedrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (13), [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) (10)
> **CLI Commands:** find (2), make (2)
> **UI Navigation:** click on (2), scroll down (1), select the (1)
> **Prerequisites:** configure (1)
> **Speakers:** - [instructor] (1)

#### [Managing sync settings](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-sync-settings?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-sync-settings?u=76281980&t=0)** - [Narrator] [OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) has the ability to sync files between your local computer and the cloud. So we need to be able to manage some security settings regarding that ability to sync. So to do this, here in the [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) Admin Center, we're going to go to the settings section here. I'll click on settings. And down at the bottom, you'll see OneDrive Sync. And this says Manage Sync settings for actually OneDrive and SharePoint. Okay, so this is managing for both in one place even though it says OneDrive. So I'm going to click on that and we have three options. They're pretty straightforward, they're just checkboxes, but you need to know what they do. First checkbox says, show the sync button on the OneDrive website. Real simple, that one's checked by default. It's the only one checked by default. If I don't want that button to be available on the website, clear the button, simple as that. The other two are a little bit more specific. The second one says, allow syncing only on computers joined to specific domains. Okay, so if you want to have control that way, check the box and then go ahead and enter the [Active Directory](../../Skills/Network%20and%20System%20Administration/Active%20Directory.md) domain as a globally unique identifier, each on a new line. Okay, so as much as it is a pretty simple and straightforward thing in the sense that we just go ahead and check the box and we just add the domains, it is configured so that you have to know the global unique identifier for the domain and put that in the box. Another option we have here is to block upload
>
> **[1:33](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-sync-settings?u=76281980&t=93)** of specific file types. So we're going to check that box. And now it says, enter the extension of certain file types on its own line. So the examples they give is like an executable or an MP3 file. Okay, you would have to add those on each line and then that would go ahead and block those data types. Now, I do want to tell you especially with the domain situation, if this ends up being something that you think you want to do and it's a little bit confusing, I want you to know that they have some very handy links that they've included here. The first one says, limit syncing to specific domains. And when I click on that, I just want to show you it's going to take you straight into a [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) article that will walk you through those specifics, including how to go ahead and get, this is another link to how to get the global unique identifier for the domain. There's also a link for blocking uploads by file type. I don't think that one's too confusing, but if you do need the help, it is there. You also can download the Sync app so that this will be all set up and ready to run. Ensure there's also troubleshooting. But the main thing I wanted you to see if anything was that first one. That one tends to confuse people. So I wanted to add the additional article in the event that you need the extra help. But that is how we can go ahead and set up Sync security for OneDrive and truly SharePoint as well.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Onedrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (6), [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) (3), [Active Directory](../../Skills/Network%20and%20System%20Administration/Active%20Directory.md) (1), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1)
> **UI Navigation:** click on (3), go to (1), checkbox (1)
> **Prerequisites:** set up (2)
> **Env Vars:** mp3 (1)
> **Exercise Files:** download the (1)
> **Definitions:** is a  (1)
> **Speakers:** - [narrator] (1)

#### [Managing device access](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-device-access?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-device-access?u=76281980&t=0)** - [Instructor] Another way we can help keep our [OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) data safe and secure is through the additional security settings under access control. So let's take a look at those. Here in the [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) admin center, once again, we will not find this under settings but we'll actually find it under policy. So I'm going to expand that and you'll see there's an option here for access control. When I click on that, you will see that there are five options available. I will also point out before I go into these that this is, again, similar to what we've seen with other things, how we manage this for both SharePoint and OneDrive together all at once. So first setting here is unmanaged devices, and I will tell you that when I click on this you're not really going to be able to see anything because this says that we have to go ahead and be utilizing Enterprise mobility and security, which means we have to have device management, right? Things like mobile device management and stuff like that. In order for us to go ahead and be able to utilize this form of access control. What this says is it's going to restrict access from devices that either are not compliant with certain security restrictions that you have for the individual device, or if they're not joined to the domain. Okay, those are things that you can actually control if you are using the enterprise mobility and security and whatnot. The next item says, idle session sign-out. Automatically sign out users from inactive browser sessions. So I'm going to click on that and you'll see here
>
> **[1:38](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-device-access?u=76281980&t=98)** that it's pretty much just a toggle here. It's off by default. If I turn it on, now it says, okay, sign the user out after how much time? It defaults to one hour. You could set that for less or more. Beyond that you can then decide to give the user a certain notice before you actually sign them out, right? So you could say you're going to give 'em five minutes notice. That's the default setting here. Or you can make it less or more, anywhere from a minute to 30 minutes. This is basically a way of keeping things secure in the event that somebody was connected to OneDrive and then they walked away from their system. Okay, so you can turn that on if you want to add that form of security. Next, we have a network location. Allow access only from specific IP addresses. So if I click on that, again, it's just a toggle switch but if I turn it on, now I can enter an IP address or an IP range, I think ranges are a lot more sensible than trying to do individual IP addresses. But you could go ahead and you could enter a range of IP addresses, or again, a list of individual IP addresses that you are restricting your users to be able to access OneDrive only from those IP address or IP address ranges. Apps that don't use modern authentication. This blocks access from [Office](../../Skills/Web%20Development/Microsoft%20Office.md) 2010. I'd really say, or older. Or any app that can't have the device-based restrictions. If you can't enforce that,
>
> **[3:13](https://www.linkedin.com/learning/configure-and-manage-onedrive/managing-device-access?u=76281980&t=193)** if it doesn't have the modern authentication. If you want that, you'll notice that by default there's a button that says we're going to allow access. Okay, meaning it's okay if they're trying to have older applications that can't support this. If that's not okay and you really want to only allow modern authentication then click on block access. And then finally, we have restrict OneDrive access, where it says you can restrict it by specific security groups. So again, checkbox if you want to make it that only specified security groups can have access to OneDrive content, check the box, add the security group and you're on your way. So that is how we can manage access control for OneDrive. And again, it is technically OneDrive and SharePoint. But that is how we can go ahead and get that taken care of.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Onedrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (8), [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) (3), [Office](../../Skills/Web%20Development/Microsoft%20Office.md) (1)
> **UI Navigation:** click on (5), toggle (2), checkbox (1)
> **CLI Commands:** find (2), make (2)
> **Analogies:** similar to (1)
> **Speakers:** - [instructor] (1)

#### [Add or remove admins for a OneDrive account](https://www.linkedin.com/learning/configure-and-manage-onedrive/add-or-remove-admins-for-a-onedrive-account?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/add-or-remove-admins-for-a-onedrive-account?u=76281980&t=0)** - You may find that there are times where you need to either add, or possibly even remove, an admin over a specific [OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) account. So, let's take a look at how to do that. Here, in the [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) Admin Center, the way we need to do this is by actually going all the way down to where it says "more features". When I click on "more features," the place where we do this is with the user profiles section. And you'll notice that it even says that. It says, "Add and remove admins for a user's OneDrive." Believe it or not, there's a lot of things that you can do in this user profile section. It's just a coincidence that that's the description that is specific to what we're trying to do here. So I'm going to click on "open." It opens a new tab. You'll notice it actually takes me to the classic SharePoint Admin Center. This is the old version of the SharePoint Admin Center. And by the time you're watching this, maybe this will actually be built into the new SharePoint Admin Center, who knows? But anyway, where we want to go from here is we want to manage user profiles. Now, I always caution people, just be careful. We have manage user properties and manage user profiles. Those, the wording is very similar and they put the links right next to each other. We don't want properties, we want profiles. So I'm going to click on that, and then we have to find a specific user's profile. I'll just use myself as an example. So I'm going to go ahead and put in Ed, space, L and click "find",
>
> **[1:33](https://www.linkedin.com/learning/configure-and-manage-onedrive/add-or-remove-admins-for-a-onedrive-account?u=76281980&t=93)** and you'll see here that it found the Ed Lieberman account. And if I hover over this first section, where it gives the full account name, you'll notice there's a little dropdown arrow. So when I click that arrow, it's a menu. And on that menu, there's an option for manage site collection owners. See, technically a OneDrive is just a SharePoint site collection, but since we don't see it listed in the active sites in the SharePoint Admin Center, it has to be done here. So I'm going to click "manage site collection owners". Now, by default, the primary site collection administrator is me and the overall site collection administrators is just me. If I would like to add an additional site collection admin for Ed Lieberman's OneDrive account, I would just click and next to the semicolon, type in the name of another owner. I'm going to actually just type "SPO" 'cause I have an account called SPO Admin. And there you go. It added SPO Admin. Now, likewise, let's say SPO Admin was an admin of this particular OneDrive folder and and I no longer want this account to be an admin of the folder. Well, then I would simply just put the cursor here and delete that account. And it's just that simple. That is how you can either add or remove an administrator for somebody's OneDrive account.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Onedrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (6), [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) (6), cursor (1)
> **Env Vars:** spo (4)
> **UI Navigation:** click on (3), dropdown (1)
> **CLI Commands:** find (3)
> **Warnings:** caution (1), be careful (1)
> **Speakers:** - you (1)


### 5. Monitoring OneDrive for Business

[↑ Back to Table of Contents](#table-of-contents)

#### [Activity reports](https://www.linkedin.com/learning/configure-and-manage-onedrive/activity-reports?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/activity-reports?u=76281980&t=0)** - [Instructor] With activity reports in the [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) admin center, you can easily see how people in your organization are using various Microsoft 365 services. And one of those services, for example, is [OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md). So there is a OneDrive activity report we can look at. So let's take a look at how we can do this. Now first of all, right now we're at the [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) admin center. And as I mentioned, this is actually done through the Microsoft 365 admin center. So let's click over there. Here in the Microsoft 365 admin center, on the left hand side, I'm going to click Show all, which then gives me the ability to see a Reports section which I will expand. And then what I want to select is Usage. When I click on Usage, there's a couple things I want you to see. First of all, there are various product reports listed on the left. And if I scroll down, you'll see OneDrive is an option. That's one way to get to your OneDrive reports. The other way is in the main area of the window, if I scroll down, you'll see there's a card that will show you all the different activity for all the different services. And there's one for OneDrive files. Now it tells me right here, and I wanted you to see this that it says, looks like no one is using this product yet. That is basically because this is just a trial account that I set up just for teaching you about the product and I haven't actually logged in as any users. And you know, I don't have any real users that are actually using their OneDrive, okay? But if I were to click on View more, that's the other thing I want you to see,
>
> **[1:32](https://www.linkedin.com/learning/configure-and-manage-onedrive/activity-reports?u=76281980&t=92)** this is where I could click it and notice it then highlights the OneDrive tab over on the left. And then this is where I can see information. Now this is the usage report. Right now we're talking about activity reports. So I'm going to click on the Activity tab. Oh, and look at that. There's no data for this report, okay? So I can't really show you anything here. And because I can't show you what this looks like, what I want to do is take you to a [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) article that has some screenshots that show this to you. So let me flip over there now. Here is a Microsoft article that specifically says Microsoft 365 Reports in the admin center - OneDrive for Business activity. And if I scroll down, it actually gives you all these instructions, by the way, with everything I just did. But here is where it actually shows you. If you click on the Activity tab, this is what your reports would actually look like, right? You would see some lines, and then there would be a legend that actually shows you how many files were viewed or edited, synced, shared internally or shared externally. And then it also shows you a user section viewed or edited, synced, shared internally or shared externally, okay? So that's the charts that you will see. Then from there, you can actually export this so you can see it in written form and you can choose the columns that you want to go ahead and see in your report, okay? And it goes on and it actually explains what every one of these columns mean,
>
> **[3:04](https://www.linkedin.com/learning/configure-and-manage-onedrive/activity-reports?u=76281980&t=184)** and so on and so forth. So again, I do apologize that I cannot show you this live real time, but it is pretty basic. It's pretty easy to understand what to do. And again, I think the main thing is that you have to know how to get to this OneDrive activity report. And once you see the data here, it would be fairly obvious on what to do. And so that is how we can access a OneDrive activity report in Microsoft 365.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Onedrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (10), [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) (6), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (2), [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) (1)
> **UI Navigation:** click on (4), scroll down (3)
> **Definitions:** is a  (2), is an  (1)
> **Analogies:** for example (1)
> **Prerequisites:** set up (1)
> **Speakers:** - [instructor] (1)

#### [Usage reports](https://www.linkedin.com/learning/configure-and-manage-onedrive/usage-reports?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/usage-reports?u=76281980&t=0)** - [Narrator] Another type of report that we have with [OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) through the [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) Admin Center is the Usage Report. So just like we saw with the activity report here in the Microsoft 365 admin center, I need to show all, expand my reports, and click on usage. Then, we have a choice. I can either select OneDrive from the left margin or I could scroll down until I find the card that says OneDrive files and click on view more. Either way, it takes you to the OneDrive section, and the tab that we want to be on is the one that it already selected, which is usage. This is where I can see the usage report. I'm going to minimize this to get it out of the way. I just want to show you that the accounts section says number of total and active accounts, files, number and total of active files and storage, the amount of storage that has been used. And again you can see the total accounts versus active accounts. Total files versus active files. And there's only one line for the storage, it's the overall storage used. If I scroll down further, you'll see that there is a section where we can export and we can see the data listed in text format. So here it's showing really just the one user, right? It's just my account. That's what I've been using for everything. So there's the Ed Liberman account. I have zero files, zero active files. Apparently I've used two megabytes.
>
> **[1:34](https://www.linkedin.com/learning/configure-and-manage-onedrive/usage-reports?u=76281980&t=94)** I'm not sure how that is. It's a little bit of a weird interface 'cause you need to be able to scroll to the right. But in order to do that, you have to scroll all the way to the bottom first in order to get to that scroll bar so that you can scroll to the right, hopefully maybe on your screen, depending on what resolution you're using you won't have to do all the scrolling, but I want you to see that there is this Choose Columns option. And if I click that, this is where I will get my check boxes for what columns I want to see here and the columns I want to see when I go ahead and I export this out to a saved document. I will point out by the way, that in the previous video where I talked about activity reports and I had to show you, right, this was all blank, right? Activity was just blank. So I took you to a website and they were talking about that section about going ahead and choosing the columns. This is how you do it and this is how you do it on the activity report as well. Everything is exactly the same with the usage report as it is with the activity report. So really this is where you can access both reports that are available for OneDrive through the Microsoft 365 admin center.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Onedrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (5), [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) (3)
> **UI Navigation:** click on (2), scroll down (2)
> **CLI Commands:** find (1)
> **Cross-References:** previous video (1)
> **Definitions:** is a  (1)
> **Analogies:** just like (1)
> **Speakers:** - [narrator] (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Continue learning OneDrive](https://www.linkedin.com/learning/configure-and-manage-onedrive/continue-learning-onedrive?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/configure-and-manage-onedrive/continue-learning-onedrive?u=76281980&t=0)** - Thank you for joining me in this course. I hope you've enjoyed finding out about [OneDrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) for Business As much as I've enjoyed showing you. If you want to learn more about [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) [products](../../Skills/Software%20Development/Microsoft%20Products.md), please go ahead and explore our library as we have a number of courses out there to help you. See you next time.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Onedrive](../../Skills/Cloud%20Computing/Microsoft%20OneDrive.md) (1), [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1)
> **Speakers:** - thank (1)


## Instructor

- [Ed Liberman](../../Instructors/Network%20and%20System%20Administration/Ed%20Liberman.md)

## Skills Covered

- Microsoft OneDrive
- System Configuration

## Path Context

### In [Optimizing Enterprise Security and Productivity Using Microsoft 365](../../Paths/Cloud%20Computing/Learning%20Paths/Optimizing%20Enterprise%20Security%20and%20Productivity%20Using%20Microsoft%20365.md)
← [Windows 10- Security](../Network%20and%20System%20Administration/Windows%2010-%20Security.md) | **8 of 11** | [Configure and Manage SharePoint Online](Configure%20and%20Manage%20SharePoint%20Online.md) →

## Appears In

- [Optimizing Enterprise Security and Productivity Using Microsoft 365](../../Paths/Cloud%20Computing/Learning%20Paths/Optimizing%20Enterprise%20Security%20and%20Productivity%20Using%20Microsoft%20365.md)

## Related Courses

_Courses sharing skills:_

- [OneDrive for Business Essential Training](OneDrive%20for%20Business%20Essential%20Training.md) — Microsoft OneDrive

---

[↑ Back to top](#)