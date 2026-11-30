---
type: course
cssclasses:
  - lle-course
  - lle-level-beginner
slug: cloud-concepts-hybrid-cloud
url: "https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud"
duration_minutes: 37
duration: 37m
level: Beginner
updated: 12/20/2021
learners: 28047
skills:
  - Cloud Administration
  - Hybrid Cloud
exercise_files: true
thumbnail: "https://media.licdn.com/dms/image/v2/C560DAQHea0Wo1GGy5g/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1639684767566?e=2147483647&amp;v=beta&amp;t=H6TdJVJg9l0o4tZMDFgTIIT2cHKbPb7wZ3li2mpSQ0Q"
linkedin_topic: Cloud Computing
learning_paths:
  - '[Foundations of Cloud Computing- Models, Platforms, Services, and Careers](../../Paths/Cloud%20Computing/Learning%20Paths/Foundations%20of%20Cloud%20Computing-%20Models%2C%20Platforms%2C%20Services%2C%20and%20Careers.md)'
prev_courses:
  - '[Cloud Computing- Understanding Networking](Cloud%20Computing-%20Understanding%20Networking.md)'
next_courses:
  - '[Cloud Computing Careers and Certifications](Cloud%20Computing%20Careers%20and%20Certifications.md)'
path_nav: '[{"path":"Foundations of Cloud Computing- Models, Platforms, Services, and Careers","position":8,"total":9,"prev":"Cloud Computing- Understanding Networking","next":"Cloud Computing Careers and Certifications"}]'
path_count: 1
tags:
  - course
  - topic/cloud-computing
  - skill/cloud-administration
  - skill/hybrid-cloud
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Cloud%20Computing/Cloud%20Concepts-%20Hybrid%20Cloud.md)

