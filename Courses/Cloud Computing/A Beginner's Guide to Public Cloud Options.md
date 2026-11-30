---
type: course
cssclasses:
  - lle-course
  - lle-level-beginner
slug: a-beginner-s-guide-to-public-cloud-options
url: "https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options"
duration_minutes: 47
duration: 47m
level: Beginner
updated: 7/19/2024
learners: 6180
skills:
  - Cloud Computing
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/D560DAQE1N56XuZkLkA/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1721255730975?e=2147483647&amp;v=beta&amp;t=QRCokT69Tq0VCl-zB8khFP-WYY0LPLRNdDP9R7H-MUM"
linkedin_topic: Cloud Computing
learning_paths:
  - '[Foundations of Cloud Computing- Models, Platforms, Services, and Careers](../../Paths/Cloud%20Computing/Learning%20Paths/Foundations%20of%20Cloud%20Computing-%20Models%2C%20Platforms%2C%20Services%2C%20and%20Careers.md)'
  - '[Essential New Skills in IT Administration](../../Paths/Cloud%20Computing/Learning%20Paths/Essential%20New%20Skills%20in%20IT%20Administration.md)'
prev_courses:
  - '[Cloud Computing Terms Every Beginner Should Know](Cloud%20Computing%20Terms%20Every%20Beginner%20Should%20Know.md)'
  - '[Cloud Computing Understanding Core Concepts](Cloud%20Computing%20Understanding%20Core%20Concepts.md)'
next_courses:
  - '[Cloud Computing- Understanding Private Cloud Options](Cloud%20Computing-%20Understanding%20Private%20Cloud%20Options.md)'
  - null
path_nav: '[{"path":"Foundations of Cloud Computing- Models, Platforms, Services, and Careers","position":3,"total":9,"prev":"Cloud Computing Terms Every Beginner Should Know","next":"Cloud Computing- Understanding Private Cloud Options"},{"path":"Essential New Skills in IT Administration","position":5,"total":5,"prev":"Cloud Computing Understanding Core Concepts","next":null}]'
path_count: 2
tags:
  - course
  - topic/cloud-computing
  - topic/network-and-system-administration
  - skill/cloud-computing
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Cloud%20Computing/A%20Beginner%27s%20Guide%20to%20Public%20Cloud%20Options.md)

