---
type: course
cssclasses:
  - lle-course
  - lle-level-intermediate
slug: azure-ai-for-developers-using-the-azure-ai-model-catalog
url: "https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog"
duration_minutes: 58
duration: 58m
level: Intermediate
updated: 5/9/2025
learners: 1414
skills:
  - Microsoft Azure
exercise_files: true
github: "https://github.com/LinkedInLearning/azure-ai-for-developers-using-the-azure-ai-model-catalog-2129244"
thumbnail: "https://media.licdn.com/dms/image/v2/D4E0DAQHtG0urzUqfMQ/learning-public-crop_675_1200/B4EZaIpPiPHIAc-/0/1746049235387?e=2147483647&amp;v=beta&amp;t=VtBKmlshNIEQSmla1meb_TddrUTMdek1P4TZfj6EaWI"
linkedin_topic: Artificial Intelligence (AI)
learning_paths:
  - '[Build AI Products Using Azure AI Services in Your Development Lifecycle](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Build%20AI%20Products%20Using%20Azure%20AI%20Services%20in%20Your%20Development%20Lifecycle.md)'
prev_courses:
  - '[Azure AI for Developers- LLMs and SLMs](Azure%20AI%20for%20Developers-%20LLMs%20and%20SLMs.md)'
next_courses:
  - '[Azure AI for Developers- OpenAI Services and Generative AI Models](Azure%20AI%20for%20Developers-%20OpenAI%20Services%20and%20Generative%20AI%20Models.md)'
path_nav: '[{"path":"Build AI Products Using Azure AI Services in Your Development Lifecycle","position":3,"total":8,"prev":"Azure AI for Developers- LLMs and SLMs","next":"Azure AI for Developers- OpenAI Services and Generative AI Models"}]'
path_count: 1
tags:
  - course
  - topic/artificial-intelligence
  - topic/software-development
  - skill/microsoft-azure
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Artificial%20Intelligence%20%28AI%29/Azure%20AI%20for%20Developers-%20Using%20the%20Azure%20AI%20Model%20Catalog.md)

