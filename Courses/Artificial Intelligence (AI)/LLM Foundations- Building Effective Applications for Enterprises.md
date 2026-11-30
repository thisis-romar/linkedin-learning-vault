---
type: course
cssclasses:
  - lle-course
  - lle-level-advanced
slug: llm-foundations-building-effective-applications-for-enterprises
url: "https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises"
duration_minutes: 103
duration: 1h 43m
level: Advanced
updated: 6/21/2024
learners: 8856
skills:
  - Artificial Intelligence (AI)
  - Large Language Models (LLM)
  - Enterprise Software
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/D560DAQEY9kaTr1GtrQ/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1718987888877?e=2147483647&amp;v=beta&amp;t=jHYGkbDeSlq7KNqHihruuknzWHo38Q5vmOjTA621FfI"
linkedin_topic: Artificial Intelligence (AI)
learning_paths:
  - '[Manage Your LLMs with LLMOps](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Manage%20Your%20LLMs%20with%20LLMOps.md)'
prev_courses:
  - '[Advanced LLMOps- Deploying and Managing LLMs in Production](Advanced%20LLMOps-%20Deploying%20and%20Managing%20LLMs%20in%20Production.md)'
path_nav: '[{"path":"Manage Your LLMs with LLMOps","position":4,"total":4,"prev":"Advanced LLMOps- Deploying and Managing LLMs in Production","next":null}]'
path_count: 1
tags:
  - course
  - topic/artificial-intelligence
  - topic/network-and-system-administration
  - topic/software-development
  - skill/artificial-intelligence-ai
  - skill/large-language-models-llm
  - skill/enterprise-software
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Artificial%20Intelligence%20%28AI%29/LLM%20Foundations-%20Building%20Effective%20Applications%20for%20Enterprises.md)

