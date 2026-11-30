---
type: course
cssclasses:
  - lle-course
  - lle-level-intermediate
slug: semantic-search-and-information-retrieval-using-genai
url: "https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai"
duration_minutes: 87
duration: 1h 27m
level: Intermediate
updated: 6/2/2025
learners: 1800
skills:
  - Generative AI
  - Artificial Intelligence (AI)
  - Semantic Search
  - Information Retrieval
exercise_files: true
thumbnail: "https://media.licdn.com/dms/image/v2/D4E0DAQFmH3PA62yg4w/learning-public-crop_675_1200/B4EZbZ_qUFHIAY-/0/1747414066828?e=2147483647&amp;v=beta&amp;t=GJ-M2l-IcZUUMuvTi3Exo9BuNPzZ3HpolEbX_L7TD4c"
linkedin_topic: Artificial Intelligence (AI)
learning_paths:
  - '[Working with Data- Engineering, Integration, and MLOps for AI](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Working%20with%20Data-%20Engineering%2C%20Integration%2C%20and%20MLOps%20for%20AI.md)'
prev_courses:
  - '[Knowledge Graph Data Engineering for Generative AI Use Cases](Knowledge%20Graph%20Data%20Engineering%20for%20Generative%20AI%20Use%20Cases.md)'
next_courses:
  - '[MLOps and Data Pipeline Orchestration for AI Systems](MLOps%20and%20Data%20Pipeline%20Orchestration%20for%20AI%20Systems.md)'
path_nav: '[{"path":"Working with Data- Engineering, Integration, and MLOps for AI","position":4,"total":5,"prev":"Knowledge Graph Data Engineering for Generative AI Use Cases","next":"MLOps and Data Pipeline Orchestration for AI Systems"}]'
path_count: 1
tags:
  - course
  - topic/artificial-intelligence
  - topic/data-science
  - skill/generative-ai
  - skill/artificial-intelligence-ai
  - skill/semantic-search
  - skill/information-retrieval
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Artificial%20Intelligence%20%28AI%29/Semantic%20Search%20and%20Information%20Retrieval%20using%20GenAI.md)