![Cloud Concepts: Hybrid Cloud](https://media.licdn.com/dms/image/v2/C560DAQHea0Wo1GGy5g/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1639684767566?e=2147483647&amp;v=beta&amp;t=H6TdJVJg9l0o4tZMDFgTIIT2cHKbPb7wZ3li2mpSQ0Q)

# Cloud Concepts: Hybrid Cloud

> Are you an IT administrator interested in implementing a hybrid cloud solution? Or are you an engineer who’s totally new to cloud computing? Either way, this course was designed for you. It’s all about hybrid cloud: what it is, how it works, and how to deploy it in your own unique environment. Join instructor and certified cloud security professional Dominique West as she takes you—cloud professio

> [LinkedIn Learning](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud) | 37m | Beginner | 28K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (1 videos)
  - [Explore the benefits of hybrid cloud](#explore-the-benefits-of-hybrid-cloud)
- [**1. Understanding Hybrid Cloud**](#1-understanding-hybrid-cloud) (3 videos)
  - [Defining cloud concepts](#defining-cloud-concepts)
  - [Hybrid cloud benefits](#hybrid-cloud-benefits)
  - [Exploring hybrid cloud use cases](#exploring-hybrid-cloud-use-cases)
- [**2. Hybrid Cloud Vendors**](#2-hybrid-cloud-vendors) (6 videos)
  - [Overview of hybrid cloud vendors](#overview-of-hybrid-cloud-vendors)
  - [AWS hybrid cloud](#aws-hybrid-cloud)
  - [Microsoft Azure hybrid cloud](#microsoft-azure-hybrid-cloud)
  - [Google hybrid cloud platform](#google-hybrid-cloud-platform)
  - [VMware hybrid cloud](#vmware-hybrid-cloud)
  - [IBM hybrid cloud](#ibm-hybrid-cloud)
- [**3. Learning Hybrid Cloud Strategies**](#3-learning-hybrid-cloud-strategies) (4 videos)
  - [Hybrid cloud strategy considerations](#hybrid-cloud-strategy-considerations)
  - [Hybrid cloud management](#hybrid-cloud-management)
  - [Cloud migration best practices](#cloud-migration-best-practices)
  - [Hybrid cloud security](#hybrid-cloud-security)
- [**Conclusion**](#conclusion) (1 videos)
  - [Learning more about hybrid cloud](#learning-more-about-hybrid-cloud)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Explore the benefits of hybrid cloud](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/explore-the-benefits-of-hybrid-cloud?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/explore-the-benefits-of-hybrid-cloud?u=76281980&t=0)** - [Dominique] Are you an IT administrator interested in implementing a [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) solution, or perhaps you're an engineer new to [Cloud Computing](../../Topics/Cloud%20Computing.md)? Either way, I'm here to teach you all about Hybrid Cloud. I'll help define some cloud computing concepts, including what hybrid cloud solutions consist of. I will also help you learn the history of some of the top Hybrid Cloud vendors to choose from. By the end, you'll have a better understanding of what Hybrid Cloud is and how you can create a comprehensive strategy to implement this environment successfully. Hi, my name is Dominique West and I'm a certified [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) professional. Now, join me in my LinkedInLearning course so you can learn more about Hybrid Cloud solutions and become one step closer to becoming a cloud computing guru.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) (6), [Cloud Computing](../../Topics/Cloud%20Computing.md) (3), [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) (1)
> **Speakers:** - [dominique] (1)


### 1. Understanding Hybrid Cloud

[↑ Back to Table of Contents](#table-of-contents)

#### [Defining cloud concepts](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/defining-cloud-concepts?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/defining-cloud-concepts?u=76281980&t=0)** - [Instructor] Before we jumped into learning all about [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md), it is important to understand some key [Cloud Computing](../../Topics/Cloud%20Computing.md) concepts. We will be discussing cloud deployment models. Including their definition, benefits and use cases. By breaking down these concepts. My goal is to help you understand and differentiate which deployment model would be best for your organization. Deployment models in cloud computing refer to the type of architecture a cloud solution will be implemented on. Currently, there are a couple of main cloud deployment models you can choose from. They are public cloud, private cloud, community cloud hybrid cloud, and multicloud. Let's break down each one of these models. Public cloud computing is one of the more popular models that people are familiar with. Organizations utilizing public cloud architecture deploy their data and applications on infrastructure that is managed by a third-party vendor. Meaning that the infrastructure in this model is shared amongst multiple organizations using the public internet. Typically to get started, one simply needs to browse to a public cloud provider. For example, the [Google cloud platform](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) and create an account and voila, you have access to cloud computing resources. Benefits to using this model include minimal upfront costs, high [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) and increased reliability for an organization.
>
> **[1:34](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/defining-cloud-concepts?u=76281980&t=94)** Experienced challenges with this model includes security and [Privacy](../../Skills/Data%20Science/Privacy.md) concerns, lack of customized solutions and a lack of control. Next is private cloud. Whereas public cloud computing was shared amongst organizations, private [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md) is not. Private cloud solutions are built exclusively for an individual organization with a single company controlling all of the virtualization resources. [Private Clouds](../../Skills/Cloud%20Computing/Private%20Clouds.md) can be built right on premise for the organization. So that way, resources are close by, or it can be stored elsewhere with a third-party. Regardless of where it's located, private clouds offer more security for an organization that may need more control over its resources. Additional benefits include support for legacy systems and improved performance. Deterrents for this model include higher costs since you would have to set up and maintain [Hardware](../../Topics/Hardware.md) resources and limited scalability. The community cloud model is not commonly used by organizations, but it's still important to understand in case you ever come across this type of architecture. Similar to the public cloud model, community cloud infrastructure is shared and jointly accessed by several organizations. The main difference between the two is that community cloud infrastructure is shared amongst organizations, typically within the same industry. Examples of this include universities and government agencies.
>
> **[3:09](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/defining-cloud-concepts?u=76281980&t=189)** The three previous models I covered all dealt with singular architecture types. While useful, sometimes these models don't fit every organization's use case. That's where hybrid and multi-cloud computing come into play. Hybrid cloud refers to a mix of private and public [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) and infrastructure to meet the needs of an organization. For example, having mission critical data on premise and utilizing AWS for certain applications. For many, having all of your data in the cloud is not necessary or even feasible, especially in situations where security and data control is a priority. Having this hybrid mix of services is a model that many organizations are coming to the conclusion of in order to reap the benefits of the cloud while still meeting compliance or regulatory needs. In a later module, we will talk about the benefits and challenges of hybrid cloud. Our last cloud deployment model is multicloud. Similar to hybrid cloud, the multicloud deployment model is where an organization uses two or more cloud platforms to deliver its applications and services. This environment can also be a mix of public or private clouds, but typically involves more than one cloud vendor. Which can also introduce some complexity. Usually this type of model fits organizations when one provider does not have all of their features your different types of users are asking for.
>
> **[4:43](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/defining-cloud-concepts?u=76281980&t=283)** Overall, cloud computing offers many different architectural options for organizations to choose from. Now that we have covered all of these models, you'll be able to evaluate which best suits your organization's needs.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Computing](../../Topics/Cloud%20Computing.md) (7), [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) (5), [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md) (3), [Private Clouds](../../Skills/Cloud%20Computing/Private%20Clouds.md) (3), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (2)
> **Analogies:** for example (2), similar to (2)
> **Definitions:** is a  (2), refers to (1)
> **CLI Commands:** aws (1)
> **Env Vars:** aws (1)
> **Prerequisites:** set up (1)
> **Speakers:** - [instructor] (1)

#### [Hybrid cloud benefits](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/hybrid-cloud-benefits?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/hybrid-cloud-benefits?u=76281980&t=0)** - [Instructor] [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) computing offers numerous benefits and advantages. One of its first benefits and drivers for this model comes from the cost savings. Cost is a big factor for organizations that are considering migrating workloads to the cloud. While there is an upfront investment to create a hybrid infrastructure, in the long term, it can drastically reduce IT spending. Many organizations are realizing that a purely private or public infrastructure just doesn't fit their long-term needs. Unfortunately, if this is discovered after starting a cloud migration, an organization can find themselves having to switch up their infrastructure setup, which can lead to higher overall costs in [Cloud Computing](../../Topics/Cloud%20Computing.md). By keeping critical data in a private portion of a hybrid environment, and migrating less critical data to various cloud providers, an organization can avoid complications that come with moving data after the fact. A second important benefit comes from the flexibility and [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) of hybrid cloud computing. Hybrid clouds can scale to support times of high demand for applications or services without an organization having to over provision its own data centers. Through a concept called cloud bursting, organizations can access additional computing resources for their private cloud without service interruption. This is especially useful, for example, in businesses who might experience seasonal peak demands
>
> **[1:35](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/hybrid-cloud-benefits?u=76281980&t=95)** but may not need those extra resources any other time. The ability to scale and combine the current existing private cloud with the public cloud allows businesses to thrive. The third advantage of hybrid cloud environments comes from the need for more control and security over an organization's data. Security is a core component for many enterprises and handing over full control of how your data is transferred, stored and processed can be a major concern. Instead of moving all of your data into a purely public [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md), businesses can keep their most sensitive data in their own managed data center. Hybrid cloud offers the best of both worlds, allowing enterprises to keep their assets where they can see and control them. Lastly, uniformity is another advantage often overlooked in cloud computing. Standardizing IT management practices can be difficult when you're managing two different deployment models. Luckily, public cloud providers can help enterprises create and implement uniformity across the different environments, allowing enterprises to take advantage of public and private infrastructure. [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) Stack and [Google](../../Glossary/Service/Google.md) Anthos both offer hybrid services that enable cross-deployment uniformity. While there are many benefits to hybrid cloud computing, your unique and specific infrastructure needs
>
> **[3:08](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/hybrid-cloud-benefits?u=76281980&t=188)** will be the biggest factor.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) (5), [Cloud Computing](../../Topics/Cloud%20Computing.md) (2), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (1), [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md) (1), [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (1)
> **Definitions:** is a  (2), is an  (1)
> **CLI Commands:** find (1)
> **Analogies:** for example (1)
> **Prerequisites:** setup (1)
> **Speakers:** - [instructor] (1)

#### [Exploring hybrid cloud use cases](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/exploring-hybrid-cloud-use-cases?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/exploring-hybrid-cloud-use-cases?u=76281980&t=0)** - [Narrator] Though [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) comes with numerous benefits, how do you know if it's the right deployment model for you? Before you can decide if hybrid cloud is right, it's important for you to understand some of the challenges your organization may face during implementation. Some of the most common challenges organizations come across include upfront [Hardware](../../Topics/Hardware.md) cost, the complexity of gaining full visibility in all of your environments, as well as the complexity of managing multiple vendors and platforms. The reason these challenges are common stems from the lack of management resources and planning. Utilizing hybrid cloud enabled management systems is key to overcoming some of these challenges. Here are some common scenarios that really utilize the unique benefits of hybrid cloud. The first would be dynamic workloads. One of the best use cases for hybrid cloud is if you have dynamic or frequently changing workloads. If so, hybrid cloud can enable you to scale easily within the public cloud for your more dynamic workloads while leaving your most sensitive information within a private cloud or on-premise. Secondly, would be testing. Another great use case would be if your organization has yet to move to the cloud and is not yet fully ready to commit. You could incrementally test out how a cloud migration would work utilizing a hybrid structure, and see how the cloud can help you meet your current and future needs. Third is [Big Data](../../Skills/Data%20Science/Big%20Data.md) processing and analytics.
>
> **[1:34](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/exploring-hybrid-cloud-use-cases?u=76281980&t=94)** Hybrid solutions are great for enterprises that would like to run data analytics, but may not have the capacity to handle or process it. Utilizing a public cloud resource will enable you to handle full scale big data processing. And lastly, data protection and security. Similar to the benefits discussed in a previous video, hybrid solutions are a great option for enterprises that need to protect their sensitive data, such as financial or customer data. Having the ability to have security and control over your data while still taking advantage of [Cloud Computing](../../Topics/Cloud%20Computing.md) resources is one of the great benefits of hybrid cloud. Overall, a hybrid cloud is a great option for enterprises looking for the best of both computing worlds and can possibly be a game changer for your organization.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) (8), [Big Data](../../Skills/Data%20Science/Big%20Data.md) (2), [Hardware](../../Topics/Hardware.md) (1), [Cloud Computing](../../Topics/Cloud%20Computing.md) (1)
> **Analogies:** similar to (1), such as (1)
> **Cross-References:** previous video (1)
> **Definitions:** is a  (1)
> **Speakers:** - [narrator] (1)


### 2. Hybrid Cloud Vendors

[↑ Back to Table of Contents](#table-of-contents)

#### [Overview of hybrid cloud vendors](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/overview-of-hybrid-cloud-vendors?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/overview-of-hybrid-cloud-vendors?u=76281980&t=0)** - [Narrator] The popularity of [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) has sparked a boom of service providers in the industry. Amazon, [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md), [Google](../../Glossary/Service/Google.md), VMware, and IBM are each major players in the hybrid cloud economy. HP and Oracle also offer hybrid cloud solutions. Business data workloads and applications all have different needs. Choosing the right provider means finding one whose service can encompass your dynamic environment. So how do you know you're choosing the right provider? There are three main characteristics to consider. First, having a provider that offers a smooth transition between clouds, allowing you to smoothly shift data between them. Secondly, sufficient scaling to meet the need of your growing data. And lastly, easy [Storage Management](../../Skills/Cloud%20Computing/Storage%20Management.md) and access. HPE, also known as Hewlett Packard Enterprise, is a branch off of Hewlett-Packard Company with a vision to help organizations accelerate outcomes by unlocking value from all of their data from edge to cloud. Founded in 2015, HP's cloud solution called GreenLake combined [Hardware](../../Topics/Hardware.md) with software to provide hybrid, edge an AI infrastructure services. Those similar to other providers in allowing customers to pay over time instead of upfront. HPE owns, manages and maintains your equipment in your own data centers.
>
> **[1:35](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/overview-of-hybrid-cloud-vendors?u=76281980&t=95)** When your hardware needs to be replaced, or it needs an update, HPE will do it for you. So if you're looking for a provider that offers a broad set of cloud-like services, central management and consumption-based model, this provider might be the one for you. Oracle [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md) is a set of complimentary [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) that enable you to build and run a wide range of applications and services in a highly available hosted environment. By offering high performance compute capabilities and storage capacity, Oracle is a great choice for on-premise flexibility. Oracle offers a wide range of services, including analytics, anomaly detection, performance monitoring, and more. Oracle Cloud Infrastructure is built for enterprises seeking higher performance, lower costs and easier cloud migration for their application. By offering customers the ability to consume cloud services, either in the public cloud or their own data center, in addition to managing your own security controls and automation, Oracle is a great choice for customers looking to grow their data centers.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) (3), [Hardware](../../Topics/Hardware.md) (2), [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md) (2), [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) (2), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1)
> **Definitions:** is a  (4), known as (1)
> **Env Vars:** hpe (3), ibm (1)
> **Analogies:** similar to (1)
> **Speakers:** - [narrator] (1)

#### [AWS hybrid cloud](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/aws-hybrid-cloud?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/aws-hybrid-cloud?u=76281980&t=0)** - [Dominique] [Amazon Web Services](../../Skills/Cloud%20Computing/Amazon%20Web%20Services%20(AWS).md), also known as AWS, is one of the leading cloud service providers in the [Cloud Computing](../../Topics/Cloud%20Computing.md) industry. Started back in 2006, AWS has been offering infrastructure services for a decade, and now powers thousands of businesses across the globe. Some of the major benefits enterprises get from choosing AWS include low cost pricing, agility and instant elasticity, open and flexible languages and operating systems, and secure and durable technology. Due to its early start in the public cloud, AWS has one of the largest solutions offering on the market. This is a great opportunity for companies that may have more broad organizational needs. AWS's most popular solution categories include application hosting, websites, backup and storage, enterprise IT, content delivery, and [Databases](../../Skills/Software%20Development/Databases.md). Determining if Amazon Web Services is the right provider for you will come down to the wants and needs of your organization and the type of workloads you are running. For AWS, a key benefit is that they are a strong market leader due to the breadth and depth of their services, which are over 175 and growing. So if your organization needs variety, AWS has you covered. In addition to their public cloud computing offering,
>
> **[1:35](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/aws-hybrid-cloud?u=76281980&t=95)** AWS launched Outposts in 2018. Outposts is a fully managed service where AWS delivers pre-configured racks to your data centers to run AWS services as if you were utilizing the cloud. Overall, AWS remains as one of the main leaders in the cloud computing industry with its large service offerings.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Computing](../../Topics/Cloud%20Computing.md) (3), [Amazon web services](../../Skills/Cloud%20Computing/Amazon%20Web%20Services%20(AWS).md) (2), [Databases](../../Skills/Software%20Development/Databases.md) (1)
> **CLI Commands:** aws (11)
> **Env Vars:** aws (11)
> **Definitions:** is a  (2), known as (1)
> **Speakers:** - [dominique] (1)

#### [Microsoft Azure hybrid cloud](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/microsoft-azure-hybrid-cloud?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/microsoft-azure-hybrid-cloud?u=76281980&t=0)** - [Narrator] Originally announced in 2008 and publicly available for consumption in 2010, [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) is one of the leading public cloud service providers for enterprises. Microsoft Azure started off as an internal project, code name project Red Dog, with a very limited number of services formed around a couple of pillars. They included compute, networking, and storage services, [microsoft.net](https://microsoft.net) for developers, live services for file sharing, [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) [SQL](../../Skills/Data%20Science/SQL.md) for [Databases](../../Skills/Software%20Development/Databases.md), and [SharePoint](../../Skills/Cloud%20Computing/SharePoint.md) services for CRM services. [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) started off as a niche developer community platform, and was not enterprise friendly. Fortunately, Microsoft took the criticism seriously and soon began to roll out an extensive and inclusive platform for all types of workloads, which propelled them to become one of the fastest growing clouds in 2021. Microsoft Azure now offers hundreds of services within various categories, including AI and machine learning, [Blockchain](../../Skills/Data%20Science/Blockchain.md), containers, the [Internet of things](../../Skills/Software%20Development/Internet%20of%20Things%20(IoT).md), security, and much more. So what makes Azure the most attractive to enterprises over other cloud service providers? It would definitely be it's exclusive offering of Microsoft's previous [products](../../Skills/Software%20Development/Microsoft%20Products.md) in services in the cloud. Many organizations were already using [Microsoft Products](../../Skills/Software%20Development/Microsoft%20Products.md), namely their operating system and database services.
>
> **[1:37](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/microsoft-azure-hybrid-cloud?u=76281980&t=97)** Now, they provide the most advanced and maximum number of intelligent products and services. In addition, a large majority, if not all, of the on-premise services being offered before are now available to be delivered over the web, making this an easy choice for enterprises that don't want to have to switch providers. Lastly, due to its robust Azure stack, Microsoft has been a leading go-to option when it comes to hybrid deployments. So if your organization has already been using an on-premise service with Microsoft, utilizing Azure as an extension of your existing infrastructure might best serve your use case. Overall, it is important to understand your specific use case and whether or not Azure fits your current and future needs.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (6), [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (5), [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (3), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (2), [SQL](../../Skills/Data%20Science/SQL.md) (1)
> **Env Vars:** sql (1), crm (1)
> **URLs:** [microsoft.net](https://microsoft.net) (1)
> **Speakers:** - [narrator] (1)

#### [Google hybrid cloud platform](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/google-hybrid-cloud-platform?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/google-hybrid-cloud-platform?u=76281980&t=0)** - [Narrator] [Google](../../Glossary/Service/Google.md) is a household name for its search engine, but it is also becoming one of the leading cloud service provider platforms. The [Google cloud platform](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) was first launched in 2008, and started with a developer tool called App Engine. App Engine allowed users to run their web application on Google's infrastructure. Since then, the platform has expanded exponentially with offerings running from compute to data analytics, media and gaming, to Google workplace collaboration tools for enterprises and more. [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) services are currently available in 28 regions, with 85 zones, 146 network edge locations, and over 200 countries. Though Google is considered one of the big three when it comes to cloud service providers, there are a couple of things to consider that helps Google stand out from the others. The first is its deep expertise around open source technologies. For example, containers. Google played a central role in the development of [Kubernetes](../../Skills/DevOps/Kubernetes.md), the open source container orchestration system that allowed users to automate their computer application deployments. The second differentiator comes from its longevity as the powerhouse search engine that has unprecedented scale. Google has been scaling its technology infrastructure for over 20 years to help power some of its own staple services such as Gmail and YouTube.
>
> **[1:36](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/google-hybrid-cloud-platform?u=76281980&t=96)** Now customers can take advantage of this scaling technology to help build out their own massive infrastructure services. Google isn't just about singular infrastructure services though. As they launch Google Anthos in 2019 as a premium service for customers to run their containers on premise in a data center. This launched GCP into the [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) space, enabling customers to take advantage of both private and public clouds. So if you're looking for massive scale technology, need more flexibility for your developers, and are into [Big Data](../../Skills/Data%20Science/Big%20Data.md), GCP might be the way for you.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google](../../Glossary/Service/Google.md) (9), [Google cloud platform](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (1), [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (1), [Kubernetes](../../Skills/DevOps/Kubernetes.md) (1), [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) (1)
> **Env Vars:** gcp (2)
> **Analogies:** for example (1), such as (1)
> **Definitions:** is a  (1)
> **Speakers:** - [narrator] (1)

#### [VMware hybrid cloud](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/vmware-hybrid-cloud?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/vmware-hybrid-cloud?u=76281980&t=0)** - [Instructor] From virtualization to [Cloud Computing](../../Topics/Cloud%20Computing.md), VMware has fast become a top leading company in the cloud virtualization space. Started in 1998, VMware started off as a virtualization technology company who became the first commercially successful company to offer virtualized infrastructure. With a focus on desktop software, VMware specializes in providing software hypervisors for enterprises that can run on multiple operating systems, such as [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) [Windows](../../Glossary/Service/Windows.md), [Linux](../../Skills/Network%20and%20System%20Administration/Linux.md), and Mac iOS. Since then, VMware has expanded into the public [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md) space, building out a service-agnostic [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) platform. Being service-agnostic, mean it is compatible to work with any platform. Therefore, VMware is able to span across various enterprise data centers, edge locations, managed service providers, and public cloud infrastructure. VM Ware's [Cloud Strategy](../../Skills/Cloud%20Computing/Cloud%20Strategy.md) is to minimize the differences between implementations on AWS, [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md), and [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md), meaning it can help standardize your infrastructure across multiple cloud providers. In addition, organizations can maintain legacy systems on premise and use VMware's cloud on a provider, like AWS, giving them the best of both worlds. So how does this virtualization technology work?
>
> **[1:34](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/vmware-hybrid-cloud?u=76281980&t=94)** For example, AWS customers wishing to implement a hybrid environment using VMware would utilize VMware on AWS. This setup includes the VMware and computing environment running inside an AWS data center that is connected to VMware's on-premise environment. Some key benefits of this solution include: familiarity for IT teams who may already be used to VMware tools and just need an extension to the public cloud. Enterprise-ready tools, such as vSphere on a public cloud vendor. Easy provisioning, where you can manage and assign resources quickly. And lastly, provider-managed software. VMware will manage all patches and upgrades for you. While this example utilizes AWS, VMware has made their technology available for consumption on the [Google cloud platform](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md), as well as [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md). So regardless of your current infrastructure, you may be able to leverage VMware tools in your hybrid cloud setup.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md) (2), [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) (2), [Cloud Computing](../../Topics/Cloud%20Computing.md) (1), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Windows](../../Glossary/Service/Windows.md) (1)
> **CLI Commands:** aws (6)
> **Env Vars:** aws (6)
> **Analogies:** such as (2), for example (1)
> **Code Identifiers:** ios (1), vsphere (1)
> **Prerequisites:** setup (2)
> **Speakers:** - [instructor] (1)

#### [IBM hybrid cloud](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/ibm-hybrid-cloud?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/ibm-hybrid-cloud?u=76281980&t=0)** - [instructor] IBM Cloud is a set of [Cloud Computing](../../Topics/Cloud%20Computing.md) services ranging across the different deployment models that offer public, private and hybrid solutions, powered by the virtualization giant, IBM. IBM [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) range from AI machine learning, to [Blockchain](../../Skills/Data%20Science/Blockchain.md), to content computing and much more. Did you know, IBM was first called the Computing Tabulating and Recording Company founded in the late 1800s? Originally, the company started to provide equipment for the tabulation and analysis of the 1890 US census. After some quick growth, the company changed its name in the early 1920s to what we now know as IBM. With the invention of the mainframe in the 1950s, IBM developed the VM operating system, which enabled multiple [Virtual Machines](../../Skills/Cloud%20Computing/Virtual%20Machines.md) on a shared node. The company lodged into the modern cloud computing space in 2008, as it announced a [software as a service](../../Glossary/Concept/SaaS.md) collaboration suite named Bluehouse, which was later named IBM Smart Cloud. Also getting into the private cloud space, IBM launched CloudBurst in 2009 and its first [infrastructure as a service](../../Glossary/Concept/IaaS.md) called IBM Smart Business Storage Cloud. Now, one of the world's most notable leaders in the computer system space for business and scientific applications,
>
> **[1:32](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/ibm-hybrid-cloud?u=76281980&t=92)** IBM is a top contender in cloud computing, offering [Hardware](../../Topics/Hardware.md), software and services for helping enterprises build [Private Clouds](../../Skills/Cloud%20Computing/Private%20Clouds.md) as well as offering public cloud services. So what helps them stand out from the competition? It would definitely be their emphasis on bare metal servers, which can be a great attraction for organizations that have particular performance or security requirements. A bare metal server is a physical computer server that is used by one consumer or tenant only. IBM is also known for its flexibility and customization options that other vendors may not offer. In addition, IBM stands out with this cutting edge blockchain offering and Watson, it's Cognitive Computing Technology. IBM Cloud is a great option for organizations that already use or are familiar with IBM technology in their data center and would like to capitalize on the company's significant investment in enabling hybrid and multi-cloud computing.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Computing](../../Topics/Cloud%20Computing.md) (4), [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) (2), [Blockchain](../../Skills/Data%20Science/Blockchain.md) (2), [Virtual Machines](../../Skills/Cloud%20Computing/Virtual%20Machines.md) (1), [Infrastructure as a service](../../Glossary/Concept/IaaS.md) (1)
> **Env Vars:** ibm (14)
> **Definitions:** is a  (4)
> **CLI Commands:** node (1)
> **Speakers:** - [instructor] (1)


### 3. Learning Hybrid Cloud Strategies

[↑ Back to Table of Contents](#table-of-contents)

#### [Hybrid cloud strategy considerations](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/hybrid-cloud-strategy-considerations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/hybrid-cloud-strategy-considerations?u=76281980&t=0)** - [Instructor] Building a [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) strategy involves several key factors, and is the foundation for any organization looking to be successful in its cloud transformation, a hybrid cloud strategy defines the what and where for applications in data that will be placed in this hybrid cloud infrastructure. That means defining what applications and data will be in a private cloud and what will be in the public cloud. While it might sound simple enough, there are a lot of factors to take into consideration before moving applications and data. Taking the time before hand to sort out some key components will not only set you up for better success, but also save tons of money in the long term. Companies who are more strategic in their approach to technology do better financially. And they achieve more than two times the average revenue growth of their competitors. So what are the key components of this strategy? The first component is asset inventory, which involves determining which applications are no longer needed for your organization and can be decommissioned, both legacy and modern applications should be evaluated to determine which might be a better candidate for moving to the cloud. And which might be too complicated to migrate, and would stay in your data center. The next component is replace. Are there any current in-house applications that are necessary, but maybe unstable if so, consider replacing them with a more stable and flexible solution.
>
> **[1:34](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/hybrid-cloud-strategy-considerations?u=76281980&t=94)** For example a [software as a service](../../Glossary/Concept/SaaS.md). Doing so can help cut down the maintenance, time, and overhead costs of keeping an in-house created application. The final components are migration and modifying. As you begin to build off your asset inventory and identify applications that can be moved to the public cloud, take advantage of providers and solutions that can help make the transition easier. And this is where you would test out the applications incrementally and if necessary, make any modifications, once you have defined and completed some of these components to get you a stable hybrid environment, you can begin assessing your deployment.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) (3), [Software as a service](../../Glossary/Concept/SaaS.md) (1)
> **CLI Commands:** make (2)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Hybrid cloud management](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/hybrid-cloud-management?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/hybrid-cloud-management?u=76281980&t=0)** - [Instructor] Many organizations have been taking an understandable one-foot-in approach to migrating to the cloud. While great for taking advantage of the best of both worlds, adding an additional environment can increase the complexity of managing the day-to-day operations for IT administrators. As a result, human manual error can occur, which can lead to security concerns or even drive up operational costs. The most common challenge is complexity. [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) management tools can help by managing dynamic workloads and standardizing security across your on-premise and [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md). Another concern your organization may face is around integrating your cloud platforms with your existing technology. While the cloud is great for collaboration, it can also lead to technology creep within different lines of businesses. So, how can you combat some of these concerns? First, it's best to use end-to-end orchestration. End-to-end means orchestration is seamless throughout both environments from start to finish of a process. Find a tool that will allow you to integrate [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) across all platforms so that your data and its dependencies can be easily traveled. Secondly, automation will be key during provisioning to help IT teams scale their workloads easily across hybrid systems. Look for hybrid cloud management vendors who incorporate automation and even possibly machine learning for more intelligent, automated provisioning. That way your workloads can dynamically scale
>
> **[1:34](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/hybrid-cloud-management?u=76281980&t=94)** to meet demand when you need it. Lastly, make sure you have an understanding of your security and compliance needs and choose a tool that will help ease management of achieving it across multiple environments. While many organizations will keep their data on-premise because of security concerns in the cloud, you can coordinate a successful and secure hybrid IT model. One way to accomplish this is through SSL and TLS connections. With end-to-end orchestration and automation in place, you can save your IT teams from the overwhelm of complexity and integration.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) (2), [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md) (1), [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) (1)
> **CLI Commands:** find (1), make (1)
> **Env Vars:** ssl (1), tls (1)
> **Best Practices:** it's best to (1)
> **Prerequisites:** make sure you have (1)
> **Speakers:** - [instructor] (1)

#### [Cloud migration best practices](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/cloud-migration-best-practices?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/cloud-migration-best-practices?u=76281980&t=0)** - [Instructor] While the why of moving to the cloud may seem obvious, the how to do so is not. To maximize your success in a cloud migration there are some best practices you should incorporate, like creating a strategy, starting small, training your staff, outlining governance and establishing some KPIs. The first tip is to have a plan. It sounds simple, but research has shown that approximately one out of every three cloud migration projects, stall or fail. Common reasons reported for failure include a lack of understanding of [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md), and best practices. A lack of clearly defined business use cases for cloud migration and insufficient planning. Avoid this by making sure you have clearly define your use cases, and make sure you have an understanding of licensing, costs, as well as defined steps for your migration, including a backup plan. Start small. Rightfully so, many teams get excited once the decision has been made, and defined to move to the cloud. Sometimes this excitement causes team to try and bring all of their business applications and data to the cloud in one shot. Leading to a feeling of overwhelm in the long run. Instead, start small by testing out one application at a time in order to understand what went right or wrong and how you can improve it in the future. Often, companies cite a lack of cloud expertise as a major barrier to a successful cloud migration. By taking the time to train your staff
>
> **[1:33](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/cloud-migration-best-practices?u=76281980&t=93)** in your chosen cloud platforms, as early as possible will help you avoid the cloud skills gap. There are some great online, and in-person training programs that can help your teams get skilled up, and certified quickly. Make sure you identify all of the members of your cloud migration team, and clearly define the team's roles, and responsibilities. Compliance insecurity are top of mind for many executive teams. So it's critical to create a governance framework with clear policy-based rules. Working hand-in-hand with your security teams will go a long way. Key performance indicators are metrics gathered about your applications or service. Establishing these will let you quantify what success looks like for your migration. It will help eliminate when problems occur, and clearly indicate to you when a project is successful. These are just a few tips that will help you create a more holistic blueprint, and smoother transition of your applications and data. Now that you know how to avoid some of the challenges, you'll be able to develop your own strategy, and implement a successful cloud migration.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) (1)
> **CLI Commands:** make (2)
> **Prerequisites:** make sure you have (1)
> **Speakers:** - [instructor] (1)

#### [Hybrid cloud security](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/hybrid-cloud-security?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/hybrid-cloud-security?u=76281980&t=0)** - [Instructor] [Cloud Computing](../../Topics/Cloud%20Computing.md) introduces many challenges and complexities when it comes to implementation and management. Another important aspect for organizations to consider in [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) environments is security. Integrating your private data center with public clouds has many benefits, but the additional [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md) can create a larger attack surface, which in turn creates more complexities in terms of risk. In addition, compliance challenges continue to prevail, as you have to consistently apply and maintain [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) controls across multiple platforms. Some of the most common risks, threats and vulnerabilities of hybrid cloud include visibility and control, governance, [Data Security](../../Skills/Data%20Science/Data%20Security.md), and DDoS attacks. The first is visibility and control. As you start to add in more than one cloud infrastructure solution, it can become difficult for companies to get a clear view of all of their systems. And if you can't see your entire environment, how can you control it? Next is governance. For organizations who are highly regulated it's understandable to be concerned about cloud computing. Though the technology has matured to handle the complexity of regulated environments, there is still a challenge organizations face in manually checking that they are compliant. The process of verifying compliance already has the potential to be tedious and complex. Having to maintain compliance across multiple platforms can make this task even more arduous.
>
> **[1:36](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/hybrid-cloud-security?u=76281980&t=96)** Data security has always been challenging, no matter what the environment. So you guessed right, this challenge increases in a hybrid cloud solution. Protecting data at [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) and in transit and having solutions such as an operating system that support full disk encryption and using [Hardware](../../Topics/Hardware.md) encryption, such as TPM, can help you with this challenge. The final common risk that you should understand is DDoS, which stands for distributed denial-of-service, which is a malicious attempt to disrupt the normal traffic to a service, network or server. This is one of the more serious types of attacks that can be faced in hybrid cloud solutions and to tackle this make sure you have a cloud service provider that is scalable, responsive, and reliable. Overall, no matter where your data lies, your infrastructure options should not lead to a compromise in security. Making sure you understand all of the potential security challenges you may face is key to success.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) (4), [Cloud Computing](../../Topics/Cloud%20Computing.md) (2), [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md) (2), [Data Security](../../Skills/Data%20Science/Data%20Security.md) (2), [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) (1)
> **CLI Commands:** make (2)
> **Definitions:** stands for (1), is a  (1)
> **Analogies:** such as (2)
> **Env Vars:** tpm (1)
> **Prerequisites:** make sure you have (1)
> **Speakers:** - [instructor] (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Learning more about hybrid cloud](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/learning-more-about-hybrid-cloud?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/cloud-concepts-hybrid-cloud/learning-more-about-hybrid-cloud?u=76281980&t=0)** - [Dominique] Congratulations, you made it to the end of this course, time flies when you're having fun or in our case, learning all about [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md). We covered a lot of ground, including an introduction to the concept of Hybrid Cloud, some popular platforms you can choose from and some guidance over best practices. These topics are meant to be an opportunity for you to gain a foundational understanding of Hybrid Cloud and determine if this solution will be beneficial to you and your organization during your cloud journey. Now, you can take this learning a step further by finding more courses so you can become more familiar with various cloud platforms. Or if you like more hands-on experience, I recommend creating a free trial account on any of the mentioned cloud service providers. If you're interested in [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md), check out my Learning [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) Security Course on [LinkedIn](../../Skills/Web%20Development/LinkedIn.md). I appreciate you taking the time to complete this course and hope you have learned some valuable information. See you next time.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hybrid Cloud](../../Skills/Network%20and%20System%20Administration/Hybrid%20Cloud.md) (3), [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) (1), [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (1), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (1)
> **Cross-References:** we covered (1)
> **Speakers:** - [dominique] (1)


## Instructor

- [Dominique West](../../Instructors/Cloud%20Computing/Dominique%20West.md)

## Resources

- Exercise files available

## Skills Covered

- Cloud Administration
- Hybrid Cloud

## Path Context

### In [Foundations of Cloud Computing- Models, Platforms, Services, and Careers](../../Paths/Cloud%20Computing/Learning%20Paths/Foundations%20of%20Cloud%20Computing-%20Models%2C%20Platforms%2C%20Services%2C%20and%20Careers.md)
← [Cloud Computing- Understanding Networking](Cloud%20Computing-%20Understanding%20Networking.md) | **8 of 9** | [Cloud Computing Careers and Certifications](Cloud%20Computing%20Careers%20and%20Certifications.md) →

## Appears In

- [Foundations of Cloud Computing- Models, Platforms, Services, and Careers](../../Paths/Cloud%20Computing/Learning%20Paths/Foundations%20of%20Cloud%20Computing-%20Models%2C%20Platforms%2C%20Services%2C%20and%20Careers.md)

## Related Courses

_Courses sharing skills:_

- [Azure Administration Essential Training](Azure%20Administration%20Essential%20Training.md) — Cloud Administration
- [Azure Networking and Security for Beginners- Tools and Services](Azure%20Networking%20and%20Security%20for%20Beginners-%20Tools%20and%20Services.md) — Cloud Administration
- [Azure Management Basics- Portal, PowerShell, Bicep, and CLI](Azure%20Management%20Basics-%20Portal%2C%20PowerShell%2C%20Bicep%2C%20and%20CLI.md) — Cloud Administration
- [AWS- Networking](AWS-%20Networking.md) — Cloud Administration
- [Aws Essential Training For Administrators](Aws%20Essential%20Training%20For%20Administrators.md) — Cloud Administration

---

[↑ Back to top](#)