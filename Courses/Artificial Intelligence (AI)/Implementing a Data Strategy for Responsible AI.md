---
type: course
cssclasses:
  - lle-course
  - lle-level-intermediate
slug: implementing-a-data-strategy-for-responsible-ai
url: "https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai"
duration_minutes: 90
duration: 1h 30m
level: Intermediate
updated: 4/1/2025
learners: 3112
skills:
  - Responsible AI
  - Data Strategies
  - Artificial Intelligence (AI)
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/D4D0DAQHsm6JlzymJKg/learning-public-crop_675_1200/B4DZW137wvGkAc-/0/1742513093978?e=2147483647&amp;v=beta&amp;t=eJ19CbJNGd2i1F0man-LJ7pHSI_VxOZp6L9T-mSbyVs"
linkedin_topic: Artificial Intelligence (AI)
learning_paths:
  - '[Responsible AI Foundations](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Responsible%20AI%20Foundations.md)'
  - '[Building AI Products- Implementing Responsible AI Professional Certificate by LinkedIn Learning](../../Paths/Artificial%20Intelligence%20(AI)/Professional%20Certificates/Building%20AI%20Products-%20Implementing%20Responsible%20AI%20Professional%20Certificate%20by%20LinkedIn%20Learning.md)'
prev_courses:
  - '[Using Generative AI Ethically at Work](Using%20Generative%20AI%20Ethically%20at%20Work.md)'
  - '[Welcome To The Building Ai Products Implementing Responsible Ai Professional Certificate](Welcome%20To%20The%20Building%20Ai%20Products%20Implementing%20Responsible%20Ai%20Professional%20Certificate.md)'
next_courses:
  - '[The State of AI and Copyright](The%20State%20of%20AI%20and%20Copyright.md)'
  - '[Learning XAI- Explainable Artificial Intelligence](Learning%20XAI-%20Explainable%20Artificial%20Intelligence.md)'
path_nav: '[{"path":"Responsible AI Foundations","position":3,"total":5,"prev":"Using Generative AI Ethically at Work","next":"The State of AI and Copyright"},{"path":"Building AI Products- Implementing Responsible AI Professional Certificate by LinkedIn Learning","position":2,"total":7,"prev":"Welcome To The Building Ai Products Implementing Responsible Ai Professional Certificate","next":"Learning XAI- Explainable Artificial Intelligence"}]'
path_count: 2
tags:
  - course
  - topic/artificial-intelligence
  - topic/data-science
  - topic/security
  - topic/software-development
  - skill/responsible-ai
  - skill/data-strategies
  - skill/artificial-intelligence-ai
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Artificial%20Intelligence%20%28AI%29/Implementing%20a%20Data%20Strategy%20for%20Responsible%20AI.md)