![LLM Foundations: Building Effective Applications for Enterprises](https://media.licdn.com/dms/image/v2/D560DAQEY9kaTr1GtrQ/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1718987888877?e=2147483647&amp;v=beta&amp;t=jHYGkbDeSlq7KNqHihruuknzWHo38Q5vmOjTA621FfI)

# LLM Foundations: Building Effective Applications for Enterprises

> As generative AI models have become increasingly popular, enterprises have started to build end-to-end applications to integrate their existing workflows with generative AI. In this course, instructor Kumaran Ponnambalam shows you how to get up and running with integration, performance management, trust, and monitoring to deliver effective and trustworthy generative AI applications at scale.Explor

> [LinkedIn Learning](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises) | 1h 43m | Advanced | 9K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (2 videos)
  - [Starting your GenAI adoption journey](#starting-your-genai-adoption-journey)
  - [Course content and prerequisites](#course-content-and-prerequisites)
- [**1. Generative AI in Enterprises**](#1-generative-ai-in-enterprises) (4 videos)
  - [The GenAI revolution](#the-genai-revolution)
  - [How GenAI is impacting enterprises](#how-genai-is-impacting-enterprises)
  - [GenAI challenges for enterprises](#genai-challenges-for-enterprises)
  - [GenAI adoption process](#genai-adoption-process)
- [**2. GenAI Use Case Selection**](#2-genai-use-case-selection) (5 videos)
  - [Popular GenAI use cases](#popular-genai-use-cases)
  - [Identifying and evaluating GenAI use cases](#identifying-and-evaluating-genai-use-cases)
  - [Creating a GenAI roadmap](#creating-a-genai-roadmap)
  - [Building proof-of-concepts for GenAI](#building-proof-of-concepts-for-genai)
  - [Course use case: GenAI-powered email helpdesk](#course-use-case-genai-powered-email-helpdesk)
- [**3. Choosing GenAI Models**](#3-choosing-genai-models) (5 videos)
  - [The GenAI model landscape](#the-genai-model-landscape)
  - [Selection criteria for GenAI models](#selection-criteria-for-genai-models)
  - [Build vs. buy for GenAI](#build-vs-buy-for-genai)
  - [GenAI model deployment considerations](#genai-model-deployment-considerations)
  - [Impact of training data in GenAI](#impact-of-training-data-in-genai)
- [**4. Evaluation and Fine-Tuning for GenAI**](#4-evaluation-and-fine-tuning-for-genai) (5 videos)
  - [Evaluating GenAI models](#evaluating-genai-models)
  - [Fine-tuning GenAI models](#fine-tuning-genai-models)
  - [Building datasets for evaluation and fine-tuning](#building-datasets-for-evaluation-and-fine-tuning)
  - [Metrics for GenAI](#metrics-for-genai)
  - [Course use case: Evaluation and model selection](#course-use-case-evaluation-and-model-selection)
- [**5. Design Considerations for GenAI Applications**](#5-design-considerations-for-genai-applications) (6 videos)
  - [A typical GenAI app](#a-typical-genai-app)
  - [Batch generation with GenAI models](#batch-generation-with-genai-models)
  - [User and API interfaces](#user-and-api-interfaces)
  - [Prompt engineering](#prompt-engineering)
  - [Data collection and monitoring](#data-collection-and-monitoring)
  - [Course use case: Architecture](#course-use-case-architecture)
- [**6. Safety and Trust with GenAI**](#6-safety-and-trust-with-genai) (5 videos)
  - [Ethical and legal considerations](#ethical-and-legal-considerations)
  - [Protecting against vulnerabilities](#protecting-against-vulnerabilities)
  - [Toxicity and bias in GenAI](#toxicity-and-bias-in-genai)
  - [Hallucinations](#hallucinations)
  - [Course use case: Guardrails](#course-use-case-guardrails)
- [**7. Managing GenAI Application Performance**](#7-managing-genai-application-performance) (5 videos)
  - [Performance goals for GenAI apps](#performance-goals-for-genai-apps)
  - [Improving GenAI accuracy](#improving-genai-accuracy)
  - [Reducing latency for GenAI](#reducing-latency-for-genai)
  - [GenAI cost control](#genai-cost-control)
  - [Course use case: Performance considerations](#course-use-case-performance-considerations)
- [**Conclusion**](#conclusion) (1 videos)
  - [Continue your GenAI journey](#continue-your-genai-journey)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Starting your GenAI adoption journey](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/starting-your-gen-ai-adoption-journey?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/starting-your-gen-ai-adoption-journey?u=76281980&t=0)** Gen air models have taken the world by storm. But getting them to actually work for your organization requires careful thought on how to adopt them into your processes and use cases. That's what we will cover in this course. We will take a conceptual overview on how to create a [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) journey for your enterprise. We will cover prioritizing use cases, choosing a model, evaluating it, ensuring it's safe, and measure its success. I am Kumaran Ponnambalm. If you are ready to see just how GenAI can work for your organization, let's get started.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2)

#### [Course content and prerequisites](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-content-and-pre-requisites?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-content-and-pre-requisites?u=76281980&t=0)** Before we begin the course, let's quickly review the topics covered in this course and prerequisites for the learners. The goal for this course is to provide a holistic view of the [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) adoption journey for an enterprise. It attempts to provide the big picture for the learners to help them plan and execute generative AI projects for their organizations. So what will we discuss in this course? We will discuss the generative AI adoption journey for an enterprise. We will start with scouting and selecting use cases and build a roadmap. Then, for each of the use cases we will discuss model selection, evaluation, [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md), application design, guardrails, and performance. For each stage in the journey, we discuss the challenges and things to consider while making these decisions. We will recommend processes and best practices to incorporate in the journey to maximize its success. There is no coding in this course. We will not discuss any technical implementation details beyond designs. What are the prerequisites for learners in this course? The learner should be familiar with generative AI. This includes understanding topics like foundation models, retrieval, augmented generation, and prompting. The learner should also have used generative AI through chatbots to understand its functions.
>
> **[1:34](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-content-and-pre-requisites?u=76281980&t=94)** Experience in building machine learning models and applications is helpful. Any background in [IT Strategy](../../Skills/Artificial%20Intelligence%20(AI)/IT%20Strategy.md), technology, scouting and decision making would also help. This course does not require coding experience as a prerequisite.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (5), [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) (1)
> **Analogies:** picture (1)
> **Prerequisites:** prerequisite (1)


### 1. Generative AI in Enterprises

[↑ Back to Table of Contents](#table-of-contents)

#### [The GenAI revolution](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/the-gen-ai-revolution?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/the-gen-ai-revolution?u=76281980&t=0)** Let's begin this course by discussing about how [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md), or [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) for short, is impacting the world. In this chapter, we will discuss the impact of GenAI and what enterprises are doing about it. Generative AI has taken the world by storm. It is now part of the daily lives of humans, both personally and professionally. They are embedded everywhere, whether it's mobile phones, social media or enterprise experiences. What benefits do enterprises see with GenAI? GenAI I can improve the efficiency of business processes through automation. More manual processes can be automated today with GenAI reducing time and effort. GenAI can empower creativity and innovation. GenAI co-pilots can help with designers, creative writers and software developers to increase innovation and creativity in a short period of time. But GenAI providing the backbone software, can now be more intelligent in interacting with humans. This helps build better human machine interaction systems without the need for human oversight. Enterprises can now personalize and customize their customer and employee experiences using GenAI. Whether it's web applications, chat assistance,
>
> **[1:37](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/the-gen-ai-revolution?u=76281980&t=97)** or email correspondences, GenAI can personalize the interactions based on customer and employee profiles and history. With so many possibilities, How are business responding to GenAI? Let us discuss that in the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (11), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2)
> **Cross-References:** in the next (1)

#### [How GenAI is impacting enterprises](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/how-gen-ai-is-impacting-enterprises?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/how-gen-ai-is-impacting-enterprises?u=76281980&t=0)** How are enterprises around the world reacting to the advances in [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md)? [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) is slowly but surely becoming a vital technology driver for enterprises with potential to significantly impact business processes and workflows. Enterprises are now looking to incorporate this technology in all facets of their business, whether it's design, production, sales, marketing, [Customer Support](../../Skills/IT%20Help%20Desk/Customer%20Support.md), finance, or [human resources](../../Skills/Artificial%20Intelligence%20(AI)/Human%20Resources%20(HR).md). Let's review some salient trends in enterprises with GenAI. Enterprises are both excited and concerned at the same time about GenAI. This is being discussed at all levels in the enterprise, whether it's boardrooms or in break rooms. On one side, they are excited about the transformational possibilities of GenAI and how it can change the way enterprises do business. On the other hand, there are grave concerns around the risks of GenAI and how they can impact businesses and customers. Enterprises are trying to achieve a balance between the benefits and the risks. There is significant activity among enterprise teams to identify use cases for leveraging GenAI. One set of use cases focus on improving efficiency and productivity using co-pilots and automation. There is focus on improving customer and employee experiences
>
> **[1:38](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/how-gen-ai-is-impacting-enterprises?u=76281980&t=98)** with chat assistance and task assistance. Then there is the initiative to achieve strategic differentiation by using GenAI as part of the core [products](../../Skills/Software%20Development/Microsoft%20Products.md) or services that enterprises provide. With these use cases, enterprises are trying to prioritize them to achieve short term quick wins as well as plan long term objectives. To take care of the perceived risks, there is the focus on building guardrails. These guardrails could be policies, processes, guidelines or software.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (7), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Customer Support](../../Skills/IT%20Help%20Desk/Customer%20Support.md) (1), [Human resources](../../Skills/Artificial%20Intelligence%20(AI)/Human%20Resources%20(HR).md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1)

#### [GenAI challenges for enterprises](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-challenges-for-enterprises?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-challenges-for-enterprises?u=76281980&t=0)** How easy is it for enterprises to start using [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) in their business? There are significant roadblocks that enterprises face in their GenAI journey. As they look to accelerate GenAI adoption across the business, they need to overcome a few roadblocks before deploying GenAI. These roadblocks or challenges prevent or slow down the adoption of GenAI. Let's review the key challenges that enterprises face. The GenAI landscape is rapidly evolving. Each week or month, there are new models or techniques that are being introduced. More and more GenAI providers are showing up with exciting new [products](../../Skills/Software%20Development/Microsoft%20Products.md) and services. The open source landscape is also rapidly evolving, providing new capabilities for GenAI. Enterprises need to build skill sets in their organizations for GenAI. Being a new technology, enterprises need to focus on training their current workforce, as well as look for hiring those with some experience to help in their journey. Assessing costs versus benefits is also a challenge. GenAI requires significant compute resources and hence cost a lot. It is important to understand the real benefits of use cases and whether it's worth the cost before implementing them. Then there is the classic build versus buy dilemma.
>
> **[1:37](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-challenges-for-enterprises?u=76281980&t=97)** Building an GenAI capabilities in-house is a long-term significant investment. Buying such capabilities requires careful evaluation, as most technologies and companies in this space are new and immature. GenAI projects do have a significant risk of failure, especially those that do not have a human in the loop. Careful assessment and experimentation is needed to identify and execute projects with higher success rates. Finally, there is the safety and compliance part. GenAI is vulnerable to several safety risks. There are also significant regulations that are being introduced. In this course we will discuss best practices for overcoming these challenges.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (13), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1)
> **Definitions:** is a  (1)

#### [GenAI adoption process](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-adoption-process?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-adoption-process?u=76281980&t=0)** How do we bring [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) into your organization? What does the adoption process look like? GenAI is not a stand-alone technology. Its real value comes in integrating it into business applications and workflows. This adoption and integration process is challenging. Let's briefly review the key steps in adopting GenAI into an enterprise. The journey begins with identifying the right use cases. This involves starting off with a potential set of use cases, then prioritizing them based on enterprise-specific criteria. Then we need to choose the right generative models for this use case from a wide list of models available. Models need to be evaluated for their suitability to the use case. They also need to be fine-tuned if necessary to improve performance. Next comes the process of building [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) applications with user interfaces, processing modules and integrations. These applications need to be tested and deployed. Safety and trust guardrails need to be added as required for the application. Finally, the applications need to be managed, observed and optimized over time to improve performance. In this course, we will walk you through this adoption process.
>
> **[1:33](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-adoption-process?u=76281980&t=93)** We will discuss the choices available, recommended processes, and best practices.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (3), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1)
> **Best Practices:** recommended (1)


### 2. GenAI Use Case Selection

[↑ Back to Table of Contents](#table-of-contents)

#### [Popular GenAI use cases](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/popular-gen-ai-use-cases?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/popular-gen-ai-use-cases?u=76281980&t=0)** In this chapter, we will focus on identifying use cases for [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) in an organization and prioritize them for execution. We will begin with looking at popular GenAI. use cases that enterprises are using today. GenAI use cases can be categorized into some key areas. To begin with, we got assistants and chatbots. They are today the most popular use cases where enterprises are creating virtual assistants based on enterprise data and retrieval augmented generation. [Content Creation](../../Skills/Software%20Development/Content%20Creation.md) is another key area, especially in domains like marketing. GenAI can be used to create new content in the form of blogs, emails, messages or videos based on context provided as inputs. Personalization of use cases helps personalize an output based on a specific user profile. This is again used in sales, marketing, or [human resources](../../Skills/Artificial%20Intelligence%20(AI)/Human%20Resources%20(HR).md). [Robotic process automation](../../Skills/Software%20Development/Robotic%20Process%20Automation%20(RPA).md) is a key area that allows for automated [Decision-Making](../../Skills/Data%20Science/Decision-Making.md) as part of enterprise workflows. This helps move tasks forward without human intervention. In [Software Development](../../Topics/Software%20Development.md), GenAI is finding increasing use for creating code and building test cases for testing
>
> **[1:35](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/popular-gen-ai-use-cases?u=76281980&t=95)** applications. This is helping engineers increase productivity in their work. Synthetic data generation helps create training data for machine learning based on seed data and inputs. This is useful when real-world data is scarce for training purposes. It helps overcome [Privacy](../../Skills/Data%20Science/Privacy.md) considerations in training data. In the domain of supply chain, GenAI is helping automate processes, assign resources, and optimize routes. In cyber security, GenAI helps in identifying attack patterns and is able to discover new types of attacks on applications and infrastructure. In the world of health care, GenAI can help quickly understand test results, x-rays and other types of imaging and diagnose health issues in minimum time. GenAI can help in predicting equipment failures and aids in preventive maintenance before problems actually surface. Finally, it can also help with searching images or videos to identify matches based on input text or video. This list of use cases is ever expanding, and enterprises are innovating in several ways within AI.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (9), [Content Creation](../../Skills/Software%20Development/Content%20Creation.md) (1), [Human resources](../../Skills/Artificial%20Intelligence%20(AI)/Human%20Resources%20(HR).md) (1), [Robotic process automation](../../Skills/Software%20Development/Robotic%20Process%20Automation%20(RPA).md) (1), [Decision-Making](../../Skills/Data%20Science/Decision-Making.md) (1)
> **Definitions:** is a  (1)

#### [Identifying and evaluating GenAI use cases](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/identifying-and-evaluating-gen-ai-use-cases?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/identifying-and-evaluating-gen-ai-use-cases?u=76281980&t=0)** The [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) journey of an enterprise begins with scouting for potential use cases and then evaluating them for prioritization. How do we scout for use cases within an enterprise? There are several methods. A combination of these methods need to be employed for coming up with the use case list. Let's discuss some popular methods for scouting. The first is business needs analysis. This is done usually by the business or product owners. They analyze the product or service and look for opportunities to bring in GenAI into these [products](../../Skills/Software%20Development/Microsoft%20Products.md) or services. A second scouting technique is scouting the industry or domain the enterprise is in. This involves researching on what other players in the industry are trying to do in GenAI. Attending conferences and industry talks provide visibility into popular trends for GenAI in that industry. Customers play a key role in providing inputs for GenAI applications, as they can provide user stories on what they would like to do differently and how this improves their efficiency and effectiveness. Employees are a great pool for brainstorming innovative ideas. Hackathons are innovation tournaments help in harvesting ideas that employees have about using GenAI in their enterprise. Finally, a dedicated workshop can be conducted with a diverse set of
>
> **[1:40](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/identifying-and-evaluating-gen-ai-use-cases?u=76281980&t=100)** stakeholders in the enterprise to brainstorm and gather ideas across the board. A scouting exercise can result in a long list of potential use cases. How do we shortlist them? For this, we need to evaluate them against a set of predefined criteria. The exact list of criteria and weightage for each criterion will depend upon the enterprise. Here is the list of popular criteria, a subset of which is typically used in evaluation. First comes the business impact of the use case. How much does it improve revenue or reduce costs for the company or the customer? What strategic advantages does it provide? Next criteria is whether the technologies required for the use case are readily available and mature enough for reliable use. There is a wide range of technologies in GenAI, with some being more mature than others. Time to market is another criteria, which is about how quickly the application can be built and deployed. This is important to gain executive support. The cost of building and using the application should be evaluated for GenAI. This can be significant. Training data requirements, if any, also need to be assessed. If the market does not have readily available technologies for the use case, then training data is required to build or fine-tune a custom model.
>
> **[3:16](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/identifying-and-evaluating-gen-ai-use-cases?u=76281980&t=196)** Does the enterprise have trained resources who can help build the use case, or should external help be acquired? How well does the use case comply with organizational ethical policies and legal requirements? Is there a risk of data loss or hacking? How easy is it to integrate GenAI into existing applications and workflows if the use case actually requires it? Will the users of the use case, whether they are customers or employees, agreed to use it, or will they have reservations about it? What is the cost of continued operations and maintenance of the use case? For a specific enterprise, a custom list of criteria is needed to evaluate potential use cases.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (9), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1)
> **Definitions:** is a  (1)
> **Prerequisites:** required to (1)

#### [Creating a GenAI roadmap](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/creating-a-gen-ai-roadmap?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/creating-a-gen-ai-roadmap?u=76281980&t=0)** Once we have done this scouting and evaluation of use cases, the next step is to create a [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) roadmap for the enterprise. Let's discuss the steps needed to create a roadmap. The first step is to prioritize the use cases that were collected. As discussed in the previous video. We first narrowed down the list of criteria. Then we provide weights for each criteria and then score all the use cases against it. An example is provided here where we score three use cases, namely AI assistant [Content Creation](../../Skills/Software%20Development/Content%20Creation.md) and [robotic process automation](../../Skills/Software%20Development/Robotic%20Process%20Automation%20(RPA).md) against five criteria. A real-world prioritization will have more use cases and more criteria. For each criterion, we provide a max score such that the total of max scores will be 100. This sets the overall weight for each criterion. Then we proceed to score each use case against each criterion. A use case like AI assistant will score low on business impact but scores high on others. On the other hand, a use case like robotic process automation may score high on business impact, but low on time to market and costs. Adding up this course provide an overall score and rank for the use cases. Once we have prioritized the use cases, it's time to create a GenAI portfolio for the enterprise.
>
> **[1:36](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/creating-a-gen-ai-roadmap?u=76281980&t=96)** For this purpose, we need to create three buckets, namely quick wins, tactical improvements, and strategic initiatives. Quick wins, or those use cases that can be executed within a short period of time, say, three months. These use out-of-the-box tech and helps the enterprise learn GenAI. Typical use cases include AI assistance, summarization, and [copilot](../../Skills/Cloud%20Computing/Microsoft%20Copilot.md). On the other hand, strategic initiatives take a long time to execute, carry higher risk, but can create strategic differentiation and intellectual property for the enterprise. Use cases here include adding [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) in product and services, automation and agentic AI. Tactical improvements sit in the middle of quick wins and strategic initiatives. It is important to select use cases for each of these buckets for execution. It helps to keep delivering on GenAI while pursuing long term objectives. Once we have the use cases identified in each of the buckets, it's time to create a roadmap with the timeline. An example for a road map is shown here. It is broken up by four quarters. On the quick win side, we are delivering a new use case every quarter. These are simple use cases, tactical improvements or multi quarter objectives.
>
> **[3:12](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/creating-a-gen-ai-roadmap?u=76281980&t=192)** For example, we do a POC for sales analytics in one quarter. Develop it in the next and deploy it in the third. Strategic initiatives take more time and resources so it spreads across four quarters. Having such a plan helps get executive buy in, plan projects, and execute on them.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (4), [Content Creation](../../Skills/Software%20Development/Content%20Creation.md) (1), [Copilot](../../Skills/Cloud%20Computing/Microsoft%20Copilot.md) (1), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1)
> **Cross-References:** previous video (1), in the next (1)
> **Env Vars:** poc (1)
> **Analogies:** for example (1)

#### [Building proof-of-concepts for GenAI](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/building-proof-of-concepts-for-gen-ai?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/building-proof-of-concepts-for-gen-ai?u=76281980&t=0)** A proof of concept, or POC for short, is a miniature product that is built to demonstrate the viability of a potential full fledged product or solution. It is an important tool that is used where uncertainties and risks exist for building a product. Why build POCs for [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md)? First, it allows us to experiment with new technologies to understand how they work and what their capabilities and shortcomings are. Marketing material from vendors usually oversell a technology, so doing a POC helps us understand where that technology stands. It helps validate assumptions we have made about the use case, its applications, users, and potential market. Seeing a working model helps everyone to get on the same page on the viability of the product. POCs help discover potential challenges in using a technology. This can be latency, cost or usability of the product. It can identify use cases that need to be paused or abandoned until better options are available. Users can use a POC and provide real feedback about the use of the technology or application. This helps understand user expectations, user behavior, and technology shortcomings.
>
> **[1:35](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/building-proof-of-concepts-for-gen-ai?u=76281980&t=95)** Doing a POC helps the team gain experience with the technology. This then helps the team to create better estimates on cost and time for project execution. How do we execute a POC? First select candidate use cases that require a POC. These are usually use cases that have potentially high value, but carry uncertainties on how they will develop. Set clear goals for the POC. This includes what needs to be validated and achieved. Assemble a tiger team for executing the POC. This team should be small and should move fast in executing the POC. Analysis paralysis should be avoided. Instead, the focus should be to execute and fail fast. Timebox the POC. This is irrespective of whether a successful POC is built or not built. This helps us understand if the use case has roadblocks that need to be mitigated. Review the progress of the POC periodically and ensure that the team stays on track for the goal. At the end of the POC, make go/no-go decisions for the use case. The goal for the POC is not to build a successful use case, but to understand if a successful use case can be built in the future.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1)
> **Env Vars:** poc (14)
> **Definitions:** is a  (1), is an  (1)
> **CLI Commands:** make (1)

#### [Course use case: GenAI-powered email helpdesk](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-gen-ai-powered-email-helpdesk?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-gen-ai-powered-email-helpdesk?u=76281980&t=0)** Before we proceed further in the course, let's quickly review the example use case for this course. This use case will be used as an example or a reference to illustrate the learnings in this course. As we discuss several best practices, we will apply them as required in this use case. The course use case we will discuss is a [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) powered email helpdesk. Let's discuss some background now. We have a company called Red30 Tech that sells several [Electronics](../../Skills/Software%20Development/Electronics.md) [products](../../Skills/Software%20Development/Microsoft%20Products.md) like laptops, TVs, and smartphones. When customers experience technical issues with the product, they are given a [Technical Support](../../Skills/Network%20and%20System%20Administration/Technical%20Support.md) email ID to report their issues. The customers send information about their product and the type of problem they are facing. Red30 Tech maintains a knowledge base for their products that is used for troubleshooting reference. This includes product user manuals, troubleshooting guides, and frequently asked questions. These documents are available for all the products in their catalog. An email sent by the customer is handled by tech support agents. These human agents, read the emails, look up the problem in the documentation, and then respond to the emails as required. Red30 Tech wants to reduce the email handling load for the
>
> **[1:37](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-gen-ai-powered-email-helpdesk?u=76281980&t=97)** tech support agents, so they want to build a solution for it. They want to build a GenAI powered email helpdesk that can automatically answer questions from the users without requiring live tech agent support. For this, they want to build a [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md)-enabled knowledge base where they want to ingest all their available documentation. Then they want to use retrieval, augmented generation, or RAG for short, to answer these emails. In this process, they will first use the email content from the user as a query and extract related documentation from the knowledge base. Then, they will use a large language model to synthesize the extracted product content and send a customized response to the email. As we walk through the videos in this course, we will build out this use case.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (3), [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2), [Electronics](../../Skills/Software%20Development/Electronics.md) (1), [Technical Support](../../Skills/Network%20and%20System%20Administration/Technical%20Support.md) (1), [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1)
> **Env Vars:** rag (1)
> **Documentation:** the documentation (1)
> **Definitions:** is a  (1)


### 3. Choosing GenAI Models

[↑ Back to Table of Contents](#table-of-contents)

#### [The GenAI model landscape](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-model-landscape?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-model-landscape?u=76281980&t=0)** Having created a [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) roadmap for the enterprise, let's now get into implementing a specific use case. The first task in implementing a use case is evaluating, [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) and selecting a GenAI model. We will discuss the model selection process in this chapter. Let's begin with exploring the GenAI model landscape. How does the GenAI model landscape look today? There is an explosion of transformer architecture based models in the GenAI space. Several individuals, academic and commercial organizations are creating these models. These models support different modalities. Text-based models are the most popular. There are also image-based, video-based and multimodal implementations that are available today. These models are huge, running into gigabytes in size. They are trained on very large training data sets, like the entire Wikipedia or public websites. Language models have an understanding of the construct and meaning in a given language. Several languages are supported. They also serve as knowledge stores and are able to answer questions on a wide variety of topics. Performance measures for these models are constantly published and updated.
>
> **[1:31](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-model-landscape?u=76281980&t=91)** The leaderboards for GenAI models are changing rapidly, making it hard to select a top model. How are these models available for use? They are usually called foundation models, and they are available as general purpose models that can be used for any use case. Open source models are dominating the scene, with several available. These models have open weights, data sets and [Algorithms](../../Skills/Software%20Development/Algorithms.md). Anyone can take these and customize as needed. These models are distributed through public repositories like [Huggingface](../../Glossary/Service/Hugging%20Face.md) and [GitHub](../../Skills/Software%20Development/GitHub.md). They are also available as hosted models on cloud platforms like AWS, GCP and [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md). Popular open-source models available include the [LLaMA](../../Skills/Artificial%20Intelligence%20(AI)/LLaMA.md) family of models, BERT, Falcon and Mistral 7B. Then, there are also closed source models that are available from multiple vendors. The weights, data sets used and the algorithms used are not exposed to the public. These models are typically served by the owners as an API service. They may also be available for enterprise deployments. AWS, GCP, and Azure all host closed-source modules on their platforms and make them available as a service. Some popular closed-source model providers include OpenAI's [GPT-4](../../Skills/Artificial%20Intelligence%20(AI)/GPT-4.md),
>
> **[3:06](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-model-landscape?u=76281980&t=186)** Claude 3, Mistral Large, and [Google Gemini](../../Skills/Software%20Development/Google%20Gemini.md). Then comes domain-specific models. These are models that are trained or fine-tuned for a specific domain like finance, healthcare, and legal. Domain-specific models use domain-specific embeddings. These embeddings capture domain-specific meaning and relationships. When used with domain-specific data, they are able to understand domain information better than foundation models. Domain-specific models may provide better accuracy when used for use cases that are specific to the domain. They are usually smaller models than foundation models and may provide better efficiency. Unfortunately, these types of models are not available for all types of domains and for all types of tasks, but this list is expected to grow over time. Examples of domain specific models include BloombergGPT, Med-PaLM 2 and FinGPT.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (6), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (2), [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (2), [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) (1), [Huggingface](../../Glossary/Service/Hugging%20Face.md) (1)
> **Env Vars:** aws (2), gcp (2), bert (1), api (1), gpt (1)
> **CLI Commands:** aws (2), make (1)
> **Tools:** github (1)
> **Definitions:** is an  (1)

#### [Selection criteria for GenAI models](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/selection-criteria-for-gen-ai-models?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/selection-criteria-for-gen-ai-models?u=76281980&t=0)** Given the wide list of choices for models available in the [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) landscape, how do we select a model? We need to first decide on the list of criteria specific to the use case. What are the key criteria using which models should be evaluated? The first one is straightforward. It is the modality of the model. The modality should match the use case. For example, for a chat assistant, a text based model will suffice. But for a medical diagnostics use case, a multimodal model would be needed. Then comes the cost of the model. Here we need to consider several factors, including training cost, serving cost and any licence fee to be paid. When using model as a service, we need to also consider the token usage rates set by the provider. Performance of the model specific to the use case is a key consideration. Here we look at how accurate the model performs for the given use case. We also would check for faithfulness in the case of RAG use cases. Hallucinations may impact the accuracy of results. Latency may be important for some [Real-Time](../../Skills/Database%20Management/Real-Time.md) use cases. Next the features supported by the model become important if they are needed for the use case. Fine-tuning capabilities. Function calling within the model. Multi-model support and deployment options need to be considered
>
> **[1:36](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/selection-criteria-for-gen-ai-models?u=76281980&t=96)** based on the use case. Then comes trust and safety of the model. A model may have several vulnerabilities that may impact the performance and safety of the use case. We need to evaluate models for their ability to protect sensitive data. The model itself should be safe from hackers if served on a cloud platform. It should produce non-toxic and fair outputs. Finally comes other capabilities that may be needed for a use case. This includes the ability to batch multiple requests, suitability for the specific business domain, size of the model, and how they provide a plans to improve the model over time. Models need to be evaluated the same way use cases were evaluated with a subset of domain-specific criteria and associated weights for them.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Real-Time](../../Skills/Database%20Management/Real-Time.md) (1)
> **Env Vars:** rag (1)
> **Analogies:** for example (1)

#### [Build vs. buy for GenAI](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/build-vs-buy-for-gen-ai?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/build-vs-buy-for-gen-ai?u=76281980&t=0)** [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) models can either be built ground up, bought from a third-party vendor, or used from open source. When it comes to machine learning models in general and GenAI models in particular, a key decision to be made is whether to build the model in-house or buy the model from a third-party. Should we build or buy? Buying includes using open-source models. Data scientists are excited about building these models in-house, but is it really practical? Let's look at the kind of resources that are needed to build GenAI models. We need a huge corpus of training data. This data is not just about patterns specific to our use case. It's also needed for the model to learn the underlying language in case of text or visual objects for images. This training needs scalable compute and storage infrastructure. Typical foundation model training needs hundreds of GPUs. Deep machine learning skill sets are also needed to effectively build these models from scratch. Building such models takes several months of committed resources and budget. Would an enterprise be willing to invest these kind of resources, especially when alternatives are available for purchase? My recommendation for this decision is, unless you have a specialized use case where existing models don't fit, go with pre-trained out-of-the-box models either from an
>
> **[1:38](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/build-vs-buy-for-gen-ai?u=76281980&t=98)** open-source or third-party. Here is how we can approach the decision. Choose out-of-the-box pre-trained GenAI models that are suitable for the use case in hand. There are both open source and commercial options available. Analyze and compare the available options. Explore domain or task specific models that are available and see if they can perform better for the use case. Whichever option we choose, it is essential to evaluate models for the given use case. We will explore evaluations later in the course. If evaluation results prove insufficient, then fine-tuning is a great option. Fine-tuned the models with use case specific data sets to see if there is an improvement in performance. We will discuss fine-tuning in the next chapter.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (4)
> **Cross-References:** later in (1), in the next (1)
> **Definitions:** is a  (1), is an  (1)

#### [GenAI model deployment considerations](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-model-deployment-considerations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-model-deployment-considerations?u=76281980&t=0)** Another key decision to be made with [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) models is how we would deploy and use them with our GenAI applications. There are two options available, each with their advantages and shortcomings. Let's discuss these options. The first option is deploying models within the enterprise. These deployments may either be in-house deployments where they are deployed in enterprise-managed data centers. They can also be deployed in enterprise Virtual [Private Clouds](../../Skills/Cloud%20Computing/Private%20Clouds.md) or VPCs provided by AWS, [Google](../../Glossary/Service/Google.md) or [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md). In any case, these deployments are exclusive for the enterprise. Both open source and commercial models can be deployed in this mode. Cloud platforms provide options of deploying open source models on their VPC infrastructure. In this case, the enterprise fully manages the model infrastructure and access. The deployment is under enterprise control. Examples of such deployment includes deploying a [LLaMA](../../Skills/Artificial%20Intelligence%20(AI)/LLaMA.md) 3 model on SageMaker in Amazon. The second option is using a model as a service. In this case, the provider serves the model through a cloud API. This service is usually shared by multiple enterprises, with the provider guaranteeing safety and security of data. The service provider manages the infrastructure and access
>
> **[1:37](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-model-deployment-considerations?u=76281980&t=97)** for this service. The enterprise is merely a client using the API and paying for API use. How do these two options compare with each other? Let's compare them based on a list of criteria. First, we start with data control. We use data for training, [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md), and while sending prompts. This can contain confidential or private data. In the case of enterprise deployments, the data stays within enterprise-controlled boundaries without any exposure to third parties. On the other hand, in model as a service, it is stored and processed along with data from other enterprises. There is a risk of exposure as this data can be used to train models. Model lineage control is about whether the enterprise can control model training and upgrades. In enterprise deployments, the control fully rests with the enterprise, while a model service provider can upgrade models without notice. There is a possibility of unexpected behavior with new versions of models. In enterprise deployment, the enterprise has full control on the model. It can only be made visible to allow application clients. A cloud-based model is susceptible to more hacks. Enterprise deployments have full flexibility for model fine tuning. A variety of techniques can be used. In the Model as a [Service Deployment](../../Skills/Software%20Development/Service%20Deployment.md), fine-tuning is limited to the options provided by the
>
> **[3:13](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-model-deployment-considerations?u=76281980&t=193)** service provider. Each organization has a set of policies that need to be enforced for GenAI applications. An enterprise can control how and when they are imposed in the case of an enterprise deployment. In cloud deployments, there may be only limited options for such policies. Operational costs is the only criterion where Model as a Service scores higher than enterprise deployments. Operational costs for GenAI are significant, and enterprises would hesitate to incur huge upfront costs for setting up enterprise deployments. In Model as a Service, the enterprise only pays as it uses, so costs are more controlled. Noisy neighbours or other enterprises sharing the same application resources and hence possibly choking them, leading to degraded service. In enterprise deployments, the enterprise has full control on who uses the resources and when. This is a key decision to make for GenAI. In general, if an enterprise is starting to explore GenAI, tt is recommended to start off with Model as a Service and then venture into enterprise deployments when there are significant workloads to justify the cost.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (6), [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) (2), [Private Clouds](../../Skills/Cloud%20Computing/Private%20Clouds.md) (1), [Google](../../Glossary/Service/Google.md) (1), [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (1)
> **Env Vars:** api (3), aws (1), vpc (1)
> **Definitions:** is a  (3)
> **CLI Commands:** aws (1), make (1)
> **Best Practices:** recommended (1)

#### [Impact of training data in GenAI](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/impact-of-training-data-in-gen-ai?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/impact-of-training-data-in-gen-ai?u=76281980&t=0)** When exploring [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) models, it is important to understand what data they are trained on. Let's discuss why data used for training these models is important. Training data is the source of everything that the model does. It teaches linguistics, image [Forms](../../Skills/Web%20Development/Forms.md), and knowledge to the model. The quality of data determines the capabilities of the model. A model trained on a good set of training data for health care will perform well for health care use cases. If the data set does not contain quality health care data, then the model will perform poorly. Typically, most foundation models are trained on public datasets like Wikipedia, public websites, and chat transcripts. This information influences model behavior. This can create potential trust issues like bias, toxicity, and hallucinations when using the model. Such behavior will sneak in through training data. Also, the training data may contain competitive information or detrimental information for the enterprise. This can make its way through the responses provided by the model. Here are some key recommendations for training data. When exploring a model, see if training [Data Lineage](../../Skills/Data%20Science/Data%20Lineage.md) is published for the model. Most open-source models and some third-party vendors publish information about the data sets used. Once training data
>
> **[1:37](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/impact-of-training-data-in-gen-ai?u=76281980&t=97)** sets are known, evaluate if this training data is appropriate for the enterprise use case in hand. If the training data set is not found suitable, and if the model performs poorly in evaluations, consider [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) the model for the use case. In addition to evaluating models for accuracy, evaluate for possible bias, toxicity, and hallucinations. In the next chapter, let's dive deeper into evaluations and fine-tuning.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Forms](../../Skills/Web%20Development/Forms.md) (1), [Data Lineage](../../Skills/Data%20Science/Data%20Lineage.md) (1), [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) (1)
> **CLI Commands:** make (1)
> **Cross-References:** in the next (1)


### 4. Evaluation and Fine-Tuning for GenAI

[↑ Back to Table of Contents](#table-of-contents)

#### [Evaluating GenAI models](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/evaluating-gen-ai-models?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/evaluating-gen-ai-models?u=76281980&t=0)** We have been discussing, evaluating and fine-tuning models during the model selection discussions in the last chapter. Let's dive deeper into these areas in this chapter. Let's start with model evaluation. [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) models are already trained and tested extensively by the creators of the model. So why should we do evaluation? To begin with, each task or use case is unique. An enterprise requires the model to perform accurately for the specific use case it is intended to be used for. How are pre-trained models built? First, they are trained on specific data sets. Each model is pretrained on an extensive data set that is curated by the model creators. This may include websites, Wikipedia, chat messages, and any other data that the creators have access to. These data sets may not be appropriate for the specific use case the enterprise is looking to use it for. The creators also test the model on a specific set of tasks. These tasks may be different than what the enterprise is focused on. The performance of a given model, hence, varies based on the task or use case depending upon the data it's trained on. If the training data extensively covers the use case, the model is going to perform really well. If not, it will not be up to the mark.
>
> **[1:36](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/evaluating-gen-ai-models?u=76281980&t=96)** So how do we make sure that a given GenAI model is the right fit for our use case? We do an evaluation. How do we do evaluation? Let's briefly look at the process. The first recommendation is to build a repeatable evaluation pipeline. This is because we may need to evaluate multiple models. Also, even though we will pick a model initially, we may need to re-evaluate when new or improved models are released. This evaluation is an ongoing process. Using out-of-the-box evaluation tools helps us to quickly do evaluations without spending extensive time in building an evaluation pipeline. Before we begin evaluation, we need to create an evaluation dataset. We will discuss some best practices for creating this dataset in a later video. We then need to decide on the metrics that we need to use for evaluation. There are several metrics available and we will discuss these in a later video. We then run evaluations of the models we have shortlisted. We use the evaluation dataset to provide prompts and receive responses. Then we compute the metrics chosen. The results are captured and locked manually or using model experiment tracking systems. We can try changing some hyperparameters for the model,
>
> **[3:10](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/evaluating-gen-ai-models?u=76281980&t=190)** like temperature, and then repeat the tests. We today see a number of benchmark results being published comparing model performances. Should we use them or do our own benchmarks? There are several task-specific benchmark results available that compare model performance for specific tasks and domains. These are community provided benchmarks where independent contributors test and publish the metrics. There are also benchmarks published by the providers of the models themselves. The recommendation is to explore these benchmarks to see if we can use this data to make model selection decisions before trying to build a custom evaluation pipeline. This saves time and effort. However, we need to make sure of the following. The tasks that the evaluations were executed for should be a similar task as the use case the enterprise is looking for. The datasets used should again be similar to what will be used in the use case. Trustworthiness of the sources is a major concern. It is possible for these benchmarks to be biased towards specific models or providers. It is also important to look at feedback from the community about the relevance of these benchmarks.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2)
> **CLI Commands:** make (3)
> **Definitions:** is an  (1), is a  (1)
> **Cross-References:** in the last (1)
> **Analogies:** similar to (1)

#### [Fine-tuning GenAI models](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/fine-tuning-gen-ai-models?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/fine-tuning-gen-ai-models?u=76281980&t=0)** Fine-tuning is a great option to improve model performance for a specific use case. During evaluations, if no pretrained model performs to expectations for a specific use case, then fine-tuning can be used to improve model performance for this use case. Let's discuss available [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) options and processes. There are several fine tuning techniques available when it comes to [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) models. The provider of the model usually exposes one or more of them. First, there is the option of limited fine tuning, where only the last few layers of the transformer model are fine-tuned for the specific use case. This leaves the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of the parameters intact. It can be done with small datasets with low cost. Then, there is the full fine-tuning option that can be used to update all parameters in the model. This may require a larger training dataset, and significant testing to make sure that the model has not lost its original capabilities during the fine-tuning process. Transfer learning is the process of training a smaller model based on a larger model. This results in a smaller model with less inference cost, but transfer learning process may require resources and time. [Reinforcement Learning](../../Skills/Artificial%20Intelligence%20(AI)/Reinforcement%20Learning.md) with human feedback is another technique that can continuously fine-tune a model with human feedback.
>
> **[1:36](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/fine-tuning-gen-ai-models?u=76281980&t=96)** It is an involved process but can result in highly accurate models. What does the fine-tuning process look like? First, we need to pick a pretrained model to fine-tune. This could be a model which is suited for the use case for other reasons like cost, but needs accuracy improvements. We then need a task-specific fine-tuning dataset. It's important to capture a wide variety of scenarios in this dataset based on the use case. This dataset can overlap with the evaluation dataset. Similar to evaluation, we need to decide on what metrics will be used to track the performance improvements of the model during fine-tuning. Fine-tuning may require additional compute resources based on the source of the model. This needs to be provisioned. We then run the fine-tuning process. This may involve writing code or simply using the fine-tuning user interfaces provided by the model. After fine-tuning is done, the performance of the model needs to be tested with test datasets. We capture and store results, possibly using an ML experiment tracking platform based on the results seen. We can iterate over the fine-tuning process by tuning parameters or changing fine-tuning data. This could continue until favorable results are obtained or the performance plateaus out.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) (3), [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1), [Reinforcement Learning](../../Skills/Artificial%20Intelligence%20(AI)/Reinforcement%20Learning.md) (1)
> **Definitions:** is a  (1), is an  (1)
> **CLI Commands:** make (1)
> **Analogies:** similar to (1)

#### [Building datasets for evaluation and fine-tuning](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/building-datasets-for-evaluation-and-fine-tuning?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/building-datasets-for-evaluation-and-fine-tuning?u=76281980&t=0)** What are the considerations in creating an effective data set for the purposes of evaluation or fine-tuning? When it comes to evaluating or fine-tuning models. The data set used actually represents the requirements for the use case. Similar to how a requirements document for software engineering captures all the variations in inputs and outputs, as well as exception conditions, the data set used for evaluation or [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) also need to capture similar samples. Let's discuss some best practices for building such data sets. We begin with use case coverage, which is all the possible conditions and scenarios this use case will encounter. A typical data set would contain a list of prompts and the expected responses to these prompts. Responses provided by the model will be compared against the responses in the data set using similarity [Algorithms](../../Skills/Software%20Development/Algorithms.md). First, the data set should capture all the expected inputs and conditions based on the type of use case. This could include different types of prompts, different user scenarios, and expected output formats. Errors and exception conditions should also be captured in these prompts to ensure that the model behaves correctly in those scenarios. Toxicity, bias, and hallucination are common considerations when building [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) applications. The data set should also contain few samples of these types to test
>
> **[1:38](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/building-datasets-for-evaluation-and-fine-tuning?u=76281980&t=98)** on how the model behaves in such scenarios. An enterprise might also have other compliance requirements like tone of answers. The data set should cover these requirements also. Data sets are living artifacts that would need to be managed, enriched and used over time. How do we manage this? Data sets will undergo continuous evolution as new scenarios are discovered based on usage and added to these data sets. This requires an approach similar to how software code is managed. Data [Version Control](../../Skills/Web%20Development/Version%20Control.md) tools like DVC need to be used to track data versions. This will again go through a life cycle similar to code, including branching and pull requests. When a model is tested against a data set, the result should be tagged against the specific version of the data set it is tested on. This provides lineage of the results over time. Data sets need to be governed. Access controls, review processes and data protection schemes need to be in place to control the creation and usage of data sets.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) (1), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1), [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Version Control](../../Skills/Web%20Development/Version%20Control.md) (1)
> **Analogies:** similar to (3)
> **Env Vars:** dvc (1)

#### [Metrics for GenAI](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/metrics-for-gen-ai?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/metrics-for-gen-ai?u=76281980&t=0)** When we do evaluations, fine-tuning, or use models for inference, we need to measure the performance of these models using metrics. What metrics do we use in the case of [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) models? Let's look at some popular metrics for GenAI models. This is not an exhaustive list. The first list shows general metrics used in machine learning. These are popular metrics in use for a long time, even before [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) technologies were invented. These include precision, recall and F1. We would also additionally measure the latency of the model and cost of training and inference. When it comes to text use cases. There are special types of metrics. Similarity between two pieces of text is measured using distance [Algorithms](../../Skills/Software%20Development/Algorithms.md) like L2 or cosine. Relevance and coherence are two other metrics that are popular. BLEU and ROUGE are also popular in text use cases like translation and summarization. Then, for image use cases, there are special types of metrics like inception score, Fréchet inception distance and structured similarity index metrics. While we do not discuss details of this metrics, I highly recommend that learners should study these metrics using other resources. How do we decide and use these metrics for evaluation, fine-tuning and inference? To begin with, the use case determines the type of metrics
>
> **[1:36](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/metrics-for-gen-ai?u=76281980&t=96)** that need to be used. It first depends upon the modality of the use case, whether it is text, image, or multimodal. Then it depends upon the type of use case, whether it is classification, content generation, summarization, question answering or translation. When selecting metrics, do some research on applicable metrics for the use case. Refer to other published benchmarks for similar use cases to see what metrics were used and how. We talked about evaluation pipelines in the previous video. These pipelines need to be instrumented with metrics computation capabilities. Several open source libraries are available to help with metrics computation. The formula used for metrics computation should be consistent. There are several variants of each metric available, so care should be taken to ensure consistency of use. For each evaluation or fine-tuning exercise, a target goal should be set for each metric. Then, during the evaluation or fine-tuning process, the measured metric value should be compared against the target to ensure that the goal is achieved. Log metrics as part of an experiment tracking system and track them over time to see how they compare when models or the datasets change.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1)
> **Env Vars:** bleu (1), rouge (1)
> **Cross-References:** we talked about (1), previous video (1)

#### [Course use case: Evaluation and model selection](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-evaluation-and-model-selection?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-evaluation-and-model-selection?u=76281980&t=0)** Having discussed model selection and evaluation in this and the previous chapter, let's apply our learnings to our course use case. As discussed earlier, we want to build an email helpdesk that can respond to customer emails using a retrieval augmented generation approach. Let's first build an evaluation pipeline for evaluating different [large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) or LLMs. We will start with the evaluation dataset. The evaluation dataset will have a product knowledge base that is a catalog of all the [products](../../Skills/Software%20Development/Microsoft%20Products.md) and associated documentation. We will then need a prompt dataset that has samples of the emails and responses. These emails cover various scenarios and types that can be expected from customers. The expected responses are also in the dataset. In the evaluation pipeline, we first need to create a product knowledge base index using the process of document extraction, chunking, and embedding for RAG. We want to evaluate three LLMs as part of our evaluation. This can be a popular LLM like [LLaMA](../../Skills/Artificial%20Intelligence%20(AI)/LLaMA.md)-2, OpenAI or [Google Gemini](../../Skills/Software%20Development/Google%20Gemini.md). Then a Retrieve and Generate module is needed. This module will iterate over the prompt dataset. For each email request,
>
> **[1:34](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-evaluation-and-model-selection?u=76281980&t=94)** it will do [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) to the product KB and retrieve relevant documents to the request. Then a prompt is created with the retrieved documents and sent to all the three LLMs. The responses are received and performance is measured. The results are then logged into a results database. For each request, it captures the three responses. To keep things simple, we only compute the similarity scores between the responses and the request. We can also compute other metrics like relevance or BLUE. This is only an illustration, a real use case will have more metrics captured. Once we have the evaluation done, we proceed to compare the LLMs and select the best one for the use case. This table provides an illustration of how comparison would be done. This is not real data. We first have the evaluation score obtained from the evaluation process. We add cost as a criteria. We want to deploy this solution in an enterprise VPC as per organizational guidelines. We want the option to fine-tune the model if needed in the future. Then we also look at how the model performs with respect to fairness. We have information about all the criteria, but are not able to test fairness. In comparison, while LLM-1 scores highest in the evaluation, it does not do well against other criteria.
>
> **[3:12](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-evaluation-and-model-selection?u=76281980&t=192)** We will select LLM-2 for our use case. Again, this is an illustration on how evaluation is done, not a real evaluation.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1), [LLaMA](../../Skills/Artificial%20Intelligence%20(AI)/LLaMA.md) (1), [Google Gemini](../../Skills/Software%20Development/Google%20Gemini.md) (1), [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1)
> **Env Vars:** llm (3), rag (1), blue (1), vpc (1)
> **Cross-References:** previous chapter (1)
> **UI Navigation:** select the (1)
> **Definitions:** is an  (1)


### 5. Design Considerations for GenAI Applications

[↑ Back to Table of Contents](#table-of-contents)

#### [A typical GenAI app](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/a-typical-gen-ai-app?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/a-typical-gen-ai-app?u=76281980&t=0)** Having discussed about choosing a generative model for our use case, let's now discuss other elements needed for a complete solution. We will now focus on other elements of [Application Development](../../Skills/Software%20Development/Application%20Development.md) for [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) in this chapter. What does a typical GenAI application look like? In enterprise,? GenAI applications are not standalone applications that merely send a prompt to a model and return the answer. GenAI applications are part of overall enterprise workflows that provide business value. With that in mind, let's look at key building blocks for a GenAI application in the enterprise. The input to the GenAI app will usually come directly from the user through a chat interface. It may also come from other upstream applications through an API call. The input received from the client will go through a set of pre-processing. This may involve validations, filtering, formatting, and data enrichment. This is then provided to a GenAI module. This will create a prompt based on the input received. The prompt is then sent to a GenAI model that we have selected before, and the response is received back. The response may go through some post-processing including validations, reformatting, and data enrichment. The final response is then sent back to the user or the client application who initiated the request.
>
> **[1:36](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/a-typical-gen-ai-app?u=76281980&t=96)** There is also a monitoring module that will collect data from this application and compute metrics. The complexity of these applications vary based on the use case, but these are in general the building blocks that need to be designed.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (8)
> **Env Vars:** api (1)

#### [Batch generation with GenAI models](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/batch-generation-with-gen-ai-models?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/batch-generation-with-gen-ai-models?u=76281980&t=0)** Batch generation is an important option to consider while designing [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) applications. While we visualize a [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) app being a chat interface that immediately responds to user prompts, there are several use cases that could benefit from a batch-mode approach. In a batch approach, instead of sending one prompt in a single request to a GenAI model, we send multiple prompts, say 5 or 10 prompts at the same time in a single request, and receive the responses at once. Most GenAI models support a batch interface to receive and process multiple prompts at the same time. To begin with, it provides better throughput as multiple prompts can be processed with the same latency as a single prompt. It provides better resource utilization, especially if we are using GPUs for inference. GPUs are really good at optimally processing batches of inputs. This also reduces the overall cost of the GenAI application. With batches, it can scale better because we would use an asynchronous mode of inference while queuing the requests. We can process a larger number of requests with the same resources provided. Let us look at how a batch generative AI application architecture will look like.
>
> **[1:33](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/batch-generation-with-gen-ai-models?u=76281980&t=93)** This is useful when we don't need to immediately process a request, but can wait until the batch builds up. Examples include asynchronous workflows like computing summaries after a chat is over, responding to emails, analyzing log messages, etc. . Here too, there is a user or client app that triggers a single request. In batch mode, usually this is done through a client application rather than a user. The requests are received and stored and queued in a persistent data store, like an RDBMS table or a queue. A set of [Batch Processing](../../Skills/Data%20Science/Batch%20Processing.md) tasks can then periodically query the raw input store to retrieve batches of input prompts. This can be done through a scalable data processor like [Apache Spark](../../Skills/Data%20Science/Apache%20Spark.md). Then the batch of prompts are sent to a batch generative service. This service will send the batch to the GenAI model and receive a set of responses. Then, these results will go through post-processing as a batch. The outputs are saved in a persistent data store, like a queue or a database. The client app will then poll the store periodically to retrieve the responses that have been completed, and proceed with downstream tasks. When designing a GenAI application, it's important to consider if batch processing is suitable for it, as it provides scale and cost savings.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (6), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2), [Batch Processing](../../Skills/Data%20Science/Batch%20Processing.md) (2), [Apache Spark](../../Skills/Data%20Science/Apache%20Spark.md) (1)
> **Definitions:** is an  (1), is a  (1)
> **CLI Commands:** apache (1)
> **Env Vars:** rdbms (1)

#### [User and API interfaces](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/user-and-api-interfaces?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/user-and-api-interfaces?u=76281980&t=0)** [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) applications have some unique considerations when it comes to designing user and API interfaces. Let's discuss some key best practices for user and API interfaces in this video. The first consideration is validation of inputs. The inputs to a GenAI application is [Unstructured Data](../../Skills/Software%20Development/Unstructured%20Data.md), whether it's text, images or video. The inputs could be user prompts, context, samples for few-shot learning, tables, images or video. These inputs may not comply with enterprise policies on what kinds of queries and inputs are allowed. There can be disallowed use cases, like asking questions about personal topics like cooking, toxic content from users, and potential prompt injection attacks. There is also the consideration of cost, as long prompts would typically increase the token count and hence increase cost. It is recommended to validate these inputs to ensure that they adhere to organizational policies and guidelines. Validation of structured inputs is easier, since we can control inputs through radio buttons and drop-down lists, but validation of text and image inputs are much harder. The next consideration is how we can manage and control outputs
>
> **[1:35](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/user-and-api-interfaces?u=76281980&t=95)** from GenAI that are returned to the users or API clients. Here we need to control output sizes based on the use case. This is again because of cost implications. The number of [Tokens](../../Skills/Web%20Development/Tokens.md) or content in the output again influences the cost of that request. This can be a significant impact on the overall cost of the system. Enterprises have access controls on their data. Data could be classified as public, confidential and restricted. Each user may have access to different sets of data based on their privileges. When using enterprise data in RAG contexts, or when using them to build models for enterprises, ensuring that users see results only from data that they have access to is an important consideration. Then comes compliance protections, which is to ensure safety and trust for the application. We need to think about protecting the outputs from any kinds of bias, from revealing personal information and hallucinations by the GenAI model. Finally, there is the aspect of collecting feedback from the user on the performance of the application and analyzing them for future improvements. This includes collecting data and computing metrics like accuracy, bias, toxicity and hallucination. A third aspect of the user interface is user history
>
> **[3:11](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/user-and-api-interfaces?u=76281980&t=191)** and memory. This is especially important in conversational interfaces, where we can use user context to improve the responses from GenAI models. Here, we can use prior prompts, responses, and user preferences to provide conversational context to the model. This allows users to ask follow-up questions without providing the entire context. This helps improve [user experience](../../Skills/Web%20Development/User%20Experience%20(UX).md) as it provides a real-agent experience through the conversation. However, managing this memory and using it in prompts also increases the cost of the application. When creating such applications, it is essential to establish a balance between the cost of the application and the user experience. We can limit the amount of history and context used based on the user, session or just the count of the past prompts. We can also look at intelligent context use, so we only use past history and context only as applicable. This requires more advanced tooling, but provides a better balance of cost and experience.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (5), [User experience](../../Skills/Web%20Development/User%20Experience%20(UX).md) (2), [Unstructured Data](../../Skills/Software%20Development/Unstructured%20Data.md) (1), [Tokens](../../Skills/Web%20Development/Tokens.md) (1)
> **Env Vars:** api (3), rag (1)
> **Definitions:** is an  (1)
> **Best Practices:** recommended (1)

#### [Prompt engineering](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/prompt-engineering?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/prompt-engineering?u=76281980&t=0)** [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md) is a key component of any [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) application performance. Let's discuss some considerations for creating good prompts. What is prompt engineering? Prompts are the inputs to GenAI models. The quality of outputs from these models is significantly influenced by the quality of prompts that are provided to them. Prompt engineering is the process of creating prompts that maximizes the effectiveness of the responses provided by GenAI models. What is considered an effective prompt? First, the prompt should be well stated with clear and specific goals and objectives. It should be well-formed sentences and not phrases or incomplete quotes. When possible, they should contain context based on which the model can answer questions. It can include sample inputs and outputs to tell the model about what the client is looking for. It should specify the form of the output like text or [JSON](../../Skills/Web%20Development/JSON.md) and the size of the output. A good prompt would also help mitigate bias and toxicity in the responses. Here are some considerations for building effective prompts. In use cases where the end users entered the prompt into the system, it's important to train users on writing effective prompts. This is important when users are not technical. When system prompts are used, especially in the case of RAG, they should provide the required context and also help mitigate
>
> **[1:38](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/prompt-engineering?u=76281980&t=98)** risks like bias and hallucinations. As we saw in the GenAI application, the pre-processing steps may impact the effectiveness of the prompts, so it's important to analyze and understand the impact of such steps. Prompt engineering requires continuous experimentation and [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md). This helps increase the quality of outputs while trying to reduce costs with a minimal number of [Tokens](../../Skills/Web%20Development/Tokens.md).

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md) (4), [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (4), [JSON](../../Skills/Web%20Development/JSON.md) (1), [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) (1), [Tokens](../../Skills/Web%20Development/Tokens.md) (1)
> **Env Vars:** json (1), rag (1)
> **Cross-References:** as we saw (1)
> **Definitions:** is a  (1)

#### [Data collection and monitoring](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/data-collection-monitoring?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/data-collection-monitoring?u=76281980&t=0)** Let's now discuss a key component of a [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) application, namely [Data Collection](../../Skills/Data%20Science/Data%20Collection.md) and monitoring. Observability is essential for any production grade application, and that applies to GenAI applications too. It is needed to ensure that my GenAI application is performing to expectations. This also helps to manage costs and compliance to enterprise policies. Let's discuss the key types of data to collect and the metrics to compute in a GenAI system. What data should we collect? We need to collect the prompts provided to the system and the responses from the system. Consideration should be made for protecting user identity and private or confidential data during this logging. We have to measure token and usage count for the GenAI model. They may need to be done at a user or application level. We need to collect user feedback on what they think about the responses and if there are any toxicity, bias, or hallucination in these responses. If we use guardrails to protect against prompt injection, hallucinations, toxic content detection, etc. then these results also need to be collected. We also need to collect system metrics like latency and resource utilization. How do we use these data sets to compute metrics? We will use prompts and responses along with user feedback to
>
> **[1:35](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/data-collection-monitoring?u=76281980&t=95)** compute system accuracy. Hallucination guardrails can also help. Here we use token usage count and cost control guardrail outputs to measure cost. Latency and other metrics can help with computing system response times and other related metrics. User feedback and guardrail outputs are used to measure compliance of the system to enterprise policies.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (5), [Data Collection](../../Skills/Data%20Science/Data%20Collection.md) (1)

#### [Course use case: Architecture](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-architecture?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-architecture?u=76281980&t=0)** Having discussed some best practices around [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) [Application Development](../../Skills/Software%20Development/Application%20Development.md), let's create an architecture for our use case, namely email helpdesk. We may not apply all the learnings in the chapter, but what is applicable to this specific use case. Since it is a RAG use case, we need to first build a RAG index. We will start with the product knowledge base that has data about [products](../../Skills/Software%20Development/Microsoft%20Products.md). This information is then fed to a crawler and indexer that processes the documents, chunks them and indexes them. This information is stored in an index. This is typically a vector data store, but graph-based implementations are also available. The input to this email helpdesk are the emails from customers, so the inference pipeline starts from the email server. An email responder process periodically retrieves new emails from customers. It may do additional validations around the context of emails based on the sender and subject. It could also pull in customer history from other data sources. The contents of the email along with any other information is sent to the retriever. The retriever uses this information to retrieve relevant document chunks from the product index. The retrieved documents are sent to a generator. There are several techniques for retrieval and reranking that may need to be used as part of this process.
>
> **[1:34](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-architecture?u=76281980&t=94)** The generator adds a system prompt to the context and sends it to the large language model. The large language model would then synthesize an emailed response and send it back to the generator. The response makes its way all the way back to the email responder. The email responder will create a reply to the email based on the response and pushes it to the email server. The email server then takes care of sending this email to the customer. We will also have a data pipeline to collect data from the retriever and the generator about retrieval and LLM performance. This is then sent to an analytic system for further analysis and reporting. Here are some key considerations for the architecture. This is suitable for batch generation as there is no live user interface. The email responder can choose emails in batches of five, and then the retriever and the generator can process them in a batch. This has cost savings. Since there is no user interface, feedback on the quality of the response can only be measured by any response back from the customer. The workflow can only decide to answer new email threads with this automated helpdesk, and any response from the customer could then be handled by a live agent. In this use case, the system prompt is controlled by the application, so the generator can control the format and tone of the response, as well as help mitigate
>
> **[3:11](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-architecture?u=76281980&t=191)** any risks. Given that the content of the email is part of the prompt sent to a large language model, there is the risk of toxicity and prompt injection. Using customer data in the context can create [Data Privacy](../../Skills/Data%20Science/Data%20Privacy.md) issues. The LLM can also hallucinate in the response. We will discuss best practices to deal with these risks in the next chapter.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1), [Data Privacy](../../Skills/Data%20Science/Data%20Privacy.md) (1)
> **Env Vars:** rag (2), llm (2)
> **Cross-References:** in the next (1)
> **Definitions:** is a  (1)


### 6. Safety and Trust with GenAI

[↑ Back to Table of Contents](#table-of-contents)

#### [Ethical and legal considerations](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/ethical-and-legal-considerations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/ethical-and-legal-considerations?u=76281980&t=0)** As much as [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) is a transformation technology for enterprises, it also comes with significant ethical and legal challenges. Hence, it's no wonder that GenAI has attracted tremendous attention from governing bodies across the world. Governments of countries, regulatory bodies and ethical guardians are all seriously evaluating this technology and the negative impact it can have on society and businesses. When building a GenAI application in an enterprise, it's critical to evaluate the use case against these considerations to ensure that it can operate without triggering violations. What are the key elements to consider when executing GenAI projects? It begins with the allowed list of GenAI use cases. These are governed by laws, regulations, and organizational policies. For example, tracking and monitoring people without consent is prohibited widely unless called out specifically. In enterprise scenarios, intellectual property considerations play a key role in business decisions, and that applies to GenAI also. If enterprise data, especially confidential data, is used to train a model that is available for use by other enterprises or by open source, what happens to copyrights and royalty in this case?
>
> **[1:36](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/ethical-and-legal-considerations?u=76281980&t=96)** Similarly, if a third-party model is used to generate content, who owns the copyright for that content? Then comes [Personal Data Protection](../../Skills/Data%20Science/Personal%20Data%20Protection.md), whether it is for the employees of the enterprise or its customers. Is such personal data protected from leakage during the use of GenAI? Regulations like GDPR and HIPAA control how personal data should be handled when it comes to AI. As part of a GenAI application, trade secrets may be inadvertently exposed to third-party GenAI models, which, in turn, can leak it to the public domain. This happens with either using this data to fine-tune models or as a part of the context in the prompts. This includes financial information, business plans and any confidential information in the enterprise. What are some of the best practices for enterprises when it comes to loss and [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md)? First, it is essential for an enterprise to have a [Responsible AI](../../Skills/Artificial%20Intelligence%20(AI)/Responsible%20AI.md) framework in place with top-level executive sponsorship. This framework should publish a set of policies and processes that are built upon laws, regulations and fair trade practices that are applicable to the enterprise. This needs to be supplemented with tools and guardrails that protect misuse of GenAI against the said policies. Training needs to be provided for all employees
>
> **[3:11](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/ethical-and-legal-considerations?u=76281980&t=191)** about safe use of GenAI in their day to day work. Also, a framework should be in place to evaluate and manage third-party GenAI providers with whom the enterprise contracts to acquire GenAI [products](../../Skills/Software%20Development/Microsoft%20Products.md) and services. Liability management is also an important area. Legal help should be sought to establish required practices and disclaimers to ensure that GenAI applications are not at the risk of lawsuits in the future.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (14), [Personal Data Protection](../../Skills/Data%20Science/Personal%20Data%20Protection.md) (1), [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1)
> **Env Vars:** gdpr (1), hipaa (1)
> **Definitions:** is a  (1)
> **Analogies:** for example (1)

#### [Protecting against vulnerabilities](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/protecting-against-vulnerabilities?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/protecting-against-vulnerabilities?u=76281980&t=0)** In this video, let's explore the vulnerabilities that [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) applications are exposed to and some best practices to manage them. [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) applications have some unique vulnerabilities that are not seen in general-purpose software applications. Let's review these vulnerabilities and some best practices to protect against them. Let's review the [OWASP](../../Skills/Cybersecurity/OWASP.md) Top 10 vulnerabilities for GenAI. OWASP stands for Open [Web Application Security](../../Skills/Cybersecurity/Web%20Application%20Security.md) Project. This is a non-profit organization that helps developers to build secure applications. They have published a list of top-ten vulnerabilities for LLMs. All these vulnerabilities need to be considered on whether they apply for a given GenAI application and required guardrails need to be enforced to protect against them. First comes prompt injection. Here, the user can provide a malicious prompt that can trick the model to return an unsafe result or expose confidential data. Insecure output can be produced by a model, especially when generating code. The code generated can have vulnerabilities like cross-site scripting. In training data poisoning, malicious samples can be introduced into the training set that is used to train or fine-tune the model, thereby making it to behave in malicious ways. Denial-of-Service attacks can be launched on models,
>
> **[1:36](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/protecting-against-vulnerabilities?u=76281980&t=96)** as they are also served through API calls. This leads to degradation or failure of the client GenAI application. In supply chain vulnerabilities, malicious data can be introduced into the prompt through upstream applications or pre-processing modules, forcing the model to behave in an unsafe manner. Sensitive data exposure happens when the model accidentally reveals its training data or sensitive context data passed to it. Models have the ability to use plugins to execute tasks, but these plugins can themselves be unsafe. Excessive agency involves providing too much power to the model, allowing the model responses to trigger actions without human intervention. This can lead to disastrous results when the model output is compromised. Overreliance deals with an enterprise trusting a model too much that business is dependent on the GenAI model for its success. A model can be also stolen, similar to software code. This may lead to exposing sensitive data used to train the model and can be used for malicious business purposes. How do we protect against these vulnerabilities? It begins with training or fine-tuning data that is used to train or fine-tune the models. First, there has to be lineage control, where an enterprise tracks the origin and history of the dataset.
>
> **[3:10](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/protecting-against-vulnerabilities?u=76281980&t=190)** Foundation models usually use a lot of data from public domain, which may introduce some of these vulnerabilities. Then comes access control to the training data. Sufficient controls should be in place to only allow authorized users and prevent attempts to poison the training dataset. When choosing a model or a plugin, safety assessments need to be made to ensure that the model has sufficient protections against the vulnerabilities discussed. This should be part of the selection criteria for models. In addition, it is recommended to use guardrails during inference to monitor model inputs and responses and prevent malicious attempts. Some popular guardrails include prompt injection detection, PII detection and redaction and [Data Classification](../../Skills/Data%20Science/Data%20Classification.md) detection. Feedback from these guardrails need to be collected and monitored, and alerts need to be issued for violations. It is highly recommended to have human oversight for both the fine-tuning and inference processes to ensure that these vulnerabilities are managed.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (5), [OWASP](../../Skills/Cybersecurity/OWASP.md) (2), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Web Application Security](../../Skills/Cybersecurity/Web%20Application%20Security.md) (1), [Data Classification](../../Skills/Data%20Science/Data%20Classification.md) (1)
> **Env Vars:** owasp (2), api (1), pii (1)
> **Definitions:** stands for (1), is a  (1)
> **Best Practices:** recommended (2)
> **Analogies:** similar to (1)

#### [Toxicity and bias in GenAI](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/toxicity-and-bias-in-gen-ai?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/toxicity-and-bias-in-gen-ai?u=76281980&t=0)** Toxicity and bias are two important trust concerns for [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) applications. Let us discuss what they are and how to mitigate them. Let's begin with toxicity in GenAI. What is toxicity? Toxicity occurs when there is harmful, offensive or inappropriate content. It can occur both in the input prompt or in the output response. Examples include profanity, adult content or hurtful comments. End users are usually the ones who introduce toxic content in their inputs or prompts. When we see toxic content in the outputs or responses, it's usually because such content exists in the training dataset used to build the model. When such content is not controlled in a business context, it may be sent to customers or employees. This can significantly impact trust and also business revenues. How do we mitigate toxicity issues? First, it is important to understand the lineage of the training data for the model being used, even if the model is an open source model or a third-party offering. When training or fine-tuning with our own dataset, it's important to analyze each sample for toxic content and remove them from the dataset. Content filtering guardrails can help in detecting and removing such content from prompts and responses. There can also be profanity detection guardrails for user
>
> **[1:37](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/toxicity-and-bias-in-gen-ai?u=76281980&t=97)** inputs to prevent such content making its way through the application. Next comes bias. What is bias? Bias happens when the model output is unfair or discriminatory. GenAI models can be provided inputs and asked to make decisions or recommendations. If the model considers a protected attribute like gender or race as part of its [Decision-Making](../../Skills/Data%20Science/Decision-Making.md) process, it is considered biased. Bias typically reinforces stereotypes and also marginalizes specific groups of people. The source of bias is again typically the training data. Biased content recommendations and messages in the training data will make its way into the model's knowledge and will reflect in its outputs. Bias may influence business decisions if the GenAI model is used to do recommendations. For example, a candidate filtering system in a hiring process may bias based on the university the candidate studied in. When bias happens and it becomes public, it impacts the reputation of the business. How do we mitigate bias? An enterprise needs to have [Responsible AI](../../Skills/Artificial%20Intelligence%20(AI)/Responsible%20AI.md) policies that sets the tone for how bias is handled. This identifies protected attributes and how biased content is handled in these applications. This serves as a guidance for implementation in the application. Training data
>
> **[3:12](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/toxicity-and-bias-in-gen-ai?u=76281980&t=192)** lineage analysis is again required for bias mitigation. Debiasing is the process of analyzing the training or fine-tuning dataset for direct and indirect bias and removing these samples that exhibit bias. Bias reduction guardrails should also be used during inference to detect biased content and prevent it from reaching the end users.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (4), [Decision-Making](../../Skills/Data%20Science/Decision-Making.md) (1), [Responsible AI](../../Skills/Artificial%20Intelligence%20(AI)/Responsible%20AI.md) (1)
> **CLI Commands:** make (2)
> **Definitions:** is an  (1)
> **Analogies:** for example (1)

#### [Hallucinations](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/hallucinations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/hallucinations?u=76281980&t=0)** Hallucinations are a well-known limitation of generative models. Let's discuss what hallucinations are and how to control them. What is hallucination in the [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) context? Hallucination happens when the output of the generative AI model is not supported by facts. A model output may provide data that is not true or events that have not happened. The output is disconnected from reality. Using this output for business processes may lead to incorrect results and loss of trust. Hallucinations happen because of how generative models are designed. A model can interpret independent facts as related and provide incorrect answers. One reason is the lack of contextual understanding, where the prompt does not provide specific context for the question being asked. Training data also influences hallucination if it misrepresents facts. How do we manage hallucinations? It begins with using high quality data sets for model fine-tuning. It's important to check the data sets for factual accuracy before using them for training. Domain specific [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) will help the model understand a specific domain better. For example, models fine tuned on healthcare specific data or insurance specific data will hallucinate less for prompts that
>
> **[1:35](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/hallucinations?u=76281980&t=95)** are related to those domains. For enterprise use cases, use RAG, or retrieval augmented generation, whenever possible to provide accurate context to the model. Forcing the model to only use the context for facts will lower hallucinations significantly. Hallucination detection guardrails are especially helpful to analyze outputs for factual accuracy. Some of these guardrails use a second generative model to check the accuracy of the first one. [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md) is again important to ensure that the model has enough information to synthesize an accurate response to the prompt. Whenever possible, validate the facts by using another [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) model, or a knowledge base. Finally, human feedback is essential to check if any hallucinations are introduced in the outputs. Tracking them over time can help to fine-tune models with high quality data to reduce hallucinations.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2), [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) (1), [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md) (1), [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1)
> **Env Vars:** rag (1)
> **Analogies:** for example (1)

#### [Course use case: Guardrails](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-guardrails?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-guardrails?u=76281980&t=0)** How do we add guardrails to a [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) application architecture for email helpdesk? Here is the application architecture we have already created in our previous chapter. Now, let's add guardrails. Guardrails need to be added between the generator and the LLM to track both the inputs and outputs of the model. Let's [Zoom](../../Skills/Software%20Development/Zoom.md) in to the generator LLM link and discuss this in detail. We begin with the generator here. We first introduced a set of input guardrails that will analyze the prompt originating from the generator. For this email use case, we will add PI redaction, as the email may contain sensitive customer information like names and customer IDs. We will also add a prompt injection detector. An email may contain malicious text that can trick the LLM into producing unsafe output. Hence, the prompt injection detector is needed. Other guardrails we could potentially add are toxic content detection and off topic detection. The validated prompt is then sent to the LLM. The output of the LLM is sent to a set of output guardrails. Here we will add hallucination detection to prevent the LLM from providing an incorrect response to the customer. We can also add a malicious content detection to ensure that the model is not sending content that is dangerous for downstream applications and the user.
>
> **[1:35](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-guardrails?u=76281980&t=95)** The validated response is then sent to the generator. If the input or output guardrails detect malicious content, then the process is blocked and an appropriate error is returned to the generator. This will mark the email as not processable by the automated helpdesk, and would require a human agent to review and take action.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Zoom](../../Skills/Software%20Development/Zoom.md) (1)
> **Env Vars:** llm (6)
> **Cross-References:** previous chapter (1)


### 7. Managing GenAI Application Performance

[↑ Back to Table of Contents](#table-of-contents)

#### [Performance goals for GenAI apps](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/performance-goals-for-gen-ai-apps?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/performance-goals-for-gen-ai-apps?u=76281980&t=0)** There are several metrics used by data scientists to measure the performance of [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) models, but in a business context, what metrics are important and how do we measure and improve them? We will discuss these in this chapter. There are three performance goals that an enterprise should focus on when building [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) applications. The first one is accuracy. Here our focus is not on model accuracy, but accuracy as perceived by the use case and the end user. For example, if the user asks a question, a factually accurate answer should be returned. If the user wants to create content, the content should conform to the original requirements received in the prompt. The second goal is cost. Any application should provide enough benefits that exceed its development and operational cost. GenAI applications are expensive to build and operate, so the benefits from the application to the business should also be significant. The third goal is latency. The importance of this goal varies by application. Some applications have hard thresholds on latency, while for others even a days delay is acceptable. But here is the most important fact. It is not possible to optimize all the goals at the same time. Trying to improve one goal will result in performance degradation
>
> **[1:35](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/performance-goals-for-gen-ai-apps?u=76281980&t=95)** of another goal. For example, if you try to improve accuracy by creating a larger model with additional layers, it will also increase cost and latency. What is the process for balancing these goals? Priorities of each of the goals vary by use case, so determine the priority based on the benefits the use case provides for the business. For each of the goals, set minimal acceptable thresholds. For an application to be successful, it should meet all the set thresholds. Begin by optimizing accuracy. Work on improving accuracy until the minimal threshold is achieved. Then focus on latency. Work on reducing latency while maintaining accuracy levels. Finally, try to reduce cost without compromising the achieved accuracy and latency levels. It's possible that you are not able to achieve all these goals. If so, revisit the threshold set and see if you can reduce the set thresholds. If the goals are not achievable, then you may want to rethink on whether it's worth building this GenAI use case. Not all use cases can achieve their goals.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (3), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1)
> **Analogies:** for example (2)

#### [Improving GenAI accuracy](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/improving-gen-ai-accuracy?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/improving-gen-ai-accuracy?u=76281980&t=0)** What are some of the best practices for improving the accuracy of [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) applications? The list provided here is a rehash of best practices we discussed in the earlier videos. First, create high quality training or fine-tuning data sets. This data set determines how well the model will perform for the use case. Choose the right models that meet or exceed the accuracy requirements for the use case. Evaluation will help determine if the model meets the requirements. When needed, fine-tune the model with domain specific data to improve the accuracy of the model for the use case. Do look for custom models for the given domain or use case. They may perform better than the general purpose foundation models. [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md) is a key tool to improve accuracy of the models. Sometimes using an ensemble of GenAI models to answer a question instead of a single model can provide higher levels of accuracy. This can have significant cost implications also. Using retrieval augmented generation to deliver context to the model will also help reduce hallucinations and increase accuracy. Adding post generation fact checking to check the factuality of results will also help to improve accuracy.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2), [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md) (1)
> **Definitions:** is a  (2)
> **Cross-References:** we discussed (1)

#### [Reducing latency for GenAI](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/reducing-latency-for-gen-ai?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/reducing-latency-for-gen-ai?u=76281980&t=0)** Let's discuss about the second goal for [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) performance, namely latency. What are some best practices to reduce latency? Reduce the prompt and response sizes. Smaller prompts and smaller response requirements usually result in the GenAI model providing outputs sooner than large prompts and large response requirements. Create smaller models with transfer learning. This has a cost implication during development, but will result in smaller models with lower latency. This is recommended if latency is critical for the use case. Use model size reduction techniques like quantization to optimize model sizes and reduce latency. Choose better [Hardware](../../Topics/Hardware.md) for running the models. This includes using GPUs and AI accelerators to speed up inference. It does have a cost implication. Caching is a great technique to improve latency. Here, previous prompts and corresponding responses are stored in a semantic cache. When a new prompt is received, it's checked against the cache to see if the answer already exists. If so, then the previous answer is returned. Cache-hit ratios vary based on the use case, though. Distances between data centers and client applications also introduce latency. Explore if it's possible to reduce this latency by deploying models and applications closer to the clients.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2), [Hardware](../../Topics/Hardware.md) (1)
> **Definitions:** is a  (1)
> **Best Practices:** recommended (1)

#### [GenAI cost control](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-cost-control?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/gen-ai-cost-control?u=76281980&t=0)** How do we control costs for [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) applications? Let's discuss some best practices for cost control. Do note that attempts to reduce cost will result in compromising either accuracy or latency, or both. Choose the smallest model possible for the use case. The larger the model, the higher the cost of inference. GenAI providers charge enterprises based on the number of [Tokens](../../Skills/Web%20Development/Tokens.md) in the prompt and response, so reducing the prompt sizes and response size requirements will also help in reducing costs. [Batch Processing](../../Skills/Data%20Science/Batch%20Processing.md) is a great cost optimization tool that should be used whenever possible. This helps reduce cost significantly. Shared compute resources with other GenAI applications. While this can cause resource allocation and starvation issues, it can also help optimize costs. Decide based on the use case. It's important to track the usage of GenAI models by enterprise users. Automated cost monitoring and alerting will help prevent abuse of the system and control costs before they get out of control. It's recommended to have quotas for each user and application, and then throttle the use of the applications once they hit the quotas.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (4), [Tokens](../../Skills/Web%20Development/Tokens.md) (1), [Batch Processing](../../Skills/Data%20Science/Batch%20Processing.md) (1)
> **Definitions:** is a  (1)
> **Best Practices:** recommended (1)
> **Warnings:** note that (1)

#### [Course use case: Performance considerations](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-performance-considerations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/course-use-case-performance-considerations?u=76281980&t=0)** Let's now go back to the course use case to understand its characteristics and associated performance considerations. Let's quickly glance at the architecture we have for the email help desk use case. The email help desk is a background process that reads emails and responds to them without any humans in the loop. This means that high accuracy of the model is important, as there is no human in the middle to check the responses. Accuracy, hence would be the top goal for this use case. Using higher accuracy models and retrieval augmented generation will increase the latency per request. This can of course be reduced by using better [Hardware](../../Topics/Hardware.md). Higher accuracy models will also result in increased costs. Given that this use case helps automate business processes, it has significant cost savings, so the use case should be able to afford higher costs. The inference process is asynchronous, which actually can be an advantage. This means it's okay for latency to be high, even up to an hour before a response to the customer email is delivered. [Batch Processing](../../Skills/Data%20Science/Batch%20Processing.md) can, hence, be used to respond to emails in batches. This will help reduce costs also. This brings us to the end of the course.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hardware](../../Topics/Hardware.md) (1), [Batch Processing](../../Skills/Data%20Science/Batch%20Processing.md) (1)
> **Definitions:** is a  (1), means that (1)
> **Cross-References:** go back to (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Continue your GenAI journey](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/continue-your-gen-ai-journey?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/llm-foundations-building-effective-applications-for-enterprises/continue-your-gen-ai-journey?u=76281980&t=0)** We have reached the end of the course. By now, you have an understanding of what it takes to incorporate [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) into your organization, but this is just a foundation. If you want to start integrating these further, here is what I will recommend. First, learn about the new advances in the world of GenAI, whether it's models, tools, or applications. Next, try out some GenAI models and fine tune them with your data. Finally build a GenAI roadmap for your organization. Scout use cases, prioritize them, select models, and create an application. GenAI always intrigues me. I bet it intrigues you, too. So, let's keep exploring it and find better ways of leveraging it for our use cases.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (5)
> **CLI Commands:** find (1)


## Instructor

- [Kumaran Ponnambalam](../../Instructors/Artificial%20Intelligence%20(AI)/Kumaran%20Ponnambalam.md)

## Skills Covered

- Artificial Intelligence (AI)
- Large Language Models (LLM)
- Enterprise Software

## Path Context

### In [Manage Your LLMs with LLMOps](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Manage%20Your%20LLMs%20with%20LLMOps.md)
← [Advanced LLMOps- Deploying and Managing LLMs in Production](Advanced%20LLMOps-%20Deploying%20and%20Managing%20LLMs%20in%20Production.md) | **4 of 4**

## Appears In

- [Manage Your LLMs with LLMOps](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Manage%20Your%20LLMs%20with%20LLMOps.md)

## Related Courses

_Courses sharing skills:_

- [LLMOps in Practice- A Deep Dive](LLMOps%20in%20Practice-%20A%20Deep%20Dive.md) — Artificial Intelligence (AI), Large Language Models (LLM)
- [Generative Ai And Llmops Building Blocks And Applications](Generative%20Ai%20And%20Llmops%20Building%20Blocks%20And%20Applications.md) — Artificial Intelligence (AI), Large Language Models (LLM)
- [AI Orchestration- Foundations](AI%20Orchestration-%20Foundations.md) — Artificial Intelligence (AI), Large Language Models (LLM)
- [Advanced Gemini for Developers](Advanced%20Gemini%20for%20Developers.md) — Artificial Intelligence (AI), Large Language Models (LLM)
- [Exploring Million-Token Models with Google Gemini Pro 1.5](Exploring%20Million-Token%20Models%20with%20Google%20Gemini%20Pro%201.5.md) — Artificial Intelligence (AI), Large Language Models (LLM)

---

[↑ Back to top](#)