![A Beginner's Guide to Public Cloud Options](https://media.licdn.com/dms/image/v2/D560DAQE1N56XuZkLkA/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1721255730975?e=2147483647&amp;v=beta&amp;t=QRCokT69Tq0VCl-zB8khFP-WYY0LPLRNdDP9R7H-MUM)

# A Beginner's Guide to Public Cloud Options

> There are many public providers to choose from when it comes to cloud computing. So, how do you know which one to select for your organization? This course examines industry-leading public cloud platforms and compares the services and features offered by each. Join instructor David Linthicum as he provides a deeper look at the “big three”: Amazon Web Services, Microsoft Azure, and Google Cloud Pla

> [LinkedIn Learning](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options) | 47m | Beginner | 6K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (2 videos)
  - [Understanding public cloud platforms](#understanding-public-cloud-platforms)
  - [What you should know](#what-you-should-know)
- [**1. Public Cloud Basics**](#1-public-cloud-basics) (6 videos)
  - [Private versus public cloud](#private-versus-public-cloud)
  - [Public cloud deployment models](#public-cloud-deployment-models)
  - [Types of public clouds](#types-of-public-clouds)
  - [Software as a Service (SaaS)](#software-as-a-service-saas)
  - [Platform as a Service (PaaS)](#platform-as-a-service-paas)
  - [Infrastructure as a Service (IaaS)](#infrastructure-as-a-service-iaas)
- [**2. Business Purpose of Public Clouds**](#2-business-purpose-of-public-clouds) (5 videos)
  - [Understanding the business case](#understanding-the-business-case)
  - [Considering costs of public clouds](#considering-costs-of-public-clouds)
  - [Evolving market](#evolving-market)
  - [Value of agility](#value-of-agility)
  - [Value of innovation](#value-of-innovation)
- [**3. Public Cloud Platforms**](#3-public-cloud-platforms) (4 videos)
  - [Evaluating public cloud platform offerings](#evaluating-public-cloud-platform-offerings)
  - [Common patterns](#common-patterns)
  - [Picking the right solution](#picking-the-right-solution)
  - [Considering costs: Impact and management](#considering-costs-impact-and-management)
- [**4. Amazon Web Services (AWS)**](#4-amazon-web-services-aws) (4 videos)
  - [Application and data compatibility: AWS](#application-and-data-compatibility-aws)
  - [Types of services: AWS](#types-of-services-aws)
  - [Security and governance: AWS](#security-and-governance-aws)
  - [Operations: AWS](#operations-aws)
- [**5. Microsoft Azure**](#5-microsoft-azure) (4 videos)
  - [Application and data compatibility: Azure](#application-and-data-compatibility-azure)
  - [Types of services: Azure](#types-of-services-azure)
  - [Security and governance: Azure](#security-and-governance-azure)
  - [Operations: Azure](#operations-azure)
- [**6. Google Cloud Platform (GCP)**](#6-google-cloud-platform-gcp) (4 videos)
  - [Application and data compatibility: GCP](#application-and-data-compatibility-gcp)
  - [Types of services: GCP](#types-of-services-gcp)
  - [Security and governance: GCP](#security-and-governance-gcp)
  - [Operations: GCP](#operations-gcp)
- [**7. Other Public Clouds**](#7-other-public-clouds) (4 videos)
  - [Oracle](#oracle)
  - [IBM](#ibm)
  - [Alibaba](#alibaba)
  - [Other clouds](#other-clouds)
- [**Conclusion**](#conclusion) (1 videos)
  - [Next steps](#next-steps)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Understanding public cloud platforms](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/understanding-public-cloud-platforms?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/understanding-public-cloud-platforms?u=76281980&t=0)** - The ability to secure and govern data processes and resources in the cloud has been a challenge for some organizations. [Cloud Computing](../../Topics/Cloud%20Computing.md) has redefined how we consume computing resources. Traditional tools and services you would find in a data center are now available on demand and with some guidance, you'll learn to pay for only what you use, cutting major costs. Thus, understanding public cloud options and being able to accurately match a public cloud provider service to meet an enterprise requirement is an indispensable asset to the business. Hi, I'm David Linthicum, internationally known cloud computing expert, consultant, speaker and author. In this course, we'll use real world examples to assist you in understanding public cloud options well enough to begin assisting your company in making the right choices. I wish you good luck and good learning.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Computing](../../Topics/Cloud%20Computing.md) (2)
> **CLI Commands:** find (1)
> **Definitions:** is an  (1)
> **Speakers:** - the (1)

#### [What you should know](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/what-you-should-know?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/what-you-should-know?u=76281980&t=0)** - [Instructor] To get the most out of this course, it will help to understand the basics of computing, including computing, storage, and networking. However, this is an introductory course, so you don't need deep knowledge. It's also good if you are already familiar with more advanced topics, including [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md). However, if those are not on your list of skills, I'll provide enough information in this course to help you keep up. If you're not yet comfortable with some of the topics mentioned, I suggest you watch my course on [Cloud Computing](../../Topics/Cloud%20Computing.md): Core Concepts available in the library.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) (1), [Cloud Computing](../../Topics/Cloud%20Computing.md) (1)
> **Definitions:** is an  (1)
> **Speakers:** - [instructor] (1)


### 1. Public Cloud Basics

[↑ Back to Table of Contents](#table-of-contents)

#### [Private versus public cloud](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/private-versus-public-cloud?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/private-versus-public-cloud?u=76281980&t=0)** - [Instructor] Let's start with the basics, including public and [Private Clouds](../../Skills/Cloud%20Computing/Private%20Clouds.md). Private clouds are software systems that provide [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md), such as storage and compute servers, and are private to a specific company. For example, a private cloud runs within an enterprise data center. OpenStack is an example of a private cloud, but many others exist. As the name suggests, public clouds are software systems shared with many enterprises. Examples of public clouds include [Amazon Web Services](../../Skills/Cloud%20Computing/Amazon%20Web%20Services%20(AWS).md), or AWS, [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md), and [Google Cloud Platform](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md). Of course, there are many others as well. They provide virtual services to several organizations simultaneously, allowing for the sharing of these services. Those consuming the services are running their own private instances. This sharing of resources is fundamental to public clouds. Enterprises leverage each type of cloud for different purposes. For example, private clouds are often used when there are compliance restrictions around sending data to remote cloud providers. Public clouds are typically more feature-rich, meaning that they provide many capabilities that can be leveraged on demand. These features include storage, computing, AI, [Databases](../../Skills/Software%20Development/Databases.md), et cetera, which can be accessed for any number of purposes, are available any time for any reason, and can scale to any processing load required of them. For now, it's important that you understand the differences.
>
> **[1:36](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/private-versus-public-cloud?u=76281980&t=96)** We'll focus more on public clouds in this course, but private clouds are also an option when there are specific requirements that make them more useful.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Private Clouds](../../Skills/Cloud%20Computing/Private%20Clouds.md) (4), [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) (1), [Amazon web services](../../Skills/Cloud%20Computing/Amazon%20Web%20Services%20(AWS).md) (1), [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (1), [Google cloud platform](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (1)
> **Analogies:** for example (2), such as (1)
> **CLI Commands:** aws (1), make (1)
> **Env Vars:** aws (1)
> **Definitions:** is an  (1)
> **Speakers:** - [instructor] (1)

#### [Public cloud deployment models](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/public-cloud-deployment-models?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/public-cloud-deployment-models?u=76281980&t=0)** - [Instructor] Deployment models are how public and [Private Clouds](../../Skills/Cloud%20Computing/Private%20Clouds.md) and other systems are configured to solve specific problems. Leveraging only a public cloud or only a private cloud is also a deployment model. Let's review the other deployment models here, namely public and private clouds. Hybrid clouds refer to paid public and private clouds, but may also include public clouds working with traditional on-premises systems such as mainframes. This configuration provides the best of both private and public clouds in that they work together and that you may run specific workloads and datasets on either or both. Hybrid clouds are often leveraged when both cloud and system types are needed, and they provide the flexibility needed. The downside is that these types of deployments are typically more complex and costly to operate. Multiclouds leverage more than a single public cloud provider, and can also include private clouds and traditional on-premises systems. Examples of multiclouds are [Amazon Web Services](../../Skills/Cloud%20Computing/Amazon%20Web%20Services%20(AWS).md) and [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md), Microsoft Azure [Google Cloud Platform](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) and Amazon Web Services. Amazon Web Services, Google Cloud Platform, and OpenStack private cloud. Google Cloud Platform, Amazon Web Services, and [Salesforce.com](https://Salesforce.com), a [software as a service](../../Glossary/Concept/SaaS.md) player. The common pattern here is that more than just a single public cloud brand is leveraged, and other systems are optional as well.
>
> **[1:35](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/public-cloud-deployment-models?u=76281980&t=95)** The idea is to provide more choices as to what [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) to leverage, and better ability to find the best blend of solutions.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Private Clouds](../../Skills/Cloud%20Computing/Private%20Clouds.md) (4), [Amazon web services](../../Skills/Cloud%20Computing/Amazon%20Web%20Services%20(AWS).md) (4), [Google cloud platform](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (3), [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (2), [Software as a service](../../Glossary/Concept/SaaS.md) (1)
> **CLI Commands:** find (1)
> **URLs:** [salesforce.com](https://salesforce.com) (1)
> **Analogies:** such as (1)
> **Speakers:** - [instructor] (1)

#### [Types of public clouds](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/types-of-public-clouds?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/types-of-public-clouds?u=76281980&t=0)** - [Instructor] Beyond public clouds and [Private Clouds](../../Skills/Cloud%20Computing/Private%20Clouds.md) are cloud deployment models such as hybrid and multi-cloud deployments. There are other types of clouds to consider. These include [Software as a Service](../../Glossary/Concept/SaaS.md), or [SaaS](../../Glossary/Concept/SaaS.md), [Platform as a Service](../../Glossary/Concept/PaaS.md), or P-A-A-S or [PaaS](../../Glossary/Concept/PaaS.md), and [Infrastructure as a Service](../../Glossary/Concept/IaaS.md), or [IaaS](../../Glossary/Concept/IaaS.md). Let's take a quick look at these. SaaS or Software as a Service are software systems that deliver an application over the open internet. Thus, instead of focusing on a development platform or providing resources, they focus on providing a set of application services normally delivered through a user interface. Chances are that you've leveraged a SaaS cloud today if you've leveraged [Google](../../Glossary/Service/Google.md) Mail, [Microsoft Outlook](../../Skills/Cloud%20Computing/Microsoft%20Outlook.md) 365, or any application that you leverage via web browser. Some of the more popular SaaS systems out there include [salesforce.com](https://salesforce.com), [netsuite.com](https://netsuite.com), and other enterprise systems that are delivered over the open internet. PaaS, or Platform as a Service, are solution development, deployment, and hosting platforms. PaaS clouds exist to provide simplified development platforms that are just focused on building and running applications. Some aspects of PaaS do not exist within an IaaS, or an I-A-A-S, which will be covered next, but an IaaS cloud may provide development capabilities. This fact makes things a bit confusing, considering that occasionally different types of clouds adopt a few of each other's features.
>
> **[1:34](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/types-of-public-clouds?u=76281980&t=94)** For now, let's just focus on the basics. An example of a PaaS provider is Google App Engine. IaaS, or Infrastructure as a Service cloud, basically provides resources such as storage and computing that you would normally find in a traditional data center. These resources are leveraged on-demand, and thus you're able to allocate and configure storage, compute [Databases](../../Skills/Software%20Development/Databases.md) and AI to allow you to build and deploy any number of solutions that you may need. IaaS clouds are the fastest growing of the cloud types, and have major brands such as [Amazon Web Services](../../Skills/Cloud%20Computing/Amazon%20Web%20Services%20(AWS).md), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md), and Google. We'll cover each cloud type in more detail in the following videos.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [PaaS](../../Glossary/Concept/PaaS.md) (5), [IaaS](../../Glossary/Concept/IaaS.md) (5), [SaaS](../../Glossary/Concept/SaaS.md) (4), [Google](../../Glossary/Service/Google.md) (3), [Software as a service](../../Glossary/Concept/SaaS.md) (2)
> **Analogies:** such as (3)
> **URLs:** [salesforce.com](https://salesforce.com) (1), [netsuite.com](https://netsuite.com) (1)
> **CLI Commands:** find (1)
> **Prerequisites:** configure (1)
> **Speakers:** - [instructor] (1)

#### [Software as a Service (SaaS)](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/software-as-a-service-saas?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/software-as-a-service-saas?u=76281980&t=0)** - [Instructor] So, what is a [SaaS](../../Glossary/Concept/SaaS.md) cloud? SaaS, or [Software as a Service](../../Glossary/Concept/SaaS.md), is a delivery model in [Cloud Computing](../../Topics/Cloud%20Computing.md) in which applications are hosted by a third party provider and made available to customers over the internet. This model eliminates the need for organizations to install and run applications on their own computers. This is the largest number of public clouds out there and accounts for most of cloud computing sales, but it's often overlooked since SaaS clouds are often the oldest type of public clouds. SaaS clouds are so common that chances are, you've used them several times today without even thinking about it. SaaS clouds are provided using subscriptions or pay per use model and provide almost unlimited [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md). Thus, enterprises find them easy to use since they're only paying for what they need. As businesses scales up and add users, the cost goes up as well. This is an advantage compared to traditional applications where the [Hardware](../../Topics/Hardware.md) needs to be purchased ahead of time, since SaaS avoids the capital expense of purchasing your own hardware and software. Examples of SaaS include [salesforce.com](https://salesforce.com), a customer relationship management SaaS provider. FreshBooks is an accounting application delivered as a SaaS cloud. [Microsoft 365](../../Skills/Cloud%20Computing/Microsoft%20365.md), productivity application including [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) processors, email, spreadsheets, et cetera. Many others including bail bonds management, [Supply Chain Management](../../Skills/Software%20Development/Supply%20Chain%20Management.md), online betting, et cetera. Pretty much anything that can be an application can be delivered as a SaaS cloud as well.
>
> **[1:33](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/software-as-a-service-saas?u=76281980&t=93)** Next, we'll look a little closer at [PaaS](../../Glossary/Concept/PaaS.md) clouds, so stay tuned.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [SaaS](../../Glossary/Concept/SaaS.md) (10), [Cloud Computing](../../Topics/Cloud%20Computing.md) (2), [Hardware](../../Topics/Hardware.md) (2), [Software as a service](../../Glossary/Concept/SaaS.md) (1), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (1)
> **Definitions:** is a  (2), is an  (2)
> **CLI Commands:** find (1)
> **URLs:** [salesforce.com](https://salesforce.com) (1)
> **Prerequisites:** install (1)
> **Speakers:** - [instructor] (1)

#### [Platform as a Service (PaaS)](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/platform-as-a-service-paas?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/platform-as-a-service-paas?u=76281980&t=0)** - [Instructor] Let's talk a little bit about [PaaS](../../Glossary/Concept/PaaS.md). PaaS, or [platform as a service](../../Glossary/Concept/PaaS.md), is a [Cloud Computing](../../Topics/Cloud%20Computing.md) model that provides customers with a platform for developing, running, and managing applications without the complexity of building and maintaining the infrastructure normally needed for developing and launching an application or an app. PaaS offers development tools, libraries, and languages supported by the service provider, enabling developers to create applications. Also, PaaS handles the middleware, allowing developers to focus only on the business logic and design of their applications. Finally, PaaS offers built in [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) features that manage the scaling of the applications according to demand. PaaS is best summarized as a turnkey [Application Development](../../Skills/Software%20Development/Application%20Development.md) and deployment system delivered as a service in a public cloud. Here are a few examples of PaaS Cloud providers. Heroku supports several programming languages, including Ruby, [Java](../../Skills/Software%20Development/Java.md), [PHP](../../Skills/Software%20Development/PHP.md), and [Node.js](../../Skills/Web%20Development/Node.js.md). It abstracts or separates much of the infrastructure management tasks from its users. IBM Cloud provides IBM Foundry and Open Source cloud-based platform as a service or PaaS that supports multiple programming languages and services and integrates [DevOps](../../Topics/DevOps.md) to automate application development and scaling. Oracle provides Oracle application container cloud service, which offers a lightweight infrastructure for building and deploying containerized applications. One confusing aspect of PaaS is that most of the [IaaS](../../Glossary/Concept/IaaS.md) providers will cover next,
>
> **[1:33](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/platform-as-a-service-paas?u=76281980&t=93)** also provide PaaS capabilities. Examples are Oracle and IBM, which we discussed previously. However, this list also includes [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md), which started as a PaaS and then added IaaS features and AWS, which started as an IaaS cloud and then added PaaS features. This can be a bit confusing considering that a single public cloud brand can provide IaaS, [SaaS](../../Glossary/Concept/SaaS.md), and PaaS capabilities. What's core here is that you understand what the patterns of a PaaS provider are and the features that make up a true PaaS offering. You'll find that many public clouds are an amalgamation of all types of clouds. Now that you know what SaaS and PaaS are, let's take a closer look at IaaS in the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [PaaS](../../Glossary/Concept/PaaS.md) (16), [IaaS](../../Glossary/Concept/IaaS.md) (5), [Platform as a service](../../Glossary/Concept/PaaS.md) (2), [Application Development](../../Skills/Software%20Development/Application%20Development.md) (2), [SaaS](../../Glossary/Concept/SaaS.md) (2)
> **CLI Commands:** ruby (1), php (1), node (1), aws (1), make (1)
> **Env Vars:** ibm (3), php (1), aws (1)
> **Cross-References:** we discussed (1), in the next (1)
> **File Paths:** node.js (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Infrastructure as a Service (IaaS)](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/infrastructure-as-a-service-iaas?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/infrastructure-as-a-service-iaas?u=76281980&t=0)** - [Narrator] [IaaS](../../Glossary/Concept/IaaS.md), or [infrastructure as a service](../../Glossary/Concept/IaaS.md), is a fundamental [Cloud Computing](../../Topics/Cloud%20Computing.md) model that provides virtualized computing resources over the internet. This is typically a resource you would normally find in a data center, such as storage, compute, [Databases](../../Skills/Software%20Development/Databases.md), AI, and other common IT resources as well. This is the fastest growing public cloud type with major brands in this market, including AWS, [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md), and [Google](../../Glossary/Service/Google.md). When people refer to the cloud, they're most likely referring to IaaS cloud providers and these big three. IaaS providers basically offer a dashboard, where you can find and provision any number of service types. These service types include functions in brands, such as different types of storage, different databases, different AI tool sets, et cetera. There were over a thousand services normally available from an IaaS provider. This includes the services a specific cloud brand provides as a native service, branded by them or a third party service that the cloud may support. An example of this is using the Oracle database on an AWS IaaS cloud when Oracle's actually an IaaS public cloud provider, or using [Red Hat Linux](../../Skills/Network%20and%20System%20Administration/Red%20Hat%20Linux.md) on [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) IaaS cloud. This allows users to leverage whatever service they need on their IaaS cloud provider of choice, but can be a bit confusing for those new to this space. The best way to think of IaaS public clouds is that they are most things found in a data center,
>
> **[1:36](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/infrastructure-as-a-service-iaas?u=76281980&t=96)** but do so as virtualized services that you can leverage on demand. Like [PaaS](../../Glossary/Concept/PaaS.md) and [SaaS](../../Glossary/Concept/SaaS.md), this is another on-demand service that only charges you for the number of services that you leverage, provides almost unlimited [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) and avoids having enterprises purchasing their own [Hardware](../../Topics/Hardware.md) and software.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [IaaS](../../Glossary/Concept/IaaS.md) (9), [Databases](../../Skills/Software%20Development/Databases.md) (2), [Infrastructure as a service](../../Glossary/Concept/IaaS.md) (1), [Cloud Computing](../../Topics/Cloud%20Computing.md) (1), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1)
> **CLI Commands:** find (2), aws (2)
> **Env Vars:** aws (2)
> **Analogies:** such as (2)
> **Definitions:** is a  (1)
> **Speakers:** - [narrator] (1)


### 2. Business Purpose of Public Clouds

[↑ Back to Table of Contents](#table-of-contents)

#### [Understanding the business case](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/understanding-the-business-case?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/understanding-the-business-case?u=76281980&t=0)** - [Narrator] The business case for leveraging public cloud providers is fairly straightforward. Let's discuss how to understand the potential value of public clouds and how you may find value in their usage. First, flexibility. Public cloud providers allow you to use whatever services that you need when you need them and only pay for what you use. This means that businesses that change or expand rapidly will find that public clouds better adapt to how they want to consume IT resources. This is also known as the value of business agility. We'll cover agility in a later video. Second, cost. This can be a positive or negative for public clouds. It's a given that public cloud providers can be less expensive than purchasing your own [Hardware](../../Topics/Hardware.md) in building or renting your own data center space for many companies. An example, startups don't have a lot of money to purchase hardware and only want to pay for the amount of IT resources they leverage. However, there are situations where public clouds can be more expensive than using traditional owned IT assets. Hardware prices have fallen a great deal in the last 10 years, and there are situations where it's cheaper to use your own hardware than it is to use a public cloud provider. Again, you need to look at your specific situation before making a choice between traditional-owned hardware and public cloud providers and make the best decision for your specific needs.
>
> **[1:35](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/understanding-the-business-case?u=76281980&t=95)** Finally, the value of innovation. Public cloud providers have gotten the largest amount of investment in the last 15 years, and even more than traditional on-premise technologies. This means that systems running on public cloud providers are usually a bit ahead of their on-premises counterparts. The best example is AI tool sets. While they certainly exist on the cloud, as well as on-premises, the tool set on public cloud providers has a tendency to be more advanced. Moreover, they come with a complete ecosystem on the public cloud providers where data, development, storage, et cetera, exist on the same public cloud platform. Thus, it's more convenient to build AI systems on public cloud providers, generally speaking.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hardware](../../Topics/Hardware.md) (5)
> **CLI Commands:** find (2), make (1)
> **Definitions:** means that (2), known as (1)
> **Cross-References:** in the last (2)
> **Speakers:** - [narrator] (1)

#### [Considering costs of public clouds](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/considering-costs?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/considering-costs?u=76281980&t=0)** - [Instructor] So what are the costs of public cloud providers that you need to consider? Let's quickly go over them here. While there are similar cost categories for [PaaS](../../Glossary/Concept/PaaS.md) and [SaaS](../../Glossary/Concept/SaaS.md), we will just be looking at [IaaS](../../Glossary/Concept/IaaS.md) public cloud costs here. Subscription fees are how you're going to pay for public cloud usage. These types of fees include pay-as-you-go, or paying for what you use, similar to paying for electricity and water utilities for your home. Reserved instances means paying to reserve certain resources, such as storage, before you need them. This normally comes with a discount for doing this since you're committing to using a specific resource ahead of need. Data transfer fees. What is charged to move data from one cloud resource to another. Ingress and egress fees are what cloud providers charges you to move data to and from specific public cloud providers. Storage costs. This is what's charged to store data, including object storage, block storage, and file storage. These are normally billed by usage or how much and how long you use the storage. Networking costs. What you pay to use a cloud network, such as a [virtual private network](../../Skills/Network%20and%20System%20Administration/Virtual%20Private%20Network%20(VPN).md), or VPN, virtual [Private Clouds](../../Skills/Cloud%20Computing/Private%20Clouds.md), or VPC, web service, et cetera. Support and management services includes humans that the cloud provider offers to assist in managing and supporting your cloud deployments. This also includes [Technical Support](../../Skills/Network%20and%20System%20Administration/Technical%20Support.md) plans that the cloud providers may charge for,
>
> **[1:35](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/considering-costs?u=76281980&t=95)** as well as the use of management tools. Compliance and security costs are the fees charged for using specific security services, such as encryption and identity access management, or IAM. Also, software licensing is what you pay to use a specific piece of software over time, such as an Oracle license needed to run their database. Of course, these costs vary greatly from cloud provider to cloud provider. However, it's helpful to understand the types and categories which are often common among public cloud providers.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [PaaS](../../Glossary/Concept/PaaS.md) (1), [SaaS](../../Glossary/Concept/SaaS.md) (1), [IaaS](../../Glossary/Concept/IaaS.md) (1), [Virtual private network](../../Skills/Network%20and%20System%20Administration/Virtual%20Private%20Network%20(VPN).md) (1), [Private Clouds](../../Skills/Cloud%20Computing/Private%20Clouds.md) (1)
> **Analogies:** such as (4), similar to (1)
> **Env Vars:** vpn (1), vpc (1), iam (1)
> **Speakers:** - [instructor] (1)

#### [Evolving market](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/evolving-market?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/evolving-market?u=76281980&t=0)** - [Instructor] So what are the trends in the public [Cloud Computing](../../Topics/Cloud%20Computing.md) market? Let's discuss a few key ones that are good to know. First, move to hybrid and multi-cloud deployments. Enterprises want to leverage best breed [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) and thus end up with more than a single cloud brand. For instance, they may want to leverage AI from AWS storage from [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) and [Data Management](../../Skills/Software%20Development/Data%20Management.md) from [Google](../../Glossary/Service/Google.md). Used together, they are a multi-cloud deployment. Cloud providers are embedding AI capabilities into their offerings, such as [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md). This provides more advanced analytics, improves operational efficiency, and enhances the decision making process. Edge computing integration is also a trend. Using this technology, enterprises can reduce latency to address the support of [IoT](../../Glossary/Concept/IoT.md), or [Internet of Things](../../Skills/Software%20Development/Internet%20of%20Things%20(IoT).md), and [Real-Time](../../Skills/Database%20Management/Real-Time.md) analytics. Cloud providers are integrating edge computing techniques that process data near the source, rather than relying entirely on a centralized data center. Cloud providers continuously innovate to offer more cost effective solutions, including custom pricing models and automated [Cost Management](../../Skills/Software%20Development/Cost%20Management.md) tools. Considering the growing environmental concerns, providers are focusing on green computing. This normally means optimizing energy usage and using renewable energy sources. Of course, the trends change consistently given the changes in the market. For instance, the focus on AI is a key trend that may last many years.
>
> **[1:34](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/evolving-market?u=76281980&t=94)** Other trends may come into the market and then fade away. Welcome to the technology market.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Computing](../../Topics/Cloud%20Computing.md) (1), [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) (1), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Data Management](../../Skills/Software%20Development/Data%20Management.md) (1), [Google](../../Glossary/Service/Google.md) (1)
> **Analogies:** for instance (2), such as (1)
> **Env Vars:** aws (1), iot (1)
> **CLI Commands:** aws (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Value of agility](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/value-of-agility?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/value-of-agility?u=76281980&t=0)** - [Instructor] So, if agility is a major value of a public [Cloud Computing](../../Topics/Cloud%20Computing.md), what is the value of agility? Let's examine a few major values. First, there's speed to deployment, a rapid launch and scaling of applications. This means that applications can be created, deployed, and operated in a short period of time. Next, [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) and flexibility, or demand resource allocation for dynamic adjustment of IT infrastructure as needs change, such as expanding the use of an order entry system as business explodes in sales. Innovation and experimentation encourages testing of new ideas with reduce costs and risk. For example, in oil exploration, cloud resources are leveraged for that specific purpose. Operational efficiencies, such as automation and maintenance of management tasks raise up resources such as managing supply chain on a public cloud provider. Enhanced collaboration, meaning facilitate centralized access to tools and data, improving teamwork across locations. And finally, risk management and recovery, which includes features for quick recovery from disasters, and efficient risk handling. Now that you've got a good grasp on the value of agility, next, let's take a look at the value of innovation.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Computing](../../Topics/Cloud%20Computing.md) (1), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (1)
> **Analogies:** such as (3), for example (1)
> **Definitions:** is a  (1), means that (1)
> **Speakers:** - [instructor] (1)

#### [Value of innovation](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/value-of-innovation?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/value-of-innovation?u=76281980&t=0)** - [Instructor] So what are the values of innovation in the context of [Cloud Computing](../../Topics/Cloud%20Computing.md)? Let's look at a few concepts. Cost efficiency, where public cloud significantly reduced upfront [Hardware](../../Topics/Hardware.md) investment and operation costs through scalable and flexible resource usage, accessibility where public clouds provide easy access to computing resources and data from any location, facilitating remote work and global [Business Operations](../../Skills/Data%20Science/Business%20Operations.md), speed and agility, where the public clouds enhance the ability to rapidly deploy, manage, and scale applications, allowing businesses to respond swiftly to market changes, collaboration means simplifying collaboration across teams through shared environments and tools, ensuring all members have up-to-date access to project data and resources, innovation opportunity or the ability to free up resources and provide enhanced tools enables organizations to focus on innovation and development rather than infrastructure management. Now, you know some of the values associated with innovation and cloud computing. In the next chapter, we'll begin to look at specific cloud platforms and what they offer.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Computing](../../Topics/Cloud%20Computing.md) (2), [Hardware](../../Topics/Hardware.md) (1), [Business Operations](../../Skills/Data%20Science/Business%20Operations.md) (1)
> **Cross-References:** in the next (1)
> **Speakers:** - [instructor] (1)


### 3. Public Cloud Platforms

[↑ Back to Table of Contents](#table-of-contents)

#### [Evaluating public cloud platform offerings](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/evaluating-public-cloud-platform-offerings?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/evaluating-public-cloud-platform-offerings?u=76281980&t=0)** - [Presenter] So you're looking at public cloud providers. How do you evaluate each offering? First, keep in mind that your requirements determine how you evaluate public cloud providers. Don't follow what others are doing. Choose the provider or providers that best meet your needs. Here's a few criteria for you to do these evaluations. Cost structure, or understanding the pricing model for the public cloud provider. This includes any hidden costs such as data egress fees, considering whether the cost aligns with your budget and value it provides. Security and compliance, meaning accessing security measures such as data encryption and [Cybersecurity](../../Topics/Cybersecurity.md) practices, and ensuring compliance with relevant industry regulations. Reliability and performance, meaning evaluating the provider's service level agreements or SLAs concerning uptime guarantees and performance benchmarks. [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) and elasticity means verifying that the service can dynamically scale and manage fluctuations in demand without significant latency or disruption. [Data Management](../../Skills/Software%20Development/Data%20Management.md) and storage options, meaning considering the storage services offered, including options for object, block and file storage, and the respective [Performance Metrics](../../Skills/Cybersecurity/Performance%20Metrics.md). Integration and compatibility, meaning to check how well the cloud service integrates with existing systems and applications. Technical and [Customer Support](../../Skills/IT%20Help%20Desk/Customer%20Support.md) means reviewing the
>
> **[1:34](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/evaluating-public-cloud-platform-offerings?u=76281980&t=94)** support services offered, including the availability, the technical assistance, response times, and the competence of the support team. Geographical coverage, meaning to consider the locations of the provider's data centers, which can affect data sovereignty, latency and redundancy. Disaster recovery and data backup ensures robust disaster recovery plans and data backup procedures to maintain business continuity. Management tools and automation means to access the availability and utility of management and monitoring tools. Service offerings and innovation, meaning to look at the range of sophistication of services offered. Such as machine learning capabilities, [IoT](../../Glossary/Concept/IoT.md) integration or advanced analytics. Exit strategy and data portability, which means evaluating the ease of moving data to and from the cloud provider and understanding any associated costs or technical challenges with data migration and exit processes. While these are the major issues to consider, they're not limited to this. Your specific requirements may mean looking at other aspects of a public cloud provider, so bear that in mind.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cybersecurity](../../Topics/Cybersecurity.md) (1), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (1), [Data Management](../../Skills/Software%20Development/Data%20Management.md) (1), [Performance Metrics](../../Skills/Cybersecurity/Performance%20Metrics.md) (1), [Customer Support](../../Skills/IT%20Help%20Desk/Customer%20Support.md) (1)
> **Analogies:** such as (3)
> **Env Vars:** iot (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [presenter] (1)

#### [Common patterns](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/common-patterns?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/common-patterns?u=76281980&t=0)** - [Instructor] So what are the common patterns of public cloud providers? Let's examine them here. Public clouds are typically multi-tenant environments. This means that infrastructure and computing resources are shared between multiple users. Elastic [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) means that cloud providers provide elastic services that can be scaled up or down automatically. This flexibility is useful for handling varying workloads. Self-service provisioning is where users can provision, manage, and monitor resources independently through self-service portals. This means that users can deploy services quickly without waiting for assistance from the provider. Public [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) usually include management and automation tools. These tools help manage resources, deploy applications, monitor performance, and ensure security. Public cloud providers use a resource pooling model to serve multiple consumers. This is part of the multi-tenant model we covered earlier. This means that different physical and virtual resources are dynamically assigned and reassigned according to demand. Finally, larger cloud providers typically have a global presence with multiple data centers distributed across different geographical locations. Again, there may be other patterns that are part of public clouds that we did not cover here. These are just the basics. For now, understanding these concepts is a good start for understanding how to pick and deploy your own public cloud provider and get it right the first time.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (1), [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) (1)
> **Definitions:** means that (3), is a  (1)
> **Cross-References:** we covered (1)
> **Speakers:** - [instructor] (1)

#### [Picking the right solution](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/picking-the-right-solution?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/picking-the-right-solution?u=76281980&t=0)** - [Instructor] So how do you pick the right public cloud providers? For our purposes here, we'll focus on [IaaS](../../Glossary/Concept/IaaS.md) public clouds. However, this could easily be used for picking [SaaS](../../Glossary/Concept/SaaS.md) and [PaaS](../../Glossary/Concept/PaaS.md) clouds as well. Let's go through what's important. First, understand your own requirements. This means that you'll pick the specific things that are important to your enterprises for a specific cloud provider solution you're looking for. Requirements can include, but are not limited to, storage, compute, performance, user interface, database, security, [Application Development](../../Skills/Software%20Development/Application%20Development.md), cost and fees, support and service level agreements, et cetera. You'll need to define these requirements in detail. For example, for storage, you want to outline the type, size, performance, security parameters, and anything else that may be important to your usage of this public cloud resource. Next, you'll need to look at available public [Cloud Computing](../../Topics/Cloud%20Computing.md) options. Considering we're just looking at IaaS, that normally means AWS or [Amazon Web Services](../../Skills/Cloud%20Computing/Amazon%20Web%20Services%20(AWS).md), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) and [Google](../../Glossary/Service/Google.md), but there are others as well, such as IBM, Oracle, and Alibaba. Next, you'll need to compare your specific requirements with the available options, doing research to understand what the cloud providers offer in terms of features that meet or do not meet your requirements. This is an oversimplification, but it's presented to you so you get a basic understanding of what it means to select a public cloud provider. Your situation will likely require some additional work,
>
> **[1:37](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/picking-the-right-solution?u=76281980&t=97)** such as more research and testing that may be helpful.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [IaaS](../../Glossary/Concept/IaaS.md) (2), [SaaS](../../Glossary/Concept/SaaS.md) (1), [PaaS](../../Glossary/Concept/PaaS.md) (1), [Application Development](../../Skills/Software%20Development/Application%20Development.md) (1), [Amazon web services](../../Skills/Cloud%20Computing/Amazon%20Web%20Services%20(AWS).md) (1)
> **Analogies:** such as (2), for example (1)
> **Prerequisites:** you'll need (3)
> **Env Vars:** aws (1), ibm (1)
> **Definitions:** means that (1), is an  (1)
> **CLI Commands:** aws (1)
> **Speakers:** - [instructor] (1)

#### [Considering costs: Impact and management](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/considering-costs-24110316?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/considering-costs-24110316?u=76281980&t=0)** - [Instructor] When selecting a cloud provider, understanding and evaluating the associate costs is critical. We do this to ensure that the service aligns with your budgetary requirements and value expectations. Here are key considerations. Look at providers that offer clear, transparent pricing models. This ensures you can easily understand what you are being charged for, including any potential hidden costs. Compare the costs under various plans that providers offer, including pay-as-you-go, which is ideal for fluctuating workloads, paying only for what you use. Reserved instances, which is suitable for predictable usage. Offer discounted rates for pre-committing to a certain level of usage. Spot instances, which should be considered for non-critical flexible workloads where computing capacity can be purchased at significantly reduced rates depending on availability. Evaluate the total cost of ownership or TCO. This includes not only the direct costs of the services, but also indirect costs. Indirect costs may include management overhead, training, integration with existing systems, and potential downtime. Also, you may want to consider [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) and flexibility, data transfer fees, long-term contracts and exit costs, support costs, customization and add-on services, budget allocation, and cost monitoring. Be careful evaluating these cost-related factors. You can select a cloud provider
>
> **[1:34](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/considering-costs-24110316?u=76281980&t=94)** that not only meets your technical and operational requirements, but also offers the best value in terms of cost efficiency and budget alignment.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (1)
> **Env Vars:** tco (1)
> **Warnings:** be careful (1)
> **Speakers:** - [instructor] (1)


### 4. Amazon Web Services (AWS)

[↑ Back to Table of Contents](#table-of-contents)

#### [Application and data compatibility: AWS](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/application-and-data-compatibility-24114340?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/application-and-data-compatibility-24114340?u=76281980&t=0)** - [Instructor] AWS is, by far, the largest of all of the public cloud providers we'll cover in this course. The reasons are easy to understand, including first to achieve scale in the market. First to gain the trust of enterprises. First to deliver a complete stack of services, providing one-stop shopping for most enterprises. Let's look specifically at the application and data compatibility features of AWS. AWS Lambda, a serverless system, allows running code for virtually any type of application or back-end services with zero administration. Lambda's the first of the serverless systems also provided by GCP and [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md). They're all basically systems that don't require you to provision resources you need. They automatically allocate them for you. If you want to look deeper into [Serverless Computing](../../Skills/Software%20Development/Serverless%20Computing.md), I recommend this course. Amazon RDS, Relational Database Service, simplifies the setup and operations and scaling of [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md). It's also compatible with Oracle, [MySQL](../../Skills/Software%20Development/MySQL.md), [PostgreSQL](../../Skills/Software%20Development/PostgreSQL.md), [SQL Server](../../Skills/Software%20Development/Microsoft%20SQL%20Server.md), and MariaDB. Elastic Beanstalk, which is their [PaaS](../../Glossary/Concept/PaaS.md) service, handles the deployment and scaling of applications. AWS Elastic [Kubernetes](../../Skills/DevOps/Kubernetes.md) Service, or EKS, and Elastic Container Service, or ECS, which supports containerized applications compatible with Kubernetes and Docker.
>
> **[1:35](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/application-and-data-compatibility-24114340?u=76281980&t=95)** Of course, these are just a few of the application and data compatibility services that AWS offers. If you would like additional information, check out the AWS website.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Kubernetes](../../Skills/DevOps/Kubernetes.md) (2), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Serverless Computing](../../Skills/Software%20Development/Serverless%20Computing.md) (1), [Relational Databases](../../Skills/Software%20Development/Relational%20Databases.md) (1), [MySQL](../../Skills/Software%20Development/MySQL.md) (1)
> **Env Vars:** aws (6), gcp (1), rds (1), sql (1), eks (1)
> **CLI Commands:** aws (6), mysql (1), docker (1)
> **Prerequisites:** setup (1)
> **Speakers:** - [instructor] (1)

#### [Types of services: AWS](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/types-of-services?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/types-of-services?u=76281980&t=0)** - [Instructor] We'll cover each category of features of all cloud providers, focusing on AWS now. These will just be surveys of each category for each covered cloud service. Again, if you're looking for additional information, check out the websites for each cloud provider. We'll move quickly, considering that we have so much to cover. However, feel free to explore any of these items further on your own. AWS offers compute services including [EC2](../../Skills/DevOps/Amazon%20EC2.md), Lambda, and Auto-Scaling. These are virtualized compute platforms that perform processing on demand. Storage options include Amazon S3, EBS, or elastic block storage, and Glacier. These are all storage types for use for different purposes. S3 is object storage. EBS is block storage, and Glacier, as the name implies, is storage that's used for massive amounts of data where performance of retrieval is not needed. Database services include RDF, DynamoDB, and Redshift, which are relational, object, and columnar [Databases](../../Skills/Software%20Development/Databases.md) respectively. Machine learning and [artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) services include SageMaker, Comprehend, and Lex. [Internet of Things](../../Skills/Software%20Development/Internet%20of%20Things%20(IoT).md) services include [IoT](../../Glossary/Concept/IoT.md) core and IoT analytics. [Blockchain](../../Skills/Data%20Science/Blockchain.md) services are provided by Amazon Managed Blockchain. Now that you know about the types of services AWS offers, in the next movie, we'll discuss [AWS Security](../../Skills/Cloud%20Computing/AWS%20Security.md) and governance.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [IoT](../../Glossary/Concept/IoT.md) (2), [Blockchain](../../Skills/Data%20Science/Blockchain.md) (2), [Ec2](../../Skills/DevOps/Amazon%20EC2.md) (1), [Databases](../../Skills/Software%20Development/Databases.md) (1), [Artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) (1)
> **Env Vars:** aws (4), ebs (2), ec2 (1), rdf (1)
> **CLI Commands:** aws (4)
> **Cross-References:** in the next (1)
> **Speakers:** - [instructor] (1)

#### [Security and governance: AWS](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/security-and-governance-24114339?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/security-and-governance-24114339?u=76281980&t=0)** - [Instructor] AWS provides a complete array of security services. Let's dive into what the list looks like. Amazon Identity and Access Management or IAM manages access to services and resources securely. AWS Shield and WAF, web application firewall, protects applications from web exploits and DDoS attacks. AWS Config tracks resource inventory and changes to aid in compliance auditing. AWS Organizations help govern environments, managed policies, and enable billing alerts across multiple AWS accounts. AWS Inspector automatically accesses applications for vulnerability and deviations using best practices. And finally, AWS Key Management, KMS, manages the creation and control of encryption keys used to secure data. Next, we'll cover AWS Operations.

> [!info]- Semantic Content
>
> **Env Vars:** aws (8), iam (1), waf (1), kms (1)
> **CLI Commands:** aws (8)
> **Speakers:** - [instructor] (1)

#### [Operations: AWS](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/operations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/operations?u=76281980&t=0)** - [Instructor] here are many AWS [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) related to operations. We'll list a few of them here. AWS CloudFormation provides a way to model and set up AWS resources. This allows you to spend less time managing resources. AWS OpsWorks is a [Configuration Management](../../Skills/Software%20Development/Configuration%20Management.md) service that provides managed instances of Chef and Puppet for use in a [DevOps](../../Topics/DevOps.md) tool chain. If you would like to learn more about DevOps, check out the course below. Amazon CloudWatch, which is AWS's primary operations tool, monitors resources and applications, collecting, monitoring, and operational data in the form of logs, metrics, and events. AWS Systems Manager offers visibility and control over AWS infrastructure, enabling operational data from multiple services to be aggregated from viewing. AWS trusted advisor allows you to inspect your AWS environment and make recommendations for saving money and improving system performance. That's it for AWS. I encourage you to take five minutes after this video to look at some of the other tools and features AWS offers that you might want to implement at your own organization.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [DevOps](../../Topics/DevOps.md) (2), [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) (1), [Configuration Management](../../Skills/Software%20Development/Configuration%20Management.md) (1)
> **CLI Commands:** aws (11), make (1)
> **Env Vars:** aws (11)
> **Definitions:** is a  (1)
> **Prerequisites:** set up (1)
> **Speakers:** - [instructor] (1)


### 5. Microsoft Azure

[↑ Back to Table of Contents](#table-of-contents)

#### [Application and data compatibility: Azure](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/application-and-data-compatibility-24107339?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/application-and-data-compatibility-24107339?u=76281980&t=0)** - [Instructor] Let's look at the application and data compatibility services for [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md). [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) App Service is their service supporting deployment and scaling of web apps and APIs with support for .NET, .NET Core, [Java](../../Skills/Software%20Development/Java.md), Ruby, [Node.js](../../Skills/Web%20Development/Node.js.md), [PHP](../../Skills/Software%20Development/PHP.md), or [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md). Azure [Kubernetes](../../Skills/DevOps/Kubernetes.md) service, or AKS, provides managed Kubernetes environments for scaling and deploying containerized applications. Azure [SQL](../../Skills/Data%20Science/SQL.md) Database provides [SQL Server](../../Skills/Software%20Development/Microsoft%20SQL%20Server.md) compatibility, enabling existing SQL Server applications to migrate with minimal changes. Next, we'll take a look at [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md)'s types of service.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (3), [Kubernetes](../../Skills/DevOps/Kubernetes.md) (2), [Sql server](../../Skills/Software%20Development/Microsoft%20SQL%20Server.md) (2), [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (1), [Java](../../Skills/Software%20Development/Java.md) (1)
> **Env Vars:** sql (3), net (2), php (1), aks (1)
> **CLI Commands:** ruby (1), node (1), php (1), python (1)
> **File Paths:** node.js (1)
> **Speakers:** - [instructor] (1)

#### [Types of services: Azure](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/types-of-services-24113332?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/types-of-services-24113332?u=76281980&t=0)** - [Instructor] Now let's look at the types of services that [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) provides. Compute services including [Virtual Machines](../../Skills/Cloud%20Computing/Virtual%20Machines.md), [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) functions, Azure [Kubernetes](../../Skills/DevOps/Kubernetes.md) Service, storage services are blob storage, Q storage, file storage, and disk storage. Database servers include Azure [SQL](../../Skills/Data%20Science/SQL.md) database, Cosmos DB, [MySQL](../../Skills/Software%20Development/MySQL.md), or my SQL, [Postgres](../../Skills/Software%20Development/PostgreSQL.md) SQL, and Maria DB services. And finally, AI and machine learning services, which include Azure Machine Learning, cognitive services, and bot services. Next, we'll cover [Microsoft Security](../../Skills/Cybersecurity/Microsoft%20Security.md) and governance options.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (4), [SQL](../../Skills/Data%20Science/SQL.md) (3), [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (1), [Virtual Machines](../../Skills/Cloud%20Computing/Virtual%20Machines.md) (1), [Kubernetes](../../Skills/DevOps/Kubernetes.md) (1)
> **Env Vars:** sql (3)
> **CLI Commands:** mysql (1)
> **Speakers:** - [instructor] (1)

#### [Security and governance: Azure](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/security-and-governance?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/security-and-governance?u=76281980&t=0)** - [Instructor] How about security and governance services for [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md)? Let's discuss. The first is [Azure Active Directory](../../Skills/Cloud%20Computing/Microsoft%20Entra%20ID.md), or AAD, which manages user identities and creates policies to control access to resources. This is core to using identity management systems for security, considering that the identities are tracked with AAD. Next, [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) Policy Blueprints, which enforces organizational standards and assesses compliance at scale. And finally, there's Azure Security Center, which provides unified [Security Management](../../Skills/Cybersecurity/Security%20Management.md) and advanced threat protection across [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) workloads. Stay tuned and we'll look at [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) operations in the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (2), [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (1), [Azure active directory](../../Skills/Cloud%20Computing/Microsoft%20Entra%20ID.md) (1), [Security Management](../../Skills/Cybersecurity/Security%20Management.md) (1), [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) (1)
> **Env Vars:** aad (2)
> **Cross-References:** in the next (1)
> **Speakers:** - [instructor] (1)

#### [Operations: Azure](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/operations-24112314?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/operations-24112314?u=76281980&t=0)** - [Instructor] What do you know about [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) Operations or Ops Services? Let's fill in the blanks. First, we have [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) Automation, which automates processes using runbooks or [Powershell](../../Skills/Network%20and%20System%20Administration/Powershell.md) scripts to manage Azure resources, and third-party systems. Next, we have Azure Monitor. This collects and analyzes and acts on telemetry data from Azure, and on-premise environments. And finally, Azure Resource Manager provides a management layer that enables you to create, update, and delete resources in your Azure account. In the next chapter, we'll talk about [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) Platforms or GCP, so stay with me.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (6), [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (1), [Powershell](../../Skills/Network%20and%20System%20Administration/Powershell.md) (1), [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (1)
> **Env Vars:** gcp (1)
> **Cross-References:** in the next (1)
> **Tools:** powershell (1)
> **Speakers:** - [instructor] (1)


### 6. Google Cloud Platform (GCP)

[↑ Back to Table of Contents](#table-of-contents)

#### [Application and data compatibility: GCP](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/application-and-data-compatibility?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/application-and-data-compatibility?u=76281980&t=0)** - [Instructor] For our last example of a public cloud, let's look at [Google Cloud Platform](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) or GCP. [Google](../../Glossary/Service/Google.md) App Engine allows you to automatically scale applications based on demand and supports popular languages such as [Java](../../Skills/Software%20Development/Java.md), Node JS, [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md), C#, Go, [PHP](../../Skills/Software%20Development/PHP.md) and Ruby. Google [Kubernetes](../../Skills/DevOps/Kubernetes.md) Engine, or GKE, allows you to manage the deployment, scaling and operations of containerized applications using GCP infrastructure. Cloud functions, like AWS Lambda, is a serverless execution environment for building and connecting [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) with support for Node JS, Python, Go and Java. BigQuery is a managed data warehouse that offers compatibility with [SQL](../../Skills/Data%20Science/SQL.md) and can ingest streaming data in real time. Stay with us and we'll talk about GCP services types in the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google](../../Glossary/Service/Google.md) (2), [Java](../../Skills/Software%20Development/Java.md) (2), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (2), [Google cloud platform](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (1), [PHP](../../Skills/Software%20Development/PHP.md) (1)
> **CLI Commands:** node (2), python (2), php (1), ruby (1), aws (1)
> **Env Vars:** gcp (3), php (1), gke (1), aws (1), sql (1)
> **Definitions:** is a  (2)
> **Cross-References:** in the next (1)
> **Analogies:** such as (1)
> **Speakers:** - [instructor] (1)

#### [Types of services: GCP](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/types-of-services-24113331?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/types-of-services-24113331?u=76281980&t=0)** - [Narrator] Let's talk about the types of services that GCP offers. Compute services like [Amazon Web Services](../../Skills/Cloud%20Computing/Amazon%20Web%20Services%20(AWS).md) [EC2](../../Skills/DevOps/Amazon%20EC2.md) include Compute Engine, [Kubernetes](../../Skills/DevOps/Kubernetes.md) Engine, App Engine, and Cloud Functions. Storage services include [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) Storage, Persistent Disk, and Filestore. Database services include Cloud [SQL](../../Skills/Data%20Science/SQL.md), Cloud Spanner, Firestore, and Bigtable. AI, machine learning tools, and APIs include [TensorFlow](../../Skills/Artificial%20Intelligence%20(AI)/TensorFlow.md), AI Platform, AutoML, and [Vertex](../../Skills/Software%20Development/Vertex.md) AI. There are also analytics services like BigQuery for analytics, Dataflow for stream/batch [Data Processing](../../Skills/Database%20Management/Data%20Processing.md), and Looker for [business intelligence](../../Skills/Data%20Science/Business%20Intelligence%20(BI).md). After this video, I encourage you to pick one or two of these services and read up on them in detail. Maybe focus on the business needs you might be looking to fill. In the next video, we'll cover, you guessed it, security and governance.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Amazon web services](../../Skills/Cloud%20Computing/Amazon%20Web%20Services%20(AWS).md) (1), [Ec2](../../Skills/DevOps/Amazon%20EC2.md) (1), [Kubernetes](../../Skills/DevOps/Kubernetes.md) (1), [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (1), [SQL](../../Skills/Data%20Science/SQL.md) (1)
> **Env Vars:** gcp (1), ec2 (1), sql (1)
> **Cross-References:** in the next (1)
> **Speakers:** - [narrator] (1)

#### [Security and governance: GCP](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/security-and-governance-24108371?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/security-and-governance-24108371?u=76281980&t=0)** - [Narrator] Let's discuss GCP security and governance services. Cloud Identity and Access Management, or IAM, manages access control and permissions for [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) resources. Security Command Center provides threat detection, IAM monitoring, security posture review, and risk assessment. Data Loss Prevention API allows for the discovery, classification, and protection of sensitive information. In the next and final movie of this chapter, we'll take a look at defining GCP operations services.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (1)
> **Env Vars:** gcp (2), iam (2), api (1)
> **Cross-References:** in the next (1)
> **Speakers:** - [narrator] (1)

#### [Operations: GCP](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/operations-24108370?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/operations-24108370?u=76281980&t=0)** - [Instructor] Finally, let's find out what operations tools are available from GCP. [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) Operations, formerly Stackdriver, provides monitoring, logging, and diagnostics, ensuring the performance and availability of cloud applications. Cloud Deployment Manager enables the management of cloud resources through declarative formats using templates. Cloud Console is a web interface to manage Google Cloud Resources. Again, we're surveying information about each cloud provider here, not going into too much detail on any. There is specific training that you can take to do a deep dive on any of these, and if you're looking strongly at any specific cloud provider or another, I urge you to do that.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (2)
> **CLI Commands:** find (1)
> **Env Vars:** gcp (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)


### 7. Other Public Clouds

[↑ Back to Table of Contents](#table-of-contents)

#### [Oracle](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/oracle?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/oracle?u=76281980&t=0)** - [Presenter] Oracle [infrastructure as a service](../../Glossary/Concept/IaaS.md) or [IaaS](../../Glossary/Concept/IaaS.md) is a comprehensive collection of [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md). Oracle IaaS provides virtualized computing, storage and networking resources, offering scalable platforms that support a variety of applications and [Data Management](../../Skills/Software%20Development/Data%20Management.md) solutions. Here's an overview of the primary features and offerings within Oracle IaaS. Compute services, provide full virtual machine and bare metal service. Manage [Kubernetes](../../Skills/DevOps/Kubernetes.md) services for container orchestration. Storage services. Including block storage for enterprise applications, object storage for archival and backups, manage file storage services for applications requiring a file systems interface. Networking. Virtual cloud networks for private cloud environments. Load balancing to distribute traffic across multiple servers. Database servers. Oracle provides both autonomous and user managed [Databases](../../Skills/Software%20Development/Databases.md) on various server types, specialized exodata solutions for high performance requirements as well. This video is intended to be only a short overview. I encourage you to go to the Oracle website. After this, spend a few minutes on their site to see more detail and up-to-date idea of what they're offering.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [IaaS](../../Glossary/Concept/IaaS.md) (3), [Infrastructure as a service](../../Glossary/Concept/IaaS.md) (1), [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) (1), [Data Management](../../Skills/Software%20Development/Data%20Management.md) (1), [Kubernetes](../../Skills/DevOps/Kubernetes.md) (1)
> **UI Navigation:** go to (1)
> **Definitions:** is a  (1)
> **Speakers:** - [presenter] (1)

#### [IBM](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/ibm?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/ibm?u=76281980&t=0)** - [Instructor] IBM Cloud is a comprehensive suite of [Cloud Computing](../../Topics/Cloud%20Computing.md) services. This service facilitates the development, management, and deployment of applications across global, hybrid environments. And here are some of the key features of the IBM Cloud. Hybrid and multi-cloud capabilities are a part of this cloud. This means it has the ability to support integration of public, private, and on-premises resources for enhanced flexibility. AI and machine learning offerings are also included, which means integrating IBM Watson for advanced AI and machine learning capabilities. IBM offers [Blockchain](../../Skills/Data%20Science/Blockchain.md) services for secure distributed ledger technology applications. And IBM provides access to [Quantum Computing](../../Skills/Cybersecurity/Quantum%20Computing.md) resources or experimental in research purposes. As far as security goes, IBM offers security that is able to provide focus on enterprise level compliance and data protection. They provide high-performance workloads with advanced computing options, and IBM enables running applications without managing servers or infrastructure. IBM offers a diverse technological offering including AI, blockchain, and quantum computing capabilities. It's clearly focused on complex enterprise requirements.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Blockchain](../../Skills/Data%20Science/Blockchain.md) (2), [Quantum Computing](../../Skills/Cybersecurity/Quantum%20Computing.md) (2), [Cloud Computing](../../Topics/Cloud%20Computing.md) (1)
> **Env Vars:** ibm (8)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Alibaba](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/alibaba?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/alibaba?u=76281980&t=0)** - [Presenter] Finally, let's look at the Alibaba Cloud. This cloud service primary covers Asian countries, but is gaining some traction in Europe and the USA. Let's quickly examine the features of this IS Cloud provider. Elastic Cloud Service, or ECS, similar to AWS's ECS, Compute Service provides scalable computing services with flexible configurations. Database services are also available, offering a variety of managed database services, including [MySQL](../../Skills/Software%20Development/MySQL.md), [SQL Server](../../Skills/Software%20Development/Microsoft%20SQL%20Server.md), and [MongoDB](../../Skills/Software%20Development/MongoDB.md). [Data Security](../../Skills/Data%20Science/Data%20Security.md) and [Privacy](../../Skills/Data%20Science/Privacy.md) protections are offered to provide and implement comprehensive security controls, including encryption, identity access management, and DDoS protection, provides [Data Storage](../../Skills/Data%20Science/Data%20Storage.md) solutions such as as Object Storage Services, OSS, file storage, and block storage. Networking solutions, providing network options like virtual private cloud or VPC, Express Connect, and server load balancer for network connectivity. Finally, this cloud has artificial intelligent capabilities through machine learning platform for AI called PAI, that supports various machine learning frameworks. This becomes an option that many overlook, but may provide better value for some enterprises in some instances.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [MySQL](../../Skills/Software%20Development/MySQL.md) (1), [Sql server](../../Skills/Software%20Development/Microsoft%20SQL%20Server.md) (1), [MongoDB](../../Skills/Software%20Development/MongoDB.md) (1), [Data Security](../../Skills/Data%20Science/Data%20Security.md) (1), [Privacy](../../Skills/Data%20Science/Privacy.md) (1)
> **Env Vars:** ecs (2), usa (1), aws (1), sql (1), oss (1)
> **CLI Commands:** aws (1), mysql (1)
> **Analogies:** similar to (1), such as (1)
> **Speakers:** - [presenter] (1)

#### [Other clouds](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/other-clouds?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/other-clouds?u=76281980&t=0)** - [Instructor] Of course, there are other public clouds out there that should be considered. Some of the best ways to look at these are through categories that we can use to organize them, including sovereign clouds, or cloud providers that focus on a specific country. They do this to provide custom services for that country's laws and culture. GPU clouds are clouds that just provide GPU are graphics processing unit compute services in supportive AI workloads. These are becoming popular given the high cost of GPUs on major public cloud providers. As you know, GPUs are used for processing artificial intelligent workloads. Industry clouds are clouds created to support a specific industry such as retail, finance, healthcare, et cetera, they can provide customized services for those industries. Of course, as time progresses, we'll see additional types of public cloud providers. Indeed, while the number of public clouds was normalizing just a few years ago, currently it seems to be expanding.

> [!info]- Semantic Content
>
> **Env Vars:** gpu (2)
> **Analogies:** such as (1)
> **Speakers:** - [instructor] (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Next steps](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/next-steps?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/a-beginner-s-guide-to-public-cloud-options/next-steps?u=76281980&t=0)** - [Instructor] So what now? Here is some quick set of recommendations on what you can do next to continue your learning journey. Make sure to add blogs, podcasts, books, and videos to the list of content that you consider weekly. If you're interested in keeping up, these resources can assist you in learning more about public cloud providers and the news and evolutions that this industry is experiencing. Take an additional course. Here are some courses that we recommend that you consider to further your [Cloud Computing](../../Topics/Cloud%20Computing.md) journey. As you can see from our catalog, you can continue your journey in any number of directions. If you're not already working in this field, consider cloud computing as a career option. Right now, there is a shortage of cloud professionals out there, and just the fact that you're taking this course, you may find this to be a new career option for yourself. Or if you're already a cloud or IT pro, this course will allow you to continue your learning and progress in your career. Keep learning no matter what you do. Keep learning. No matter what you do, keep your learning journey going. You'll find that this is both a challenge and a joy to be discovered.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Computing](../../Topics/Cloud%20Computing.md) (2)
> **CLI Commands:** find (2), make (1)
> **Definitions:** is a  (1)
> **Best Practices:** make sure to (1)
> **Speakers:** - [instructor] (1)


## Instructor

- [David Linthicum](../../Instructors/Cloud%20Computing/David%20Linthicum.md)

## Skills Covered

- Cloud Computing

## Path Context

### In [Foundations of Cloud Computing- Models, Platforms, Services, and Careers](../../Paths/Cloud%20Computing/Learning%20Paths/Foundations%20of%20Cloud%20Computing-%20Models%2C%20Platforms%2C%20Services%2C%20and%20Careers.md)
← [Cloud Computing Terms Every Beginner Should Know](Cloud%20Computing%20Terms%20Every%20Beginner%20Should%20Know.md) | **3 of 9** | [Cloud Computing- Understanding Private Cloud Options](Cloud%20Computing-%20Understanding%20Private%20Cloud%20Options.md) →

### In [Essential New Skills in IT Administration](../../Paths/Cloud%20Computing/Learning%20Paths/Essential%20New%20Skills%20in%20IT%20Administration.md)
← [Cloud Computing Understanding Core Concepts](Cloud%20Computing%20Understanding%20Core%20Concepts.md) | **5 of 5**

## Appears In

- [Foundations of Cloud Computing- Models, Platforms, Services, and Careers](../../Paths/Cloud%20Computing/Learning%20Paths/Foundations%20of%20Cloud%20Computing-%20Models%2C%20Platforms%2C%20Services%2C%20and%20Careers.md)
- [Essential New Skills in IT Administration](../../Paths/Cloud%20Computing/Learning%20Paths/Essential%20New%20Skills%20in%20IT%20Administration.md)

## Related Courses

_Courses sharing skills:_

- [Cloud Quantum Computing Essentials](Cloud%20Quantum%20Computing%20Essentials.md) — Cloud Computing
- [Introduction To Cloud Computing For It Pros](Introduction%20To%20Cloud%20Computing%20For%20It%20Pros.md) — Cloud Computing
- [Generative AI and Predictive AI in the Cloud- Foundational Concepts and Scenarios](../Artificial%20Intelligence%20(AI)/Generative%20AI%20and%20Predictive%20AI%20in%20the%20Cloud-%20Foundational%20Concepts%20and%20Scenarios.md) — Cloud Computing
- [Cloud Architecture- Advanced Concepts](Cloud%20Architecture-%20Advanced%20Concepts.md) — Cloud Computing
- [Securing Cloud Resources with Microsoft Defender for Cloud](Securing%20Cloud%20Resources%20with%20Microsoft%20Defender%20for%20Cloud.md) — Cloud Computing

---

[↑ Back to top](#)