![Implementing a Data Strategy for Responsible AI](https://media.licdn.com/dms/image/v2/D4D0DAQHsm6JlzymJKg/learning-public-crop_675_1200/B4DZW137wvGkAc-/0/1742513093978?e=2147483647&amp;v=beta&amp;t=eJ19CbJNGd2i1F0man-LJ7pHSI_VxOZp6L9T-mSbyVs)

# Implementing a Data Strategy for Responsible AI

> This course provides an in-depth understanding of the data considerations, implications and issues commonly observed throughout the AI product development lifecycle. Instructor Brandeis Marshall takes you through the iterative process of moving from a business problem to an AI solution that solves that problem. Explore data organization tactics, data quality and diversity needs, continuous data up

> [LinkedIn Learning](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai) | 1h 30m | Intermediate | 3K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (1 videos)
  - [Data strategy essentials for responsible generative AI](#data-strategy-essentials-for-responsible-generative-ai)
- [**1. Data Strategy Basics for Responsible AI**](#1-data-strategy-basics-for-responsible-ai) (5 videos)
  - [Origins of data](#origins-of-data)
  - [Transparency: What happens to data](#transparency-what-happens-to-data)
  - [Accountability: Data-guiding decision](#accountability-data-guiding-decision)
  - [Governance: Data ethics and data equity](#governance-data-ethics-and-data-equity)
  - [Data and the AI development lifecycle](#data-and-the-ai-development-lifecycle)
- [**2. Data Preparation**](#2-data-preparation) (4 videos)
  - [Expansion of data sources](#expansion-of-data-sources)
  - [Real-time data processing](#real-time-data-processing)
  - [Scalability and efficiency changes](#scalability-and-efficiency-changes)
  - [Enhanced data governance](#enhanced-data-governance)
- [**3. Model Building**](#3-model-building) (4 videos)
  - [Foundation models of generative AI](#foundation-models-of-generative-ai)
  - [Adapting foundation models](#adapting-foundation-models)
  - [Scaling foundation models](#scaling-foundation-models)
  - [Societal impacts of foundation models](#societal-impacts-of-foundation-models)
- [**4. Model Training and Tuning**](#4-model-training-and-tuning) (4 videos)
  - [Securing generative AI](#securing-generative-ai)
  - [Fine-tuning fundamentals](#fine-tuning-fundamentals)
  - [Fine-tuning methods](#fine-tuning-methods)
  - [Retrieval augmented generation](#retrieval-augmented-generation)
- [**5. Model Deployment**](#5-model-deployment) (4 videos)
  - [Model deployment strategies](#model-deployment-strategies)
  - [Batch deployment](#batch-deployment)
  - [API endpoint integration](#api-endpoint-integration)
  - [Real-time response systems](#real-time-response-systems)
- [**6. Model Management**](#6-model-management) (5 videos)
  - [Model management strategies](#model-management-strategies)
  - [Data versioning](#data-versioning)
  - [Code versioning](#code-versioning)
  - [Experiment tracking](#experiment-tracking)
  - [Model monitoring](#model-monitoring)
- [**Conclusion**](#conclusion) (1 videos)
  - [Next steps](#next-steps)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Data strategy essentials for responsible generative AI](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/data-strategy-essentials-for-responsible-generative-ai?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/data-strategy-essentials-for-responsible-generative-ai?u=76281980&t=0)** - Are you uncertain if you're following [Responsible AI](../../Skills/Artificial%20Intelligence%20(AI)/Responsible%20AI.md) practices when using [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md)? You may feel that they are at odds with each other, but they aren't. You need to understand how to integrate responsible actions and having a clear data strategy is your entry point. In this course, I'll teach you data considerations, implications, and issues commonly observed throughout the [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) [Product Development](../../Skills/Software%20Development/Product%20Development.md) lifecycle. We'll walk through the stages of development, highlighting data approaches and methods that support responsible generative AI uses. You'll also learn to identify key features and functionalities of existing generative AI tools as to support responsible data and AI activities. Hi, I am Brandeis Marshall, a former college professor, turn data learning entrepreneur, and implementing a robust data strategy is my strength. So let me be your personal coach as we outline data strategy together. Let's get started.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md) (2), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2), [Responsible AI](../../Skills/Artificial%20Intelligence%20(AI)/Responsible%20AI.md) (1), [Product Development](../../Skills/Software%20Development/Product%20Development.md) (1)
> **Speakers:** - are (1)


### 1. Data Strategy Basics for Responsible AI

[↑ Back to Table of Contents](#table-of-contents)

#### [Origins of data](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/origins-of-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/origins-of-data?u=76281980&t=0)** - [Instructor] So what's your definition of data? No, seriously. This isn't a trivial question. How would you or do you explain data to someone else? Here's my description. Data is the raw elements assumed or known to be facts that have been gathered for reference. Let's break this down a bit. Data has been showcased as neutral and objective. It's also promoted as, "Not taking sides." We've been in the data industry long enough to know that the perception of data isn't the reality of data. Data comes in many, many [Forms](../../Skills/Web%20Development/Forms.md). Data are commonly referred to as numbers, but data are also text, audio, visual, media, graphs and charts. And we create data with each tech tool we interact with every day. To help us manage our work and home lives, we regularly use web-based email clients and digital calendars to keep track of the high priority activities. There's a suite of systems and platforms tap to help us manage our roles better. And of course, we adopt the use of other apps for [Banking](../../Skills/Software%20Development/Banking.md), entertainment, and the like. The origins of data starts and ends with us.
>
> **[1:37](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/origins-of-data?u=76281980&t=97)** While tech tools intend to help us navigate the creation, use, tracking, and monitoring of data gathered over time. While we're part of the AI tool app and platform development team, let's never lose sight of our own data consumption and production cycle. It'll make us better stewards of transparency, [Accountability](../../Skills/Data%20Science/Accountability.md), and governance within the AI ecosystem.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Forms](../../Skills/Web%20Development/Forms.md) (1), [Banking](../../Skills/Software%20Development/Banking.md) (1), [Accountability](../../Skills/Data%20Science/Accountability.md) (1)
> **CLI Commands:** make (1)
> **Speakers:** - [instructor] (1)

#### [Transparency: What happens to data](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/transparency-what-happens-to-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/transparency-what-happens-to-data?u=76281980&t=0)** - [Instructor] There's over eight billion people in the world, but only a few million work directly on developing AI tools. You're in a very unique position. You're one of the very few people who understands and sees how data is translated. You see how lines of code turn into [Algorithms](../../Skills/Software%20Development/Algorithms.md), algorithms are tested for quality and performance using curated data sets. These algorithms are knit together to grow into systems, and these systems are packaged into tools and platforms so that individuals and company can use them. At each point of translation, you've grown accustomed to navigating a series of assumptions and presumptions of the data. Data in its truest form is inherently messy. That's why [Metadata](../../Skills/Web%20Development/Metadata.md) exists. Metadata helps you better understand the context of the data you're trying to work with. Now, data moves through five major stages. First is acquire, where you're data collecting and capturing. Next is clean, where you're organizing and annotating. Then there's use and reuse, where you're analyzing and visualizing. Next up, publish,
>
> **[1:33](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/transparency-what-happens-to-data?u=76281980&t=93)** where you're aggregating and sharing new data elements. And last, archive, where you're curating, indexing, or destroying existing data elements. The output of each stage serves as input into the next one, and with that, [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) and quality needs to be reaffirmed by you as one of the stewards of transparency. You're clear-eyed in your work life. That data is a digitized construct where a certain structure has been imposed on it. Data also has a limiting aspect since data's context can't be contained within a digital infrastructure. Your most basic aim is to be an effective communicator on the realistic outcomes stemming from the work you do. You and your fellow developers establish team-based data practices and processes that share their potential helpful and harmful impacts as data traverses the pipeline. Being more transparent about how your algorithms, systems, and tools work is a good and necessary first step. Now that you're aware of what's happening, it's crucial for AI development to integrate those responsibility practices.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (4), [Metadata](../../Skills/Web%20Development/Metadata.md) (2), [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) (1)
> **Definitions:** is a  (2)
> **Speakers:** - [instructor] (1)

#### [Accountability: Data-guiding decision](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/accountability-data-guiding-decision?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/accountability-data-guiding-decision?u=76281980&t=0)** - [Instructor] You've likely participated in multiple company-wide strategic reviews and evaluations. The third party consulting firm delivers the final comprehensive report with suggested recommendations to company leadership. And you know what happens next. First, an internal working group is formed to deliver a report that outlines the feasibility of implementing the suggestions. Then that internal working group is quietly disbanded after a year or so, after submitting their report to company leadership. And lastly, both reports collect dust on the digital shelf and never looked at again. Robust [Accountability](../../Skills/Data%20Science/Accountability.md) tactics is the next major part of building and sustaining a more [Responsible AI](../../Skills/Artificial%20Intelligence%20(AI)/Responsible%20AI.md) company. An organization's response to its AI systems failing customers is indicative of their corporate citizenship. Corporate citizens move from intention to actions in the three stages. First comes acknowledgement, meaning the full recognition of their tech's roles in society. Second is acceptance of their continual responsibility for their tech's role. They know that one-off actions won't suffice.
>
> **[1:38](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/accountability-data-guiding-decision?u=76281980&t=98)** Third comes atonement, which is the act of making reparations for wrongs, such as actions taken to correct prior wrongdoings made by the company. Many data and AI teams agree on a core principle. Data guides people and making decisions affecting other people. So data and AI teams become the primary guardians in managing accountability practices. The human in the loop approach helps ensure that people are steering the accuracy, reliability, and adaptability directions, not AI systems. [OCED.ai](https://OCED.ai) has curated a list of over 100 metrics to help data and AI teams wrangle the accuracy, reliability, and adaptability of their AI models and systems. Many companies concentrate their accountability efforts on keeping tabs on their [Data Quality](../../Skills/Data%20Science/Data%20Quality.md) scores, data availability percentages, rate of data incidents, and data uses and adoption rates. Some companies align their accountability practices around the FAIR principles, which stands for findable, such that [Metadata](../../Skills/Web%20Development/Metadata.md) and data can easily be found for both humans and computers.
>
> **[3:17](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/accountability-data-guiding-decision?u=76281980&t=197)** Accessible, so that people know how that data can be accessed via proper credentialing. Interoperable, where data needs to effectively work with other applications for downstream activities like analysis. And reusable, so that data can be optimized for reuse and repurpose. Transparency and accountability practices have been discussed, guess what's remaining? That's right, governance. Frameworks and guiding principles help you and the companies that employ you, to standardize how transparency and accountability protocols are sustained for the long-term.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Accountability](../../Skills/Data%20Science/Accountability.md) (6), [Responsible AI](../../Skills/Artificial%20Intelligence%20(AI)/Responsible%20AI.md) (1), [Data Quality](../../Skills/Data%20Science/Data%20Quality.md) (1), [Metadata](../../Skills/Web%20Development/Metadata.md) (1)
> **Env Vars:** oced (1), fair (1)
> **URLs:** [oced.ai](https://oced.ai) (1)
> **Definitions:** stands for (1)
> **Analogies:** such as (1)
> **Speakers:** - [instructor] (1)

#### [Governance: Data ethics and data equity](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/governance-data-ethics-and-data-equity?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/governance-data-ethics-and-data-equity?u=76281980&t=0)** - [Instructor] Many teams work in silos when building their more responsible data and AI practices. Here's where data and [AI Governance](../../Skills/Artificial%20Intelligence%20(AI)/AI%20Governance.md) is instrumental. Companies that seek to coordinate their data and AI governance require intentional leadership, strategy, and execution plans. Data and AI governance involves the administration of equity and decency. It takes dedicated talent, time, and effort. Companies start with establishing a common language around their data and AI governance. One key term is [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md). My definition has two parts: creating systemic ways that promotes responsible and sustainable use of data and identifying, defending, and recommending right and wrong conduct when it comes to data. For example, General Data Protection Regulation, or GDPR, took effect in 2018. Companies have been aligning their customer relationship data operations to be in GDPR compliant. That entails providing structures, not only around transparency and [Accountability](../../Skills/Data%20Science/Accountability.md), but also confidentiality, accuracy,
>
> **[1:35](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/governance-data-ethics-and-data-equity?u=76281980&t=95)** data minimization, storage limitation, and purpose limitation. Another key term is data equity. This definition is relatively simple, but its implementation remains an open challenge. Data equity focuses on building and implementing a set of principles and practices that are rooted in justice and inclusivity throughout the data pipeline. Data equity in practice has been interpreted as risk management by data and AI industries. One comprehensive attempt to capture and carry out data equity was created by the National Institute of Standards and Technology, or [NIST](../../Skills/IT%20Help%20Desk/NIST.md). NIST's [Artificial Intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) [Risk Management Framework](../../Skills/IT%20Help%20Desk/Risk%20Management%20Framework%20(RMF).md), or AI RMF, serves as a practical guide for companies to center people in AI development. NIST's AI RMF consists of four pillars. Govern sits at the core to facilitate an inclusive culture of risk management. Map establishes the context of the data flowing through AI systems and helps articulate those risks. Measure focuses on the metrics, tools,
>
> **[3:10](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/governance-data-ethics-and-data-equity?u=76281980&t=190)** and methodologies used to assess and evaluate potential risks. And lastly, there's manage, which is concerned with tracking data and AI risk management treatments. While we've grouped data and AI together, the ways in which you'd handle data and build AI systems are quite distinct. We'll delve into those differences next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [AI Governance](../../Skills/Artificial%20Intelligence%20(AI)/AI%20Governance.md) (4), [NIST](../../Skills/IT%20Help%20Desk/NIST.md) (3), [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) (1), [Accountability](../../Skills/Data%20Science/Accountability.md) (1), [Artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) (1)
> **Env Vars:** nist (3), gdpr (2), rmf (2)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Data and the AI development lifecycle](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/data-and-the-ai-development-lifecycle?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/data-and-the-ai-development-lifecycle?u=76281980&t=0)** - [Instructor] The connection between data and AI is undeniable. Data fuels the [Algorithms](../../Skills/Software%20Development/Algorithms.md) that make up AI systems, tools, and platforms. There's so much conversation about AI that data gets lost in the shuffle. AI wouldn't exist without data. Getting your relationship with data on track only better supports your AI development process. Most companies overlook or ignore this interdependence. Companies are currently coming to terms with AI's power. It can serve as a tool to potentially gain competitive advantage, boost operational efficiency, and automate repetitive tasks. It can also deliver harms that perpetuate false information, sidestep confidentiality, and infringe on people's [Privacy](../../Skills/Data%20Science/Privacy.md). So a separate data life cycle operates within each stage of the AI development life cycle. While many variations of the data life cycle exist, the more accurate representation performed by enterprise companies consists of six [Data Management](../../Skills/Software%20Development/Data%20Management.md) phases. These phases are self-explanatory. One is to create, capture, and collect the data. Next comes organize and storage of data elements.
>
> **[1:38](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/data-and-the-ai-development-lifecycle?u=76281980&t=98)** Third is use and analysis of the stored data to reveal usable insights. Fourth is sharing these new-found data assets to relevant parties. Fifth involves the reuse and maintenance of these data findings. And lastly, there's the archival and destruction of data when it's deemed irrelevant to the company. Then we have the AI development life cycles. The [Predictive AI](../../Skills/Artificial%20Intelligence%20(AI)/Predictive%20AI.md) development life cycle has seven phases, while the [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) project life cycle has four. For predictive AI development life cycles, you're likely familiar with each phase. Problem definition and requirement analysis starts us off. [Data Collection](../../Skills/Data%20Science/Data%20Collection.md) and preparation comes next. Then there's model selection and training. Data development follows, with model evaluation and validation closing out the model creation cycle. The model is then deployed and integrated into existing systems. And lastly, we enter the monitoring and maintenance phase. The generative AI project life cycle
>
> **[3:11](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/data-and-the-ai-development-lifecycle?u=76281980&t=191)** goes a little like this. Phase one is scope, which defines the use case. Phase two is select, that focuses on either choosing an existing model or pre-training your own. Phase three involves adapting and aligning your model. Last up comes application integration in stage four. You'll notice that predictive and generative AI life cycles operate very similarly. We'll discuss data's role across the intersection of the predictive and generative AI life cycles. We'll emphasize generative AI approaches in subsequent chapters.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (5), [Predictive AI](../../Skills/Artificial%20Intelligence%20(AI)/Predictive%20AI.md) (2), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1), [Privacy](../../Skills/Data%20Science/Privacy.md) (1), [Data Management](../../Skills/Software%20Development/Data%20Management.md) (1)
> **CLI Commands:** make (1)
> **Speakers:** - [instructor] (1)


### 2. Data Preparation

[↑ Back to Table of Contents](#table-of-contents)

#### [Expansion of data sources](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/expansion-of-data-sources?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/expansion-of-data-sources?u=76281980&t=0)** - [Instructor] AI lifecycles all start at the same place: the data. And for the [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) project lifecycle, the goal is to clarify an appropriate use case to anchor the [Product Development](../../Skills/Software%20Development/Product%20Development.md) process. Having the right data that's of quality and quantity is a standard requirement, but the protocols concerning data sourcing don't follow an industry standard. The opaqueness around where the data comes from has become a top concern for customers and companies alike. Companies want to make sure that their data creation and/or [Data Collection](../../Skills/Data%20Science/Data%20Collection.md) methods are performed in lawful ways. They want to be clear on the originating source of the data. There are four common ways to obtain data for AI [products](../../Skills/Software%20Development/Microsoft%20Products.md). There's web scraping, public datasets, customer data, or synthetic data generation. A web scraping, a popular choice, uses software to extract content from webpages. A growing number of applications exists to help you do this with relative ease, but you run the high risk of gathering poor-quality data and infringing on others intellectual property.
>
> **[1:35](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/expansion-of-data-sources?u=76281980&t=95)** It's best to pass on this option. Next comes public datasets. With a simple search using your favorite internet browser, you can find a slate of already-made, curated datasets. They range in format type, number of rows, task or application, creative commons, license category, and modality. For example, [Hugging Face](../../Glossary/Service/Hugging%20Face.md) offers a versatile collection of datasets for you to choose from. Then you have the choice of using customer data, which comes with greater risks. On the positive note, you already have your customer's data, including buy history, account profile details, and other content. So you could design your AI product around your ideal customers. On the negative side, you have to be diligent in protecting your customer's sensitive information, adhering to [Privacy](../../Skills/Data%20Science/Privacy.md) laws, and getting your customer's consent. Lastly, there's synthetic data generation. Synthetic data are made up and manufactured content originating from a statistical formula. They're based on real customer data, for example, with the intent of not introducing
>
> **[3:10](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/expansion-of-data-sources?u=76281980&t=190)** any sensitive information. Synthetic data generation is an AI process in itself, which has an expensive upfront cost to companies. If done well, it could be worth the costs. So there you have it, four choices on where you can source your data. Hope that this has given you clarity on which options would work best for your AI project. Next, we'll discuss preparing your data for the AI development process.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Product Development](../../Skills/Software%20Development/Product%20Development.md) (1), [Data Collection](../../Skills/Data%20Science/Data%20Collection.md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1), [Hugging Face](../../Glossary/Service/Hugging%20Face.md) (1)
> **CLI Commands:** make (1), find (1)
> **Definitions:** is a  (1), is an  (1)
> **Analogies:** for example (2)
> **Best Practices:** it's best to (1)
> **Speakers:** - [instructor] (1)

#### [Real-time data processing](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/real-time-data-processing?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/real-time-data-processing?u=76281980&t=0)** - [Narrator] One of the distinctive features of [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md) is for them to ingest and find connections for new data quickly. The relevancy and accuracy of these new connections can be unreliable. There are both benefits and challenges to [Real-Time](../../Skills/Database%20Management/Real-Time.md) [Data Processing](../../Skills/Database%20Management/Data%20Processing.md) for [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md). The four prevalent benefits include improved accuracy that's gained by the AI models incorporating the most recent data and revising predictions instantly. And then there's anomaly detection, which quickly recognizes abnormal behavior patterns with the data stream. Third is the dynamic outcomes that can be provided in a timely fashion to decision makers. These outcomes can be insightful as changing data conditions can alter which next step will be taken. And lastly, personalized experiences can be crafted given generative AI's ability to tailor content. Now, on the flip side, the challenges are what you may expect. [Data Quality](../../Skills/Data%20Science/Data%20Quality.md) issues arise when inconsistencies are introduced into the generative AI system. For example, timeliness, freshness, or completeness could be at odds with each other
>
> **[1:39](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/real-time-data-processing?u=76281980&t=99)** or the usability or validity checks can't be resolved. Latency issues involve a slower than expected response time issue. Latency at one step of the data process stifles and bottlenecks the process downstream. This lag can lead to overclocking, system stalls, and data loss. [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) is the other big challenge. The computational load to process huge amounts of data can be too demanding on AI models and systems. Sometimes you'll experience latency issues as a precursor to scalability difficulties. If so, it's likely time to break up the data uploads into smaller chunks so the AI models and systems can handle them with greater ease. There's actually more to discuss when it comes to scalability and realtime data processing. We need to better understand how scalability impacts efficiency and vice versa. We'll hop into that next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (4), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (3), [Data Processing](../../Skills/Database%20Management/Data%20Processing.md) (2), [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md) (1), [Real-Time](../../Skills/Database%20Management/Real-Time.md) (1)
> **CLI Commands:** find (1)
> **Analogies:** for example (1)
> **Speakers:** - [narrator] (1)

#### [Scalability and efficiency changes](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/scalability-and-efficiency-changes?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/scalability-and-efficiency-changes?u=76281980&t=0)** - [Narrator] Regardless of the AI product type you're building, you're regularly weighing the [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) possibilities with their corresponding efficiency impacts. Hopefully, you're not making these decisions alone. Input from your data and AI practitioner coworkers would make it easier to decide and set up more consistent practices. Balancing scalability and efficiency is rooted in avoiding garbage in garbage out. Commonly garbage in, garbage out refers to input data being of poor quality. But for [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md), it also includes effective [Data Management](../../Skills/Software%20Development/Data%20Management.md) and observing computational limits. You have to ensure that you don't overload any AI model with data, especially during the test and validation phase. The last thing you want is for the ingestion of too much data to stall your [Data Processing](../../Skills/Database%20Management/Data%20Processing.md) progress, or to introduce data incompleteness given the dropping of data packets so you slowly increase data workloads while checking that there's little to no performance degradation. In addition to recalibrating data workloads and performing better [Data Cleaning](../../Skills/Data%20Science/Data%20Cleaning.md), model architecture optimizations offer ways
>
> **[1:35](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/scalability-and-efficiency-changes?u=76281980&t=95)** to help manage generative AI efficiently. Model architecture optimizations come in three [Forms](../../Skills/Web%20Development/Forms.md). Efficient architectures, model pruning, and quantization. Since different architectures are best suited for different data types, it'll be important to select an architecture that aligns to the use case's most predominant data type. Model pruning is another option to improve or maintain efficiency when scaling. Model pruning attempts to remove unnecessary layers as a means of reducing the model size, and there are a number of pruning techniques such as weight pruning, magnitude base pruning, and distillation. In essence, each technique's goal is removing less important connections within the network. Quantization offers yet another option for making generative AI more efficient, given scaling demands. It sets out to reduce the precision of model parameters, which results in lowering computational cost. Quantization can happen after a pre-trained model has completed as part of the training phase are targeted based on the channel. As you can see, there are many data
>
> **[3:09](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/scalability-and-efficiency-changes?u=76281980&t=189)** and AI approach options to choose from. This can lead you to have ethical concerns or wondering about the ethical implications of your work. We'll discuss these next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (3), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (2), [Data Management](../../Skills/Software%20Development/Data%20Management.md) (1), [Data Processing](../../Skills/Database%20Management/Data%20Processing.md) (1), [Data Cleaning](../../Skills/Data%20Science/Data%20Cleaning.md) (1)
> **CLI Commands:** make (1)
> **Definitions:** refers to (1)
> **Prerequisites:** set up (1)
> **Speakers:** - [narrator] (1)

#### [Enhanced data governance](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/enhanced-data-governance?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/enhanced-data-governance?u=76281980&t=0)** - [Instructor] Getting your data into a valuable form isn't just a technical exercise of data translation, it's a [Data Governance](../../Skills/Data%20Science/Data%20Governance.md) one too. You're part of your organization's ecosystem in ensuring accessible, usable, secure, and trustworthy data. Data governance starts at being General Data Protection Regulation, or GDPR, compliant. GDPR compliance includes, one, ensuring that data is collected and stored securely, two, informing individuals of how their data is being used, and three, allowing individuals to see, amend, or delete their data. Those first three compliant directives are defensive measures that strictly adhere to regulations. They're also more protective approaches to help prevent breaches. The vast majority, nearly 80% of companies, are working on fully implementing these defensive strategies. GDPR compliance also includes offensive measures. They're intended to be proactive in finding vulnerabilities before these vulnerabilities cause larger problems. So, four, having a [Privacy](../../Skills/Data%20Science/Privacy.md) policy
>
> **[1:34](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/enhanced-data-governance?u=76281980&t=94)** that is easy to find, read and understand, five, reviewing third-party services and vendors, and ensuring they are GDPR compliance, and six, appoint a data protection officer if your organization's core activities involve processing sensitive data or monitoring individuals at a large scale. GDPR compliance is an important and big lift. Organizations work on securing their data through access control mechanisms. Access control features allow a database administrator to limit who can access and modify data based upon their roles and permissions. To protect their stakeholders' sensitive data, organizations implement data masking and data anonymization protocols. Data masking replaces the true personal identifiable information, or PII, with fake equivalents, while data anonymization erases or encrypts PII instead. Nearly three out of every four organizations are performing [Data Quality](../../Skills/Data%20Science/Data%20Quality.md) checks as part of their GDPR compliance implementation. These checks routinely validate the organization's data
>
> **[3:10](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/enhanced-data-governance?u=76281980&t=190)** for accuracy and completeness as to head off [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) issues. And nearly four out of every 10 organizations are performing data risk assessments. These assessments identify potential data risks and vulnerabilities before they cause cascading, expensive consequences. You've learned several strategic and tactical ways to be in compliance. Check with your industry and organization for other regulatory expectations. Now that we've prepared our data, we're moving on to build our AI model.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Governance](../../Skills/Data%20Science/Data%20Governance.md) (2), [Privacy](../../Skills/Data%20Science/Privacy.md) (1), [Data Quality](../../Skills/Data%20Science/Data%20Quality.md) (1), [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) (1)
> **Env Vars:** gdpr (6), pii (2)
> **CLI Commands:** find (1)
> **Definitions:** is an  (1)
> **Speakers:** - [instructor] (1)


### 3. Model Building

[↑ Back to Table of Contents](#table-of-contents)

#### [Foundation models of generative AI](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/foundation-models-of-generative-ai?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/foundation-models-of-generative-ai?u=76281980&t=0)** - [Instructor] [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) had its public release in late 2022. This meant that people with little to no background could both consume and produce new AI-aided tools. Some reports state that over 2,000 [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md) are currently available, and they span industries, sectors, and modalities. Popular ones include [Microsoft Copilot](../../Skills/Cloud%20Computing/Microsoft%20Copilot.md), [GitHub Copilot](../../Skills/Software%20Development/GitHub%20Copilot.md), [Midjourney](../../Skills/Artificial%20Intelligence%20(AI)/Midjourney.md), Grammarly, DALLE-3, and [Google Gemini](../../Skills/Software%20Development/Google%20Gemini.md). The backbone of generative AI lies in its neural network architecture. This architecture has its foundation in [Deep Learning](../../Skills/Artificial%20Intelligence%20(AI)/Deep%20Learning.md) with a general framework of connected layers. The input layer receives data from various sources, and hidden layers use the Inputs features to make an algorithmic guess of the relationship between the existing inputs. The output layer produces new data, given the statistical guesses computed within the hidden layers. The transformer model combines this neural network architecture with unsupervised learning approaches. The hidden layers consist of encoding and decoding stages. The encoding hidden layers deconstruct the input
>
> **[1:36](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/foundation-models-of-generative-ai?u=76281980&t=96)** so that relationships can be more easily realized, and the decoding hidden layers help connect the encoder's output to the best map to the target sequence using advanced prediction models. The transformer model is commonly used to process sequential text data. You usually don't hear transformer unless provided in the formal name of GPT, Generative Pretrained Transformer. [Natural language processing](../../Skills/Artificial%20Intelligence%20(AI)/Natural%20Language%20Processing%20(NLP).md) tasks like text summarization and question/answering are frequent applications. The transformer model isn't only applicable to text, though. Generative AI also can be performed on images, music, speech, code, and so on. The diffusion model built using the transformer framework helps to create images. These new images are made by slowly reducing what's deemed noise from the input layer. You've seen an improvement in the image generation quality, and more realistic imagery output as a result. The text-to-image generation, for instance, has broadened accessibility and brought more narratives to life.
>
> **[3:10](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/foundation-models-of-generative-ai?u=76281980&t=190)** Now that we've covered the fundamentals, let's move on to the techniques that allow you to further shape generative AI outputs.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (4), [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md) (1), [Microsoft Copilot](../../Skills/Cloud%20Computing/Microsoft%20Copilot.md) (1), [GitHub Copilot](../../Skills/Software%20Development/GitHub%20Copilot.md) (1), [Midjourney](../../Skills/Artificial%20Intelligence%20(AI)/Midjourney.md) (1)
> **Env Vars:** dalle (1), gpt (1)
> **CLI Commands:** make (1)
> **Tools:** github (1)
> **Analogies:** for instance (1)
> **Speakers:** - [instructor] (1)

#### [Adapting foundation models](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/adapting-foundation-models?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/adapting-foundation-models?u=76281980&t=0)** - [Instructor] In building [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) models, you recognize the initial crucial step involves getting the training of that model correct. The model starts as an empty shell with random initializations of the model's parameters. It hasn't activated any of the transformer architecture's components yet, using mathematical operations and [Statistics](../../Skills/Data%20Science/Statistics.md). Your model needs to be trained using a massive dataset. The architecture's components can be weighed higher, lower, or not at all, given the model's objective. This pre-training phase includes the forward pass, where the model makes predictions for a batch of sample inputs from the training dataset. And then it measures the loss function to determine the difference between the model's predictions for each input and the, quote, "correct answers." The process iterates using an optimization algorithm until the goal is achieved. The three main techniques used to perform the task-specific training after the pre-training has been done are fine-tuning, adapters, or in-context learning. [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) works like this.
>
> **[1:35](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/adapting-foundation-models?u=76281980&t=95)** It further tweaks the pre-trained model by training it on a smaller, task-specific dataset. There's a risk of overfitting, which would render the model useless beyond the specific set of examples it was trained on. But your goal is to use fine-tuning to help improve the pre-trained model and predict more detailed, specialized concepts well. Now, one drawback of the pre-trained model is that their weights can't be changed, and the fine-tuning builds on top of it, which would limit your ability to customize. This is where adapters are useful. Adapters are small, modular neural network components that can be added to a pre-trained model. They are essentially new, task-specific layers. It's now possible to quickly customize your model for specialized tasks without requiring a full retraining of the entire pre-trained model. In-context learning, it serves as another alternative to fine-tuning, by responding to a new task request using a small set of examples, also called shots. This is a [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md) method applied as part of the prompt
>
> **[3:11](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/adapting-foundation-models?u=76281980&t=191)** with zero, one, or a few shots. In-context learning relies on a robust inference framework. Once you've successfully crafted a task-specialized pre-trained model, it's time to examine how these alterations impact your model at scale. This is the theme of our next lesson.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Statistics](../../Skills/Data%20Science/Statistics.md) (1), [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) (1), [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md) (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Scaling foundation models](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/scaling-foundation-models?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/scaling-foundation-models?u=76281980&t=0)** - [Narrator] The preparation work needed to build a well-functioning task-specific pre-trained model isn't your only consideration. It requires addressing the model's usefulness. In practical situations, your model can't be one size fits all. In order to be effective, your model has to balance several important factors. Staying flexible, given business strategy and market conditions may change. Optimizing costs as different models have different cost implications based on the use case and mitigating risks. By having a portfolio of models at your disposal, it'll ensure you're able to rebound from a shortcoming or failure from one specific approach. Pattern recognition approaches and probabilistic modeling conduct a healthy bulk of the groundwork by ensuring functionality of your model. Additional approaches like data augmentation, conditional generation and latent space representation are deployed to strengthen these models. Data augmentation creates synthetic data that expands existing data sets. It intends to improve the performance of models by preventing overfit.
>
> **[1:34](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/scaling-foundation-models?u=76281980&t=94)** It's also a good option if you have limited training data. Conditional generation also generates data, but it happens at the time of the task request. Typically called seeding. Conditional generation produces output based on specific conditions around a topic or sentiment. It's a good option when you're looking to fill in missing data. Now, don't get conditional generation confused with in context learning. We discussed last chapter. Here's the distinction. In-context learning adapts a model to a new tasks from a prompt, while conditional generation focuses on generating content based on the context from an existing model. Simply said, in-context learning therefore would happen before conditional generation. Latent space representation compresses complex data into lower dimensional representation. It helps to simplify complex [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) and reveal hidden patterns. AI models can better build relationships for similar data points while not creating connections for dissimilar data points.
>
> **[3:09](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/scaling-foundation-models?u=76281980&t=189)** It's a good option for detecting anomalies. In short, your task with building models that can process lots of data and handle complex patterns. You're also adapting to new inputs and trying to produce relevant, useful outputs. You may think and feel that your model building work is done. You've only contended with the scientific impact side of the equation, though. There's still a societal impact factors we have yet to consider and we'll get into these in the next lesson.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) (1)
> **Cross-References:** we discussed (1), in the next (1)
> **Speakers:** - [narrator] (1)

#### [Societal impacts of foundation models](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/societal-impacts-of-foundation-models?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/societal-impacts-of-foundation-models?u=76281980&t=0)** - [Instructor] Now that you've built this well-functioning task-specific pre-trained model, be aware of five common issues that still plague [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md). One, an adequate content filtering. Two, incomplete detection of manipulated content. Three, lack of adversarial robustness. Four, limited explainability and [Accountability](../../Skills/Data%20Science/Accountability.md), and five unsatisfactory [Privacy](../../Skills/Data%20Science/Privacy.md) safeguards. Now, not all output produced by [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) models is real, it's realistic though. Misinformation, hate speech, and other harmful content can be mixed in with the relevant content. Using advanced adaptive filtering along with human and automated content moderation [Algorithms](../../Skills/Software%20Development/Algorithms.md) could help address the inadequate content filtering issue. Inadequate content filtering became a problem, because manipulated content wasn't sufficiently detected before the output sequence ran. It would've been better to use content verification tools during the model building phase. So you want to minimize the spread of misinformation and harassment. Deep fake images, videos, and audio are well-known examples
>
> **[1:37](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/societal-impacts-of-foundation-models?u=76281980&t=97)** of these issues. Problem three is a lack of adversarial robustness. It means the model doesn't have the ability to maintain its performance when given intentionally deceptive input, so the model's reliability and trustworthiness are in doubt. All of the model's output is questionable. You may have to start your model building process from the beginning if this problem persists. Since generative AI tools operate differently, depending on whether it's text, images, video, or audio, it's imperative to have documentation on the modeled building process. This transparency starts with explainability, which is a human understandable interpretation of how the system works. The second part is accountability, which holds the people in charge of the system answerable for its actions. The legal, medical, finance, and insurance industries are heavily invested in ensuring there's adequate explainability and accountability measures conducted. In fact, these industries are legally bound to maintain in compliance with laws and policies, or they'll be heavily penalized.
>
> **[3:14](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/societal-impacts-of-foundation-models?u=76281980&t=194)** Problem five, unsatisfactory privacy safeguards occurs when sensitive, personally identifiable information is ingested and reproduced within generative AI systems. You can resolve this by anonymizing personal information, using data encryption techniques, and regularly conducting privacy impact assessments. Regardless, your chances of encountering a data breach or series of identity theft has just increased. Have you noticed how generative AI has a broader impact? This is why you should pause now to reflect on what you've helped to create. If both the scientific and societal impacts are sufficiently addressed, you're ready to continue training and tuning your model. We'll delve into these particulars in the next chapter.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Accountability](../../Skills/Data%20Science/Accountability.md) (3), [Privacy](../../Skills/Data%20Science/Privacy.md) (3), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (3), [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md) (2), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1)
> **Definitions:** is a  (2)
> **Cross-References:** in the next (1)
> **Warnings:** be aware (1)
> **Speakers:** - [instructor] (1)


### 4. Model Training and Tuning

[↑ Back to Table of Contents](#table-of-contents)

#### [Securing generative AI](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/securing-generative-ai?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/securing-generative-ai?u=76281980&t=0)** - [Instructor] The availability of open-source [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) systems have helped facilitate the surge of [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md) being released, and you've experienced that the quality of these quick-release tools are less than stellar. What has happened is that the models' training and tuning haven't gone through a rigorous testing sequence. You're mainly concerned with preventing data poisoning from infiltrating your AI systems and [large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md), or LLMs. Data poisoning is when data is intentionally changed to cause mistakes when training the LLM. For example, a bad actor would insert a hidden pattern, called a backdoor, into the training data. The model then learns to recognize this pattern and behaves maliciously when triggered. [Security Testing](../../Skills/Cybersecurity/Security%20Testing.md) methods help to identify and exploit LLMs' vulnerabilities. Developers, consumers, and third-party auditors can perform security testing. The common methods are data sanitization, adversarial testing, model verification, and output validation. Data sanitization either removes or anonymizes sensitive information from the dataset. It's intended to prevent data leaks.
>
> **[1:36](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/securing-generative-ai?u=76281980&t=96)** Adversarial testing evaluates the robustness and resilience of the LLM by generating and applying adversarial attacks. This way, vulnerability gaps can be reduced or closed. Model verification certifies the correctness and completeness of the model parameters. It's intended to prevent model stealing or extraction from the learned parameters. And output validation measures the quality and reliability of the LLM's output. Maliciously manipulating output can be detected and possibly corrected. Have you noticed that the security testing methods all center around the data? Data protection remains a cornerstone when developing generative AI [products](../../Skills/Software%20Development/Microsoft%20Products.md). LLMs pose [Privacy](../../Skills/Data%20Science/Privacy.md) and [Security Risk](../../Skills/Cybersecurity/Security%20Risk.md) to the data use. Consider limiting the amount and type of data that you share with LLMs, and reporting any data breaches or incidents. There's one last security approach you and your team should be performing for each generative AI system. It's AI [Red Teaming](../../Skills/Cybersecurity/Red%20Teaming.md). Originally an optional step, AI red teaming has become part of standard practice. It covers probing for security vulnerabilities
>
> **[3:15](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/securing-generative-ai?u=76281980&t=195)** and other system failures, such as the creation of potentially harmful content. Regardless of which security testing approaches you do, you'll have to navigate the adversarial threat landscape in the midst of executing other training and tuning protocols. Next up, we'll discuss the ins and outs of fine-tuning.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Security Testing](../../Skills/Cybersecurity/Security%20Testing.md) (4), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (3), [Red Teaming](../../Skills/Cybersecurity/Red%20Teaming.md) (2), [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md) (1), [Large language models](../../Skills/Artificial%20Intelligence%20(AI)/Large%20Language%20Models%20(LLM).md) (1)
> **Env Vars:** llm (3)
> **Analogies:** for example (1), such as (1)
> **Speakers:** - [instructor] (1)

#### [Fine-tuning fundamentals](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/fine-tuning-fundamentals?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/fine-tuning-fundamentals?u=76281980&t=0)** - [Instructor] Since you're familiar with the basic concept of [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) from the previous chapter, we're diving into the how-tos of setting up your [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) system with a quality customized pre-trained model, and it starts with selecting the appropriate pre-trained base model. You must decide which specific task you're customizing for. Is it text or image classification? Is it for text generation? Or could it be object detection or image segmentation? By deciding the task, you're inherently figuring out the primary data type of the large language model, or LLM. Popular data types include text, image, video, audio, and multimodal, and yes, there are open source pre-trained base models for each. For images, there's VGGNet and ResNet that are both trained using ImageNet's dataset. For text, pre-trained base models leverage [natural language processing](../../Skills/Artificial%20Intelligence%20(AI)/Natural%20Language%20Processing%20(NLP).md) techniques. BERT, or bidirectional encoder representations from transformers, and GPT, or generative pre-trained transformers, are both choices to help recognize human language patterns.
>
> **[1:37](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/fine-tuning-fundamentals?u=76281980&t=97)** Wav2Vec 2.0 is a popular pre-trained audio model used for automatic [Speech Recognition](../../Skills/Software%20Development/Speech%20Recognition.md). Remember to pay close attention to the model's spoken language choice. Most pre-trained base language models for text and audio tasks are in English, Chinese, Spanish, French, German, and Japanese. English ones are the most widely available and developed, given the volume of English text datasets. You'll have to consider the amount of available data for your specific task. If you have a large, high-quality dataset, then you'll be able to conduct deep customization. Otherwise, you'll need to integrate external data sources to supplement a smaller dataset, and your ability to effectively fine tune your selected pre-trained base model hinges on your access to computational resources. If you have nearly unrestricted computing power, you can extensively tune your model to be highly customized. In a limited computational power environment, your customizations would be moderate since you'll rely on existing knowledge basis. Now that you have a good idea of what type
>
> **[3:15](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/fine-tuning-fundamentals?u=76281980&t=195)** of pre-trained base model you're looking for, you're wondering which fine tune approach works best for which type of pre-trained base model. Well, that's what we'll discuss next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Fine Tuning](../../Skills/Software%20Development/Fine%20Tuning.md) (1), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Natural language processing](../../Skills/Artificial%20Intelligence%20(AI)/Natural%20Language%20Processing%20(NLP).md) (1), [Speech Recognition](../../Skills/Software%20Development/Speech%20Recognition.md) (1)
> **Env Vars:** llm (1), bert (1), gpt (1)
> **Versions:** 2.0 (1)
> **Cross-References:** previous chapter (1)
> **Definitions:** is a  (1)
> **Best Practices:** remember to (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)

#### [Fine-tuning methods](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/fine-tuning-methods?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/fine-tuning-methods?u=76281980&t=0)** - [Instructor] Fine-tuning methods for a [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) model takes on one of four paths. They are full fine-tuning, few-shots fine-tuning, [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md), or [retrieval-augmented generation](../../Skills/Artificial%20Intelligence%20(AI)/Retrieval-Augmented%20Generation%20(RAG).md). Now you're likely familiar with the first three. As a recap, full fine-tuning simply updates the entire pre-trained base model using new data. Certain hyper-parameters can be adjusted so that their model attributes and weights are reset to the pre-trained default settings. Few-shots fine-tuning selectively updates only a fraction of the model's weights. Since the model is fine-tuned with a limited number of examples, there's a saving in training time and computational resources. Prompt engineering doesn't retrain the model at all. Instead, it focuses on guiding the model's output by seeding the user's request with examples. However, it requires you to know which examples to invoke to get the desired model output. Growing in popularity is retrieval-augmented generation, or RAG. RAG also doesn't retrain the model. It boosts the user request by adding relevant information
>
> **[1:34](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/fine-tuning-methods?u=76281980&t=94)** from external knowledge sources before generating the response. This is a good option if you want to restrict generative AI to one company's content. Given these four fine-tuning methods, we can suggest the better option based on the tasks, data availability, computational resource environment, and your customization desires. Full fine-tuning would give you the best customization if you have ample computational resources and high quality dataset. The other methods are good alternatives depending on your objectives. Now, before we close out this chapter, let's discuss retrieval-augmented generation in more depth. It's quickly gaining traction in many sectors like healthcare, finance, and legal.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Retrieval-augmented generation](../../Skills/Artificial%20Intelligence%20(AI)/Retrieval-Augmented%20Generation%20(RAG).md) (3), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2), [Prompt Engineering](../../Skills/Artificial%20Intelligence%20(AI)/Prompt%20Engineering.md) (2)
> **Env Vars:** rag (2)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Retrieval augmented generation](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/retrieval-augmented-generation?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/retrieval-augmented-generation?u=76281980&t=0)** - [Instructor] [Retrieval-augmented generation](../../Skills/Artificial%20Intelligence%20(AI)/Retrieval-Augmented%20Generation%20(RAG).md) combines what we've already done to create customized task specific pre-trained models, AKA LLMs, with [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md) techniques. It overcomes one of the main shortcomings of traditional LLMs: not having enough current, relevant, high-quality data to update the LLM. RAG sets out to improve the LLM's response by accessing and integrating realtime, contextualized information from vetted data sources to the user request. Many times, these sources are internal company documents or knowledge bases that have been pre-processed, translated into text embeddings, and stored in [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md). Using internal company knowledge bases has other perks. The new data contains domain-specific knowledge that helps mitigate the infiltration of malicious content. It also provides greater transparency and explainability, since you can more likely trace the origins of the data easier. The data input is more reliable and accurate. Therefore, your LLM's output is more trusted. RAG contains an efficient retrieval indexing scheme as part of its information retrieval architecture
>
> **[1:36](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/retrieval-augmented-generation?u=76281980&t=96)** for the knowledge bases. New data can then be dynamically updated in real time, and this means your LLM can be customized without retraining the entire model. The retrieval-augmented generation approach differs greatly from the other traditional LLMs. It severely reduces the knowledge space to a specific domain and request. You can think of RAG as similar to an intranet, while traditional LLMs, like BERT, are more similar to the internet. And as with intranet, RAG systems have their shortcomings. Data protections become a top concern with an increased likelihood of sensitive data existing within the knowledge bases. And there's a false sense of security that only the company's personnel have access to these knowledge bases. Second: RAG outputs are only of quality if knowledge bases are of quality too. It's important to regularly maintain and curate knowledge bases. Keep that data relevant and up to date. And third, you'll need a data engineer to help implement and optimize your RAG system's information retrieval aspects. Those retrieval indexing schemes will need updating
>
> **[3:13](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/retrieval-augmented-generation?u=76281980&t=193)** as you integrate the content from multiple knowledge bases. And after you've gotten your [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) model trained and tuned just right, it's time to deploy it. You need to plan your strategy whether you're deploying your model for AI [Red Teaming](../../Skills/Cybersecurity/Red%20Teaming.md) or to place it in production. Join me in the next chapter to learn more about model deployment.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md) (3), [Retrieval-augmented generation](../../Skills/Artificial%20Intelligence%20(AI)/Retrieval-Augmented%20Generation%20(RAG).md) (2), [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md) (1), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Red Teaming](../../Skills/Cybersecurity/Red%20Teaming.md) (1)
> **Env Vars:** rag (6), llm (4), aka (1), bert (1)
> **Analogies:** similar to (2)
> **Cross-References:** in the next (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)


### 5. Model Deployment

[↑ Back to Table of Contents](#table-of-contents)

#### [Model deployment strategies](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/model-deployment-strategies?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/model-deployment-strategies?u=76281980&t=0)** - [Instructor] Implementing [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md) takes the right blend of talent, financial investment, and computing infrastructure. You want to minimize biases, support [Responsible AI](../../Skills/Artificial%20Intelligence%20(AI)/Responsible%20AI.md) standards, and ensure [Data Privacy](../../Skills/Data%20Science/Data%20Privacy.md). Deployment choices come with a unique set of trade-offs. Let's run through the four major Deployment Strategies. One, Off-the-shelf generative AI tools. Two, Customized app on and off-the-shelf [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) tool. Three, Customized app on a fine-tuned model, and four, Customized app on an in-house-built model. The Off-the-Shelf Generative AI tools are the most familiar. These are pre-packaged solutions that don't require further customization. You've likely used popular tools like [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md), [Gemini](../../Skills/Software%20Development/Gemini.md), [DALL-E](../../Skills/Software%20Development/DALL-E.md) 3 or [Midjourney](../../Skills/Artificial%20Intelligence%20(AI)/Midjourney.md). While their data repositories are vast, their output quality is unreliable given the environmental impact needed to execute one request. The Customized Off-the-Shelf Generative AI tools, like [Jasper.AI](https://Jasper.AI), uses the Off-the-Shelf system as the base platform, and then customizes certain features based on needs. While your development time is reduced,
>
> **[1:35](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/model-deployment-strategies?u=76281980&t=95)** and the maintenance is easier, you are locked into the specific base generative AI platform vendor. Next up is the customized Fine-Tuned Model. This deployment strategy takes a generative AI tool that sits on top of an in-house developed model fine-tuned for specific use cases. It's the most preferred option for both companies and developers. The largest generative AI platforms, like OpenAI and [Hugging Face](../../Glossary/Service/Hugging%20Face.md) perform the difficult and expensive computational work of model development on specific use cases, and now developers like you can use various open-source generative AI models to create customized models adept to each use case. The biggest drawback is your time, and finding the best-suited open-source generative AI model. And lastly, there's the customized app on an In-House-Built Model. Financial and healthcare companies opt for this deployment strategy in order to secure their sensitive data. It remains the most expensive option, as the entire generative AI project lifecycle is conducted by one company, but it also increases the company's Competitive Advantage,
>
> **[3:09](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/model-deployment-strategies?u=76281980&t=189)** and improves the intellectual property reputation. We've wrapped up our overview of generative AI deployment options. In the next few lessons, we're discussing the processes needed to have the generative AI model run successfully on a platform. Join me in the batch deployment conversation next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (9), [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md) (4), [Responsible AI](../../Skills/Artificial%20Intelligence%20(AI)/Responsible%20AI.md) (1), [Data Privacy](../../Skills/Data%20Science/Data%20Privacy.md) (1), [ChatGPT](../../Skills/Artificial%20Intelligence%20(AI)/ChatGPT.md) (1)
> **URLs:** [jasper.ai](https://jasper.ai) (1)
> **Env Vars:** dall (1)
> **Cross-References:** in the next (1)
> **Speakers:** - [instructor] (1)

#### [Batch deployment](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/batch-deployment?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/batch-deployment?u=76281980&t=0)** - [Instructor] Batch deployment for [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) models are designed to help you better prepare the data and or scale your model on your preselected platform. For example, data sets are divided into batches for training, validation, and testing. The platform is configured to accept these batches without compromising the model's performance or the computing framework itself. The power of [Batch Processing](../../Skills/Data%20Science/Batch%20Processing.md) lies in prioritizing high throughput for large data sets. This means that user requests may experience longer response times. Batch processing also allows you to optimize your batch sizes so that you can minimize costs. And remember, you can activate security measures to help protect sensitive data. You can use cloud-based batch services available through AWS or [Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) to help you more efficiently manage your batches. Scalable execution and large scale [Data Processing](../../Skills/Database%20Management/Data%20Processing.md) are best use cases for batch deployment. Another strategy to consider is using a framework-specific batch deployment platform. [TensorFlow](../../Skills/Artificial%20Intelligence%20(AI)/TensorFlow.md) Serving is one of the more established and reliable options with lots of functionality. It's truly production level ready.
>
> **[1:34](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/batch-deployment?u=76281980&t=94)** But keep in mind, it's a steep learning curve. [PyTorch](../../Skills/Artificial%20Intelligence%20(AI)/PyTorch.md) Hub is the other option, and it's growing in popularity. It's more flexible and simpler than TensorFlow Serving. PyTorch Hub is more conducive to rapid [Prototyping](../../Skills/Software%20Development/Prototyping.md). If using cloud-based batch services, or a specific framework to deploy your batches aren't your thing, you could build your own custom batch pipelines. And this also means that you have the time, resources, and a few skilled team members. Apache [Stark](../../Skills/Web%20Development/Stark%20(Accessibility%20Software).md) is a good option if you want more control over the low level data processing pipelines while giving you high performance and flexibility. Consider Databricks if you're looking for Apache functionality without the Spark programming. [Kubernetes](../../Skills/DevOps/Kubernetes.md) is another good custom batch pipeline option. It would help you streamline the deployment and management of containerized batch jobs on a cluster. Its strength lies in its ability to manage scaling and resource allocation. Now that you've selected the deployment architecture and approach, you need to figure out how users can make requests
>
> **[3:09](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/batch-deployment?u=76281980&t=189)** to your generative AI model. I'll give you a brief overview of API integration in the next lesson.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2), [Batch Processing](../../Skills/Data%20Science/Batch%20Processing.md) (2), [Data Processing](../../Skills/Database%20Management/Data%20Processing.md) (2), [TensorFlow](../../Skills/Artificial%20Intelligence%20(AI)/TensorFlow.md) (2), [PyTorch](../../Skills/Artificial%20Intelligence%20(AI)/PyTorch.md) (2)
> **CLI Commands:** apache (2), aws (1), make (1)
> **Definitions:** means that (2), is a  (1)
> **Env Vars:** aws (1), api (1)
> **Cross-References:** in the next (1)
> **Analogies:** for example (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [instructor] (1)

#### [API endpoint integration](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/api-endpoint-integration?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/api-endpoint-integration?u=76281980&t=0)** - [Instructor] Given that [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) model has been trained, tuned, and deployed on a platform, you now need a mechanism to communicate with it. You and other users require an interface to receive user prompts as input, a way to send the input prompt to the deployed model, and create the generated output. Formally, it's called API Endpoint Creation. API Endpoints follow RESTful principles by using HTTP methods, like GET, POST, PUT and DELETE. To represent operations on resources, you'll need to embed a comprehensive security protocol that at a minimum, covers authentication and authorization processes. [JSON](../../Skills/Web%20Development/JSON.md) Web [Tokens](../../Skills/Web%20Development/Tokens.md) coupled with API keys like OAuth, can help you control access to your deployed model and prevent unauthorized usage. Next up, you'll design the API Request Structure. This step clearly defines the prompt format, which includes the necessary context or parameters needed. You want to improve the likelihood of the generative model producing accurate outputs. Then, once the user request is processed,
>
> **[1:33](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/api-endpoint-integration?u=76281980&t=93)** you're left with handling API responses from a generative AI model. Most generative AI APIs return responses in a structured format like JSON, and this JSON output typically includes the generated text, potential confidence scores, and other relevant [Metadata](../../Skills/Web%20Development/Metadata.md). As you probably know, JSON format can be hard to read with human eyes. Your API response handling also requires interpretation. You'll have to parse the response by separating the generated text from the other information. You may decide to redefine your request given errors generated or lower-than-expected response confidence scores. Since API inputs are critical to generative AI tool use, be sure to provide clear and comprehensive documentation for your process. It's strongly suggested to have detailed information about endpoint URLs, HTTP methods, request and response formats, authentication requirements, and error handling. Before we close out this chapter, we have one more deployment use case to cover, generative AI models that are designed
>
> **[3:09](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/api-endpoint-integration?u=76281980&t=189)** to handle [Real-Time](../../Skills/Database%20Management/Real-Time.md) requests. We will get into this topic next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (5), [JSON](../../Skills/Web%20Development/JSON.md) (4), [Tokens](../../Skills/Web%20Development/Tokens.md) (1), [Metadata](../../Skills/Web%20Development/Metadata.md) (1), [Real-Time](../../Skills/Database%20Management/Real-Time.md) (1)
> **Env Vars:** api (7), json (4), http (2), post (1), put (1)
> **API Endpoints:** put  (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)

#### [Real-time response systems](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/real-time-response-systems?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/real-time-response-systems?u=76281980&t=0)** - [Instructor] Realtime interaction with deployed [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) models has the world's leading companies in a frenzy. They want a live service that responds to user inquiries instantly. You've engaged with these services, like the live customer service chatbot or the live product recommendation engine. Their purpose is to increase employees' productivity by reducing the human hours dedicated to answering the same set of questions from customers. But here's the thing: these types of models have additional requirements that make them tougher to build and easier to break. These deployed generative AI models are continuously ingesting fresh data from various sources. This means that they're trying to quickly interpret the current context of customer requests. If you're tasked with building this type of model, then pay special attention to two computational aspects. That's model optimization and low latency processing. You want to implement model optimization methods that'll try to reduce the computational load and maintain response accuracy. You're also trying to keep the response times low. That's why you're looking to implement efficient [Algorithms](../../Skills/Software%20Development/Algorithms.md) on top of optimized [Hardware](../../Topics/Hardware.md) to keep the latency low.
>
> **[1:39](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/real-time-response-systems?u=76281980&t=99)** Remember, you're up against three hefty challenges: one, high computational demands; two, high [Data Quality](../../Skills/Data%20Science/Data%20Quality.md) and consistency expectations; and three, executing high-quality latency management. It's a thin type rope to balance, for sure. Definitely discuss with your team about which methods and algorithms work best given the use cases of your generative AI model. And it's okay if it takes the developer team a few rounds to get the model operating at the latency and accuracy levels you like. Well, that'll do it for the generative AI deployment strategies and tactics. We have only one more major topic to cover in this course. It's model management. This is where all of your hard work is really put to the test.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (4), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (2), [Hardware](../../Topics/Hardware.md) (1), [Data Quality](../../Skills/Data%20Science/Data%20Quality.md) (1)
> **CLI Commands:** make (1)
> **Definitions:** means that (1)
> **Speakers:** - [instructor] (1)


### 6. Model Management

[↑ Back to Table of Contents](#table-of-contents)

#### [Model management strategies](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/model-management-strategies?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/model-management-strategies?u=76281980&t=0)** - [Speaker] Your company's [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) development and use goals are hinged on effective model management. They want to primarily align the AI with their business objectives, and understandably, they seek to ensure that the company has an adequate technical infrastructure. Increasing on the priority list is putting in place thorough [Data Governance](../../Skills/Data%20Science/Data%20Governance.md) practices. You, as a consequence, want to create code, [Algorithms](../../Skills/Software%20Development/Algorithms.md), and structures that sustainable and reliable, given the changing nature of AI. You also don't want to introduce new algorithmic-based harms, disparities or inaccuracies, and you're particularly keen on building more responsibly. You're looking to go beyond implementing data governance structures. You're ready to really manage the operations surrounding your deploy generative AI model by establishing and enforcing guidelines, maintaining transparency, conducting regular audits, and incorporating human oversight. You do this as part of your model management activities. Remember the predictive and generative AI lifecycles we covered in chapter one? They operate very similarly. ML model management, for instance, had a dedicated monitoring
>
> **[1:33](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/model-management-strategies?u=76281980&t=93)** and maintenance phase that focus on making predictions. That's not the case for [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md). Model maintenance is sprinkled throughout the adapt and align model phases as well as the application integration phase. As you know, building a deployed generative AI model takes meticulous work, but maintaining that model requires detailed iterative work to manage the quality and relevance of the generated output. The processes used to monitor and manage ML models are the same ones needed for generative AI. However, performance and evaluation routines have a slightly different focus for deployed generative AI models. We'll discuss these processes in depth in the subsequent lessons. They include data versioning, code versioning, experiment tracking, and model monitoring. Join me in the next lesson as we cover data versioning.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (6), [Data Governance](../../Skills/Data%20Science/Data%20Governance.md) (2), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1), [Generative AI Tools](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI%20Tools.md) (1)
> **Cross-References:** we covered (1), in the next (1)
> **Analogies:** for instance (1)
> **Speakers:** - [speaker] (1)

#### [Data versioning](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/data-versioning?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/data-versioning?u=76281980&t=0)** - [Narrator] We start with data versioning because as I often say, data fuels the [Algorithms](../../Skills/Software%20Development/Algorithms.md) that make the tech. Before the model can exist, the data must exist in order to be fed into that model. Data versioning helps you track and monitor the changes happening with your selected datasets. Your likely small, but mighty development environment demands this sort of coordination given they're often simultaneous work on the same datasets. Since data is rarely static, data versioning helps to keep its integrity and quality under control. And this comes with the additional benefit of being able to detect potential biases introduced with newer dataset versions. When data versioning, there are five practices you want to execute. Consistent naming conventions, versioning automations, documentation, backup protocols, and [Data Governance](../../Skills/Data%20Science/Data%20Governance.md). Practice one, consistent naming conventions. Naming conventions should be clear and consistent across datasets and versions. This makes tracking and retrieval so much easier. Practice two, versioning automations. A key benefit to automating your versioning process
>
> **[1:38](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/data-versioning?u=76281980&t=98)** is to help minimize human error and overlooking changes. You can create scripts or use versioning control tools to better manage these iterations. Practice three, documentation. Documentation, in my opinion, is the most important. You want to log the context of your datasets and their versions for future reference. As developers, we are notorious for forgetting which changes we made and why. Help your future self by describing your process well. Practice four, backup protocols. With all of the proper structures intact, you're still dealing with manmade system and tech is fickle. You'll need to configure backup and recovery processes as you do for a [Database Management](../../Topics/Database%20Management.md) system. Keep your data secure and recoverable in case of a crisis situation. And lastly, practice five, data governance. This is the framework you, your team, and your organization should stay in compliance with. These policies and procedures define the roles and responsibilities for managing the data versions and ensuring that all team members
>
> **[3:12](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/data-versioning?u=76281980&t=192)** are trained on these practices. Whether you're using data, [Version Control](../../Skills/Web%20Development/Version%20Control.md), AKA DVC, or some other tool, you need to track changes, support branching and merging, as well as handle rollbacks. Your data versioning activities work in conjunction with code versioning. We'll cover this topic next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Governance](../../Skills/Data%20Science/Data%20Governance.md) (2), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1), [Database Management](../../Topics/Database%20Management.md) (1), [Version Control](../../Skills/Web%20Development/Version%20Control.md) (1)
> **Env Vars:** aka (1), dvc (1)
> **Prerequisites:** you'll need (1), configure (1)
> **CLI Commands:** make (1)
> **Speakers:** - [narrator] (1)

#### [Code versioning](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/code-versioning?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/code-versioning?u=76281980&t=0)** - [Instructor] Code versioning builds on top of data versioning, so the five practices discussed in the previous lesson apply here too. No need to rehash them. You're instead focused on tracking and monitoring different iterations of the [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) models. What's important to emphasize is the activities unique to code versioning, and there are three we'll discuss. That's model versioning, hyperparameter tuning and tracking, and reproducibility. Activity one: model versioning. Inevitably, your model will transition between different states as unique versions emerge. You want to be able to identify each version state easily. You can organize these versions more seamlessly so that you can better understand the effect changes had on them. Activity two: hyperparameter tuning and tracking. Making adjustments to your hyperparameter configurations tend to dominate this model management phase. You're so focused on maintaining a popular outcome or output that you make multiple changes simultaneously. Here's your reminder to document the different configurations. You'll have better clarity on how parameter adjustments impact results. And activity three: reproducibility.
>
> **[1:38](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/code-versioning?u=76281980&t=98)** Enabling effective benchmarking and invariability helps you replicate previous outcomes for a particular model and dataset combination. Let this activity be part of your transparency practice. It'll help build trust in your model's outputs. Be careful not to merge models or other configurations. Comprehensive documentations will keep you organized. Again, DVC, or data [Version Control](../../Skills/Web%20Development/Version%20Control.md), or some other tool provides support in handling the nuances of code versioning. Understanding the changes you introduce to your models and their impacts can be difficult. This brings us to the reason why different model states are created in the first place. Since different experiments are executed, they trigger the creation of other variations of the original experiment. We'll cover how to more effectively track experiments in the next lesson.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [Version Control](../../Skills/Web%20Development/Version%20Control.md) (1)
> **CLI Commands:** make (1)
> **Env Vars:** dvc (1)
> **Cross-References:** in the next (1)
> **Warnings:** be careful (1)
> **Speakers:** - [instructor] (1)

#### [Experiment tracking](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/experiment-tracking?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/experiment-tracking?u=76281980&t=0)** - [Tutor] The systems you set up for data versioning and code versioning are in theory to help you better track your deploy [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) models and the experiments that use them. In practice, you also have to set up your experiment environment that's robust and flexible to allow for effective data and code versionings. Experiment tracking covers a range of activities that organize all the information about different experiments as you've developed and modified your model. Depending on the scale of your project, you're navigating experiment management across different model states, hyper parameters, training data sets, and code. A small change in any one of these areas can have dramatic effects on the model's performance and outputs. So you want to make sure you're tracking and documenting with purpose. That means you clarify the objective of each experiment, its evaluation metrics, such as accuracy and quality, and its experiment variables. Basically, you're pinpointing what you're trying to optimize and how you'll measure it if you achieved your goal. If you don't fulfill your objective, you're in a better position to adjust your plan
>
> **[1:34](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/experiment-tracking?u=76281980&t=94)** and modify necessary experiment features. Experiment tracking platforms like [MLflow](../../Skills/Data%20Science/MLflow.md) Tracking, Comet ML, or weights and biases help you synchronize all the experiment particulars. These platforms give you a centralized digital space to store different projects and their experiments, access to easily plug in to various model training frameworks and register your experiment's information automatically. You'll also notice advantages of these platforms for your front end system needs, such as user friendly user interface search capabilities, robust visualization creation to ease communication, as well as [Hardware](../../Topics/Hardware.md) consumption notification of different experiments. Throughout your experiment tracking, remember to keep humans in the loop, trust but verify. These systems and platforms are people made, so be on alert for implicit and explicit errors. There will be instances when the automated approach doesn't save you time. Be ready to make adjustments manually. You've almost completed this chapter and this course. We're on to the last topic, model monitoring.
>
> **[3:10](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/experiment-tracking?u=76281980&t=190)** Now technically this is part of your experiment tracking system, but it's essential to have a good understanding of what situations to look out for as models age and systems become outdated. Let's get into it.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [MLflow](../../Skills/Data%20Science/MLflow.md) (1), [Hardware](../../Topics/Hardware.md) (1)
> **CLI Commands:** make (2)
> **Analogies:** such as (2)
> **Prerequisites:** set up (2)
> **Best Practices:** remember to (1)
> **Speakers:** - [tutor] (1)

#### [Model monitoring](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/model-monitoring?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/model-monitoring?u=76281980&t=0)** - [Instructor] You concentrate on model monitoring when you're closely tracking performance after your model has gone into production. Ideally, you want to start model monitoring immediately after you deploy a model to production. Using reference data [Windows](../../Glossary/Service/Windows.md) helps you establish baseline for comparison and track changes within specific time periods. You can then select certain features to monitor as a way to reduce computational costs. You likely know and do these activities, but what's hazy is which evaluation and [Performance Metrics](../../Skills/Cybersecurity/Performance%20Metrics.md) are most important? There are over 100 tools and metrics available that could help you respect human rights, and that are fair, transparent, explainable, robust, secure, and safe. Let's share five major evaluation metrics to prioritize for your experiments, courtesy of [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md). First, there's groundedness, which evaluates how well the models generated answers align with information from the input source. Second is relevance, which evaluates the extent to which the models generated responses are pertinent and directly related to the given questions. Next up, we have coherence.
>
> **[1:36](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/model-monitoring?u=76281980&t=96)** It evaluates how well the language model can produce, output flows smoothly, reads naturally, and resemble human-like language. Then, there's fluency, which evaluates the spoken language proficiency of a [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) predicted answer. And the last one is similarity, that evaluates the similarity between the ground true content and the predicted generated content from the AI model. Concerning performance, there are three metrics to incorporate as an essential part of your monitoring practice. One, resource utilization. Monitoring GPU, CPU, memory, and disk usage gives you insight into how resources are being utilized. Two, error and anomaly detection. By monitoring your model states, you can quickly detect and respond to unusual pattern and technical issues. And three, scaling and load balancing. You can make informed decisions on how to effectively distribute the load to maintain optimal performance. And there you have it. Model management in a nutshell: establish clear guidelines and build comprehensive practices with your team
>
> **[3:11](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/model-monitoring?u=76281980&t=191)** to navigate the changes associated with keeping your model reliable.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Windows](../../Glossary/Service/Windows.md) (1), [Performance Metrics](../../Skills/Cybersecurity/Performance%20Metrics.md) (1), [Microsoft Azure](../../Skills/Cloud%20Computing/Microsoft%20Azure.md) (1), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1)
> **Env Vars:** gpu (1), cpu (1)
> **CLI Commands:** make (1)
> **Speakers:** - [instructor] (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Next steps](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/next-steps?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/implementing-a-data-strategy-for-responsible-ai/next-steps?u=76281980&t=0)** - Congratulations, give yourself a round of applause, you've finished. See, it was more eye-opening than overwhelming than you thought. If learning more about [Responsible AI](../../Skills/Artificial%20Intelligence%20(AI)/Responsible%20AI.md) interests you, Ira Deli's Abdullah's Course, [Foundations Of Responsible Ai](Foundations%20Of%20Responsible%20Ai.md), is a great place to start. Or, to help you lead an organization with responsible AI practices in mind, check out Elizabeth M. Adams course on the topic. We've reached the end of our time together, for now. Thanks for taking this course. For more conversations about [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) and building more responsible data practices, follow me on [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) or visit my company website at [dataedx.com](https://dataedx.com). Thank you.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Responsible AI](../../Skills/Artificial%20Intelligence%20(AI)/Responsible%20AI.md) (3), [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) (1), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (1)
> **URLs:** [dataedx.com](https://dataedx.com) (1)
> **Definitions:** is a  (1)
> **Speakers:** - congratulations (1)


## Instructor

- [Dr. Brandeis Marshall](../../Instructors/Data%20Science/Dr.%20Brandeis%20Marshall.md)

## Skills Covered

- Responsible AI
- Data Strategies
- Artificial Intelligence (AI)

## Path Context

### In [Responsible AI Foundations](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Responsible%20AI%20Foundations.md)
← [Using Generative AI Ethically at Work](Using%20Generative%20AI%20Ethically%20at%20Work.md) | **3 of 5** | [The State of AI and Copyright](The%20State%20of%20AI%20and%20Copyright.md) →

### In [Building AI Products- Implementing Responsible AI Professional Certificate by LinkedIn Learning](../../Paths/Artificial%20Intelligence%20(AI)/Professional%20Certificates/Building%20AI%20Products-%20Implementing%20Responsible%20AI%20Professional%20Certificate%20by%20LinkedIn%20Learning.md)
← [Welcome To The Building Ai Products Implementing Responsible Ai Professional Certificate](Welcome%20To%20The%20Building%20Ai%20Products%20Implementing%20Responsible%20Ai%20Professional%20Certificate.md) | **2 of 7** | [Learning XAI- Explainable Artificial Intelligence](Learning%20XAI-%20Explainable%20Artificial%20Intelligence.md) →

## Part of

- [Building AI Products- Implementing Responsible AI Professional Certificate by LinkedIn Learning](../../Paths/Artificial%20Intelligence%20(AI)/Professional%20Certificates/Building%20AI%20Products-%20Implementing%20Responsible%20AI%20Professional%20Certificate%20by%20LinkedIn%20Learning.md)

## Appears In

- [Responsible AI Foundations](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Responsible%20AI%20Foundations.md)
- [Building AI Products- Implementing Responsible AI Professional Certificate by LinkedIn Learning](../../Paths/Artificial%20Intelligence%20(AI)/Professional%20Certificates/Building%20AI%20Products-%20Implementing%20Responsible%20AI%20Professional%20Certificate%20by%20LinkedIn%20Learning.md)

## Related Courses

_Courses sharing skills:_

- [Implement and Evaluate Cloud AI Solutions- Foundations of Responsible AI](Implement%20and%20Evaluate%20Cloud%20AI%20Solutions-%20Foundations%20of%20Responsible%20AI.md) — Artificial Intelligence (AI), Responsible AI
- [Responsible AI- Global Risks, Governance, and Human Oversight](Responsible%20AI-%20Global%20Risks%2C%20Governance%2C%20and%20Human%20Oversight.md) — Artificial Intelligence (AI), Responsible AI
- [Understanding Ai S Global Impact Governance Equity And Responsibility](Understanding%20Ai%20S%20Global%20Impact%20Governance%20Equity%20And%20Responsibility.md) — Artificial Intelligence (AI), Responsible AI
- [Responsible AI to the Rescue](Responsible%20AI%20to%20the%20Rescue.md) — Artificial Intelligence (AI), Responsible AI
- [Principles of Responsible AI- Identifying, Understanding, and Mitigating Risks by All Tech Is Human](Principles%20of%20Responsible%20AI-%20Identifying%2C%20Understanding%2C%20and%20Mitigating%20Risks%20by%20All%20Tech%20Is%20Human.md) — Artificial Intelligence (AI), Responsible AI

---

[↑ Back to top](#)