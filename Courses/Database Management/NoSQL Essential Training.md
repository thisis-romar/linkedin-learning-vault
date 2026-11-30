---
type: course
cssclasses:
  - lle-course
  - lle-level-beginner
slug: nosql-essential-training
url: "https://www.linkedin.com/learning/nosql-essential-training"
duration_minutes: 45
duration: 45m
level: Beginner
updated: 6/17/2024
learners: 16135
skills:
  - NoSQL
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/C4E0DAQGDAZgolayHEQ/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1613158104255?e=2147483647&amp;v=beta&amp;t=qvsFRZs41z_HFa1q7QEMqNVLaplFZEGnzEx4gvGS0D0"
linkedin_topic: Database Management
learning_paths:
  - '[Introduction to Fundamental Skills for Data Work- Data Storage](../../Paths/Data%20Science/Learning%20Paths/Introduction%20to%20Fundamental%20Skills%20for%20Data%20Work-%20Data%20Storage.md)'
  - '[Become a Full-Stack Web Developer](../../Paths/Web%20Development/Learning%20Paths/Become%20a%20Full-Stack%20Web%20Developer.md)'
  - '[Develop Your NoSQL Skills](../../Paths/Database%20Management/Learning%20Paths/Develop%20Your%20NoSQL%20Skills.md)'
  - '[Advance Your Database Administration Skills](../../Paths/Data%20Science/Learning%20Paths/Advance%20Your%20Database%20Administration%20Skills.md)'
prev_courses:
  - '[Introduction to Data Warehouses](../Data%20Science/Introduction%20to%20Data%20Warehouses.md)'
  - '[SQL Essential Training](../Data%20Science/SQL%20Essential%20Training.md)'
  - '[Introduction To Nosql](Introduction%20To%20Nosql.md)'
  - '[Cloud Architecture- Core Concepts](../Software%20Development/Cloud%20Architecture-%20Core%20Concepts.md)'
next_courses:
  - '[Complete Guide to Data Lakes and Lakehouses](../Data%20Science/Complete%20Guide%20to%20Data%20Lakes%20and%20Lakehouses.md)'
  - '[Learning Rest Apis](../Web%20Development/Learning%20Rest%20Apis.md)'
  - '[Learning MongoDB](Learning%20MongoDB.md)'
  - null
path_nav: '[{"path":"Introduction to Fundamental Skills for Data Work- Data Storage","position":4,"total":6,"prev":"Introduction to Data Warehouses","next":"Complete Guide to Data Lakes and Lakehouses"},{"path":"Become a Full-Stack Web Developer","position":10,"total":12,"prev":"SQL Essential Training","next":"Learning Rest Apis"},{"path":"Develop Your NoSQL Skills","position":2,"total":10,"prev":"Introduction To Nosql","next":"Learning MongoDB"},{"path":"Advance Your Database Administration Skills","position":11,"total":11,"prev":"Cloud Architecture- Core Concepts","next":null}]'
path_count: 4
tags:
  - course
  - topic/data-science
  - topic/database-management
  - topic/software-development
  - topic/web-development
  - skill/nosql
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Database%20Management/NoSQL%20Essential%20Training.md)