![Azure AI for Developers: Using the Azure AI Model Catalog](https://media.licdn.com/dms/image/v2/D4E0DAQHtG0urzUqfMQ/learning-public-crop_675_1200/B4EZaIpPiPHIAc-/0/1746049235387?e=2147483647&amp;v=beta&amp;t=VtBKmlshNIEQSmla1meb_TddrUTMdek1P4TZfj6EaWI)

# Azure AI for Developers: Using the Azure AI Model Catalog

> This comprehensive course introduces developers to the Azure AI Model Catalog and its applications. Discover the purpose, benefits, and key features of the catalog, along with techniques for accessing and navigating it effectively. Explore various types of models available, including curated non-Microsoft models, exclusive Azure OpenAI models, and open models from Hugging Face. The course also cov

> [LinkedIn Learning](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog) | 58m | Intermediate | 1K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (2 videos)
  - [Effortlessly navigate Azure's AI model catalog](#effortlessly-navigate-azures-ai-model-catalog)
  - [What you should know](#what-you-should-know)
- [**1. Introduction to the Azure AI Model Catalog**](#1-introduction-to-the-azure-ai-model-catalog) (3 videos)
  - [Overview of the Azure AI model catalog](#overview-of-the-azure-ai-model-catalog)
  - [Importance and benefits of using the model catalog](#importance-and-benefits-of-using-the-model-catalog)
  - [Key features and capabilities](#key-features-and-capabilities)
- [**2. Navigating the Model Catalog**](#2-navigating-the-model-catalog) (3 videos)
  - [Accessing the Azure AI model catalog](#accessing-the-azure-ai-model-catalog)
  - [Understanding the user interface](#understanding-the-user-interface)
  - [Searching and filtering models](#searching-and-filtering-models)
- [**3. Types of Models Available**](#3-types-of-models-available) (4 videos)
  - [Curated by Azure AI: Popular non-Microsoft models](#curated-by-azure-ai-popular-non-microsoft-models)
  - [Azure OpenAI models: Exclusive models available on Azure](#azure-openai-models-exclusive-models-available-on-azure)
  - [Open models from Hugging Face: Real-time inference models](#open-models-from-hugging-face-real-time-inference-models)
  - [Industry models from partners](#industry-models-from-partners)
- [**4. Model Selection and Comparison**](#4-model-selection-and-comparison) (3 videos)
  - [Reviewing model cards and sample inferences](#reviewing-model-cards-and-sample-inferences)
  - [Comparing benchmarks across models and datasets](#comparing-benchmarks-across-models-and-datasets)
  - [Selecting the right model for your business scenario](#selecting-the-right-model-for-your-business-scenario)
- [**5. Deploying Models**](#5-deploying-models) (3 videos)
  - [Deployment options: Managed compute vs. serverless APIs](#deployment-options-managed-compute-vs-serverless-apis)
  - [Step-by-step guide to deploying a model](#step-by-step-guide-to-deploying-a-model)
  - [Integrating models into applications](#integrating-models-into-applications)
- [**Conclusion**](#conclusion) (2 videos)
  - [Recap](#recap)
  - [Additional resources for continued learning](#additional-resources-for-continued-learning)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Effortlessly navigate Azure's AI model catalog](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/effortlessly-navigate-azure-s-ai-model-catalogue?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/effortlessly-navigate-azure-s-ai-model-catalogue?u=76281980&t=0)** - [Sammy] Did you know there are over 1,800 AI models waiting for you in one centralized hub? That's right. The future of AI innovation is at your fingertips. Yet, many miss out due to the complexity of finding and deploying the right models. But you can avoid the pitfalls of endless searching and integration headaches by learning how to quickly navigate and use the [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) AI Model Catalog. In today's fast-paced world, getting up to speed with these powerful tools is essential. Join me as we dive in and unlock the full potential of Azure's AI Model Catalog. Let's get started.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (2)
> **Speakers:** - [sammy] (1)

#### [What you should know](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/what-you-should-know?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/what-you-should-know?u=76281980&t=0)** - [Instructor] Before we dive in, here are a few things you should know to make the most of this course. First, you don't need to be an AI expert. Just a basic idea of what [artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) and machine learning mean will help you. You'll be introduced to the [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) AI Model Catalog, a centralized library of prebuilt AI models that you can use directly on the Azure platform. You'll also need an active Azure account. If you don't have one yet, [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) offers a free trial, so you can experiment with these models without cost concerns. A bit of familiarity with [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) will be useful for the coding demos, though the demos are simple and explained step by step. Finally, don't worry, if you're not a developer, this course is designed for both business professionals and technical users. With these basics in mind, you're ready to explore, learn, and deploy real AI models on Azure. Let's get started.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (4), [Artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) (1), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1)
> **CLI Commands:** make (1), python (1)
> **Speakers:** - [instructor] (1)


### 1. Introduction to the Azure AI Model Catalog

[↑ Back to Table of Contents](#table-of-contents)

#### [Overview of the Azure AI model catalog](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/overview-of-azure-ai-model-catalog?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/overview-of-azure-ai-model-catalog?u=76281980&t=0)** - [Instructor] The [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) AI model catalog, which is part of [Azure AI Foundry](../../Skills/Artificial%20Intelligence%20(AI)/Azure%20AI%20Foundry.md), is a central hub of prebuilt AI models on Azure. Think of it as an online library of AI models that you can browse and use. Azure's model catalog includes popular AI models from many sources. [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) provides some models, but it also includes models from OpenAI, [Hugging Face](../../Glossary/Service/Hugging%20Face.md), Meta, Cohere, and many other partners. In fact, it contains a large collection of over 1,800 models as for now. These models are often called foundation models. Examples include language models that can generate text, vision models that analyze images, embed text, and more. So instead of building an AI model from scratch, you can find one in the catalog that suits your needs. The model catalog makes it easy to discover, evaluate, and use these models. You can search for models, read about what they do, and quickly try them out or deploy them in your own application. It's all integrated into the Azure AI Foundry, so you benefit from Azure security and [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md). In summary, the Azure AI model catalog is Azure's one stop shop for AI models. It helps you innovate faster by giving you ready-to-use models that you can customize and deploy, all within the Azure ecosystem.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (7), [Azure AI Foundry](../../Skills/Artificial%20Intelligence%20(AI)/Azure%20AI%20Foundry.md) (2), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Hugging Face](../../Glossary/Service/Hugging%20Face.md) (1), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (1)
> **CLI Commands:** find (1)
> **Definitions:** is a  (1)
> **Analogies:** think of it as (1)
> **Speakers:** - [instructor] (1)

#### [Importance and benefits of using the model catalog](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/importance-and-benefits-of-using-the-model-catalog?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/importance-and-benefits-of-using-the-model-catalog?u=76281980&t=0)** - [Lecturer] So why would we use the [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) AI model catalog? Well, the model for businesses, the model catalog allows you to adopt [AI Solutions](../../Skills/Software%20Development/AI%20Solutions.md) quickly. You don't need a team of data scientists to train a model from scratch. You can pick a ready-made model that's been developed and tested by experts. This means faster time to market for AI-powered features and potentially huge cost savings. Imagine implementing advanced language understanding or image recognition in your product in days instead of months. For developers, it simplifies development process. You have a single place to find models with clear documentation and benchmarks. You avoid the hassle of scoring the internet for pre-trained models and figuring out how to run them. Azure ensures these models work on its platform, so compatibility and support are better. Another benefit is quality and reliability. Models in the catalog are curated by Azure, meaning they often come with quality assurances. So models have Azure support and service level agreements when used on Azure infrastructure. This is important for enterprise scenarios where liability is key. The catalog also provides benchmark comparison. This helps in choosing the right model by seeing how different models perform on standard tests. It takes the guesswork out of selection.
>
> **[1:33](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/importance-and-benefits-of-using-the-model-catalog?u=76281980&t=93)** You can base your choice on data. And lastly, using the model catalog means integration with Azure's ecosystem. You can deploy a model with a few clicks or lines of code, monitor its usage, and integrate it with other Azure services. This end-to-end integration is a big advantage, reducing friction and bringing AI into your solution.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (7), [AI Solutions](../../Skills/Software%20Development/AI%20Solutions.md) (1)
> **CLI Commands:** find (1)
> **Definitions:** is a  (1)
> **Analogies:** imagine (1)
> **Speakers:** - [lecturer] (1)

#### [Key features and capabilities](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/key-features-and-capabilities?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/key-features-and-capabilities?u=76281980&t=0)** - [Speaker] Now let's go over the key features and capabilities of the [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) AI model catalog. Understanding these features will give you a sense of what you can do with the catalog. The catalog interface lets you browse hundreds of models easily. You can search for models by name or filter by categories. Essentially, it's designed to help you find the right model for your task without needing to know the model's name beforehand. Models are organized into collection. The main collections include curated by Azure AI, Azure OpenAI, hugging phase models, meta, and so on. We'll dedicate lessons to one. Some of them. Collections help you filter models based on their source or type. For example, if you only want [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) curated open source models or only want open AI models, you can narrow down by collection. Each model also has a detailed page or model card. This includes a description of the model, what it's trained on, what it's good for, what are the limitations, the provider or creator, inputs, and output formats and example uses. Often, you'll also see sample inference results to show how the model behaves and even sample code snippets on how to use it. This is very helpful for evaluation. A powerful feature is the ability to compare models. Azure provides benchmark metrics for models on common data sets. For instance, if there are several models for summarization,
>
> **[1:33](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/key-features-and-capabilities?u=76281980&t=93)** the catalog might show how each model scored on a standard summarization test. There are even leader boards in the interface to see top performance models for certain tasks. We'll explore the comparison feature later on. The catalog is not just a static list. It's tightly integrated with Azure's deployment capabilities. When you find a model, you can deploy directly from the catalog interface to use it. There are buttons or instructions on the model page to deploy the model with minimal steps. Some models can be fine-tuned or customized with your own data. Azure provides pipelines or tools for [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) through the Foundry platform. While our course focuses on using prebuilt models, it's good to know that if a model nearly fits you your needs, but not perfectly, you might have the option to retrain it on your data within Azure. This extends the capabilities from just using out of the box models to tailoring them. Because this is part of [Azure AI Foundry](../../Skills/Artificial%20Intelligence%20(AI)/Azure%20AI%20Foundry.md), it integrates with other Azure tools like prom-flow and Azure AI safety tools. For example, you can send model outputs to Azure AI content safety for screening if needed, and developers can also use unified Azure AI SDK to work with these models programmatically. In summary, the key capabilities are discover models easily, review detailed model info and benchmarks and deploy or customize models seamlessly, all within the Azure environment.
>
> **[3:08](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/key-features-and-capabilities?u=76281980&t=188)** This combination of features makes Azure's model catalog a very powerful resource for AI development.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (13), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) (1), [Azure AI Foundry](../../Skills/Artificial%20Intelligence%20(AI)/Azure%20AI%20Foundry.md) (1)
> **Analogies:** for example (2), for instance (1)
> **CLI Commands:** find (2)
> **Env Vars:** sdk (1)
> **Exercise Files:** sample code (1)
> **Speakers:** - [speaker] (1)


### 2. Navigating the Model Catalog

[↑ Back to Table of Contents](#table-of-contents)

#### [Accessing the Azure AI model catalog](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/accessing-the-azure-ai-model-catalog?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/accessing-the-azure-ai-model-catalog?u=76281980&t=0)** - [Instructor] To get started, open your web browser and go to ai.[azure.com](https://azure.com). If you have not signed in yet with your [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) accounts, you'll see an information page about the foundry. Otherwise, you'll see this on this page. You can immediately explore all models by clicking here on the model button. And you have immediately an overview of the different announcements where you will see new models that are released, the model leaderboard, and of course, the most important part, an overview of all the models. Now, before we go on, there's something important that we need to do and is that although we can make use here of the model catalog later on in this course, we will not be able to deploy any models if we do not create a project. So let's go back to the previous page and we click here on the top Create project. We give our project a name, I'll call it Project [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) demo. And then we can also customize everything that is created behind the scenes. So you'll notice that we'll need to make use of a specific subscription. So make sure you have a subscription that you can make use of. It'll make use of a resource group. You'll need a location. It'll create a hub, and then it'll also create some storage, a key vault, and of course, AI service on itself. So let's customize this a little bit. We'll call this Hub LinkedIn demo. My subscription, I'll keep the same.
>
> **[1:33](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/accessing-the-azure-ai-model-catalog?u=76281980&t=93)** And then my resource group, I'll change this to one I've already had created my location. I'll leave it to East US and our AI service will create a new one. And then it also gives you the possibility to create Azure AI search. That's when you want to build, for example, answering on your own data. But that's something we will not do for now. So this is giving me some issues. So we click next, we click Create, and now it's validating all the source resources if the naming is fine, and we will be able to create it in a couple of seconds. So it's creating the resources now for us after validation created. We get into the actual [Azure AI Foundry](../../Skills/Artificial%20Intelligence%20(AI)/Azure%20AI%20Foundry.md) linked to our particular project or resource. Now, we'll see here a bunch of difference menu items, but we are going to focus on the model catalog and how to use it. But of course, you see here all the details concerning your resources, like your Azure OpenAI service endpoint and the keys that you can make use of to connect to it. So when we click on the Metal Model catalog, we will have the different announcements as well, and we will see all the filters that we can make use of, and all the models that are available based on the filters that you're actually setting.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (4), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (2), [Azure AI Foundry](../../Skills/Artificial%20Intelligence%20(AI)/Azure%20AI%20Foundry.md) (1)
> **CLI Commands:** make (7)
> **UI Navigation:** go to (1), click on (1)
> **Prerequisites:** make sure you have (1), you'll need (1)
> **URLs:** [azure.com](https://azure.com) (1)
> **Cross-References:** go back to (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Understanding the user interface](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/understanding-the-user-interface?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/understanding-the-user-interface?u=76281980&t=0)** - [Instructor] Now that you have access to the model catalog, let's get familiar with the user interface. The first thing that you will notice on the top part is announcements, in this section you will find all information about new releases, new models, and so on. The second section is the model leaderboard, where we'll be able to figure out what models are the best based on quality, cost, and throughput. Underneath that, the real model catalog actually starts, we will have all the different filter panes where we can filter all the models based on collection, like we only want to see the [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) models, or we want to filter based on industry, and so on. But as well, we get a search bar where we can filter, for example, only the GPT models. And then of course, on the bottom we get a list of all the different models that are available. If we remove all filters, you will notice at this moment we have 1,906 available models.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1)
> **CLI Commands:** find (1)
> **Env Vars:** gpt (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Searching and filtering models](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/searching-and-filtering-models?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/searching-and-filtering-models?u=76281980&t=0)** - [Instructor] Now, let's focus on effectively searching and filtering for models in the catalog. With hundreds of models available, these tools are essential to find what you need. So let's go back into our model catalog and scroll down to the full list of all models. So the main important one is searching by name or keywords. So if you know the name or part of the name of the model, just type it into the search bar. For example, if you heard about a model called [LLaMA](../../Skills/Artificial%20Intelligence%20(AI)/LLaMA.md), type Llama. You'll see models like meta-llama-2 up here. If you're interested in a task, use keywords. Typing summarization will bring up models designed to summarize text. The search is quite flexible and will match model names, descriptions, and possible tags. Now, next to the search input, we also have a bunch of different filters here on the top. Let's say you're not sure of the model name, but you know your use case. For instance, you want a model for image classification. Well, then you open the filter and search for the task Image classification. And now we have a list of seven different models that are specifically built for image classification. Of course, we can also make use of multiple ones. We want to do Image classification plus Image segmentation. Next to this filter we also have an option
>
> **[1:34](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/searching-and-filtering-models?u=76281980&t=94)** to filter out specific collections. These are collections or providers. If you prefer models from a certain source, you can filter by that. So for example, we only want to make use of the [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) OpenAI Services, then we get a nice list of those ones. Or we can choose curated by Azure AI to see the third-party models that [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) has validated. And then as well, a very important one is the big [Hugging Face](../../Glossary/Service/Hugging%20Face.md) collection, which is actually the biggest part of all the models. And these are all community-based models. And the next to that we have specific, let's clear out the filter, industry models based on, as it said, specific industries. And then one more other very important feature is the deployment type. In the deployment type, Azure allows us to filter for Managed compute or Serverless API. For example, if you only want models that you can use with a serverless API, you could filter those. This way, you won't spend time looking at a model that you can only run on your own GPU. Conversely, if you know you want to deploy on your own dedicated [Hardware](../../Topics/Hardware.md) for some reason, you might filter for models that support managed deployments. We'll explain those terms, serverless and managed, in detail in a further module. But for now, think of it as hosted by Azure
>
> **[3:10](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/searching-and-filtering-models?u=76281980&t=190)** versus host on my resource. Next to that, of course, we can combine multiple filters. For example, we can search here for German. And in our collection, we click on Azure OpenAI Services. Remember, the search and filter features are your friends to navigate this large catalog. It saves time and ensures you find an appropriate model rather than manually scrolling through pages of models.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (5), [LLaMA](../../Skills/Artificial%20Intelligence%20(AI)/LLaMA.md) (3), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Hugging Face](../../Glossary/Service/Hugging%20Face.md) (1), [Hardware](../../Topics/Hardware.md) (1)
> **Analogies:** for example (4), for instance (1), think of it as (1)
> **CLI Commands:** find (2), make (2)
> **Env Vars:** api (2), gpu (1)
> **UI Navigation:** scroll down (1), open the (1), click on (1)
> **Speakers:** - [instructor] (1)


### 3. Types of Models Available

[↑ Back to Table of Contents](#table-of-contents)

#### [Curated by Azure AI: Popular non-Microsoft models](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/curated-by-azure-ai-popular-non-microsoft-models?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/curated-by-azure-ai-popular-non-microsoft-models?u=76281980&t=0)** - [Instructor] Now let's focus on curated by [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) AI collection. What does it actually mean, curated by Azure AI? It means [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) has taken some of the best open source or third-party AI models, and made sure they work well on Azure. They might containerize them, optimize their performance on Azure [Hardware](../../Topics/Hardware.md) and test them. These models are often marked with a special icon, for example, a green check mark on their cart, indicating Azure's validation. These curated models include some big names in AI from various domains. We have the Meta [LLaMA](../../Skills/Artificial%20Intelligence%20(AI)/LLaMA.md) family, which is very popular open source large language model for text generation and chat. We have Mistral AI's model, another provider of open [large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md). For example, Mistral 7B, known for being small but powerful. We have [Stable Diffusion](../../Skills/Artificial%20Intelligence%20(AI)/Stable%20Diffusion.md) from Stability AI, a widely used image generation model. If you want to generate images from text, this is a go-to open model. Then we have the NVIDIA models like Megatron or others. We have Cohere and AI21. These are models packaged for Azure as well. And then we have many other partners. The catalog will show models like JAIS, an Arabic English large language model by a company called G42. Or NTT Data's bilingual model for Japanese. And then as well DeepSeek,
>
> **[1:33](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/curated-by-azure-ai-popular-non-microsoft-models?u=76281980&t=93)** a model specialized in reasoning tasks and more. These are all examples of research and industry models Azure has curated. The idea is that these models are not only Microsoft's own creation, but Azure makes them easy to use. Microsoft provides deployment support for these models when used on Azure. If a curated model is deployed on Azure, Microsoft will support any deployment issue and the service uptime as per Azure SLA. The models accuracy or behavior is still provided by the original creator and subject to their license, but you have a safety net that it has been tested on Azure. Each curated model comes with its own license since they are third-party. Azure will show you the terms, so it's important to acknowledge those, especially for commercial use. But Azure helps by providing the info upfront. Essentially, curated by Azure AI is your section for the best of the AI world, packaged neatly for Azure. It gives you a wide array of powerful models from different companies and communities, all in one place and guaranteed to run on Azure's platform.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (17), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (4), [Hardware](../../Topics/Hardware.md) (1), [LLaMA](../../Skills/Artificial%20Intelligence%20(AI)/LLaMA.md) (1), [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) (1)
> **Env Vars:** nvidia (1), ai21 (1), jais (1), g42 (1), ntt (1)
> **Analogies:** for example (2)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Azure OpenAI models: Exclusive models available on Azure](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/azure-openai-models-exclusive-models-available-on-azure?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/azure-openai-models-exclusive-models-available-on-azure?u=76281980&t=0)** - [Instructor] Let's talk about the [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) OpenAI models. These are the models developed by OpenAI, the company behind [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md), and they are offered as a service through Azure. They are exclusive in the sense that you cannot get these models elsewhere. You access them via Azure, or open AI's own API. So what models are we talking about? Well, there's plenty of them. Key examples include all the GPT models. We started with 3.5, now we're at four, and even 4.5 in preview, and of course as well the O models. Next to that, we also have the image generation models, like [DALL-E](../../Skills/Software%20Development/DALL-E.md) 2 and Dall-E 3. We have the embedding models, like text-embedding-3-large, text-embedding-3-small. Of course, we also have [Speech Recognition](../../Skills/Software%20Development/Speech%20Recognition.md) with Whisper and text-to-speech with TTS and TTS HD. So plenty of different models to choose from. Now because of Azure OpenAI models come with Azure's Enterprise readiness, security compliance, and reliability, that really are great benefits. [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) support these models fully since they have a partnership with OpenAI and provide SLAs as per the Azure OpenAI service. If your application needs the cutting edge AI that OpenAI provides, Azure is often the enterprise-friendly way to get it. To sum up, Azure OpenAI models and the catalog lets you harness open AI's powerful models through Azure. They are exclusive models
>
> **[1:35](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/azure-openai-models-exclusive-models-available-on-azure?u=76281980&t=95)** that you won't find in open source, but Azure makes them accessible with the convenience of cloud service management.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (10), [DALL-E](../../Skills/Software%20Development/DALL-E.md) (2), [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (1), [Speech Recognition](../../Skills/Software%20Development/Speech%20Recognition.md) (1), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1)
> **Env Vars:** tts (2), api (1), gpt (1)
> **Versions:** 3.5 (1), 4.5 (1)
> **CLI Commands:** find (1)
> **Code Identifiers:** chatgpt (1)
> **Speakers:** - [instructor] (1)

#### [Open models from Hugging Face: Real-time inference models](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/open-models-from-hugging-face-real-time-inference-models?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/open-models-from-hugging-face-real-time-inference-models?u=76281980&t=0)** - [Instructor] Another rich source of models in [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md)'s catalog is the [Hugging Face](../../Glossary/Service/Hugging%20Face.md) collection. Hugging Face hub is a popular community repository of AI models. Azure integrates with it to offer many of those open models for [Real-Time](../../Skills/Database%20Management/Real-Time.md) interference. Let's explain what that means. The Hugging Face models on Azure are generally open source models that anyone can find on the Hugging Face website, but Azure allows you to deploy them easily from the model catalog. There are hundreds of models available this way. The idea is instead of you downloading the model weights and figuring out how to serve them, Azure has done the work to make them deployable with a couple of clicks. So how does Azure actually handle that? When you pick a Hugging Face model from the catalog, behind the scenes, Azure uses a pre-built container that pulls the model from Hugging Face and deploys it on Azure container instances for you. You don't have to write manual code to download and set up the model. Azure's infrastructure does it all. Now, it's important to note that models from Hugging Face are created and maintained by the open source community. Azure provides the platform to run them, but [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) doesn't fix issues in the model's algorithm. If there's a question about model's outputs, or quality, one would refer to Hugging Face forums or the model's author. Microsoft's responsibility is to ensure the deployment works in terms of service uptime.
>
> **[1:35](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/open-models-from-hugging-face-real-time-inference-models?u=76281980&t=95)** Essentially, Azure supports the deployment mechanics while the model logic is as-is from open source by the community. Each Hugging Face model has its license. That could be Apache, MIT, or any other, or sometimes even more restrictive. Azure will show you the license when you choose to deploy. It's usually fine to use many of them freely, but always double check if you plan commercial use. Now, why would I use Hugging Face models via Azure? Well, convenience and [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md). If you find a great model on Hugging Face, using Azure's catalog means you can deploy it to a secure, scalable endpoint without setting up a server yourself. So for a business, this means faster integration of cutting edge AI from the community. In summary, the Hugging Face collection in Azure's model catalog gives you access to a huge variety of open models for all sorts of tasks, ready for real-time use, and it bridges the gap between open source innovation and enterprise deployment.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (15), [Hugging Face](../../Glossary/Service/Hugging%20Face.md) (12), [Real-Time](../../Skills/Database%20Management/Real-Time.md) (2), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (2), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (1)
> **CLI Commands:** find (2), make (1), apache (1)
> **Env Vars:** mit (1)
> **Definitions:** is a  (1)
> **Prerequisites:** set up (1)
> **Speakers:** - [instructor] (1)

#### [Industry models from partners](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/industry-models-from-partners?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/industry-models-from-partners?u=76281980&t=0)** - Aside from the major categories, [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) AI Model Catalog also includes industries. These are models developed by specific organizations, often specialized in a particular domain or industry, and made available through the AI Foundry Model Catalog. These partner models are usually listed under the curated collection as well, but we highlight them separately because they often address specific domains or languages. Here are a couple of examples. TamGen developed by [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) is a model that can generate compounds based on the input protein information. The model is trained on 10 million chemical compounds from PubChem. The second one is E.L.Y. Crop Protection by Bayer, and that enables the creation of [Gen AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) based agricultural solutions. Another one is Saifir, a model that can highlight potential non-compliant language in the financial industry. And as last as example, Cerence CaLLM Edge by Cerence. It's a fine tuned fine three model specific for the automotive industry. It's specifically built to handle automotive conversations and related use cases. So, why does this all matter? Well, for businesses with niche requirements, these partner models can significantly cut down development time. Instead of training a model for a specific language or industry from scratch, you can leverage something that a specialist company has already built and vetted. Azure hosting, it means you can get [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md)
>
> **[1:35](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/industry-models-from-partners?u=76281980&t=95)** and integration benefits. So in conclusion, the industry partner models and Azure's catalog broaden the application of the platform. They ensure that whether your needs are general, like chat bots and image recognition, or very specific. You can find the model that fits. And that is part of Azure's strategy, to be an inclusive AI hub, not just big tech models, but also specialized ones.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (4), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Gen ai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (1)
> **CLI Commands:** find (1)
> **Definitions:** is a  (1)
> **Speakers:** - aside (1)


### 4. Model Selection and Comparison

[↑ Back to Table of Contents](#table-of-contents)

#### [Reviewing model cards and sample inferences](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/reviewing-model-cards-and-sample-inferences?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/reviewing-model-cards-and-sample-inferences?u=76281980&t=0)** - [Instructor] While ago, you had just a couple of models to choose from, but today there are thousands, so how can we select the right model? Well, one of the ways to select the correct model is to read the model card. A model card is like an info sheet for an AI model. It explains what a model is, how it works, and how you should or shouldn't use it all in clear and simple way. So let us have a look how to find the model card in the catalog and what information we can find on it. When we're in the model catalog, we can go to our filters section and we can start searching for a particular model. Let's say we're looking for the [LLaMA](../../Skills/Artificial%20Intelligence%20(AI)/LLaMA.md) 3 model. And now to get the model card, we just need to open it up and then we get all the details. Now here on the right side, we'll already find some quick facts as well as a single benchmark, which we will discuss later on, but most important part is here, the model details. So when we expand this, the first thing that you will see is the full description. So we'll get details about the name of the model, who actually created it, and the size of the model, and as well what the use cases are. So in this case, they're optimized for dialogue use cases and outperform many of the available open source chat models on common industry benchmarks. So this gives us already a little introduction to the model. It gives us more details also about when it was released
>
> **[1:35](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/reviewing-model-cards-and-sample-inferences?u=76281980&t=95)** and what the current status is, and under which license it is running. Now, if we scroll down, a very important part as well is the intended use. Now, in the intended use, well, that's where we're going to find back what the model is good in. So in this case, it's intended for commercial and research used in English, and it also says what we shouldn't be doing it. And now in this case, used any manner that violates applicable laws or regulations. So they're also trying to protect themselves, of course. Now further on we get more details about [Hardware](../../Topics/Hardware.md) and software, the amount of GPU hours that were necessary. A very important one as well is the training data, so we have an insight on what kind of data they might use of. They also give us a list of benchmarks on different kinds of benchmarks that were used and the score next to it for the different versions. So you can also see that Llama2 7 billion had a lower score than the one that we're looking at right now. And if we scroll further down, we get some information about responsibility and safety, how to make use of the model and what it has already implemented. And more technical detail, we get a sample input, so what kind of information do we need to send into the model? And then, of course, what comes out of it. Now scrolling further, we get a list of critical risks that could happen, something that was linked to [Cybersecurity](../../Topics/Cybersecurity.md),
>
> **[3:11](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/reviewing-model-cards-and-sample-inferences?u=76281980&t=191)** what kind evaluations that they had already done, how the model has implemented some child safety, how the community is helping in it. And if you scroll even down, Meta is even sharing all the contributors. And a very important one as the supported languages. And in this case, it's only English. Now, if you would go back to the catalog, you've noticed this one is quite extensive, but not all of them are that extensive. Let's open, for example, DeepSeek, which is much shorter. And we have our introduction, we get what languages it supports, and then it talks a little bit about transparency and content filtering, and that's it. But at the end, this model cards, it gives us a lot of information. You need to see it as reading a data sheet or a manual. It will save you time by telling you what the model can and cannot do and how to make use of it.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [LLaMA](../../Skills/Artificial%20Intelligence%20(AI)/LLaMA.md) (1), [Hardware](../../Topics/Hardware.md) (1), [Cybersecurity](../../Topics/Cybersecurity.md) (1)
> **CLI Commands:** find (4), make (2)
> **UI Navigation:** select the (2), go to (1), scroll down (1)
> **Env Vars:** gpu (1)
> **Cross-References:** go back to (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Comparing benchmarks across models and datasets](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/comparing-benchmarks-across-models-and-datasets?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/comparing-benchmarks-across-models-and-datasets?u=76281980&t=0)** - [Instructor] After reviewing individual model details, the next step is often to compare models to decide which one is best for your scenario. Well, for that, the [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) AI model catalog provides us benchmark information that can really help us. So let's have a look at the catalog again. Once you open the model catalog, the first thing that you will see is the model leaderboard. Now let's just open this up and get some more details. First of all, we will see here the quality leaderboard. This is purely based on quality. So the higher the ranking, the better the model is and many different kinds of tasks. Now if we scroll down, we'll also get some more detailed highlights. So where here we had o1 as a leader, we notice on quality o1 is still the leader. But if you look to cost-wise, mystral 3B is actually the best one because it has the lowest cost. Now, if we look to throughput, so this means how fast the model responds, we notice that LAMA 3.21 billion instructor is actually the fastest. So it's not always easy to say, ah, we're just going to look to the best model. 'Cause sometimes the best model is also the most expensive one. We need to look at multiple different factors to be able to select the correct model. So if we scroll down, we get some more detailed trade off charts where we can compare the quality versus the cost,
>
> **[1:36](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/comparing-benchmarks-across-models-and-datasets?u=76281980&t=96)** the quality versus the throughput, and a throughput versus the cost. Now let's go to quality versus cost. So here we notice that the quality of o1 is very high, but at the cost is as well very high. So what we are looking for is we want to have high quality but low cost. So in this case, DeepSeek-R1 would be a very good choice. But again, we might miss specific metrics because we might need to look also to the leaderboard by scenario because DeepSeek-R1 might not be good in question answering. And if you look at this top five items, we don't even see that one in here. We still see o1 and DeepSeek-V3 as the top two, three, even four. Those same thing goes for math, reasoning. Which models are better in coding or who have more general knowledge, and which one is the best in groundedness detection? And we see many more informational retrieval document clustering and summarization. But again, this might not be enough to select to correct model. So what can we do? If we go to one particular model, so we go back to our model catalog, and let's say we click o3-mini and then we go to benchmarks. Now if you click on benchmarks, you will have that for every other model.
>
> **[3:07](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/comparing-benchmarks-across-models-and-datasets?u=76281980&t=187)** It's part of the model card as well. In this case it's comparing it with some other models, but we want to get it into a little bit more details. So we're going to click compare with more models, and then we can choose what kind of task that we actually want to do. So if we clear this, and let's say we want to do text generation, well then it's going to select for us already all the models that are good in it and it has data for, and then you'll see it'll already generate some charts. You might notice they don't show up all. So let's just clean it up. So we have [LLaMA](../../Skills/Artificial%20Intelligence%20(AI)/LLaMA.md)-2-7b here. So we're just going to clean up this. We add a model, let's say o3-mini, and then we want to add also Llama. Let's take the last one. See? There we go, confirm. So we have our o3-mini, and when this one is not showing up, it means it doesn't have specific data for it, so we'll just need to pick another one. Let's take the o1-mini, confirm. All right, so we have o1-mini here, and we have the o3-mini here. So we'll just remove this one. Now we have here the cost. We notice that o1-mini has the same cost as the o3-mini, or at least almost,
>
> **[4:41](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/comparing-benchmarks-across-models-and-datasets?u=76281980&t=281)** but that the quality of the o1 is lower versus the o3. Let's click again for summarization. Okay, now we can as well change here the x axis. So instead of quality, we want accuracy, and then we might get different numbers as well. And we can change the same thing for our Y axis. Instead of cost, we could, for example change this here to groundedness. So we have accuracy versus groundedness. So higher groundedness actually means also higher accuracy. So that makes sense. Now we can get this in a compare view, what we're looking at right now. But we can also have a list view where we get all the models underneath each other with the different versions, different version for one particular model, and also the different benchmarks. So Azure's comparison tools really aims to give you a data driven way to choose from different kinds of models and for you to pick the correct model before you're actually going further. But of course, later on we will also see how to deploy it, and then you can still easily switch between different models and make use of your own benchmarking.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (2), [LLaMA](../../Skills/Artificial%20Intelligence%20(AI)/LLaMA.md) (2)
> **UI Navigation:** go to (3), scroll down (2), open the (1), select the (1), click on (1)
> **CLI Commands:** make (1)
> **Env Vars:** lama (1)
> **Versions:** 3.21 (1)
> **Cross-References:** go back to (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Selecting the right model for your business scenario](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/selecting-the-right-model-for-your-business-scenario?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/selecting-the-right-model-for-your-business-scenario?u=76281980&t=0)** - [Instructor] Selecting the right model for your specific business scenario is a critical decision. Picking a model that best balances performance, cost, and suitability for your needs. Therefore, we need to define our requirements. We need to do that from the start, clearly defining what we actually need. So we need to think about task. What do you want your model to do? Is it classifying customer reviews? Is it generating product descriptions, translating documents, or other things? Second requirement is the quality. How accurate or high quality does the output need to be? For example, if it's a customer facing chat bot, you want very fluent and correct answers. If it's an internal tool summarizing reports, maybe a few errors are tolerable. The third one is latency. Does the response need to be in real time within a second, or is a few seconds okay? In a live chat, fast response matters, and a batch report generator, speed is less urgent. A fourth item is cost and budget. Do you have constraints on costs? Some models like [GPT-4](../../Skills/Artificial%20Intelligence%20(AI)/GPT-4.md) might solve your tasks brilliantly, but could be expensive for large volumes. A fifth item is data sensitivity. Are you dealing with sensitive data? If so, you might prefer a model you can deploy in a more isolated environment. Maybe a model running on your managed compute
>
> **[1:34](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/selecting-the-right-model-for-your-business-scenario?u=76281980&t=94)** with network controls versus a third party API. And last but not least, the language or domain. Do you require a model that knows a specific language like Japanese or domain, like medical terminology? Well then, a specialized model might be needed over a general one. Now that we have set those requirements, we will need to match our requirements to model features. And one of them is, for example, do you need multi-language support? Well, then we'll need to check the model card for supported languages. For instance, some models only support English, while others explicitly list multiple languages. If the use case is [Conversational AI](../../Skills/Software%20Development/Conversational%20AI.md), lean towards chat tuned models For straightforward text generation, a generic model might do. If the task has vision on images, you'll filter to vision models. Then decide if you need a broad model or something specific, like a model trained for medical images if available, versus a general image classifier. And then also consider model size versus performance. Large models, more parameters often yield better accuracy, but at a cost of speed and memory. Smaller models are faster, cheaper, but maybe slightly less accurate. But for many business applications, a slightly less powerful model that is fast and cheap can, actually, provide a better [user experience](../../Skills/Web%20Development/User%20Experience%20(UX).md) and ROI. So don't overkill if you don't need to.
>
> **[3:09](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/selecting-the-right-model-for-your-business-scenario?u=76281980&t=189)** And then we also need to think about maintainability. If your scenario might require [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) or updating the model with new data, consider models that allow fine tuning. For example, some open source models, you can fine tune using [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) ML if needed, whereas proprietary ones like GPT-4, you cannot fine tune. You only use them as is, or do [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md). If customization is a requirement, pick accordingly. Then we also need to think about compliance and licensing. Ensure the models license allow your use within the application that you're building. For instance, some open models might have non-commercial, use restrictions. All Azure OpenAI models are fine for commercial use, but some community models might be research only. And then we also need to make sure that our model choice is future proof. Check if the model is actively supported. If a model is in preview or might be deprecated soon, maybe lean towards one that is more stable. Azure OpenAI models occasionally have version updates. Azure will give deprecation dates for old ones, so plan to use the current versions. Now that you have decided what model that you'll use, it's good for transparency reasons to document why you chose a model. For example, I chose model X for its accuracy in our tests and acceptable costs. Considered model Y, but it lacked domain specific vocabulary. Now this helps if you revisit later
>
> **[4:44](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/selecting-the-right-model-for-your-business-scenario?u=76281980&t=284)** or need to explain to stakeholders why you made that particular choice. To sum it all up, choosing the right model is about aligning the model strength with your project's needs. Azure's model catalog gives you info and tools, like comparisons and testing, to make this decision based on evidence. Use them and also consider practical business constraints, like cost and compliance. This will lead you to a model choice that you can justify and be confident in.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (5), [GPT-4](../../Skills/Artificial%20Intelligence%20(AI)/GPT-4.md) (2), [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) (2), [Conversational AI](../../Skills/Software%20Development/Conversational%20AI.md) (1), [User experience](../../Skills/Web%20Development/User%20Experience%20(UX).md) (1)
> **Analogies:** for example (4), for instance (2)
> **Env Vars:** gpt (2), api (1), roi (1)
> **Definitions:** is a  (3)
> **CLI Commands:** make (2)
> **Speakers:** - [instructor] (1)


### 5. Deploying Models

[↑ Back to Table of Contents](#table-of-contents)

#### [Deployment options: Managed compute vs. serverless APIs](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/deployment-options-managed-compute-vs-serverless-apis?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/deployment-options-managed-compute-vs-serverless-apis?u=76281980&t=0)** - [Instructor] Now that we've chosen a model, the next step is to deploy it so we can use it in our application. [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) offers two main deployment options for models, managed compute and serverless. It's important to understand the difference because it affects cost, [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md), and maintenance. Let's start with managed compute. This means you are deploying the model on your own allocated infrastructure in Azure. Specifically, Azure will spin up compute resources dedicated to running your model. You manage the scaling and you pay for that compute, whether the model is being used or idle. It's like hosting your own server for the model and the cloud. Think of managed compute as bring your own server. You have more control, you can choose a specific Azure region, attach it to a virtual network for security, and even custom configure the container or environment if needed. Now if you look at the costs, you will pay for the virtual machine or container uptime. For example, if you deploy a model on a standard NC6 and keep it running 24/7, you pay hourly for that virtual machine. If your usage is low, the VM might be mostly idle, but you still pay. You can scale down to zero instances when not in use to save cost, but then there might be a cold start delay when scaling up. So what are some use cases for managed compute? Well, if you require [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md)
>
> **[1:32](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/deployment-options-managed-compute-vs-serverless-apis?u=76281980&t=92)** or running a custom version of a model, you would use managed compute. Also, if your model is not offered in serverless mode, you'd use managed. Now let's go to the second option, serverless. This means Azure hosts the model for you in a multi-tenant environment and you simply call an API to use it. You do not manage any servers or even see them. You don't choose virtual machine sizes or counts. Azure ensures the model is available and scales to meet demand. You pay per request, usually per number of [Tokens](../../Skills/Web%20Development/Tokens.md), essentially, pay as you go for usage. If no one calls your model for an hour, you pay nothing for that hour. If you have a spike of traffic, Azure handles it and you pay for the usage. It's like an API as a service, Azure's OpenAI service and the new model inference services for third party models fall under this category. For example, calling [GPT-4](../../Skills/Artificial%20Intelligence%20(AI)/GPT-4.md) via Azure is serverless. You don't maintain a server running GPT-4. [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) does and charge you per token. Now, if you look at the cost, typically measured in units, like per 1,000 tokens or prediction, each model have its own rate. For instance, Azure OpenAI might charge $0.02 per thousand tokens for one model and $0.20 for a smaller one. The benefit is you only pay when you use it. This can be cost efficient
>
> **[3:06](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/deployment-options-managed-compute-vs-serverless-apis?u=76281980&t=186)** if your usage is sporadic or moderate. If you have extreme high constant usage, sometimes dedicated might be cheaper. So what are some use cases? Well, quick start and low maintenance scenarios. If you want to integrate an AI model into an app without worrying about [DevOps](../../Topics/DevOps.md), this is ideal. Also, if usage is unpredictable, serverless automatically scales. For example, an [E-Commerce](../../Skills/Web%20Development/E-Commerce.md) chat bot that is mostly quiet at night but busy during sales events, serverless will handle that automatically. So now let's compare costs with a simple scenario. Suppose you need 1 million tokens of text generation per day, and we're going to split that up in 75% input and 25% output. Now, if we use unmanaged compute, as we have discussed, we pay per hour. So if we use a standard NC24 virtual machine, well, now we need to pay $4.59 multiplied by 24 to get to one day. That means the cost of running these 1 million tokens would be $110 per day. Now, if we would be doing that on a serverless environment, we will have our 0.75 million tokens multiplied by $2.50, which is the cost of input tokens, and 0.25 million tokens multiplied by $10 for output. And that gives us a total amount of $9.37 per day.
>
> **[4:44](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/deployment-options-managed-compute-vs-serverless-apis?u=76281980&t=284)** So when we're consuming only a million tokens, then serverless is the winner. Now let's go to another example, and instead of 1 million tokens, we're now talking about 100 million tokens. Again, we split it 3/4 input tokens and 25% output tokens. Now, we even upgraded the server to NC48, which is $9.18 per hour, and that would bring us to $220 per day to run 100 million tokens. Now, if you would look on the serverless site, we have 75 million tokens multiplied by $2.50 and 25 million tokens multiplied by $10. Then we have a total of $937 per day. So because of the higher consumption of the managed compute, we're really using the GPUs way better. It shows that managed compute on this site is cheaper than running it on a serverless environment. Now, in summary, use serverless if you want simplicity, auto-scaling, and pay per use. Great for most scenarios to start with, especially if the model you need is offered in the mode like GPT models and a bunch of curated models via Azure model inference services. But use managed compute
>
> **[6:17](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/deployment-options-managed-compute-vs-serverless-apis?u=76281980&t=377)** if you need a specific model that isn't offered serverless, or if you need more control over environments or network or expect to heavily utilize a model continuously.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Tokens](../../Skills/Web%20Development/Tokens.md) (16), [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (11), [GPT-4](../../Skills/Artificial%20Intelligence%20(AI)/GPT-4.md) (2), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (1), [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) (1)
> **Versions:** 2.50 (2), 0.02 (1), 0.20 (1), 4.59 (1), 0.75 (1)
> **Env Vars:** gpt (3), api (2), nc6 (1), nc24 (1), nc48 (1)
> **Analogies:** for example (3), it's like (2), for instance (1)
> **UI Navigation:** go to (2)
> **Prerequisites:** configure (1)
> **Speakers:** - [instructor] (1)

#### [Step-by-step guide to deploying a model](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/step-by-step-guide-to-deploying-a-model?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/step-by-step-guide-to-deploying-a-model?u=76281980&t=0)** - [Instructor] Now that we understand the difference between serverless and managed compute, it's time to get our hands dirty and start deploying some models in the [Azure AI Foundry](../../Skills/Artificial%20Intelligence%20(AI)/Azure%20AI%20Foundry.md), and we will start initially with the serverless deployment process. So let's go to the Azure AI Foundry and especially our model catalog. Now in this demonstration, we are going to deploy the Phi-4 model. So we click on the Phi-4 so we can get the model cards and we will click on deploy. Now, Phi-4 is quite unique that it gives both options, serverless and managed compute. So we will use the same model for managed compute as well, but now we'll first go to serverless. So we click on it, we give it a particular name, we'll just leave it with this, and we click on deploy. Once that is done, it will tell us to go to the deployments. So we see it's, at the moment, provisioning the model, this might take a couple of seconds, and there we go, we have everything that we need. Now keep in mind because we will need it later for the code demo, is we need this target URI and we need this key so you can copy it, and then as well make use of it later. It might be interesting already to go through this code as well, how to authenticate, what dependency you need, and some sample code, but we will go through that
>
> **[1:35](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/step-by-step-guide-to-deploying-a-model?u=76281980&t=95)** in the next video. Now next to serverless, of course we also have managed compute, how do we do that? Well, we go back to our model catalog, we go back searching for Phi-4, we do deployment, now we choose from managed compute. Now notice if you do not have dedicated quota to deploy GPUs in your subscription, you have the option to get temporary quota, which is not dedicated. So we will use this shared quota now because I don't have, and we need to select a virtual machine size. So this NC24 is the cheapest you can get at the moment, notice the price, $3.67 per hour, but we can also get more expensive depending on how much calls you need per hour per day. We give our deployment a name and we click on deploy. Now, this will take quite some time because at the backend, you are creating a couple of new extra resources on [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md). So we're just going to leave it here, what will happen is at the end, when you click on models plus endpoints, you will see your specific managed compute service. So you'll see here my standard NC24 ADS, so that's the size, I have my Phi-4, and you see here that it's temporary
>
> **[3:09](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/step-by-step-guide-to-deploying-a-model?u=76281980&t=189)** and I still have some days left. Now again, we need our target URI and we need our primary key, so keep those track so you can also make changes in the code later on. Now notice we don't get any code samples here because it's a little bit different.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure AI Foundry](../../Skills/Artificial%20Intelligence%20(AI)/Azure%20AI%20Foundry.md) (2), [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (1)
> **UI Navigation:** click on (6), go to (3)
> **Env Vars:** uri (2), nc24 (2), ads (1)
> **CLI Commands:** make (2)
> **Cross-References:** in the next (1), go back to (1)
> **Versions:** 3.67 (1)
> **Exercise Files:** sample code (1)
> **Warnings:** keep in mind (1)

#### [Integrating models into applications](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/integrating-models-into-applications?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/integrating-models-into-applications?u=76281980&t=0)** - [Instructor] Now that we have some models deployed in [Azure AI Foundry](../../Skills/Artificial%20Intelligence%20(AI)/Azure%20AI%20Foundry.md), let's have a look how we can call those models via the AI inference SDK and [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) language. Therefore, I have an example notebook here that will be shared, where we install the [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) AI interference library. Now we need a couple of classes. The completion client. We have a system message, a user message, and of course a key that we'll need to authenticate to the endpoint to the API. Now if you look at it, serverless versus managed. Well, I just created a little config. So if I set my compute to manage, let's start with serverless, or endpoint as a particular environmental variable, which one is that? Well, if we go back to our models and endpoint, which are in your assets of the AI foundry, and you click on the model, you have your URL. This is your endpoint, and then you have your key as well. So you need those two plus the name of your model. So those are these three. Serverless endpoint, serverless key, and serverless model. These are for me now just environmental variables. So we have these settings. Then I create a chat completion client where I configure, okay, this is the endpoint that you need to make use of, and this is the key that you can make use of. And then I have a chat conversation, a system message where I'm defining
>
> **[1:32](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/integrating-models-into-applications?u=76281980&t=92)** how the chatbot should [react](../../Skills/Web%20Development/React.js.md). So where I'm saying you reply the user's question with a joke based on some keywords. And then the user says, okay, Azure model catalog. So these are my messages. And then I do a chat complete, where I send the messages and I give in the name of the model that he needs to use. Now if I execute this, you will notice we make use of the serverless. So this is the one. The variable I had configured here. This is the end point that we used. And then here, the joke, "Why did the Azure model catalog become a bestseller at the library? Because it had so many models, it was the talk of the cloud. Is there anything else you'd like to know about Azure services?" So yeah, nice answer. Now let's have a look, managed. We just changed this here and I set up the same configuration. My endpoint. So let's go back to the Azure AI Foundry. We go to our models. And we have here our target URI. We copy it and we also copy our primary key. Now notice the URL that you get here has slash score. To be able to make use of it, we don't need it, so you can just remove it. So we have the same thing again as serverless, managed endpoint as your endpoint, your key. And then your deployment name,
>
> **[3:07](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/integrating-models-into-applications?u=76281980&t=187)** which is this upper part here. Five four, in this case. Now, if you execute this, you notice my endpoint has changed. And of course, the reply is also different, although it's the same model. Now this shows that although we're using serverless or we're making use of managed compute, if we make use of the Azure AI inference SDK, we don't need to change any code. And that's the power of the Azure AI model catalog in combination with the AI interference catalog, interference SDK.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (6), [Azure AI Foundry](../../Skills/Artificial%20Intelligence%20(AI)/Azure%20AI%20Foundry.md) (2), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1), [React](../../Skills/Web%20Development/React.js.md) (1)
> **Env Vars:** sdk (3), url (2), api (1), uri (1)
> **CLI Commands:** make (5), python (1)
> **Prerequisites:** install (1), configure (1), set up (1)
> **Cross-References:** go back to (2)
> **UI Navigation:** click on (1), go to (1)
> **Speakers:** - [instructor] (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Recap](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/recap?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/recap?u=76281980&t=0)** - [Instructor] We have reached the end of the course. Let's take a moment to recap what we've learned about the [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) AI model catalog and how to use it. We started with an overview of Azure AI model catalog, a centralized hub of over 1,800 AI models from various providers. This catalog helps you discover and use AI models without starting from scratch. We discussed the benefits of using the catalog, faster development, cost savings, and leveraging pre-trained state-of-the-art models with Azure support and infrastructure. Then we explored the user interface of the model catalog, learning how to search for models by name or task and filter by collections like curate by Azure AI, Azure OpenAI, and by capabilities. This is how you find the right model for your needs quickly. We also delved in the different categories of models, curated models, popular open source and third party models, then we also have the Azure OpenAI models, the [Hugging Face](../../Glossary/Service/Hugging%20Face.md) models, and of course the industry and partner models. Then we had a look at the model cards and understand sample inferences, so we know what a model does, its strengths, limitations, and also see examples of its outputs before using it. We also saw that Azure provides benchmarks and comparisons, so we can compare model performances on standard data sets, helping us make data-driven decisions.
>
> **[1:34](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/recap?u=76281980&t=94)** Using all that, we talked about selecting the right model, considering your scenario requirements, and choosing a model that best fits those needs. It's not always the most powerful model, it's the most appropriate one for the job that wins. And then we moved into the practical side, deployment options. We explained the difference between deploying on managed compute versus using serverless API. Each has pros and cons, and knowing when to use which is key for efficiency. So at the last, three takeaways. The Azure AI model catalog simplifies the journey of adopting AI. It provides the models, the information to choose them, and the tools to deploy and consume them. For businesses, this means you can bring advanced AI capabilities into your [products](../../Skills/Software%20Development/Microsoft%20Products.md) with less time and risk. For developers, it means you can focus on building the solution rather than wrangling ML models and infrastructure from scratch. And we also saw the importance of evaluating models responsibly, not just grabbing one, but checking if it's right for the job, which ties into building effective and ethical [AI Solutions](../../Skills/Software%20Development/AI%20Solutions.md). So now, don't hesitate to explore the catalog yourself. Try out a few models in the playground, deploy a test endpoint, and integrate it into a little project. The hands-on experience will reinforce what we've covered.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (8), [Hugging Face](../../Glossary/Service/Hugging%20Face.md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1), [AI Solutions](../../Skills/Software%20Development/AI%20Solutions.md) (1)
> **CLI Commands:** find (1), make (1)
> **Cross-References:** we discussed (1), we talked about (1)
> **Env Vars:** api (1)
> **Speakers:** - [instructor] (1)

#### [Additional resources for continued learning](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/additional-resources-for-continued-learning?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/azure-ai-for-developers-using-the-azure-ai-model-catalog/additional-resources-for-continued-learning?u=76281980&t=0)** - [Instructor] Even though our course is concluding, your learning doesn't have to stop here. I want to point you to some additional resources that can help you deepen your understanding and stay updated on [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) AI model catalog and related services. On the [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) Learn page concerning the model catalog, you will be able to stay up to date with the latest changes in the tool. Now, if you want more details about how to make use of the AI Foundry SDK, or the AI Inference Library in [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md), or even in C, there are plenty of examples to be find in their documentation. And finally, do have a look at the [Hugging Face](../../Glossary/Service/Hugging%20Face.md) community sites to learn more about incredible open source models that are getting built by the community. Now, with all those resources and your new knowledge, you are well equipped to leverage Azure's AI model catalog to its fullest. So good luck on your AI projects, and remember, the AI landscape changes quickly, so keep learning and stay curious.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (2), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1), [Hugging Face](../../Glossary/Service/Hugging%20Face.md) (1)
> **CLI Commands:** make (1), python (1), find (1)
> **Env Vars:** sdk (1)
> **Speakers:** - [instructor] (1)


## Instructor

- [Sammy Deprez](../../Instructors/Artificial%20Intelligence%20(AI)/Sammy%20Deprez.md)

## Resources

- Exercise files available
- [GitHub Repository](https://github.com/LinkedInLearning/azure-ai-for-developers-using-the-azure-ai-model-catalog-2129244)

## Skills Covered

- Microsoft Azure

## Path Context

### In [Build AI Products Using Azure AI Services in Your Development Lifecycle](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Build%20AI%20Products%20Using%20Azure%20AI%20Services%20in%20Your%20Development%20Lifecycle.md)
← [Azure AI for Developers- LLMs and SLMs](Azure%20AI%20for%20Developers-%20LLMs%20and%20SLMs.md) | **3 of 8** | [Azure AI for Developers- OpenAI Services and Generative AI Models](Azure%20AI%20for%20Developers-%20OpenAI%20Services%20and%20Generative%20AI%20Models.md) →

## Appears In

- [Build AI Products Using Azure AI Services in Your Development Lifecycle](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Build%20AI%20Products%20Using%20Azure%20AI%20Services%20in%20Your%20Development%20Lifecycle.md)

## Related Courses

_Courses sharing skills:_

- [Blockchain for Developers- Hyperledger Fabric on Azure](../Cybersecurity/Blockchain%20for%20Developers-%20Hyperledger%20Fabric%20on%20Azure.md) — Microsoft Azure
- [Choosing A Cloud Platform For Developers Aws Azure And Gcp](../Cloud%20Computing/Choosing%20A%20Cloud%20Platform%20For%20Developers%20Aws%20Azure%20And%20Gcp.md) — Microsoft Azure
- [Azure DevOps for Beginners](../Cloud%20Computing/Azure%20DevOps%20for%20Beginners.md) — Microsoft Azure
- [Azure Storage Essential Training (2021)](../Cloud%20Computing/Azure%20Storage%20Essential%20Training%20(2021).md) — Microsoft Azure
- [Building a Web Application on Microsoft Azure](../Cloud%20Computing/Building%20a%20Web%20Application%20on%20Microsoft%20Azure.md) — Microsoft Azure

---

[↑ Back to top](#)