![Semantic Search and Information Retrieval using GenAI](https://media.licdn.com/dms/image/v2/D4E0DAQFmH3PA62yg4w/learning-public-crop_675_1200/B4EZbZ_qUFHIAY-/0/1747414066828?e=2147483647&amp;v=beta&amp;t=GJ-M2l-IcZUUMuvTi3Exo9BuNPzZ3HpolEbX_L7TD4c)

# Semantic Search and Information Retrieval using GenAI

> Generative AI is a win for traditional search technologies, especially when you use its power in tandem. This technical course designed for data professionals shows you how to design, implement, and evaluate sophisticated search solutions that combine knowledge graphs, AI, and traditional search technologies. Learn how to make architectural decisions, implement security measures, and establish eff

> [LinkedIn Learning](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai) | 1h 27m | Intermediate | 2K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (2 videos)
  - [The power of semantic search and information retrieval](#the-power-of-semantic-search-and-information-retrieval)
  - [What you need to know for the course](#what-you-need-to-know-for-the-course)
- [**1. Selecting Search**](#1-selecting-search) (4 videos)
  - [Use case: Two Trees Olive Oil](#use-case-two-trees-olive-oil)
  - [What kind of search do you need?](#what-kind-of-search-do-you-need)
  - [Deciding if you need a vector database, a knowledge graph, or both](#deciding-if-you-need-a-vector-database-a-knowledge-graph-or-both)
  - [What about non-LLM AI for semantic search?](#what-about-non-llm-ai-for-semantic-search)
- [**2. Building Blocks of Semantic Search**](#2-building-blocks-of-semantic-search) (4 videos)
  - [What is information retrieval?](#what-is-information-retrieval)
  - [What is semantic search?](#what-is-semantic-search)
  - [What are knowledge graphs, and how are they used in semantic search?](#what-are-knowledge-graphs-and-how-are-they-used-in-semantic-search)
  - [What are vector embeddings?](#what-are-vector-embeddings)
- [**3. Enhancing Semantic Search**](#3-enhancing-semantic-search) (8 videos)
  - [What is semantic similarity?](#what-is-semantic-similarity)
  - [How is semantic similarity calculated?](#how-is-semantic-similarity-calculated)
  - [Weights, boosts, and blocks](#weights-boosts-and-blocks)
  - [User and localization data](#user-and-localization-data)
  - [Walking the graph](#walking-the-graph)
  - [Other factors for semantic similarity](#other-factors-for-semantic-similarity)
  - [Search performance in semantic search](#search-performance-in-semantic-search)
  - [Automated and human search relevancy assessment](#automated-and-human-search-relevancy-assessment)
- [**4. Optimizing Data and Entities for Semantic Search**](#4-optimizing-data-and-entities-for-semantic-search) (3 videos)
  - [Text and document quality](#text-and-document-quality)
  - [Entity recognition and disambiguation](#entity-recognition-and-disambiguation)
  - [Alternative search methods](#alternative-search-methods)
- [**5. Mastering Semantic Search with AI, Human Feedback, and Key Data**](#5-mastering-semantic-search-with-ai-human-feedback-and-key-data) (3 videos)
  - [Where does search fit in an AI or data pipeline?](#where-does-search-fit-in-an-ai-or-data-pipeline)
  - [How can AI use both vector and graph data for semantic search?](#how-can-ai-use-both-vector-and-graph-data-for-semantic-search)
  - [How can key performance indicators (KPIs) be used in semantic search?](#how-can-key-performance-indicators-kpis-be-used-in-semantic-search)
- [**6. Bridging Text and Graphs for Smarter Semantic Search**](#6-bridging-text-and-graphs-for-smarter-semantic-search) (5 videos)
  - [Loading our sample model and data into Stardog](#loading-our-sample-model-and-data-into-stardog)
  - [Building a graph query](#building-a-graph-query)
  - [Query options](#query-options)
  - [Using graph data to ground an AI response](#using-graph-data-to-ground-an-ai-response)
  - [Comparison GraphRAG grounding alone vs. RAG with semantic knowledge graphs](#comparison-graphrag-grounding-alone-vs-rag-with-semantic-knowledge-graphs)
- [**Conclusion**](#conclusion) (1 videos)
  - [Continuing your learning journey](#continuing-your-learning-journey)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [The power of semantic search and information retrieval](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/the-power-of-semantic-search-and-information-retrieval?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/the-power-of-semantic-search-and-information-retrieval?u=76281980&t=0)** - Wouldn't it be great to answer the questions you need without decoding the perfect search query? That's the power of [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md), now supercharged with AI. But today it's about pinpointing exactly what you need. You'll learn the mechanics of effective semantic search, how to structure knowledge using tools like [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) and how to retrieve answers using grounded AI and semantic queries all without having to code. While we'll touch on document retrieval and vector spaces, our focus is explicit semantics, how language carries meaning, and how AI can understand it from the semantic frameworks that we've built. I'm Dr. Ashleigh Faith, and you may know me from my YouTube channel where I explore knowledge graphs and semantic technology. With over 15 years in the field, I'm excited to help you unlock what's possible with semantic search, so let's go get started.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (3), [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) (2)
> **Speakers:** - wouldn (1)

#### [What you need to know for the course](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-you-need-to-know-for-the-course?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-you-need-to-know-for-the-course?u=76281980&t=0)** - In this course, we will walk through [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) and [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md). There's strategies and approaches and how search can be assisted with [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md). You probably already have a search stack, and if you don't, I've provided some resources in the course materials to help you set one up. In this course, we won't cover search setup and configuration, but we will cover the methods to implement a solid semantic search, no matter which search engine you have. So it's not required that you have a search engine set up to benefit from this course. But if you are interested in learning how to set up a search engine, check out [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) Learning courses on [Elasticsearch](../../Skills/Software%20Development/Elasticsearch.md) or [Apache Spark](../../Skills/Data%20Science/Apache%20Spark.md) and Vector search with [Pinecone](../../Glossary/Service/Pinecone.md). You can also dive into OpenSearch, which is an open community-based Elasticsearch, or use your own internal search engine to experiment with the techniques we will cover. But never fear if you don't have a search engine selected yet. We will explore the different methods for semantic search to help you decide which type of search engine and architecture might be best for you. This course will also be as no code as possible to make semantic search as approachable as can be for all audiences. This will give you a taste of what you may want to focus on as next steps to continue your journey with semantic search. Finally, for the purpose of this course, we have a sample of customer data and knowledge graph to interpret that data semantically.
>
> **[1:36](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-you-need-to-know-for-the-course?u=76281980&t=96)** If you want to make your own knowledge graph, check out my other courses on Knowledge Graph for AI Use Cases as well as Knowledge [Data Engineering](../../Skills/Data%20Science/Data%20Engineering.md) for [Gen AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md). So with the logistics covered, let's move on to the use case we will experiment with in this course.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (5), [Elasticsearch](../../Skills/Software%20Development/Elasticsearch.md) (2), [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md) (1), [Generative AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (1)
> **CLI Commands:** make (2), apache (1)
> **Prerequisites:** set up (2), setup (1)
> **Definitions:** is an  (1)
> **Speakers:** - in (1)


### 1. Selecting Search

[↑ Back to Table of Contents](#table-of-contents)

#### [Use case: Two Trees Olive Oil](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/use-case-two-trees-olive-oil?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/use-case-two-trees-olive-oil?u=76281980&t=0)** - [Instructor] We will be working with the Two Trees Olive Oil data, a fictional olive oil retail and manufacturing company. Before getting started on your search strategy, you should know that queries are the most important to answer in the case of analytics and investigation, or in the case of [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md), what are the unmet or ineffective searches you have now? Or if you don't have a search in place yet, what queries do you anticipate having from users? We call this the golden query set, and it is one of the most important data sets to use when making decisions, testing, measuring, and understanding the success of your [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md). You should also know what data your search will consult or have access to, but we will cover that later in the course. For us at Two Trees, we will be working with two semantic use cases. The first is analytical. When presented with two customers, can your search engine not only find information about them, but also tell you what they have in common? The second use case is finding customer review themes that can help Two Trees Olive Oil enhance their offerings. Both of these use cases have been selected because they are historically the type of queries that have resulted in new product revenue at Two Trees. We will use a mini set of golden queries as we go to verify our logic and do search testing. Now that we understand our use case and know the types of queries we anticipate, let's decide on the overall search strategy.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md) (1), [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1)
> **CLI Commands:** find (1)
> **Cross-References:** later in (1)
> **UI Navigation:** go to (1)
> **Definitions:** we call this (1)
> **Prerequisites:** getting started (1)
> **Speakers:** - [instructor] (1)

#### [What kind of search do you need?](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-kind-of-search-do-you-need?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-kind-of-search-do-you-need?u=76281980&t=0)** - [Instructor] The first question we're going to tackle is what kind of search do you need? There are a few options to consider. Let's break them down. First, you can use a vector database coupled with AI to query semantically across a dataset, connecting the underlying semantics in the content to the query. You can use AI to help parse the query and then use your traditional search engine if you only need better context handling, such as contextualization during search for, let's say, specific time periods, sentiment analysis, or understanding the context for department domains. You can use AI or a semantic knowledge graph to do query expansion if you have a large corporate taxonomy or specific industry terminology you need search to account for. In which case, most search engines allow for connecting a semantic dataset, like a knowledge graph in your search parameters. You can use a knowledge graph to disambiguate entities and serve up structured entity facts or statements for AI-grounded query answering. You can use traditional search indexes or vector search with AI generated query answering with structured or no grounding at all. Finally, you can mix and match any of these methods. [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) can take a few different [Forms](../../Skills/Web%20Development/Forms.md), depending on your needs, types of data you have, and the level of risk you are willing to accept in search results or answers. In our Two Trees Olive Oil case, our analytics query is something that would not be easily done in a traditional search. It requires inferring meaning
>
> **[1:35](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-kind-of-search-do-you-need?u=76281980&t=95)** that a traditional keyword-based search index will struggle to accommodate. For this, we may use a knowledge graph to help walk the graph to find answers using an AI semantic search. For our customer reviews use case, this is an answer retrieval use case, so a traditional search index can suffice. But having AI to assist in handling the contextualization and answer generation at runtime will help significantly, since we have to account for our business logic in the off-the-shelf AI models, and they're not going to have that business context. Both need to be defined from a business perspective so that retrieval is correct and it is contextual. Most search engines and tools can accommodate semantic search now, but more often, an AI prompt or query window is used as a frontline search experience. There may still be multiple individual search engines and informational [Databases](../../Skills/Software%20Development/Databases.md) behind the scenes, but for a Gentex search for instance, there's many different aspects that the AI can retrieve from. So in our use case, we will show how AI can be used as the main entry point to semantic search. In the next video, we will review the ways semantics can be indexed and retrieved.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (4), [Forms](../../Skills/Web%20Development/Forms.md) (1), [Databases](../../Skills/Software%20Development/Databases.md) (1)
> **Analogies:** such as (1), for instance (1)
> **CLI Commands:** find (1)
> **Cross-References:** in the next (1)
> **Definitions:** is an  (1)
> **Speakers:** - [instructor] (1)

#### [Deciding if you need a vector database, a knowledge graph, or both](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/deciding-if-you-need-a-vector-database-a-kg-or-both?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/deciding-if-you-need-a-vector-database-a-kg-or-both?u=76281980&t=0)** - [Instructor] If your domain is general knowledge, things that can often be found on the open web or are well known, you may not need a vector database or a knowledge graph, because any LLM model will contain most general knowledge. But that's not most of us. Many will say that an LLM can create and infer their own semantic knowledge. And in general knowledge use cases, or where your content has high coverage of the context and entities you want to query, that may be true. But in many cases the LLM will need some help so that when it has to pick a winner in context, it doesn't pick incorrectly. That's why if you have common terminology but define or use it differently than general knowledge, or you have many different domains or departments with different conditions for their terminology, a knowledge graph would be useful for that type of information. Remember, you do not always need to have a knowledge graph that comprises everything in your data for search. Only the most important, useful, commonly misunderstood or specific terminology and definitions and context for your industry and your business need to be captured. For a vector database, this is useful when you cover many domains, have a large content set, or if you have unique data an LLM would not know otherwise from its pre-training. The vectors can form quasi triples,
>
> **[1:33](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/deciding-if-you-need-a-vector-database-a-kg-or-both?u=76281980&t=93)** but they will be missing your domain or industry context since they are only defined by the documents they show up in. You are leaving their context up to chance. If you have a lot of named entities in your data, like company or personal names, a vector database is great at picking those up and identifying relationships between them. I recommend you still review these to standardize them, but if that's not possible, a vector database or a property graph could help capture those raw entity triples and then use those in AI later on. Both [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) and vector database can be used to retrieve answers, not just documents. You can use them together, and often they are used together. In both cases, semantic similarity is calculated based on the match between what is queried and the underlying information. So let's move on to the next video where we will explore non-LLM AI for [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) just so that we have that covered.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) (1), [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1)
> **Env Vars:** llm (5)
> **Cross-References:** next video (1)
> **Speakers:** - [instructor] (1)

#### [What about non-LLM AI for semantic search?](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-about-non-llm-ai-for-semantic-search?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-about-non-llm-ai-for-semantic-search?u=76281980&t=0)** - [Instructor] Okay, let's address the elephant in the room. I alluded to this earlier, but [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) has been around for a while, just in [Forms](../../Skills/Web%20Development/Forms.md) that we're maybe more cumbersome or not exactly what we would consider it today. Query expansion, for instance, can be achieved with [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md), on their own, without AI, where keywords are expanded into their known equivalencies. If you have a knowledge graph or ontology, like an OWL or RDF based model, these have used class hierarchies and relationships to find related concepts or [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) occurrences like in TFIDF, and parsing a search query to understand its context has been done for many years with something like a BERT model, as just one example. These are still great options. That's why you really need to understand what sorts of questions you need to answer, what kind of data you are working with, and what form of retrieval is expected. If you do not have a lot of ambiguous data, or your data is general knowledge, maybe you have a knowledge graph for analytics and you don't need your traditional search to retrieve answers, or you have a highly formulaic search, where a traditional search will still work if maybe you have a knowledge graph to do query expansion. In those cases, you may not need more sophisticated search approaches, or maybe just a vector database is all you need if you want to retrieve semantic chunks of documents. Many folks just opt for that, but audiences for this course
>
> **[1:33](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-about-non-llm-ai-for-semantic-search?u=76281980&t=93)** will learn about the advanced ways to bake in semantics into their search, and why, if you need more trusted, complex, and business contextualization for your [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md), these techniques covered in this course will fit your needs. We've laid a great foundation in this chapter, let's continue into chapter two and dive deeper into information retrieval in the context of semantic search.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (2), [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md) (2), [Forms](../../Skills/Web%20Development/Forms.md) (1), [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) (1), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1)
> **Env Vars:** owl (1), rdf (1), tfidf (1), bert (1)
> **CLI Commands:** find (1)
> **Analogies:** for instance (1)
> **Speakers:** - [instructor] (1)


### 2. Building Blocks of Semantic Search

[↑ Back to Table of Contents](#table-of-contents)

#### [What is information retrieval?](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-is-information-retrieval?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-is-information-retrieval?u=76281980&t=0)** - [Narrator] [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md) or IR is the act of retrieving information based on words, vectors, or [Metadata](../../Skills/Web%20Development/Metadata.md) that is associated with the content, images, videos, audio, or data sets that are relevant to a user's query. The retrieved artifact can be a document, video or other assets, and its metadata records. More and more the information retrieved is moving towards the retrieval of details to use an AI-generated responses or artifacts described in an AI prompter query being retrieved so that you can access it. Information retrieval is the primary way AI retrieves information from the data sources you have the AI consulting. AI also uses a method called [Retrieval-Augmented Generation](../../Skills/Artificial%20Intelligence%20(AI)/Retrieval-Augmented%20Generation%20(RAG).md) or RAG, which also depends on information retrieval to retrieve information from structured, and unstructured [Databases](../../Skills/Software%20Development/Databases.md) that are used to ground the AI responses at the time of execution. Just remember, good information retrieval means better RAG and better AI in general. So information retrieval is incredibly important to [GenAI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) processes. So let's break down information retrieval. It takes a query and parses it into individual parts of speech, entities and phrases, and understands the context around the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) placement
>
> **[1:34](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-is-information-retrieval?u=76281980&t=94)** and other contextual information such as location or language preference, as well as looking at how that query can be rearranged, so that it can have the optimal results retrieved. The information in a database is then consulted to retrieve information with the highest relevancy, or semantic similarity to the parse query. Now, not all information retrieval will do all of these steps, a lot of this is also talking about semantic information retrieval, but this is the general process that we all want to shoot for because it's going to give us the best results. Relevancy often has special weighting and logic associated with the specific use case and business, and relevancy also is dependent on the quality of data entered into the query and the quality of the structured and unstructured information in the database. The words and their placement within the text, or data are recorded as an index called the search index. If you use a vector database, these are your vectors. We will go over that in more detail later in the course. Relevancy is usually referred to as the F score, but F score is certainly not the only measure to use for search quality and relevancy. Be sure to check out more details on methods for assessment in the exercise files. Overall search relevancy depends on a balance between precision, which is the most precise information being retrieved and recall the retrieval of the highest volume
>
> **[3:08](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-is-information-retrieval?u=76281980&t=188)** of the most precise information being retrieved. But search retrieval has traditionally been keyword based. In recent years, [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) has become more and more popular, especially with the explosion of GenAI, and the reason for that is better contextualized search. Let's dive into that in the next video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md) (8), [Metadata](../../Skills/Web%20Development/Metadata.md) (2), [Genai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (2), [Retrieval-augmented generation](../../Skills/Artificial%20Intelligence%20(AI)/Retrieval-Augmented%20Generation%20(RAG).md) (1), [Databases](../../Skills/Software%20Development/Databases.md) (1)
> **Env Vars:** rag (2)
> **Cross-References:** later in (1), in the next (1)
> **Exercise Files:** exercise files (1)
> **Analogies:** such as (1)
> **Speakers:** - [narrator] (1)

#### [What is semantic search?](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-is-semantic-search?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-is-semantic-search?u=76281980&t=0)** - [Instructor] We alluded to this a little bit in the last video, but [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) is when a search understands the context of your query, and can retrieve relevant results for that query past just keyword matches. When search understands your query, it can mean the synonyms, translations, and context of the words, how those words relate to one another, the level of detail or delivery you expect, the type of domain, use case, or need of your request, geographic or cultural context, significance at the time of your search, or where you are in a geographic region, and your preferences on search behaviors. All of this context rolls up into semantic understanding. When embedding your search with semantic understanding, that means your search engine will have a semantic model of how these factors interact and affect search relevancy, retrieval, display, and refinement options in your search operations. A semantic model is focused on mapping how words interact with each other and adding interpretations, weights, or values to those mappings, to denote meaning and context so the search engine can then use to refine what information it retrieves. Let's look at an example. When you see the phrase, when is the best time to go to the bank to go fishing? You know that the person is not going to a financial institution because fishing is an outdoor sport where a person is near a body of water where fish live. The context is in the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) placement
>
> **[1:35](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-is-semantic-search?u=76281980&t=95)** and contextual clues that the bank is where the act of fishing happens, and that fishing requires water and fish to be conceptually relevant. Which in turn, narrows the context to the semantic concept of bank, the narrow edge sloping toward water, where also fish and water converge. This all adds context and it gives you confidence in the relevancy for the intended meaning of this phrase. You can also tell its phrase is a question specific to time. Additional context is needed to understand why time is important to fishing and embankments. If we had additional semantic meaning, we could also infer that certain fish are more likely to bite at certain times of the day. We can also infer the level of the water can change depending on the tides and other environmental factors. This context is inferred by the semantic model to help search engines retrieve the most relevant information for the user when and how they are searching. So let's now explore how [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) and the storage and interpretation of the semantic model within them can help in semantic search. That's up next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (2), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1), [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) (1)
> **Definitions:** is an  (1), is a  (1)
> **Cross-References:** in the last (1)
> **UI Navigation:** go to (1)
> **Speakers:** - [instructor] (1)

#### [What are knowledge graphs, and how are they used in semantic search?](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-are-knowledge-graphs-and-their-use-in-semantic-search?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-are-knowledge-graphs-and-their-use-in-semantic-search?u=76281980&t=0)** - [Instructor] [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) represent data as a network of entities and how those entities relate in explicit and business or use case specific ways. Each entity is represented by a unique identifier, or a UID, that can help an AI find the exact entity or concept in the data that should be retrieved, It has a special thing, it can also retrieve called a relationship between two different entities to know how they relate to each other. UIDs help make search retrieval more precise because they help connect entities from the query to the exact unambiguous text [Metadata](../../Skills/Web%20Development/Metadata.md) or knowledge graph information tagged or embedded with the entity that the UID represents. For example, in our Two Trees Olive Oil use case, Jackie can be represented by this specific UID 12376. Jackie is a customer and she purchased lemon-flavored olive oil, which is represented as a different UID, 45890. We can make what is called a triple or a semantic statement in a knowledge graph by connecting Jackie and her ID with the relationship purchased with the ID that represents lemon-flavored olive oil. Now, if we also have a customer named Sam with their UID 7632 who also purchased lemon-flavored olive oil, semantically we can infer Jackie and Sam
>
> **[1:34](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-are-knowledge-graphs-and-their-use-in-semantic-search?u=76281980&t=94)** have a similarity of lemon-flavored olive oil because they are only one hop out from one another, making them highly related. Whereas a customer who purchased chili-flavored olive oil, while connected to Jackie and Sam because they all purchased some olive oil, they're not highly related because they would be two hops out from Jackie and Sam. While [gen AI](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) can also pick up on these relationships, techniques like [GraphRAG](../../Skills/Software%20Development/GraphRAG.md) can certainly help extract networks of nodes related to each other from unstructured text. Business and use case context is missing because you miss out on the context of why the nodes are related. And entities and concepts have a risk of being captured in ambiguous ways. Ambiguity can lead to false positives or negatives in search results, and context is critical for relevancy ranking in search. So GraphRAG is a great first step in understanding what nodes are in your data, but it lacks the explicit relationships we need for our [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md). So while either property graphs, which is the type of graph a GraphRAG outputs, or a semantic graph like RDF can both be used in retrieval augmented generation. We will be using an RDF graph though in this course to show how semantic search can work because it adds more context into semantic search. So you can see here the differences between the RDF or semantic knowledge graph version of things
>
> **[3:10](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-are-knowledge-graphs-and-their-use-in-semantic-search?u=76281980&t=190)** and the GraphRAG version of things. Both give semantic context, where one is more explicit than the other. If you are more of a property graph person, that's fine too. You can take what we do in this course and strip out the nodes and keep only the instance data and use it as a property graph if you like. In either case, you likely only need a small knowledge graph for your semantic search use case, or perhaps you have one that can be refined for semantic search. The general guidance here is to only focus on the data you need for your use case to limit project bloat and keep the semantic search as precise and efficient as possible. With knowledge graphs, you can always add in additional data later if you need to. But searching across an entire graph or vectorized content set for that matter would also be pretty costly and slow, so that's where embeddings come in, so let's get into that next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (6), [GraphRAG](../../Skills/Software%20Development/GraphRAG.md) (4), [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) (2), [Metadata](../../Skills/Web%20Development/Metadata.md) (1), [Gen ai](../../Skills/Artificial%20Intelligence%20(AI)/Generative%20AI.md) (1)
> **Env Vars:** uid (5), rdf (3)
> **CLI Commands:** make (2), find (1)
> **Definitions:** is a  (2), is called (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [What are vector embeddings?](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-are-a-vector-and-an-embedding?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-are-a-vector-and-an-embedding?u=76281980&t=0)** - [Instructor] A vector database stores data as numerical vectors, and is queried based on similarity scores. Imagine a map, it has longitude and latitude coordinates for every location on the planet. And you can see the distance in relation of each coordinate to other coordinates, that's how your map apps work. This is essentially what a vector database is doing to each piece of information in text. Now, it's not only text that can be vectorized. Images, sound, and videos, which combines the two, can also be vectorized. but we will cover that briefly later in the course. Now, imagine there is a vectorization of not just our planet, but all the planets in our solar system. All those coordinates for each planet can be discovered. And they also have relations to each other, where they are placed in the entire solar system. Now, take it another step and imagine all the galaxies out there in space. And they have their own planets and their own galaxies. And all this can also be related to one another in their coordinates or vectors, and that's how these are compared. This is what a vector database does. And the comparison it makes are the embeddings, or maps. for how certain parts of the coordinates, or words, relate. All words, whether they are single sentences in a document or a search query or all the sentences and words in your database, can be vectorized. Vectors are semantic, but only through
>
> **[1:35](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-are-a-vector-and-an-embedding?u=76281980&t=95)** similarity and co-occurrence. Adding more meaning to how things relate has to be done in a different format. A knowledge graph can also be vectorized, and already is based on the nodes and edges and how they relate to one another. Embeddings can be created from both structured and unstructured information. The difference is the embeddings from a knowledge graph have deeper semantic meaning than similarity vectors alone. You do not necessarily need a knowledge graph for [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md). But if you have complex data needs that need to be referred based on specific kinds of rules, for instance, when a customer would be labeled as a prospect or when a customer is labeled as a customer when they could also be a vendor. Having graph data to codify and infer the complex semantic relationships is helpful. Now, you can query embeddings on the fly, but that's really not performant for high volume query environments. So you will want to create materialized views, essentially pre-computed query retrievals. And in the case of a graph, a sub graph of specific things that are highly related and are common for retrieval. And can be vectorized into a graph embedding. This is why having a golden query set, or knowing what queries you want or expect, is critical for semantic search. Embeddings are used in semantic search to understand the query and information to be retrieved, and find the semantic similarity using relevancy ranking. A common way to create graph embeddings
>
> **[3:07](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-are-a-vector-and-an-embedding?u=76281980&t=187)** is the random walk algorithm, where the graph randomly walks the graph to find highly similar nodes based on relations, neighbors, and roles. And creating and embedding from that for easier retrieval later. There are many other approaches to this, but that's just one example. But what is the semantic relevancy that we keep talking about? Let's review that in the next chapter.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (3)
> **Analogies:** imagine (3), for instance (1)
> **CLI Commands:** find (2)
> **Cross-References:** later in (1), in the next (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)


### 3. Enhancing Semantic Search

[↑ Back to Table of Contents](#table-of-contents)

#### [What is semantic similarity?](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-is-semantic-similarity?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-is-semantic-similarity?u=76281980&t=0)** - [Instructor] Both a vector database and a knowledge graph can calculate semantic similarity, but they do it in different ways. A vector database chunks each component of a document into vectors. Each document has its own grid in your dataset. The database has no idea what each [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) really means, it only sees them as strings or characters. The similarity is calculated based on the company a word keeps, or in other words, there is adjacency bias that weights each words higher in relevancy the more they show up together. Take for example, the word bank, which has a few common contexts. If we now add fishing to the query along with bank, the semantic similarity now shifts toward a bank along the water as its context, because that is the most common context or vector where these two words meet. Now, let's say your organization tracks signals for security [Banking](../../Skills/Software%20Development/Banking.md). If the words [Phishing](../../Skills/Software%20Development/Phishing.md) and bank are used in the most common context that we just discussed, we may miss some of the less common context within our content set, such as the two words being referred to bank fraud, where there is evidence being gathered by our firm where there are phishing expeditions for banking fraud. So far, these similarities, while semantic, are not explicit, they show up together for word association context, like co-sign similarity.
>
> **[1:34](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-is-semantic-similarity?u=76281980&t=94)** But in the case of our banking example, it could miss important context for our business. A knowledge graph allows you to add weights, boosts and logic to how things are related in relevancy. For example, there might be organizational relationships that don't show up in your documents, such as this example here where our legal department always works with the head of sales on account negotiations. And you want the specific relationship between specific legal counsel members and the head of sales to be stated as negotiation review. If you were querying anything that depended on this knowledge, your search would fail if you didn't somehow give that information to the LLM or just the regular search engine. A search engine can use this information from the knowledge graph when it is calculating similarity assessment. On the topic of roles and other attributes in a graph, because each node is uniquely identified as distinct with context, similarity can also take that into consideration to do community detection, and for relationships based on those relations amongst the entities, and understand domain context for things like hominems, where you have the same word, but it has different meanings depending on maybe your discipline or domain. A vector database on its own would miss domain and complex contexts, and default to the more common context
>
> **[3:08](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/what-is-semantic-similarity?u=76281980&t=188)** that it finds in the general knowledge within your data. Thus, we would potentially miss important information to our business. Vectors on their own are pretty smart, but do we really want to take that risk on some of the really important things for our business? This is where [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) are helpful, so the LLM and the search engine has explicit information to consult during its response and retrieval. Let's continue and dive into how semantic similarity is calculated.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (5), [Banking](../../Skills/Software%20Development/Banking.md) (3), [Phishing](../../Skills/Software%20Development/Phishing.md) (2), [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) (1)
> **Analogies:** for example (2), such as (2)
> **Env Vars:** llm (2)
> **CLI Commands:** node (1)
> **Definitions:** in other words (1)
> **Speakers:** - [instructor] (1)

#### [How is semantic similarity calculated?](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/how-is-semantic-similarity-calculated?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/how-is-semantic-similarity-calculated?u=76281980&t=0)** - [Instructor] In traditional search, things like TFIDF are used to calculate similarity. In [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md), approaches like cosine similarity are also used. In graphs, there are a number of [Algorithms](../../Skills/Software%20Development/Algorithms.md) that can be used, like nearest neighbor, but graphs also can be walked to find explicitly how two things are related, because their edges are labeled and defined. This is especially helpful when doing trend or event-based analysis, because you can explain exactly why entities are related, how closely they are related, and even the impact on your business if they are related strongly or weighted in a certain way. Example, algorithms for this are shortest path, PageRank, or k-means. When similarity is calculated, the context of the entities in the query are assessed and then matched to entities and context within the graph or vector store, like nearest neighbors in vectors and nodes, [Metadata](../../Skills/Web%20Development/Metadata.md) of the nodes and instances of the nodes in a graph, or node relationships in a graph, or common occurrence in vectors. The more context you have from the documents or knowledge graph, the greater chance that similarity will be correct and calculated at its true strength. So for example, if cool and landscape, or synonyms for those are associated in close proximity in many customer reviews, or our documents,
>
> **[1:35](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/how-is-semantic-similarity-calculated?u=76281980&t=95)** they would have a strong similarity score. You can also add a threshold for how much, like a min-match, of the query that needs to match the retrieved data as an additional factor in scoring. Or, with a graph, community detection can be used to create node2vec embeddings for easier similarity calculation and retrieval. You can calibrate how information is retrieved based on its similarity scores, and this can be broken down into different thresholds for what the search engine, and the LLM for that matter, considers relevant for specific use cases, entity types, or subdomains. Similarity match is not the only factor in relevancy, though. Let's explore other context we can add in for [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) to be more successful.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (2), [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md) (1), [Metadata](../../Skills/Web%20Development/Metadata.md) (1), [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1)
> **CLI Commands:** find (1), node (1)
> **Env Vars:** tfidf (1), llm (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Weights, boosts, and blocks](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/weights-boosts-and-blocks?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/weights-boosts-and-blocks?u=76281980&t=0)** - [Instructor] Just like fine-tuning AI, your search also needs to be semantically fine-tuned. There are a few ways to do this, but the most common are weights, boosts, and blocks. When assigning weights, you are asking the search engine to add priority or emphasis in its ranking based on fields or words your organization feels are more important than others when deciding what should show up in the top results. For example, if a query matches the keywords in a document title or description, or better yet, a more contextual and standardized tag like a taxonomy tag, this may be a signal to the search engine that this information is more relevant than other information. So we might give the title field a weight of three, while a taxonomy or entity match in a knowledge graph might get a weight of four. Boosts are like weights, but more focused on the ranking of search results. These are often based on trends in popular queries, [products](../../Skills/Software%20Development/Microsoft%20Products.md) or needs where keyword matches are on specific words, and this is essentially how [Google](../../Glossary/Service/Google.md) AdSense works. It also works on fields such as boosting when a match is found in a product ingredient list because you know that information users are starting to look at but are having a hard time finding. Or it can also happen when you are identifying popular answers to certain questions that your AI is encountering. Blocks need to be used with caution because this is where a lot of search bias creeps in
>
> **[1:34](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/weights-boosts-and-blocks?u=76281980&t=94)** or even censorship. Many search engines have what are called blacklists. These are usually lists of offensive or profane words, words that cause the search to be confused or less relevant or are considered false advertising, where the result isn't actually about the topic, but the topic was used in the information to trick the search engine to retrieve it for example. This is essentially what a clickbait video is on YouTube. These are also useful when there is content or answers that are coming from untrustworthy or scammy sorts of resources, or where information is claiming something that can be damaging like a cure for cancer. These just have to really be used with caution though. All of these can be used in traditional search, but also even more importantly, when [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) is used with AI. Instead of retrieving documents, semantic chunks of documents in the case of a vector database and entities and triples in the case of a knowledge graph or a combination of the two are the things that are being retrieved and ranked according to all of these mechanisms in your AI answers or in your analytics that are using this data. Now we're going to move on into how user and localization data can be used in your semantic search.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (2), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1), [Google](../../Glossary/Service/Google.md) (1)
> **Analogies:** for example (2), just like (1), such as (1)
> **Warnings:** caution (2)
> **Speakers:** - [instructor] (1)

#### [User and localization data](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/user-and-localization-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/user-and-localization-data?u=76281980&t=0)** - [Instructor] When using personalization data, always make sure you are transparent with your users on what other data is being used, how it's used, and what control they have over that data and its use in systems and tools. User data can be anonymized or synthetic data or data that mimics real data, but is AI generated based on the real characteristics of the data you want to use, and it helps customize search results for the user through weights and boosts on keywords as well as weights on edges in a knowledge graph. Common user data includes click-through analytics, what they did click on when they did a search, their preferences; such as language, geographic region, price; or even their search history. what do they commonly search on? User data can be generalized by looking at behaviors across geographic or market regions, plus the geographic market or domain can be used for additional context like the weather in a certain area, limiting the search to subsets of your graph that focus on customer reviews for the customer service team, or boosting ingredient results for food scientist roles or profiles. Other factors you can bake into regional searches are business and regional rules; such as toy firearms in New York need to have an orange cap on them; or availability in the region. For instance, meeting our TTOO three-day shipping guarantee might not be possible on product shipping
>
> **[1:36](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/user-and-localization-data?u=76281980&t=96)** from farther distribution centers. One more factor is the surprise factor or similar but less expensive or higher end, where a graph can help rank information amongst more traditional matched results with things that are surprising or help the user discover more avenues to pursue. These would be graph [Algorithms](../../Skills/Software%20Development/Algorithms.md) where results that are maybe two hops out from the original context are used and dispersed amongst the normal search results; we will go over that in the next video. These all can be calibrated into how your [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) contextualizes the query and what it retrieves, but a lot of this is dependent on walking that graph, so let's get into that next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1), [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1)
> **Analogies:** such as (2), for instance (1)
> **CLI Commands:** make (1)
> **Env Vars:** ttoo (1)
> **Cross-References:** in the next (1)
> **UI Navigation:** click on (1)
> **Best Practices:** always make sure (1)
> **Speakers:** - [instructor] (1)

#### [Walking the graph](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/walking-the-graph?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/walking-the-graph?u=76281980&t=0)** - [Instructor] A unique aspect of a [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) with [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) is being able to traverse or walk the graph to help calculate relevancy. Going back to our legal department example, the query, Which parties review the most negotiations? can retrieve parties based on the entity type nonfictional people. But this query can also use the role node to find out what role these entities serve, that of legal counsel and head of sales. This context helps add that context into the query and shows walking the graph where the query will find people, and those people are connected to roles, which is one hop, and which documents do those roles interact with would walk the graph from parties to roles to documents those roles interact with, and the relationship that defines the type of relation as negotiation review. So now we know what types of documents they interacted with. In the case of similarity, a search on lemons could retrieve all [products](../../Skills/Software%20Development/Microsoft%20Products.md) involving lemons. One hop and logic out might be all products involving citrus, which includes lemons, but a few other varieties of fruits that are also citrus. Now, that's two hops out, but one more hop out from that could be pineapple, which is also sweet and acidic, just like the citrus fruits. It's similar enough to the query,
>
> **[1:34](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/walking-the-graph?u=76281980&t=94)** but might be surprising and interesting to the user to discover this is another fruit they may want to consider. Hops and logic can also be used for calculating semantic similarity based on graph [Algorithms](../../Skills/Software%20Development/Algorithms.md) for specific matching and analytical use cases, where the path between lemons and other citrus fruits are shorter than the path between lemon and pineapple, but based on their connection of both being acidic, sweet, and fruit, the similarity is enough to find pineapple as relevant but not as relevant as perhaps oranges. These algorithms can be baked into your prompt if you are using AI to construct your query. You can also use your favorite [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) package, like [spaCy](../../Skills/Software%20Development/spaCy.md), or you can construct the query as an endpoint for retrieval. There are a few more elements that can be used to calculate similarity. Let's get into those next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (2), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (2), [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1), [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) (1), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1)
> **CLI Commands:** find (3), node (1), python (1)
> **Code Identifiers:** spacy (1)
> **Analogies:** just like (1)
> **Speakers:** - [instructor] (1)

#### [Other factors for semantic similarity](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/other-factors-for-semantic-similarity?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/other-factors-for-semantic-similarity?u=76281980&t=0)** - [Instructor] The words and how they relate across a document or dataset is only one factor to consider in semantic similarity scoring. These often are specific to your domain needs and content. Some of this logic may also be stored in your knowledge graph. For instance, if we know we have more repeat customers from Texas, we can weight data from Texan customers higher in the similarity scoring. or in a knowledge graph. we can weight the relationships between customers from Texas with a purchase relation as higher to indicate the importance of those relationships, and that can be consulted at runtime for your AI or any analytics and search engines you're using. Another example is potentially ranking longer customer reviews higher because we know those customers have given us more detail, and that gives us more context. Document length is not usually something that's stored in knowledge graph, so in that case, a traditional document or vector store would be helpful for that information. We've covered in passing that LLMs, [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md), and [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) can do query expansion, where keywords are expanded into their semantic synonyms and equivalencies, or the query can be rewritten to capture more phrase and [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) [Forms](../../Skills/Web%20Development/Forms.md) or even triple structures. All of those will add additional context. If you are verifying statements in your graph. you can also weight those verified statements. They can be weighted higher because they are verified, whereas other information is not.
>
> **[1:36](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/other-factors-for-semantic-similarity?u=76281980&t=96)** Ranking certain communities of text within the graph, or you can rank based on data source if that's important to your use case. In all of these options, your decisions should be guided by what data you can define as more trustworthy, adding confidence, and is this information current, complete, or impactful to your use case? So far, we have covered a few aspects to relevancy, but now let's talk about search performance. We're going to jump into that next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md) (1), [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) (1), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1), [Forms](../../Skills/Web%20Development/Forms.md) (1)
> **Analogies:** for instance (1)
> **Speakers:** - [instructor] (1)

#### [Search performance in semantic search](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/search-performance-in-semantic-search?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/search-performance-in-semantic-search?u=76281980&t=0)** - [Instructor] AI can search at a greater speed and complexity than traditional search traffic. Because it is often consulting multiple endpoints, such as a vector database and a knowledge graph, it also needs performance testing before implementation. When using an AI to generate queries, make sure there is a load balancer in place that regulates and shuts down queries that the AI creates that may be too big or complex. This is especially important when using agentic search where the AI's hitting multiple endpoints for [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md). You will also want to do search volume testing to make sure the endpoints you are retrieving from can handle the volume of queries you expect from the AI, and to make sure they fall within the latency thresholds for your use case. Query optimization might be needed to improve on latency, or the graph or vector search index might need to be reconfigured to make the queries more efficient. Using materialized views and embeddings are also techniques to make your search more performant since these pre-retrieve and calculate common textual communities of things from your data to be used during runtime so the entire graph or vector space doesn't need to be consulted every time. No one wants their search to go down in the middle of peak usage times, or take a decade and a fortune to run overly complex queries. And speaking of agentic search, if you do employ an AI agent
>
> **[1:33](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/search-performance-in-semantic-search?u=76281980&t=93)** for searching across multiple sources, make sure the AI and those who are allowed to query with it are permitted to have access to the data in those sources, either from a regulatory or confidentiality perspective, before you give access. This is not always understood at the data layer because many applications house the security aspects, which the [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) can bypass when accessing the data layer. This can be dangerous, so work with your stakeholders and the owners of the data and systems you want your AI to consult for retrieval so that you know you will have access and they're not getting into trouble. Security and permissions data can be captured in a vector database and a knowledge graph. So once you do sort all of this out, that is where you want to document the permissions and access, so the queries you set up have those guardrails in place when they are constructed. For instance, requiring a personal ID to be added to the prompt for permission to be checked and granted to the individual retrieving only information they are supposed to have access to. This is just one of many security and data checks you need to make sure you go through before implementing any search across data. Now that we have covered security and performance, let's get into verification of search results.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md) (1), [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1)
> **CLI Commands:** make (7)
> **Analogies:** such as (1), for instance (1)
> **Definitions:** is a  (1)
> **Prerequisites:** set up (1)
> **Speakers:** - [instructor] (1)

#### [Automated and human search relevancy assessment](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/automated-and-human-search-relevancy-assessment?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/automated-and-human-search-relevancy-assessment?u=76281980&t=0)** - [Instructor] We have covered how to programmatically assess relevancy, but sometimes search gets it wrong. This is where having search testing and verification comes in. We should always test on a golden query set and refresh that golden set regularly. This is our way of making sure search stays relevant for our users. First, you'll already have some usage data connected to your search engine if you already have one set up. You're going to understand what queries work, are the most popular, and which don't result in anything. But if you don't have search logs and usage metrics, you can set up a crowdsourced or closed search experiment with users, or ask internal subject matter experts or SMEs to run the queries and rank the results, whether that is results from recommendations, answers from an AI or document retrieval. This establishes your baseline on what your end users expect from those types of queries. From there, you should strive to set up automated means for assessing queries moving forward, and only having the SMEs or manual search testing when the results start to deviate from baseline. You should always strive for meeting or beating your baseline, but you need to verify the search gets better. If the humans are using it, they need to be able to agree with those search [Statistics](../../Skills/Data%20Science/Statistics.md). For example, you can see here how the search results can be scored by the end user. They will not always agree with one another,
>
> **[1:35](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/automated-and-human-search-relevancy-assessment?u=76281980&t=95)** in which case you do an aggregation and take the most agreed upon ranking or item retrieval. Often SMEs know the content enough to be able to also suggest when a notable result, entity or statement in an AI response is missing. Those should be noted and assessed to understand why the search engine isn't picking up on them. Most folks are now using AI to run their golden query set or golden query types if you don't have pre-canned queries on a scheduler to continuously establish the baseline or check for model or search engine relevance degradation. The AI will rank similarly to the human annotators since it is using those annotations to learn and assess from. You also want to assess the composition of topics, entities, and themes in the search results to identify new elements your search should account for, things that throw the relevancy off, or entities and relations you may want to add into your underlying graph. At the end of the day, we need to keep in mind that even though we can use our AI to automatically query and assess the search results, it's the human users who need to find the information useful. So some human in the loop, even if it's just at baseline, is necessary. Alright, so now that we have summed up how we are looking at search and our search strategy, we need to now get into what is the search going to be run across.
>
> **[3:08](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/automated-and-human-search-relevancy-assessment?u=76281980&t=188)** We're going to go into that in chapter four.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Statistics](../../Skills/Data%20Science/Statistics.md) (1)
> **Prerequisites:** set up (3)
> **CLI Commands:** find (1)
> **Analogies:** for example (1)
> **Best Practices:** you should always (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [instructor] (1)


### 4. Optimizing Data and Entities for Semantic Search

[↑ Back to Table of Contents](#table-of-contents)

#### [Text and document quality](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/text-and-document-quality?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/text-and-document-quality?u=76281980&t=0)** - [Instructor] The better your text can be parsed, the better all of your search can be. Text is best when it is vectorized, or in a parable format like XML or [JSON](../../Skills/Web%20Development/JSON.md), and the more standardized your [Metadata](../../Skills/Web%20Development/Metadata.md) schema and tags are, the more reliable your retrieval on them will be, because there will be less chance of ambiguity. This is where taxonomies in [Data Governance](../../Skills/Data%20Science/Data%20Governance.md) can play a critical role to make sure things are as standardized and contextually captured for your business. The way your search or AI can access all your data is also important. If you have a million different schema and locations for the data, creating a standardized schema like the underlying model we use for our graph, for instance, this is called an ontology or the data model behind a knowledge graph, at least an RDF-based one. That can sit over top of all of your data as a translation layer for the search or AI to consult for a less ambiguous and messy retrieval of all of that underlying information. Text and [Data Quality](../../Skills/Data%20Science/Data%20Quality.md) also means breadth and depth assessment to make sure you have the data you need structured in the way you need it to answer your questions, and this should be done on a regular basis. You can use your golden set to assess any gaps in coverage by querying those against existing datasets and then comparing the results between that and the new [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) you are setting up. Other things to watch for are language, data, currency,
>
> **[1:37](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/text-and-document-quality?u=76281980&t=97)** and measure-type tags. These are very commonly used for similarity assessment, but they are not always well maintained, so make sure to verify these are what you expect before using them. Speaking of data types, let's explore what kinds of data you can use in semantic search next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (2), [JSON](../../Skills/Web%20Development/JSON.md) (1), [Metadata](../../Skills/Web%20Development/Metadata.md) (1), [Data Governance](../../Skills/Data%20Science/Data%20Governance.md) (1), [Data Quality](../../Skills/Data%20Science/Data%20Quality.md) (1)
> **CLI Commands:** make (3)
> **Env Vars:** xml (1), json (1), rdf (1)
> **Definitions:** is called (1)
> **Analogies:** for instance (1)
> **Best Practices:** make sure to (1)
> **Prerequisites:** make sure you have (1)
> **Speakers:** - [instructor] (1)

#### [Entity recognition and disambiguation](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/entity-recognition-and-disambiguation?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/entity-recognition-and-disambiguation?u=76281980&t=0)** - [Instructor] Entity recognition is a critical step for semantics to be reliable, accurate and contextually sound. It's not required to identify the entities and resolve them to their IDs for search, but it is recommended if you want your search to be as precise and accurate as possible. While there are a lot of options to choose from for disambiguating entities during resolution, many forget that the graph itself has a ton of information that can be used to disambiguate the entities. This usually also is dependent on relevancy scoring based on the semantics in the graph. Once the top contenders are selected for the most probable entities from your query, there are often more than one to choose from. There is where you need logic for how to pick a winning entity. Most choose the highest similarity score, and if that fails, they select the most popular entity. And the logic there is that the most commonly searched or retrieved entity is likely the one the user really meant. You can get more sophisticated with it, but this is the most common way. There are also tools like Zingg or Senzing that do the heavy lifting on entity resolution if you have a high volume of entities that needs resolved, which is common since many of us have large data sets of entities that have not been resolved because we haven't really seen a need to. Now that we know how important entity resolution is, let's briefly discuss alternative ways to do search.

> [!info]- Semantic Content
>
> **UI Navigation:** select the (1)
> **Definitions:** is a  (1)
> **Best Practices:** recommended (1)
> **Prerequisites:** required to (1)
> **Speakers:** - [instructor] (1)

#### [Alternative search methods](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/alternative-search-methods?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/alternative-search-methods?u=76281980&t=0)** - [Instructor] So far, we have covered text-based [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md), but voice, image, and sound can also be used to search for information. In these cases, the same [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) approach applies but the input is a little different. For images, the image is parsed into vectors or pixels to search against the vectors in the database. There isn't as much semantics involved in that unless the description of the image is used to search for other images, in which case, the vectors are still used but now the subjects of the image are also needing to be recognized, and that's usually through pattern recognition tools. For voice, there is a lot more semantics involved in this type of search. The way humans verbally describe what they're looking for has a wider range of variables, not to mention the way that humans interpret what those things mean. For instance, the phrase, "Turn up the AC," is common, but air conditioning is meant to make a room cooler and the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) up is usually associated with temperature going up or getting hotter. These are counterintuitive. A greater volume of training or sample data is needed to capture all the different [Forms](../../Skills/Web%20Development/Forms.md) that are common for any given semantic statement given by a verbal cue. But all the semantic search logic we have covered would still apply, but the input, that of voice, would need to be parsed and understood using voice recognition, and then those entities and context
>
> **[1:34](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/alternative-search-methods?u=76281980&t=94)** would then be resolved to their entities and sent into search, just like we have covered before. Okay, with that out of the way, let's explore how semantic search fits into your architecture.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (3), [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md) (1), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1), [Forms](../../Skills/Web%20Development/Forms.md) (1)
> **Definitions:** is a  (2)
> **Analogies:** for instance (1), just like (1)
> **CLI Commands:** make (1)
> **Speakers:** - [instructor] (1)


### 5. Mastering Semantic Search with AI, Human Feedback, and Key Data

[↑ Back to Table of Contents](#table-of-contents)

#### [Where does search fit in an AI or data pipeline?](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/where-does-search-fit-in-an-ai-or-data-pipeline?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/where-does-search-fit-in-an-ai-or-data-pipeline?u=76281980&t=0)** - [Instructor] Let's look at a common semantic architectural pipeline. To start, most graph tooling can slot into existing data architectures, and these often include ETL tools, which can be repurposed to load into the graph [Data Storage](../../Skills/Data%20Science/Data%20Storage.md) that you select. If you're using a graph database that has ETL or has a [Data Science](../../Topics/Data%20Science.md) studio, that will all load from your existing data storage, which also can be reused in a semantic pipeline. Make sure your data is complete and as up to date as possible. That's critical for high-quality and trustworthy answers you can depend on. This is why doing regular gap analysis and assessing your user queries is important to make sure the model and data are still supporting your needs. Now, your [Databases](../../Skills/Software%20Development/Databases.md) will sit here. They don't all have to be one giant database. You can have multiple, and you can have multiple streams of data if you're using any kind of APIs. You likely already have repositories, like a document store, customer management system, product inventory, or shipping data stores, analytics and data science operations, vector stores, and now, potentially your graph database. But to start out with [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md), I would strongly consider adding it to only the repos you currently have search working across and add in the graph repo in as a materialized view that your search engine can query against,
>
> **[1:33](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/where-does-search-fit-in-an-ai-or-data-pipeline?u=76281980&t=93)** or have the AI query against during runtime. If you are transitioning to a vector database, the same would apply here. Once you get the hang of things, this is where a agentic search can be introduced, where you have an agent AI that learns your canonical model or your ontology that translates all the schema you have in your underlying repos so that all the fields that mean customer, for instance, even if they don't use that field name, can be mapped to a node in a data model that the AI can consult for retrieval and relevancy ranking. Or if you train your own AI on your data model, it can pick the right resources and data for the query it is presented with, but that's for another course. Your semantic data can be used to power semantic applications, like recommendation systems or chatbots, ground your AI via RAG, or be used traditionally for data analytics and [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md). In those cases, the AI would call your graph with a query it was given. It can perform a fuzzy search of the entities it picks up from the query, or you can have a pre-processing step where the entities in the query are first resolved to a specific UID in your graph, which helps ensure the correct context is retrieved. Once the entity is found in the graph, all the triples associated with it can be ranked for relevance based on the context from the query,
>
> **[3:08](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/where-does-search-fit-in-an-ai-or-data-pipeline?u=76281980&t=188)** either from your native search engine or the AI if you're using one, to re-rank the entities from the query context. And then the triples that are the most relevant are served back up to the AI for grounding or for answering questions directly. When using AI to access or investigate data, the AI can retrieve from structured and [Unstructured Data](../../Skills/Software%20Development/Unstructured%20Data.md), so both can be assessed, but you will need to make sure that AI can consult your graph data in a way that it is expecting because it understands a lot about data already, especially graph constructs. Speaking of consulting your graph, let's explore how your search engine can consult your unstructured and structured data sources next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Storage](../../Skills/Data%20Science/Data%20Storage.md) (2), [Data Science](../../Topics/Data%20Science.md) (2), [Databases](../../Skills/Software%20Development/Databases.md) (1), [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1), [Information Retrieval](../../Skills/Data%20Science/Information%20Retrieval.md) (1)
> **CLI Commands:** make (3), node (1)
> **Env Vars:** etl (2), rag (1), uid (1)
> **Analogies:** for instance (1)
> **Speakers:** - [instructor] (1)

#### [How can AI use both vector and graph data for semantic search?](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/how-can-ai-use-both-vector-and-graph-data-for-semantic-search?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/how-can-ai-use-both-vector-and-graph-data-for-semantic-search?u=76281980&t=0)** - [Instructor] It all starts with a search either from a human or a human-directed AI or application. Both vector data and graph data can be retrieved based on entity and context match, or in the case of a knowledge graph, a resolved entity ID. Similarity is assessed according to the semantic similarity parameters you have defined for your vector and graph search, and that would be some of those graph [Algorithms](../../Skills/Software%20Development/Algorithms.md) or the similarity context that you have from [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md). The vectors and triples that are the most relevant are returned from both and re-ranked based on the new inputs. If you're using agentic search, all data sources retrieved would be re-ranked and the source of data can be used as another data point for defining and calculating relevancy in those agentic searches. From there, the information is sent to a UI for search results. A document set is retrieved for document retrieval. Information is sent to an analytics tool or recommendation engine with relevant scores. Statements are sent to an AI for RAG grounding or a specific answer is retrieved and displayed on a UI. It all depends on what you have your search servicing. But no matter how well your search is architected, it needs constant monitoring to make sure it stays relevant. Let's explore the various KPIs that can be used for this next.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1), [Vector Databases](../../Skills/Artificial%20Intelligence%20(AI)/Vector%20Databases.md) (1)
> **CLI Commands:** make (1)
> **Env Vars:** rag (1)
> **Speakers:** - [instructor] (1)

#### [How can key performance indicators (KPIs) be used in semantic search?](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/how-can-kpis-be-used-in-semantic-search?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/how-can-kpis-be-used-in-semantic-search?u=76281980&t=0)** - [Instructor] When assessing how well your search is doing, of course relevancy is a top metric, but other key performance indicators or KPIs should be included. And here's a few examples, how many successful searches were completed, and this has to be defined by what success means to your organization, but usually it's defined as some transaction taking place, whether that's a download, a copy, a thumbs up, a purchase, a save or something else. This would also include what business outcomes are connected to the success metric such as sales, growth in certain markets or demographics, subscriptions, downloads, citations, mentions, or even decreases in some undesired states like abandoned queries, downtime or operating costs. How many searches were abandoned? That's usually an indicator the user was dissatisfied with their search results and then they left. That's a great place to look into how to improve your search engine or even your product offerings. One I find is underrated but incredibly useful for analytics is queries that were modified after the search. This indicates there was something on the page or in the response that you did retrieve that may have helped the user identify better ways to refine their search. This means you did something right, and now you should try to find out what that something is because it obviously helped your user.
>
> **[1:33](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/how-can-kpis-be-used-in-semantic-search?u=76281980&t=93)** And the last big KPI is no results found, the dreaded no results. This is a place where gap analysis can be performed. Either your AI didn't understand the query, your document set is thin or missing content, or your graph is missing entities or statements, or honestly, your AI just didn't have enough confidence, in which case no results is probably better. All of these are great areas to look at for improving your search. Other common KPIs are Jacard scores where your golden set of queries, and the results sets are compared to changes in the search to understand if the search got better or worse. Latency, which is how fast did the user get the results. Depth and specificity of response, which is more focused on AI results where the AI may have been too vague because it lacked understanding context or content, and things like conversion rates where you're trying to help the user get to an end goal that satisfies their needs, and your business value. Let's now continue on to chapter six, where we're going to kick things off with loading, graph models and data, and building out some graph queries. And we're going to see what that [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) really looks like.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1)
> **Definitions:** is a  (2), defined as (1)
> **CLI Commands:** find (2)
> **Env Vars:** kpi (1)
> **Analogies:** such as (1)
> **Speakers:** - [instructor] (1)


### 6. Bridging Text and Graphs for Smarter Semantic Search

[↑ Back to Table of Contents](#table-of-contents)

#### [Loading our sample model and data into Stardog](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/loading-our-sample-model-and-data-into-stardog?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/loading-our-sample-model-and-data-into-stardog?u=76281980&t=0)** - [Instructor] To get started, please go and grab the TTOOV3.zip file from the course materials, and unzip that onto your local machine. Also, make sure you've signed up for your free Stardog account. We will be using Stardog for this, but any graph database or graph database coupled with AI should also work. Stardog has an AI built in called Voice Box that we will be using for demonstration in this course, but just know you may need to do a few extra steps to get access to their AI. If Stardog's not your thing, I have added a list of other tools similar to this in the exercise files. Now, to get started, go to Stardog Designer and we're going to load the model, and that is the little carrot next to the new and then import project. So you're going to grab the TTOOV3.stardogdesigner file from your unzipped file from earlier. All right, now that we have our data and model loaded, it is time for some fun. Let's go and see what [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) has in store for us when we can use a knowledge graph semantic search model.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (2)
> **CLI Commands:** unzip (1), make (1)
> **Env Vars:** ttoov3 (2)
> **Exercise Files:** zip file (1), exercise files (1)
> **UI Navigation:** go to (1)
> **Analogies:** similar to (1)
> **Speakers:** - [instructor] (1)

#### [Building a graph query](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/building-a-graph-query?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/building-a-graph-query?u=76281980&t=0)** - [Instructor] Okay, so to get started we're going to go to Explorer, and then we need to open up the database that we just loaded. Okay, so now we can get started. So, now we're going to test and run some queries to make sure that our sales team will not be left in the dust. So, we're just going to do, we're already in our database. We're going to look for everything Texas. Okay, we're going to get our same three customers, but what we can do is expand. And we're going to look at all the relationships. So, this is looking at all the information that we have, and we'll just move some things around so it's easier to see. We are now looking at each of the three customers that are from Texas. We can see what they have purchased. We can also see when they have authored a review. So, if we wanted to go in and find out what the three people from Texas have purchased we would just look at, the product here is garlic. So, that's the garlic flavored. And this was a review based on the lemon. And looks like Brooke actually did two. Ooh, Brooke must be really a big fan of our olive oils. So, let's see what Brooke has been up to.
>
> **[1:34](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/building-a-graph-query?u=76281980&t=94)** Lemon, lemon seems to be popular, and basil. Okay, so now with a few clicks we have been able to pop around into the graph and understand what customers from Texas have been purchasing. But our sales team wants to know what is popular, or what has a high rating. So, while we could explore the graph a little bit more, that's not something that our sales folks maybe want to do on an everyday basis, so instead we're going to build a query. So, what we first want to do is where are we going to start? So, we are looking for, remember, our sales folks are based out of states for their regions, so we're going to start with an attribute of State. We're going to say that it equals Texas. So, now we're going to look for all customers that are from the state of Texas. Now we need to do this customer has purchased, and we know what they've purchased because of the PurchaseOrder. That PurchaseOrder needs to have a Relationship, customerReview, so that we can get at the Review information. And then that Review, we're going to be looking at the Stars, and we're going to say greater than or equal to. And remember, our business rule, and this is where those business semantics comes in
>
> **[3:08](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/building-a-graph-query?u=76281980&t=188)** that we've baked into our model, is anything over four stars is considered a positive review. So, if we wanted to enable our sales team to be able to do this query on a regular basis without having to construct a query themselves, this is how we would start to do that. So, we can see here our results are Brooke and Hunter are the two, remember, we had three to start out with. So, the other customer must have had a review that was less than four. So, this is great, we have run that query. But again, our sales team is not going to do that all the time. So, let's go back. Once we have this as our saved query we can go in and we can go in and add this as a Voicebox prompt. So, this is a form of fine-tuning where you can get the AI that is behind the scenes of Explorer to understand more about the questions and queries that your end users might be submitting. So, here we can say, okay, so if we wanted to fine-tune
>
> **[4:18](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/building-a-graph-query?u=76281980&t=258)** on good customer reviews from Texas, Texas reviews that are positive, okay? Now, if we wanted to, we could add this as a Spotlight Question. We'll do that for something later, so I'm not going to do that right now. So, let's go ahead and save. Now, let's go in and run this one more time and make sure that we can verify the information. So, customer review, 4.5, yep, that meets our business criteria. And good old Brooke really likes our stuff, wow, five stars, okay, and five stars. Wow, two five stars. Okay, so this is meeting our needs. And you can also break this out like this if it's easier to see, or you can download it if there's something else you want to do with this information. Now, let's say we wanted to see all the bad reviews, not just from Texas, but from everywhere. So, let's go back in and build a query for that. Now, we're not looking at any specific customers. So, instead we're just going to look at Customer, Purchased, and then they have the PurchaseOrder. And then PurchaseOrder, customerReview, Review. We have our Review, and we're going to look at the Stars,
>
> **[5:56](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/building-a-graph-query?u=76281980&t=356)** and we're going to look at anything less than four. Because again, that's our business value. Wow, that's actually not that many. We have two. Okay, let's go and verify. Sydney really doesn't like our stuff. Okay, Sydney gave us mediocre, three. Okay, and who else do we have? Nolan, ooh, Nolan really didn't like us, number one. So, as a sales crew we could then go in and investigate not just these reviews, which honestly you could add that to the model too so that you have everything in one place. Or you could start to really investigate everything about their visit, who was there, who was on staff, what were the weather conditions, all of these different things so you get a full customer 360 or a full view of what that customer was experiencing to give that type of review. So, this is something that we would probably want our sales team to be able to access. And so, let's go back to our Query Builder. Let's save this as Negative-Reviews, all,
>
> **[7:18](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/building-a-graph-query?u=76281980&t=438)** I don't want to say bad, let's just say poor. That's a little better (laughs). And we're going to add that to Voicebox. And what poor reviews do we have? Now, let's say that we want to add this as a Spotlight Question. So, let's add a new question so we can make it a little nicer to see. We're going to call these Business Opportunities, if I spelled opportunities correctly. So, we're going to call this Business Opportunities, and we're going to make that a Spotlight Question. We're going to save. Now, what we have just done is we have added this query to the main Voicebox area on Stardog. Okay, so now we're going to go in to see how our [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) will pick up on the queries that we just created. So, we're going to go to Voicebox, and you can see here is our saved query that we have created as a Voicebox-specific query. So, we're going to go ahead and run. And honestly, you could just ask questions of your model at this point, but we're demonstrating how you can do things that are repeatable. And oh, so we do have the right customers, but do you see what the AI just did? It's confusing the review number, which is the RevID, with the actual review. So, you're seeing purchase of two, right,
>
> **[8:54](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/building-a-graph-query?u=76281980&t=534)** so that's the purchase number, and then a review of five. So, you know, technically it is review ID five, but if we go into the data you can see what we did in the model is accurate. It's just the AI didn't totally understand it. So, you have a few options with this. You can either go in and break Stars out as a separate node and then have that relate to the review. And honestly, you might want to do that because we are using the Stars so much in our query logic. Or you could start to do more refinement on the AI. You kind of have to decide what is going to be worth your time. Or you could just use a different AI and connect your data model from Stardog to that AI instead, and then just fine-tune it that way. The other things you're going to see here is you can click into any of these and find all your information about the information that we had in our graph. And you can also see the query, so you can test the logic and make sure that it is as you expected. Okay, so that is how you would set up AI querying the graph directly to get answers. But you can also see how the AI still has some drawbacks, but that's where you can make sure your model is still accurate and you can either fine-tune your model
>
> **[10:28](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/building-a-graph-query?u=76281980&t=628)** or the AI to get the exact thing that you're looking for. Even though this is still technically correct, it's just a little misleading on how it's being phrased. All right, so now that we have this we're going to move into how do you use triples outside of Stardog with your AI.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1)
> **CLI Commands:** make (6), find (2), node (1)
> **Code Identifiers:** customerreview (2)
> **UI Navigation:** go to (2)
> **Versions:** 4.5 (1)
> **Cross-References:** go back to (1)
> **Definitions:** is a  (1)
> **Prerequisites:** set up (1)

#### [Query options](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/query-options?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/query-options?u=76281980&t=0)** - [Instructor] As we've stated previously, when it comes to AI, semantic context is what supports a precise and accurate AI application. But AI can also be used to help query your graph, especially when the graph is being used by other applications that are AI enabled, like search recommendations and analytics. Let's show this. Most LLMs know the graph query languages, so you can ask for SPARQL or a Cypher query for all customers from Texas with reviews of four stars or higher, and the AI can then construct the query that you can use. This can be a canned prompt, connected to a call that calls the API for your graph, or you can have the AI call the API with the query when sales or the product managers or whoever needs to use this information in whatever AI experience they are using like chat or analytics. In both examples, you can see the importance of having a known schema that the AI can interpret. It is also helpful to fine tune your AI on your model structure, and give example queries so it has a better understanding of your experience. And we've seen that from our previous example with Star Dog's Voice Box. For us, we have a very thin graph, but on a fully formed graph with lots of detail about customers, their purchases, and their reviews,
>
> **[1:33](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/query-options?u=76281980&t=93)** this AI-driven query approach will give our sales team plenty of information to start brainstorming ways to improve customer experience, but queries are not the only place where graph and AI meet. Let's go into using graph data in your AI for better AI responses next.

> [!info]- Semantic Content
>
> **Env Vars:** api (2), sparql (1)
> **Speakers:** - [instructor] (1)

#### [Using graph data to ground an AI response](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/using-graph-data-to-ground-an-ai-response?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/using-graph-data-to-ground-an-ai-response?u=76281980&t=0)** - [Instructor] Referring back to our diagram for RAG, let's look at some example prompts where the retrieved triples are used for grounding. First, we're going to go into Stardog, and we're going to download a database of triples. So for you, I have already put that into your course materials. Going to go into Stardog Studio, and we're going to grab our database. And we're going to export. And I like RDF best, but you can download it in anything that you would like. Let's take a sample of one of the questions that we would like our chat bot to answer. We are going to be looking at has Jackie purchased lemon flavored olive oil from us? When we open our triple file, we're going to search for a triple that is talking about Jackie. Now, this is something that is stored about Jackie. This is all of the [Metadata](../../Skills/Web%20Development/Metadata.md) about Jackie. These are all statements made about Jackie. This is her preferred label or her full name. We have which state she's from and which ID she has in our external systems to Stardog. Now, we can see that Jackie has made a few purchases with us. So if we look for purchase order number one, we can find out what is in purchase number one. And you can see here
>
> **[1:35](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/using-graph-data-to-ground-an-ai-response?u=76281980&t=95)** that it was captured in a review, and we can see this is the product that this order contained. And now let's look for a statement about this product. Wow, this is a popular product. It's showing up in a lot of places. But you can see here, these are all purchase orders, so we don't need a purchase order because that's not the context we asked. We asked about Jackie and her purchases. So here we can see that this is the product information. So we can see that this product is actually our lemon flavored olive oil. We can see how much it costs. We can verify that this is really the product ID, and then we can see the product name. So by going through each of these, we are doing one hop out from Jackie. So when we go from Jackie to her purchase order, that's one hop. If we go from the purchase order to the product that it contained, that's two hops. And the third hop is when you look at what the name of that product is. But that's not really a hop because that's an attribute. So we're really only looking at two hops out. Hops are when you are traversing the graph. Now, you notice, when we were searching for this product number, this product showed up in a lot of different contexts. So without having a UID, our AI would maybe get confused as to what information we're really looking for,
>
> **[3:09](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/using-graph-data-to-ground-an-ai-response?u=76281980&t=189)** and it would be a lot more difficult to do analytics because this information would not be readily contained with a specific UID, which is the other benefit of using semantic [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md). This process of finding an entity and following its graph traversals to retrieve the triples associated with Jackie and her purchase of lemon olive oil is how an AI would query and walk the graph. Now, let's look at the triples that we were just walking to get to this step. You can see here that I have highlighted each of the steps that we took to get to the next round of statements describing the context that we need to be able to have a high confident answer from our AI using the these triples. But we don't need all the graph traversal information to ground our AI. So let's look at a prompt to clean that up. The reason we want to clean this up is not only do we not need all of that additional context, we've already retrieved on the context that we don't need it from this point forward, it's also expensive to have additional [Tokens](../../Skills/Web%20Development/Tokens.md) that you maybe don't need in the AI prompt, so that's the other reason we're going to take those out. So here we are just prompting our AI to convert the triples into a [JSON](../../Skills/Web%20Development/JSON.md) like format, so we can use that in our grounding. If our AI had access to all customer data, and be cautious here, you want to make sure you are using a local LLM
>
> **[4:44](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/using-graph-data-to-ground-an-ai-response?u=76281980&t=284)** or your LLM license and guardrails protect personal information and the other things you need to be protective of when you are using AI. But if your AI did have access to the customer data it should be allowed to have, it might not get the context, or it might get confused or pick the wrong Jackie if we have many of them in our system. This is why having our business context baked into our AI through semantics and being able to walk the graph for even more context building leads to more accurate context aware and trustworthy AI responses. So you can see here, this is how we would ground our response off of all of that important information to have the highest quality answer that, yes, Jackie did indeed purchase lemon flavored olive oil from us. With this approach, our sales teams now have a few different options to effectively use AI to identify untapped opportunities for customer satisfaction and critically assess what could be done to better move forward with new product offerings, all without having to worry about complicated data or how to use the AI.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Metadata](../../Skills/Web%20Development/Metadata.md) (1), [Knowledge Graphs](../../Skills/Artificial%20Intelligence%20(AI)/Knowledge%20Graphs.md) (1), [Tokens](../../Skills/Web%20Development/Tokens.md) (1), [JSON](../../Skills/Web%20Development/JSON.md) (1)
> **Env Vars:** uid (2), llm (2), rag (1), rdf (1), json (1)
> **CLI Commands:** find (1), make (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Comparison GraphRAG grounding alone vs. RAG with semantic knowledge graphs](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/comparison-graphrag-grounding-alone-vs-rag-with-semantic-knowledge-graphs?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/comparison-graphrag-grounding-alone-vs-rag-with-semantic-knowledge-graphs?u=76281980&t=0)** - [Instructor] Finding a high quality and contextually relevant answer is our goal, and we've seen that with a few simple examples from our TTOO use case. But now let's look at a more complex graph example. Here, you will see there are three articles all about vitamin C and its effects on cancer patients. But you'll also notice that these statements do not all agree. Left on its own, an LLM could pick the wrong context and give potentially damaging results. Let's see what the LLM will do with these articles when it is grounded with [GraphRAG](../../Skills/Software%20Development/GraphRAG.md) alone, no semantic data model behind the scenes. This test was conducted using five of the major LLMs on the market. For this experiment, we're using the search is vitamin C beneficial for cancer patients going through chemotherapy? We can see here that a sample of the LLMs we tested on still had fairly low confidence scores and because we cannot verify the facts and the responses, the responses are at risk for being incorrect or misleading. We can see by the annotations which statements in the responses can be verified by our existing knowledge graph data about vitamin C. These AI responses are only using grounded statements from GraphRAG, which does not have verifiable facts and does not provide the explicit information
>
> **[1:35](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/comparison-graphrag-grounding-alone-vs-rag-with-semantic-knowledge-graphs?u=76281980&t=95)** that a semantic graph can provide. For a context like medical drug interactions, the risk is too great to leave it up to co-occurrence semantics alone. Now let's take the triples we can create from the statements and have our medical experts verify which is indeed accurate. We can do this with internal sampling using citation metrics to find which is the most acceptable version of the truth corroborated by experts in the field. Or we could have a survey sent to external SMEs with this information, which is what you're seeing here. This is a level of verification that allows us to add more confidence into the graph. You can see in our example here that the SME added much needed context that vitamin C is beneficial to cancer treatment. But when taken with a specific cancer drug, vitamin C can be detrimental because it impacts the effectiveness of that drug. Now that we have verified which of the statements from those three conflicting statements from the articles that are actually correct, and the other is not necessarily wrong, it just needed better context. We can now take this learning and add it into our knowledge graph. And you can see that here where we've added those triples into the graph. When we take these triples and add them into our five LLMs as grounding statements, let's see what the impact is.
>
> **[3:08](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/comparison-graphrag-grounding-alone-vs-rag-with-semantic-knowledge-graphs?u=76281980&t=188)** Now we can see the full list of LLMs and their confidence scores, which is statements in their responses that can be verified, and their risk levels, which are statements that are too vague and therefore open to ambiguity, or they just can't be verified. The LLM that was grounded on verified semantic data from our knowledge graph increased the confidence and drastically decreased the risks associated with this AI response. Now, this LLM was only grounded on these vitamin C statements. So if you had a more built out graph, you could verify more statements, increasing its confidence and decreasing its risk. Now, unverified is considered a risk, not because it's inaccurate but because we just don't know if it's correct or too vague. It adds a level of risk, and that's why it's being counted as a risk. As you improve your graph, verify more things that need to be verified, not everything needs to be verified, you can add in more confidence and decrease risk with your AI responses. You can also see from these annotations that the response is now specifically looking at that cancer drug we identified as a clarifying triple. It's added context to our graph that makes it more precise, accurate, and now all AI responses will benefit from this semantic information
>
> **[4:45](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/comparison-graphrag-grounding-alone-vs-rag-with-semantic-knowledge-graphs?u=76281980&t=285)** because the graph data can be retrieved for all future responses dealing with these entities and contexts. That's the power of AI plus [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) backed by a semantic knowledge graph.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [GraphRAG](../../Skills/Software%20Development/GraphRAG.md) (2), [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1)
> **Env Vars:** llm (4), ttoo (1), sme (1)
> **CLI Commands:** find (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Continuing your learning journey](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/continuing-your-learning-journey?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/semantic-search-and-information-retrieval-using-genai/continuing-your-learning-journey?u=76281980&t=0)** - So much to search, so little time, but now you have the power of [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) at your fingertips. We've learned how to go beyond keywords and surface the insights that truly matter. Whether it's driving innovation, solving complex problems, or unlocking hidden opportunities, great search is the spark behind it all. With these skills, you're not just finding data, you're fueling discovery, transformation, and action. And to continue your skill-building, don't forget to check out the Exercise Files for more inspiration. If you want to follow along with me and AI, check out my YouTube channel, as well as connecting with me on [LinkedIn](../../Skills/Web%20Development/LinkedIn.md). Also, make sure to check out my other LinkedIn Learning courses. So, with that, stay curious, stay sharp, and I'll catch you next time.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (2), [Semantic Search](../../Skills/Data%20Science/Semantic%20Search.md) (1)
> **Best Practices:** don't forget (1), make sure to (1)
> **CLI Commands:** make (1)
> **Exercise Files:** exercise files (1)
> **Speakers:** - so (1)


## Instructor

- [Ashleigh Faith](../../Instructors/Artificial%20Intelligence%20(AI)/Ashleigh%20Faith.md)

## Resources

- Exercise files available

## Skills Covered

- Generative AI
- Artificial Intelligence (AI)
- Semantic Search
- Information Retrieval

## Path Context

### In [Working with Data- Engineering, Integration, and MLOps for AI](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Working%20with%20Data-%20Engineering%2C%20Integration%2C%20and%20MLOps%20for%20AI.md)
← [Knowledge Graph Data Engineering for Generative AI Use Cases](Knowledge%20Graph%20Data%20Engineering%20for%20Generative%20AI%20Use%20Cases.md) | **4 of 5** | [MLOps and Data Pipeline Orchestration for AI Systems](MLOps%20and%20Data%20Pipeline%20Orchestration%20for%20AI%20Systems.md) →

## Appears In

- [Working with Data- Engineering, Integration, and MLOps for AI](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Working%20with%20Data-%20Engineering%2C%20Integration%2C%20and%20MLOps%20for%20AI.md)

## Related Courses

_Courses sharing skills:_

- [Advanced LLMOps- Deploying and Managing LLMs in Production](Advanced%20LLMOps-%20Deploying%20and%20Managing%20LLMs%20in%20Production.md) — Generative AI, Artificial Intelligence (AI)
- [LLMOps in Practice- A Deep Dive](LLMOps%20in%20Practice-%20A%20Deep%20Dive.md) — Generative AI, Artificial Intelligence (AI)
- [Generative Ai And Llmops Building Blocks And Applications](Generative%20Ai%20And%20Llmops%20Building%20Blocks%20And%20Applications.md) — Generative AI, Artificial Intelligence (AI)
- [Advanced Gemini for Developers](Advanced%20Gemini%20for%20Developers.md) — Generative AI, Artificial Intelligence (AI)
- [Programming with the Gemini Flash API](Programming%20with%20the%20Gemini%20Flash%20API.md) — Generative AI, Artificial Intelligence (AI)

---

[↑ Back to top](#)