![NoSQL Essential Training](https://media.licdn.com/dms/image/v2/C4E0DAQGDAZgolayHEQ/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1613158104255?e=2147483647&amp;v=beta&amp;t=qvsFRZs41z_HFa1q7QEMqNVLaplFZEGnzEx4gvGS0D0)

# NoSQL Essential Training

> As the shiny new object in the data world, you might have heard a lot of people talk excitedly about NoSQL and all the things it can do. It’s great in terms of flexibility, speed, and is easy to work with. It’s super scalable, so it can accommodate increased numbers of users as websites and applications grow. But will it replace SQL? Will it make relational databases obsolete? In this course, Mel 

> [LinkedIn Learning](https://www.linkedin.com/learning/nosql-essential-training) | 45m | Beginner | 16K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (3 videos)
  - [Get to know NoSQL](#get-to-know-nosql)
  - [What you should know](#what-you-should-know)
  - [2024 update](#2024-update)
- [**1. What Is NoSQL?**](#1-what-is-nosql) (7 videos)
  - [Why the hype over NoSQL?](#why-the-hype-over-nosql)
  - [NoSQL compared to traditional relational databases](#nosql-compared-to-traditional-relational-databases)
  - [CAP theorem](#cap-theorem)
  - [Explore a NoSQL database](#explore-a-nosql-database)
  - [Query a NoSQL database](#query-a-nosql-database)
  - [Challenge: NoSQL query](#challenge-nosql-query)
  - [Solution: NoSQL query](#solution-nosql-query)
- [**2. Different Types of NoSQL Databases**](#2-different-types-of-nosql-databases) (7 videos)
  - [Overview of NoSQL database types](#overview-of-nosql-database-types)
  - [NoSQL key-value store type](#nosql-key-value-store-type)
  - [NoSQL document store type](#nosql-document-store-type)
  - [NoSQL wide column store type](#nosql-wide-column-store-type)
  - [NoSQL graph data store type](#nosql-graph-data-store-type)
  - [Challenge: Which NoSQL database is right for the job](#challenge-which-nosql-database-is-right-for-the-job)
  - [Solution: Common jobs for each type of NoSQL store](#solution-common-jobs-for-each-type-of-nosql-store)
- [**3. Pros and Cons of NoSQL**](#3-pros-and-cons-of-nosql) (4 videos)
  - [Where NoSQL thrives](#where-nosql-thrives)
  - [Where NoSQL fails](#where-nosql-fails)
  - [Challenge: Relational or NoSQL](#challenge-relational-or-nosql)
  - [Solution: Relational or NoSQL](#solution-relational-or-nosql)
- [**4. Is NoSQL Right for Your Job?**](#4-is-nosql-right-for-your-job) (3 videos)
  - [Is NoSQL right for you?](#is-nosql-right-for-you)
  - [Database considerations](#database-considerations)
  - [Choosing between NoSQL databases](#choosing-between-nosql-databases)
- [**5. Vector Databases**](#5-vector-databases) (2 videos)
  - [Introduction to vector databases](#introduction-to-vector-databases)
  - [Benefits and use cases of vector databases](#benefits-and-use-cases-of-vector-databases)
- [**Conclusion**](#conclusion) (1 videos)
  - [Next steps](#next-steps)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Get to know NoSQL](https://www.linkedin.com/learning/nosql-essential-training/get-to-know-nosql?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/get-to-know-nosql?u=76281980&t=0)** - [Melanie] I'm pretty excited to help you get started on [NoSQL](../../Skills/Software%20Development/NoSQL.md) Essentials. I remember back trying to hook up my first database to the web in the 90s. It's before I graduated on to [SQL](../../Skills/Data%20Science/SQL.md). My first couple of attempts were with an Access database. I mean, can you even imagine? I think the website supported maybe three or four users at a time. I'm not kidding and I might even be exaggerating here. The [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) was pathetic. People would get locked out and the very young me would be frantically restarting services at three am. We've come a very long way. Hi, there I'm Mel McGee, CEO and Founder of We Can Code IT, an award-winning coding boot camp championing social equity through technology. I've been a software developer and data geek for over 20 years. NoSQL was made for the web and insane amounts of concurrent users and massive volumes of data. It's remarkably [agile](../../Skills/DevOps/Agile%20Development.md) and it fits right into place for most development teams, allowing coders to stay inside their development environments and away from designing SQL database, like I used to. Throughout this course, I'll introduce you to NoSQL, explain how it's different from traditional [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md), and talk a little bit about the theory behind it, too. You'll learn that NoSQL isn't just a single technology and I'll explain the different types of NoSQL [Databases](../../Skills/Software%20Development/Databases.md) on a high level. You'll even get a shot at playing with a popular NoSQL database, [MongoDB](../../Skills/Software%20Development/MongoDB.md), before moving on to explore the pros and cons of NoSQL and closing out the course
>
> **[1:35](https://www.linkedin.com/learning/nosql-essential-training/get-to-know-nosql?u=76281980&t=95)** by learning how to pick the right solution for your needs. Ready to get started on your learning adventure? Let's go.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (7), [SQL](../../Skills/Data%20Science/SQL.md) (2), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (1), [Agile](../../Skills/DevOps/Agile%20Development.md) (1), [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) (1)
> **Env Vars:** sql (2), ceo (1)
> **Analogies:** imagine (1)
> **Speakers:** - [melanie] (1)

#### [What you should know](https://www.linkedin.com/learning/nosql-essential-training/what-you-should-know?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/what-you-should-know?u=76281980&t=0)** - [Instructor] I know you've been waiting for this video. It's what you should know. So this course is a big picture. It's a mile high view of [NoSQL](../../Skills/Software%20Development/NoSQL.md). It doesn't get down into the nitty-gritty. If you're a developer who's trying to gain a general understanding of NoSQL, it's for you. If you're an entrepreneur learning about your product's options, it's for you. If you're a business executive or a manager or even if you're just plain nosy and want to understand what NoSQL is, then this course is for you. This course won't train you fully in any particular NoSQL query language, nor will it talk about the details of a given solution, but it will give you a sneak peek and a lay of the land so you can plan your NoSQL journey intelligently. At the very least, you'll learn some new words. Maybe I'll even bring a smile to your face here and there.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (5)
> **Definitions:** is a  (1)
> **Analogies:** picture (1)
> **Speakers:** - [instructor] (1)

#### [2024 update](https://www.linkedin.com/learning/nosql-essential-training/2024-update?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/2024-update?u=76281980&t=0)** - [Narrator] In this 2024 update of [NoSQL](../../Skills/Software%20Development/NoSQL.md) Essentials, I felt it important to discuss [artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) and NoSQL, and although it may be more of a NewSQL, it's important to mention [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md): what they do and how they relate to AI. You'll get to see examples of vector databases and gain a big-picture understanding of their use.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (2), [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md) (2), [Artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) (1)
> **Analogies:** picture (1)
> **Speakers:** - [narrator] (1)


### 1. What Is NoSQL?

[↑ Back to Table of Contents](#table-of-contents)

#### [Why the hype over NoSQL?](https://www.linkedin.com/learning/nosql-essential-training/why-the-hype-over-nosql?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/why-the-hype-over-nosql?u=76281980&t=0)** - [Narrator] What is [NoSQL](../../Skills/Software%20Development/NoSQL.md)? Well, let's get one thing out of the way quickly. It stands for Not Only [SQL](../../Skills/Data%20Science/SQL.md). Not literally no never, ever SQL, NoSQL's a way to store data that compliments aspects of speed, flexibility, and [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) needed in many modern web applications. So as a new kid in the data world, a lot of people have become really excited about NoSQL and you might've heard amazing claims and wondered what this superhero database is all about. I mean, I've even heard folks say that it will replace SQL, or that it will make [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) obsolete. What's the truth? Well like anything else in life, NoSQL has its pros and cons and can live side-by-side with relational. Overall, NoSQL does a phenomenal job at flexibility, scalability, and speed. And for most developers, it's really easy to work with. You'll often hear about it being associated with [agile](../../Skills/DevOps/Agile%20Development.md) development or [Big Data](../../Skills/Data%20Science/Big%20Data.md), and it certainly suits agile development. And although NoSQL is not synonymous with big data, it is often used with it. So is NoSQL all that? Is it everything we've ever hoped for? Well, let's take a look at the big kid on campus, relational databases, to get perspective here. Relational databases are strong in integrity and consistency. They're structured and organized, but they're not necessarily fast and nimble. So they're great for certain jobs, and they're not great for others. Think about it this way. Who do you want as a bookkeeper? The fast and nimble, or the steady and reliable? I'll take reliability
>
> **[1:32](https://www.linkedin.com/learning/nosql-essential-training/why-the-hype-over-nosql?u=76281980&t=92)** when it comes to any sort of accounting, thank you. And relational databases are great for such things. Like making sure the online deposit you made makes it into your checking account. So will NoSQL replace SQL in relational databases? Why would we do that? They do different things and can be used for different purposes. And at times the two can even team up. NoSQL's strengths lend it to a variety of modern applications including things like big data analysis, social networking, website personalization, user profiles and more. It's super scalable. So it can operate as applications and websites grow to accommodate millions of users. And it's flexible nature allows programmers to use agile methodology easily without needing to go through the paces of specifically modeling relational databases.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (9), [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) (6), [SQL](../../Skills/Data%20Science/SQL.md) (4), [Agile](../../Skills/DevOps/Agile%20Development.md) (3), [Big Data](../../Skills/Data%20Science/Big%20Data.md) (3)
> **Env Vars:** sql (4)
> **CLI Commands:** make (1)
> **Definitions:** stands for (1)
> **Speakers:** - [narrator] (1)

#### [NoSQL compared to traditional relational databases](https://www.linkedin.com/learning/nosql-essential-training/nosql-compared-to-traditional-relational-databases?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/nosql-compared-to-traditional-relational-databases?u=76281980&t=0)** - [Instructor] [NoSQL](../../Skills/Software%20Development/NoSQL.md) [Databases](../../Skills/Software%20Development/Databases.md) are designed differently than relational ones. In this video, we'll compare the strict schemas of [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) to the more fluid nature of NoSQL data stores at a high level. So relational databases have historically been a great fit for enterprise organizations. They're very structured and this leads to high reliability and consistent results. They are well-suited for most business transactions. Relational databases have strict schemas designed for purposes of [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md). And this diagram shows how a person could be represented along with this joining table called EmailAddress. It's a one to many relationship, meaning one person could have multiple email addresses. Each email address is associated with a person using the BusinessEntityID field, is a key that joins the two tables together. Notice that each column is defined and filled out, even if there's a null value. And if Roberto added another email address to the database, say his personal one, another row would be added to the email address table to accommodate it. Let's contrast this to NoSQL. In NoSQL, there aren't strongly predefined schemas like we've seen in relational databases. Instead, there are more fluid descriptions, like in the example above. The columns aren't defined here. So if Terri in the second row doesn't have a PersonType value, it's no big deal. If Ken in row one doesn't have a title, that's totally fine. The columns don't need to be the same across rows.
>
> **[1:37](https://www.linkedin.com/learning/nosql-essential-training/nosql-compared-to-traditional-relational-databases?u=76281980&t=97)** NoSQL and relational databases store data differently. They both have their place. By understanding their strengths and weaknesses, you'll gain a better grip on which one is more suitable given a particular scenario and why. And we'll discuss that more in the next section on cap theorem.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (5), [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) (5), [Databases](../../Skills/Software%20Development/Databases.md) (1), [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) (1)
> **Cross-References:** in the next (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [CAP theorem](https://www.linkedin.com/learning/nosql-essential-training/cap-theorem?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/nosql-essential-training/cap-theorem?u=76281980&t=1)** - [Instructor] All right, let's geek out a little bit with CAP Theorem. CAP stands for Consistency, Availability, and Partition tolerance. And it states, we can only have two out of three of those items. Consistency here means that, data throughout the system is the same. It's when accuracy is of highest importance, so you're going to think [Banking](../../Skills/Software%20Development/Banking.md), high-stakes transactions, maybe online deposits to your checking account. Availability relates to users being able to write and read the data regardless of failures in the network. And finally, partition tolerance means that the system is up and running, working as expected even if some of the network is down. Because we can only choose two out of these three very important factors, CAP Theorem helps us form intelligent decisions when choosing the right database for our needs. [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md), overall don't offer partition tolerance, nor do they offer high availability because they keep records that beta other users during updates. They do offer reliable, consistent data though. [NoSQL](../../Skills/Software%20Development/NoSQL.md) [Databases](../../Skills/Software%20Development/Databases.md) offer partition tolerance, along with subspecialties related to availability or consistency in general, depending on the specific NoSQL database chosen. So relational databases offer extreme consistency but since data is found on only one machine generally, the partition tolerance suffers again. Also, because such systems lack records during updates, the availability isn't very high. Let's look at NoSQL systems that focus on partition tolerance and availability.
>
> **[1:35](https://www.linkedin.com/learning/nosql-essential-training/cap-theorem?u=76281980&t=95)** How these systems work, is that all users can write to machine one in this case, but they read from machine two, three, four, et cetera. The consistent most accurate data here is on machine one. But the data, only makes it to the other machines in the systems after replication. Therefore, although there could be imperfect consistency in data, eventually as the machines that replicate data, the idea is that they will be consistent. So, they will have eventual consistency. Examples of such systems include CouchDB, Cassandra, and DynamoDB. Now, let's look at NoSQL systems that focus on partition tolerance and consistency, or CP systems. In this case, users read and write to machine one, and then replication occurs. The consistent, most accurate data here is on machine one. This data only makes it to the other machines in the system, after replication. Examples of such systems include [MongoDB](../../Skills/Software%20Development/MongoDB.md), Hbase, and [Redis](../../Skills/Software%20Development/Redis.md), along with relational databases with fail over.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (4), [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) (3), [Banking](../../Skills/Software%20Development/Banking.md) (1), [Databases](../../Skills/Software%20Development/Databases.md) (1), [MongoDB](../../Skills/Software%20Development/MongoDB.md) (1)
> **Env Vars:** cap (3)
> **Definitions:** stands for (1), means that (1)
> **CLI Commands:** cp (1)
> **Speakers:** - [instructor] (1)

#### [Explore a NoSQL database](https://www.linkedin.com/learning/nosql-essential-training/explore-a-nosql-database?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/explore-a-nosql-database?u=76281980&t=0)** - [Instructor] So to give you a better feel for what [NoSQL](../../Skills/Software%20Development/NoSQL.md) is like, I'm going to show you a query on a sample NoSQL database. Some NoSQL [Databases](../../Skills/Software%20Development/Databases.md) are more friendly when it comes to querying than others. In this example, I'm using the popular document storage NoSQL database, [MongoDB](../../Skills/Software%20Development/MongoDB.md). It's pretty simple to get started with Mongo. If you'd like to follow along and try this yourself, you'll want to check out the MongoDB setup document provided to you within the exercise files. But in general, you're going to go to [mongodb.com](https://mongodb.com) in a browser and click Start a Free Trial or Try Free, something like that from the Home screen, and MongoDB does a great job of walking you through the setup of your account and your first sample database. And once you are set up and logged in, you'll be able to explore your databases. So, I'm going to head over to cloud.[mongodb.com](https://mongodb.com). So, I've already joined, like I said, I've set up my sample databases. I've logged in. I've gone here and here. You're going to see my clusters and I have a cluster called NoSQL Essentials. Yours might differ. I'm going to click on the Collections button to start interacting with MongoDB's online data explorer. And here, you'll notice that the sample Airbnb database only has one collection called Listings and Reviews. Go ahead and click that. Here you can see under Find, many, many documents. These are the documents
>
> **[1:35](https://www.linkedin.com/learning/nosql-essential-training/explore-a-nosql-database?u=76281980&t=95)** in a document oriented NoSQL database. They have fields, you can use the data explorer to edit these documents, copy them, clone them, delete them, up here you can even query and that's what we're going to do in the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (6), [MongoDB](../../Skills/Software%20Development/MongoDB.md) (6), [Databases](../../Skills/Software%20Development/Databases.md) (3)
> **Prerequisites:** setup (2), set up (2)
> **CLI Commands:** mongo (1), find (1)
> **URLs:** [mongodb.com](https://mongodb.com) (2)
> **UI Navigation:** go to (1), click on (1)
> **Cross-References:** in the next (1)
> **Exercise Files:** exercise files (1)
> **Speakers:** - [instructor] (1)

#### [Query a NoSQL database](https://www.linkedin.com/learning/nosql-essential-training/query-a-nosql-database?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/query-a-nosql-database?u=76281980&t=0)** - [Instructor] Okay, Let's learn how to query in [MongoDB](../../Skills/Software%20Development/MongoDB.md). So we're going to use this explorer, online interface we have. And we want to query some different property types, let's say. How did I figure out we wanted to search for property types? Well, I looked at all the fields down here and saw that there was a field called Property Type. I'm assuming there's apartment, and house and others, but I can verify my assumptions simply by looking through the documents here to see different ones. Or, maybe I can query it. Huh. Let's check it out. So to filter, we go up to the filter box. We start with an open curly brace and we always end with a closing curly brace. What goes in between includes, our fields in the field values we're looking for. So let's go ahead and type in property type. And I'm going to throw in a colon. And, notice that under property type here, it has apartment in quotes. Developers might be familiar with this as a string. Others just know that if you see quotes in the values here you want to put quotes in the query. That's all. So we've put property type, colon and apartment in quotes. Go ahead, and click Find. And you will get in return, a bunch of documents that only, have a property type of apartment. Let's try house. Let's see if there are house property types. I'm just going to pop this in here like that. And yes, there are.
>
> **[1:33](https://www.linkedin.com/learning/nosql-essential-training/query-a-nosql-database?u=76281980&t=93)** Very good. Now, let's say we want to query on more than one field. All we have to do is separate our fields and values by commas. In this case, let's also search for bedrooms. To figure out what field bedrooms is called, we simply again, look through the documents. There it is. It's not B-D-R-M-S, it's bedroom spelled out logically. And the value here seems to be a number, or an integer in this case if you're a developer. Notice it does not have quotes. That means we do not have to put any quotes in, the query here. So I'm not going to. In this case, I'm going to search for property type of house and bedrooms with three bedrooms, hit Find, and we'll have our results. In general, that's how you query. It's that simple.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [MongoDB](../../Skills/Software%20Development/MongoDB.md) (1)
> **CLI Commands:** find (2)
> **Definitions:** is called (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: NoSQL query](https://www.linkedin.com/learning/nosql-essential-training/challenge-nosql-query?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/challenge-nosql-query?u=76281980&t=0)** (bright rhythmic music)
>
> **[0:05](https://www.linkedin.com/learning/nosql-essential-training/challenge-nosql-query?u=76281980&t=5)** - [Instructor] And now it's time for your challenge. What I want you to do is go ahead and filter for all houses with two bedrooms and one bath, along with a minimum number of nights stay of two. We'll go over that solution together in the next video.

> [!info]- Semantic Content
>
> **Cross-References:** in the next (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (bright rhythmic music) (1)

#### [Solution: NoSQL query](https://www.linkedin.com/learning/nosql-essential-training/solution-nosql-query?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/solution-nosql-query?u=76281980&t=0)** - [Instructor] All right, let's see how we did. Again we're looking for property types of houses with two bedrooms, one bath and a minimum night stay of two. First thing you are going to do is look through the documents and browse the fields and see what field names represent what we're looking for. We will start with property type. So go ahead in your filter box start with an open curly brace, that's how we're going to start all our queries. And then you are going to type in the property type field, property underscored type. Colon separates our field from our values. And in this case our value needs to be in quotes. So we will follow suit, property type house. Next up, we're going to move on to bedrooms now to separate our field value pairs from each other, we use commas. Boom. Now let's go ahead and look for bedrooms, it's represented by the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) bedrooms. And in this case, this is a integer or a number, a simple number. So go ahead and type bedrooms and we are looking for two. So we type bedrooms colon two. Separate our fields value pairs with comma, next up we're looking for one bath. Baths are represented by the word bathrooms shown here in this field.
>
> **[1:32](https://www.linkedin.com/learning/nosql-essential-training/solution-nosql-query?u=76281980&t=92)** And in this case, it's a floating point number. There's no need to put a quotes around it. And in this case, you don't have to put 1.0, you could simply put one, but it is a floating point because you can have one and a half baths for example or two baths, two and a half baths. We're just going to put one here, you could put 1.0 that would also work. And finally, minimum nights stay of two. And here's the field that represents what we're looking for, minimum underscore nights. And note that two in this case is in quotes. So we must follow suit and put quotes in our value here as well. Finish it up with a closed curly brace and click find. And there you go, there are 20 results. You can browse through them to verify that they are correct. From this point why don't you go ahead and try different queries on your own. I also tried to mess things up for example, you could remove the quotation marks around the value two to see what happens. And if you do that, you'll see no query results. Go ahead and try different things out and then join me for our next chapter on different types of [NoSQL](../../Skills/Software%20Development/NoSQL.md) [Databases](../../Skills/Software%20Development/Databases.md).

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (2), [NoSQL](../../Skills/Software%20Development/NoSQL.md) (1), [Databases](../../Skills/Software%20Development/Databases.md) (1)
> **Versions:** 1.0 (2)
> **Definitions:** is a  (2)
> **Analogies:** for example (2)
> **CLI Commands:** find (1)
> **Cross-References:** next chapter (1)
> **Warnings:** note that (1)
> **Speakers:** - [instructor] (1)


### 2. Different Types of NoSQL Databases

[↑ Back to Table of Contents](#table-of-contents)

#### [Overview of NoSQL database types](https://www.linkedin.com/learning/nosql-essential-training/overview-of-nosql-database-types?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/overview-of-nosql-database-types?u=76281980&t=0)** - [Instructor] Let's take a look at different types of [NoSQL](../../Skills/Software%20Development/NoSQL.md) storage. The first thing I want you to understand very clearly is that NoSQL is an umbrella term that describes a variety of non-[Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md). These are alternatives to traditional [Databases](../../Skills/Software%20Development/Databases.md) and there are four main types of these NoSQL databases. These four types differ from each other. Before we look at the differences between NoSQL types, let's look at some of the commonalities. NoSQL was developed to handle the LinkedIns, the Facebooks, Twitters, and Amazons of the world. These modern web applications need something that is scalable, always on. They need to handle a ton of data and data that isn't always neat and tidy. So they need to handle [Unstructured Data](../../Skills/Software%20Development/Unstructured%20Data.md). There are four main types of NoSQL databases. These include key-value, document, wide-column, and graph. In this module, we'll investigate these four types from a high-level perspective. Depending on your specific need, one might be better than another, and we'll investigate these specialties throughout the remainder of this chapter.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (6), [Databases](../../Skills/Software%20Development/Databases.md) (3), [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) (1), [Unstructured Data](../../Skills/Software%20Development/Unstructured%20Data.md) (1)
> **Definitions:** is an  (1)
> **Speakers:** - [instructor] (1)

#### [NoSQL key-value store type](https://www.linkedin.com/learning/nosql-essential-training/nosql-key-value-store-type?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/nosql-key-value-store-type?u=76281980&t=0)** - [Narrator] Let's investigate key value [NoSQL](../../Skills/Software%20Development/NoSQL.md) [Databases](../../Skills/Software%20Development/Databases.md). Overall key value stores are simple ways to store [Unstructured Data](../../Skills/Software%20Development/Unstructured%20Data.md) for fast retrieval. Key and value can be anything. It's great for storing large amounts of data for simple querying. It's useful for things like caching and user preference storage. And if you're a developer, you can think of these as hash maps, dictionaries, et cetera. Some popular use cases according to [Redis](../../Skills/Software%20Development/Redis.md) include caching for faster performance, session management, leaderboards, [Real-Time](../../Skills/Database%20Management/Real-Time.md) inventory systems, fraud mitigation, and claims processing. Popular systems for key value databases include Redis, DynamoDB, and Oracle NoSQL amongst others. In Redis, this operation sets a given key and value. It's extremely simple to program.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Redis](../../Skills/Software%20Development/Redis.md) (3), [NoSQL](../../Skills/Software%20Development/NoSQL.md) (2), [Databases](../../Skills/Software%20Development/Databases.md) (2), [Unstructured Data](../../Skills/Software%20Development/Unstructured%20Data.md) (1), [Real-Time](../../Skills/Database%20Management/Real-Time.md) (1)
> **Speakers:** - [narrator] (1)

#### [NoSQL document store type](https://www.linkedin.com/learning/nosql-essential-training/nosql-document-store-type?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/nosql-document-store-type?u=76281980&t=0)** - [Instructor] Next, let's touch on [NoSQL](../../Skills/Software%20Development/NoSQL.md) document [Databases](../../Skills/Software%20Development/Databases.md). First, let's talk about what they are. Document databases are similar to key value databases, but the value in this case is stored as a document. For example, the popular document database [MongoDB](../../Skills/Software%20Development/MongoDB.md) stores the document in a format called BSON. It stands for binary [JSON](../../Skills/Web%20Development/JSON.md), and as you might suspect, it's very similar to JSON. In fact as a developer, just think of it as JSON. The values within a document can be all sorts of types, from strings to objects, arrays, et cetera, akin to how developers type variables in their code. So it makes it very flexible and useful for [agile](../../Skills/DevOps/Agile%20Development.md) development, and you should choose it when you need a ton of flexibility, but not a lot of complex queries. Document stores are considered general purpose in a way, Swiss Army knife types of no [SQL](../../Skills/Data%20Science/SQL.md) databases, and they're useful for a wide variety of needs. They're often used for CMS systems, large document storage, websites, they're also useful in user profiles, as well as real time analytics and [Big Data](../../Skills/Data%20Science/Big%20Data.md). Popular document storage systems include Apache's CouchDB, MongoDB, and [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) Cosmos DB. Finally, here's an example query in the document database MongoDB.
>
> **[1:34](https://www.linkedin.com/learning/nosql-essential-training/nosql-document-store-type?u=76281980&t=94)** You'll notice it's very similar to JSON syntax, making it simple and flexible for developers to work with.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Databases](../../Skills/Software%20Development/Databases.md) (4), [JSON](../../Skills/Web%20Development/JSON.md) (4), [MongoDB](../../Skills/Software%20Development/MongoDB.md) (3), [NoSQL](../../Skills/Software%20Development/NoSQL.md) (1), [Agile](../../Skills/DevOps/Agile%20Development.md) (1)
> **Env Vars:** json (4), bson (1), sql (1), cms (1)
> **Analogies:** similar to (3), for example (1), think of it as (1)
> **CLI Commands:** apache (1)
> **Definitions:** stands for (1)
> **Speakers:** - [instructor] (1)

#### [NoSQL wide column store type](https://www.linkedin.com/learning/nosql-essential-training/nosql-wide-column-store-type?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/nosql-wide-column-store-type?u=76281980&t=0)** - [Instructor] Let's talk about wide-column stores. So wide-column stores, or column family [Databases](../../Skills/Software%20Development/Databases.md), are a subset of key-value [NoSQL](../../Skills/Software%20Development/NoSQL.md) databases. They're like [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) in some ways because they use tables, rows, and columns, but unlike relational, these dynamic columns can vary from row to row, so they're very different in that sense. Also, unlike relational databases, tables can be created, altered, even dropped, while the database is running. It's best to use these when you know the queries and model your tables around queries, instead of how we would do it in relational database modeling, where you're modeling your tables around the data. Wide-column stores can be used for very fast querying of specific parts of data, but not whole rows. So you have to really understand what you're going to be querying before you build this thing out because it can go really fast, but it is very specific on how you query, typically using primary keys and indexes. Overall, wide-column databases are great for dealing with extremely large amounts of data where speed is of utmost importance. It's great for [Big Data](../../Skills/Data%20Science/Big%20Data.md) when you're looking fast searching over huge amounts, like petrabytes of data, inventory management, and even analytics systems. Those are also popular use cases.
>
> **[1:33](https://www.linkedin.com/learning/nosql-essential-training/nosql-wide-column-store-type?u=76281980&t=93)** A couple popular document databases include Cassandra and HBase. You'll probably run into those more often than any other. And let's look at this, this is what a wide-column NoSQL query looks like in Cassandra. This is Cassandra query language, CQL, not to be confused with [SQL](../../Skills/Data%20Science/SQL.md). Well, let's look at the bonus table. See, that's a table there. Note that the database model design is focused on the user's bonus, that query, versus the data as would be in a relational [Database Management](../../Topics/Database%20Management.md) system. And the second example here shows a query in CQL, and if you're familiar with SQL, you'll notice the similarity there. Update customer set branch equals main dot dot dot, right? Very similar to SQL.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Databases](../../Skills/Software%20Development/Databases.md) (4), [SQL](../../Skills/Data%20Science/SQL.md) (3), [NoSQL](../../Skills/Software%20Development/NoSQL.md) (2), [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) (2), [Big Data](../../Skills/Data%20Science/Big%20Data.md) (1)
> **Env Vars:** sql (3), cql (2)
> **Analogies:** similar to (1)
> **Best Practices:** it's best to (1)
> **Warnings:** note that (1)
> **Speakers:** - [instructor] (1)

#### [NoSQL graph data store type](https://www.linkedin.com/learning/nosql-essential-training/nosql-graph-data-store-type?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/nosql-graph-data-store-type?u=76281980&t=0)** - [Instructor] Finally, let's talk about graph [Databases](../../Skills/Software%20Development/Databases.md). And I have to tell you, graph databases happen to be my favorite type of [NoSQL](../../Skills/Software%20Development/NoSQL.md) data store. And that's because they are so different than the other types. I mean, everything is stored in the form of an node or an edge that shows relationships between the nodes or attributes. And they are great when you want to show multidimensional relationships between different sets of data. Not so great when you want something general purpose though. So because they're relational nature, they're really well-suited for social networks where entities and their relationships are represented. Other use cases include fraud detection, recommendation engines. Some popular graph databases include [Neo4j](../../Skills/Software%20Development/Neo4j.md) and JanusGraph. And cipher is Neo4j's graph query language. It allows users to store and retrieve data from the graph databases. And if you see here, it is a very good visual representation of what's happening and that's what the creators have tried to do here. They've made it intuitive from a visual perspective.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Databases](../../Skills/Software%20Development/Databases.md) (4), [Neo4j](../../Skills/Software%20Development/Neo4j.md) (2), [NoSQL](../../Skills/Software%20Development/NoSQL.md) (1)
> **CLI Commands:** node (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Which NoSQL database is right for the job](https://www.linkedin.com/learning/nosql-essential-training/challenge-which-nosql-database-is-right-for-the-job?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/challenge-which-nosql-database-is-right-for-the-job?u=76281980&t=0)** - [Instructor] All right, it's time to put what we learned to the test. Which [NoSQL](../../Skills/Software%20Development/NoSQL.md) database is right for the job? So let's consider a few scenarios given what we now know and see if we can determine which NoSQL database might be best suited for the particular job. And we're just going to assume we need a NoSQL database, because we need a fast and scalable solution. So first up, we have social networking. We're creating a site, we want to traverse relationships between users, their actions and the like. Which NoSQL database might be right in this scenario? Remember the four that we discussed. We have wide-column, document, key-value, and graph. Next, we want a leaderboard. So you have a game site, large amounts of data, and you want a really simple look query to show a leaderboard. Which of the four types might be suitable here? Next, this scenario, we have huge, huge, huge amounts of data, and we already know what the queries are going to look like. And you can model your data around the queries. which NoSQL solution seems appropriate given this scenario? And finally, we're creating a large CMS system. It's a general purpose kind of CMS, wide variety of data types. Which NoSQL database might likely be appropriate here? Okay, join on in for the next video.
>
> **[1:34](https://www.linkedin.com/learning/nosql-essential-training/challenge-which-nosql-database-is-right-for-the-job?u=76281980&t=94)** We're going to discuss the solution.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (6)
> **Env Vars:** cms (2)
> **Cross-References:** we discussed (1), next video (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)

#### [Solution: Common jobs for each type of NoSQL store](https://www.linkedin.com/learning/nosql-essential-training/solution-common-jobs-for-each-type-of-nosql-store?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/solution-common-jobs-for-each-type-of-nosql-store?u=76281980&t=0)** - [Instructor] It's time for our solution. The common jobs for each type of [NoSQL](../../Skills/Software%20Development/NoSQL.md) store. So what we did is we looked at a bunch of scenarios for NoSQL [Databases](../../Skills/Software%20Development/Databases.md) and tried to figure out which of the four types would be right for a certain scenario, or mostly right for a certain scenario. So the first one was social networking. And the social networking site where we need to traverse relationships quickly is best for a graph database. A graph database where we have nodes and edges and we have relationships stored there. So that's the answer there. Next step, did you get key-value for the leaderboard? Because we're looking at some really simple, fast queries, right? Keys, values, user score, right, to create a leaderboard here. So key-value database would typically be the best solution for a leaderboard with simple data. Now, next up, this might've been a little confusing. Large amounts of data should have really set off an alarm for you in known queries. When you have huge amounts of data in these known inquiries, a wide-column is typically the best solution in this scenario. And finally, we have our CMS. General purpose, we need some variety of general data types. Typically document stores are best in this scenario.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (2), [Databases](../../Skills/Software%20Development/Databases.md) (1)
> **Env Vars:** cms (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 3. Pros and Cons of NoSQL

[↑ Back to Table of Contents](#table-of-contents)

#### [Where NoSQL thrives](https://www.linkedin.com/learning/nosql-essential-training/where-nosql-thrives?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/where-nosql-thrives?u=76281980&t=0)** - [Instructor] Even though [NoSQL](../../Skills/Software%20Development/NoSQL.md) is an umbrella term for non-[Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md), and the different NoSQL [Databases](../../Skills/Software%20Development/Databases.md) are specialized to a certain extent, there are general areas where NoSQL thrives in comparison to relational. And in general, these areas include when you need [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md), flexibility, and speed in your application. And you might say well that's every application, but there are always trade-offs. What exactly will we be trading? Well remember CAP theorem in chapter one? CAP stands for consistency, availability, and partition tolerance. And CAP theorem states we can only have two out of three of those items. Traditional relational databases don't really offer partition tolerance. Only NoSQL databases offer this along with subspecialties generally related to availability or consistency depending on the NoSQL database chosen. The promise of partition tolerance means our whole system won't go down even if part of it does. And some scenarios lend themselves very well to this. For example, NoSQL's great for caching information. So users experience websites as running faster. Another place where NoSQL thrives is storing user session information. Again, it's information that's needed for a particular time period, but doesn't need to be stored perfectly everywhere at the same time. It's not a big consistency thing, right? If a user's session information isn't consistent it's not the end of the world.
>
> **[1:33](https://www.linkedin.com/learning/nosql-essential-training/where-nosql-thrives?u=76281980&t=93)** It's more important to us that our application is running for all users even if some of the data isn't perfect at any given moment. Real time inventory systems, fraud systems are two additional areas where NoSQL works well. Think about it. Is it more important that the data is perfect in these systems, or that the system is up and running at scale? I'd argue that consistency can be traded for partition tolerance here. I want my fraud detection system running. Even if some nodes might have imperfect data from time to time.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (8), [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) (2), [Databases](../../Skills/Software%20Development/Databases.md) (2), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (1)
> **Env Vars:** cap (3)
> **Definitions:** is an  (1), stands for (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Where NoSQL fails](https://www.linkedin.com/learning/nosql-essential-training/where-nosql-fails?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/where-nosql-fails?u=76281980&t=0)** - [Instructor] Of course, [NoSQL](../../Skills/Software%20Development/NoSQL.md) isn't right for every scenario. Let's investigate its weaknesses. In general, NoSQL fails where you need consistency of data and I'm not referring to eventual consistency or even consistency for some users but the most accurate consistency. What are some use cases that fit this bill? Well, I'm pretty certain that any of us would be tremendously upset if our [Banking](../../Skills/Software%20Development/Banking.md) system wasn't consistent. What do you mean, bank, I have $10,000 in that account? You're seeing a negative balance? That doesn't fly for me. If you need your data to be consistent and really cannot tolerate trade-offs in this area then a relational database is most likely the right solution for you. On top of these super important data consistency transactions, If you have a need for complex [SQL](../../Skills/Data%20Science/SQL.md) queries or if you have developers with strong SQL chops then NoSQL might not be the right fit. You might want to look at relational there. Sometimes you just have these small systems like I have a pet project for example or a small internal project. Maybe I don't need partition tolerance in this scenario then again relational might be the correct solution for you. In short, there's no one size fits all. Choose the right system based on your needs. Do you absolutely need accurate, consistent data? If so then a relational database might be right for you. Otherwise, take a look at some of your options with NoSQL [Databases](../../Skills/Software%20Development/Databases.md).

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (4), [SQL](../../Skills/Data%20Science/SQL.md) (2), [Banking](../../Skills/Software%20Development/Banking.md) (1), [Databases](../../Skills/Software%20Development/Databases.md) (1)
> **Env Vars:** sql (2)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Relational or NoSQL](https://www.linkedin.com/learning/nosql-essential-training/challenge-relational-or-nosql?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/challenge-relational-or-nosql?u=76281980&t=0)** (gentle music)
>
> **[0:04](https://www.linkedin.com/learning/nosql-essential-training/challenge-relational-or-nosql?u=76281980&t=4)** - [Instructor] So let's make use of what we've learned and see how we're doing. I'm going to give you a few scenarios here. Given what we've discussed so far, which solution do you think would be best for any given situation, a [NoSQL](../../Skills/Software%20Development/NoSQL.md) or relational database one? First up, we have an entrepreneurial drive-share app. In this case, we're entrepreneurs with a team of [agile](../../Skills/DevOps/Agile%20Development.md) developers and we're creating a new web application that allows time sharing of luxury vehicles. Drivers rent from dealers, they review each other and the like. The app will have an international audience and should be able to scale quickly. What do you think, NoSQL or relational? Next step, we have an enterprise financial app. We work for a large enterprise bank and we're creating an internal auditing app of our [Financial Data](../../Skills/Software%20Development/Financial%20Data.md) and live [Banking](../../Skills/Software%20Development/Banking.md) systems. What do you think relational or NoSQL here? Finally, in this case, we work for consulting firm that is using vast amounts of [Unstructured Data](../../Skills/Software%20Development/Unstructured%20Data.md) to look at consumer spending over the course of a year. Which solution do you think would be right in this case? We'll look at the solution in the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (3), [Agile](../../Skills/DevOps/Agile%20Development.md) (1), [Financial Data](../../Skills/Software%20Development/Financial%20Data.md) (1), [Banking](../../Skills/Software%20Development/Banking.md) (1), [Unstructured Data](../../Skills/Software%20Development/Unstructured%20Data.md) (1)
> **CLI Commands:** make (1)
> **Cross-References:** in the next (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (gentle music) (1)

#### [Solution: Relational or NoSQL](https://www.linkedin.com/learning/nosql-essential-training/solution-relational-or-nosql?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/solution-relational-or-nosql?u=76281980&t=0)** - [Instructor] Curious to see how you did in determining the best solution for given scenario? Let's take a look. First up, we have our Entrepreneurial Drive-Share app and [NoSQL](../../Skills/Software%20Development/NoSQL.md), would be a great fit here. It's a consumer focused app. So focus on flexibility and [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) with eventual consistency is very appropriate. We want the [user experience](../../Skills/Web%20Development/User%20Experience%20(UX).md) to be smooth and quick, and we want to help our developers who work in [agile](../../Skills/DevOps/Agile%20Development.md) sprints to be able to work outside of strict schemas. It's an ideal NoSQL scenario. Next up, we have our Enterprise Financial App. And when you think of a financial app I hope you're thinking about transactions. And if high data consistency is needed. In addition, we know we're working internally with an enterprise bank. So that app won't be shared with the world. Scalability is not necessarily of importance here. Given all of these conditions a relational database with its focus on consistency over availability and scalability is what we need. Finally, we have our unstructured [Big Data](../../Skills/Data%20Science/Big%20Data.md) app. And although the fact that the app is financial might have you initially considering a relational database, this isn't so. In this case, it's likely way too much data for a relational database to manage. Since we're looking at vast amounts of unstructured historical data, and our data isn't transactional NoSQL would be a suitable solution.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (3), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (3), [User experience](../../Skills/Web%20Development/User%20Experience%20(UX).md) (1), [Agile](../../Skills/DevOps/Agile%20Development.md) (1), [Big Data](../../Skills/Data%20Science/Big%20Data.md) (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 4. Is NoSQL Right for Your Job?

[↑ Back to Table of Contents](#table-of-contents)

#### [Is NoSQL right for you?](https://www.linkedin.com/learning/nosql-essential-training/is-nosql-right-for-you?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/is-nosql-right-for-you?u=76281980&t=0)** - [Instructor] Let's take a look to see if [NoSQL](../../Skills/Software%20Development/NoSQL.md) is right for you and your project. So recall CAP theorem from chapter one. It states out of consistency, availability, and partition tolerance, we can only have two out of the three in any given scenario. We looked at how [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) focused heavily on consistency and NoSQL [Databases](../../Skills/Software%20Development/Databases.md) focus more on availability and partition tolerance. So knowing we can only pick two out of the three, we're essentially choosing between what are called acid, or relational databases, and base, or NoSQL databases. Consistency and isolation shown here on the left from acid databases are forgone in base databases in order to make room for performance and overall basic availability. As a rule of thumb, you'll choose between different relational and NoSQL solutions based on some fundamental qualities that your specific project requires. Overall, acid, or relational databases, are very defined and strict, whereas base systems, or NoSQL, are more fluid with graceful fallbacks. So, in acid or relational you're looking for strong consistency, precise data. You're going to have a schema. Your data is going to be well, well defined before you even start the project, and availability is not as important as consistency here. In base or NoSQL solutions, you're going to be looking more optimistically. Weak consistency is okay. It's okay to have some data that is stale,
>
> **[1:33](https://www.linkedin.com/learning/nosql-essential-training/is-nosql-right-for-you?u=76281980&t=93)** approximate data's okay. The schema doesn't need to exist upfront. You're going to just define the data as you go along. You're going to have some [agile](../../Skills/DevOps/Agile%20Development.md) development happening. And availability is much more important here than in relational databases. Generally, relational databases are called for when we have very well-structured data. So extremely high [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) is needed in these applications, like transactional applications, [Banking](../../Skills/Software%20Development/Banking.md), finance, whenever we need to ensure that the data integrity and its consistency are in place. [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) and availability are of less concern than the consistency of data here. Often, you'll have a team with [SQL](../../Skills/Data%20Science/SQL.md) expertise, and it makes it easier for them to just deal with relational databases. NoSQL is the best choice when you're working on an agile project with evolving data. So you're going to think startups and consumer facing apps here. Eventually, consistent data is fine. And availability and/or scalability is more important than consistency. We're not talking ATM transactions with these.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (7), [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) (6), [Databases](../../Skills/Software%20Development/Databases.md) (4), [Agile](../../Skills/DevOps/Agile%20Development.md) (2), [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) (2)
> **Env Vars:** cap (1), sql (1), atm (1)
> **CLI Commands:** make (1)
> **Best Practices:** rule of thumb (1)
> **Speakers:** - [instructor] (1)

#### [Database considerations](https://www.linkedin.com/learning/nosql-essential-training/database-considerations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/database-considerations?u=76281980&t=0)** - [Instructor] How appropriate is a [NoSQL](../../Skills/Software%20Development/NoSQL.md) versus relational database for your project in terms of time, money, and tech? First, let's look at time. Take into consideration if your team needs time to ramp up on either solution. Additionally, consider if they're familiar and well trained in [agile](../../Skills/DevOps/Agile%20Development.md) principles or prefer waterfall. If you have strong agile developers, you might gain time savings upfront and potentially get your product to market sooner by using NoSQL. Are there a lot of complex queries? If so, using the more mature [SQL](../../Skills/Data%20Science/SQL.md) language of [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) could be a time savings in a big way. NoSQL could be much more cumbersome in this case, especially since its [products](../../Skills/Software%20Development/Microsoft%20Products.md) each have their own unique languages which developers might need to not only learn, but also potentially be forced to write custom code for because a pre-packaged solution might not be available in these immature languages. Economic considerations such as the cost of training, the cost of scaling the server, and the cost of the complexity of your whole system, can play a part in the affordability of any given solution. When NoSQL first came out, it was lauded for its inexpensive deployment. As many a team has discovered, it's not so cut and dry, and very much depends on the number of queries you need, where relational is good in that aspect, if you're adding NoSQL into a system that already exists with relational. In that case, it's going to become more expensive
>
> **[1:32](https://www.linkedin.com/learning/nosql-essential-training/database-considerations?u=76281980&t=92)** because of the additional complexity and obviously the cost of hiring and training for either solution. Most of this course is focused on tech considerations of NoSQL. And in my opinion, this should be weighted more heavily than the other considerations when making your final call. Essentially, if you need transactional integrity, you will need a relational database. There are other miscellaneous factors at play here like the complexity of your project and the tools you'll need. If talent's available and the cost and time needed for maintenance and the like. The most important aspect here is that you need to take into consideration all of the above factors prior to making a final determination. There might be additional things at play here too. Like maybe your venture capitalists loves NoSQL or relational, very well and need to start a project as soon as possible. Overall, the choice isn't cut and dry, but hopefully, you now know additional items to take into consideration.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (7), [Agile](../../Skills/DevOps/Agile%20Development.md) (2), [SQL](../../Skills/Data%20Science/SQL.md) (1), [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1)
> **Env Vars:** sql (1)
> **Definitions:** is a  (1)
> **Analogies:** such as (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)

#### [Choosing between NoSQL databases](https://www.linkedin.com/learning/nosql-essential-training/choosing-between-nosql-databases?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/choosing-between-nosql-databases?u=76281980&t=0)** - [Instructor] Let's assume that a [NoSQL](../../Skills/Software%20Development/NoSQL.md) solution is right for you. Now, which database should you choose? In chapter two, we learned the different types of NoSQL [Databases](../../Skills/Software%20Development/Databases.md), key-value, document, wide-column and graph and this is where we'll begin. First, you'll want to determine if you're looking for the fast and simple key-value solution, a general-purpose document solution, a solution for vast amounts of data with pre-defined queries or if you're looking for the relationship-specific graph database. Now that you know which NoSQL data store type could be appropriate, let's add on CAP theorem. And the two out of the three most important factors you face. So you're looking for consistency and partition tolerance. In that case, [MongoDB](../../Skills/Software%20Development/MongoDB.md), HBASE or [Redis](../../Skills/Software%20Development/Redis.md) might be appropriate. Redis is key-value and CP. Mongo is document and CP. And HBASE is wide-column and CP. Similarly, if you're looking for availability in partition tolerance, you might consider CouchDB, Cassandra, or DynamoDB depending on the NoSQL data store type that is appropriate. Popularity of a NoSQL solution generally corresponds to the amount of talent that knows the specific technology. So let's use the previous table and add on popularity rankings. You'll notice here that MongoDB is number one in this list for document CP types of databases. It could be a good choice for you.
>
> **[1:36](https://www.linkedin.com/learning/nosql-essential-training/choosing-between-nosql-databases?u=76281980&t=96)** The right NoSQL database for your needs can be determined by storage type qualities you're looking for. This, along with the two most important CAP factors, be it CP, CA or AP and the popularity of the database will give you a really strong start. Finally, you'll want to look at your developer's preference, along with costs associated for any particular database solution you're looking at.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (6), [Databases](../../Skills/Software%20Development/Databases.md) (2), [MongoDB](../../Skills/Software%20Development/MongoDB.md) (2), [Redis](../../Skills/Software%20Development/Redis.md) (2)
> **CLI Commands:** cp (5), mongo (1)
> **Env Vars:** cap (2), hbase (2)
> **Speakers:** - [instructor] (1)


### 5. Vector Databases

[↑ Back to Table of Contents](#table-of-contents)

#### [Introduction to vector databases](https://www.linkedin.com/learning/nosql-essential-training/introduction-to-vector-databases?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/introduction-to-vector-databases?u=76281980&t=0)** - [Instructor] With the rise of AI in recent years, it's important to recognize another [NoSQL](../../Skills/Software%20Development/NoSQL.md) or NewSQL type of database, the vector database. Just like other NoSQL [Databases](../../Skills/Software%20Development/Databases.md), [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md) handle data differently than traditional ones. A vector database manages data in a format known as vectors, which are arrays of numbers representing data points in a high dimensional space. These vectors are typically generated by machine learning models and represent complex data like images, text, and sounds in a way that machines can understand and process. Given the complexity of data in AI, vector databases have gained popularity by excelling at storing and retrieving data by distance or similarity. This is crucial for efficiently performing tasks such as searching for similar images, recommending [products](../../Skills/Software%20Development/Microsoft%20Products.md), or even detecting anomalies.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [NoSQL](../../Skills/Software%20Development/NoSQL.md) (2), [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md) (2), [Databases](../../Skills/Software%20Development/Databases.md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1)
> **Analogies:** just like (1), such as (1)
> **Definitions:** known as (1)
> **Speakers:** - [instructor] (1)

#### [Benefits and use cases of vector databases](https://www.linkedin.com/learning/nosql-essential-training/benefits-and-use-cases-of-vector-databases?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/benefits-and-use-cases-of-vector-databases?u=76281980&t=0)** - [Instructor] [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md) are revolutionizing how we handle complex high dimensional data. Benefits of vector databases over both traditional [SQL](../../Skills/Data%20Science/SQL.md) as well as other no SQL [Databases](../../Skills/Software%20Development/Databases.md) include their hands down efficiency in similarity search. Their support for complex, multidimensional vector embeddings, and their close integration with AI. They also have benefits of [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md), enhanced personalization, and more. There are a ton of uses for vector search, including [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md), recommendation systems, image search, personalization systems, and more. Let's take a quick look at a couple of these in action. Recommendation systems are a popular use case. You've probably used these without even knowing it on sites like Amazon or Netflix. Here, this demo from Qdrant shows me foods similar to the ones I like. Let's try it out. Oh yep, there's a cheeseburger. And behind the scenes, vector embeddings and fast vector database indexes are at work to make this possible. Besides Qdrant, other popular vector databases include [Weaviate](../../Glossary/Service/Weaviate.md), [Pinecone](../../Glossary/Service/Pinecone.md), [MongoDB](../../Skills/Software%20Development/MongoDB.md)'s Atlas Vector Search, [Chroma](../../Glossary/Service/ChromaDB.md), and [Redis](../../Skills/Software%20Development/Redis.md).

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md) (3), [SQL](../../Skills/Data%20Science/SQL.md) (2), [Databases](../../Skills/Software%20Development/Databases.md) (1), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (1), [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1)
> **Env Vars:** sql (2)
> **CLI Commands:** make (1)
> **Analogies:** similar to (1)
> **Speakers:** - [instructor] (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Next steps](https://www.linkedin.com/learning/nosql-essential-training/next-steps-24076573?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/nosql-essential-training/next-steps-24076573?u=76281980&t=0)** - [Melanie] Thanks for joining me on this journey. But why stop here? I have a few potential next steps to offer you. First, connect with me on [LinkedIn](../../Skills/Web%20Development/LinkedIn.md). Drop me a note that you took this course. Then feel free to look up We Can Code IT at [wecancodeit.org](https://wecancodeit.org). We provide online instructor-led and asynchronous training. Next, I encourage you to check out other courses on LinkedIn Learning in order to dive into [NoSQL](../../Skills/Software%20Development/NoSQL.md). How about checking our titles on [MongoDB](../../Skills/Software%20Development/MongoDB.md), [Redis](../../Skills/Software%20Development/Redis.md), [Neo4j](../../Skills/Software%20Development/Neo4j.md), and Cassandra, depending on your interests? Finally, if you're into AI, why not try your hand at learning [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md)? I've reviewed several courses here, and they are stellar. Regardless of your next steps, congratulations! You've successfully completed this course. I hope you've learned something new and had a little fun in the process.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (2), [NoSQL](../../Skills/Software%20Development/NoSQL.md) (1), [MongoDB](../../Skills/Software%20Development/MongoDB.md) (1), [Redis](../../Skills/Software%20Development/Redis.md) (1), [Neo4j](../../Skills/Software%20Development/Neo4j.md) (1)
> **URLs:** [wecancodeit.org](https://wecancodeit.org) (1)
> **Warnings:** note that (1)
> **Speakers:** - [melanie] (1)


## Instructor

- [Melanie McGee](../../Instructors/Database%20Management/Melanie%20McGee.md)

## Skills Covered

- NoSQL

## Path Context

### In [Introduction to Fundamental Skills for Data Work- Data Storage](../../Paths/Data%20Science/Learning%20Paths/Introduction%20to%20Fundamental%20Skills%20for%20Data%20Work-%20Data%20Storage.md)
← [Introduction to Data Warehouses](../Data%20Science/Introduction%20to%20Data%20Warehouses.md) | **4 of 6** | [Complete Guide to Data Lakes and Lakehouses](../Data%20Science/Complete%20Guide%20to%20Data%20Lakes%20and%20Lakehouses.md) →

### In [Become a Full-Stack Web Developer](../../Paths/Web%20Development/Learning%20Paths/Become%20a%20Full-Stack%20Web%20Developer.md)
← [SQL Essential Training](../Data%20Science/SQL%20Essential%20Training.md) | **10 of 12** | [Learning Rest Apis](../Web%20Development/Learning%20Rest%20Apis.md) →

### In [Develop Your NoSQL Skills](../../Paths/Database%20Management/Learning%20Paths/Develop%20Your%20NoSQL%20Skills.md)
← [Introduction To Nosql](Introduction%20To%20Nosql.md) | **2 of 10** | [Learning MongoDB](Learning%20MongoDB.md) →

### In [Advance Your Database Administration Skills](../../Paths/Data%20Science/Learning%20Paths/Advance%20Your%20Database%20Administration%20Skills.md)
← [Cloud Architecture- Core Concepts](../Software%20Development/Cloud%20Architecture-%20Core%20Concepts.md) | **11 of 11**

## Appears In

- [Introduction to Fundamental Skills for Data Work- Data Storage](../../Paths/Data%20Science/Learning%20Paths/Introduction%20to%20Fundamental%20Skills%20for%20Data%20Work-%20Data%20Storage.md)
- [Become a Full-Stack Web Developer](../../Paths/Web%20Development/Learning%20Paths/Become%20a%20Full-Stack%20Web%20Developer.md)
- [Develop Your NoSQL Skills](../../Paths/Database%20Management/Learning%20Paths/Develop%20Your%20NoSQL%20Skills.md)
- [Advance Your Database Administration Skills](../../Paths/Data%20Science/Learning%20Paths/Advance%20Your%20Database%20Administration%20Skills.md)

## Related Courses

_Courses sharing skills:_

- [Cloud NoSQL for SQL Professionals](Cloud%20NoSQL%20for%20SQL%20Professionals.md) — NoSQL
- [Introduction To Nosql](Introduction%20To%20Nosql.md) — NoSQL

---

[↑ Back to top](#)