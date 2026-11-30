---
type: course
cssclasses:
  - lle-course
  - lle-level-intermediate
slug: machine-learning-and-ai-foundations-decision-trees-with-spss
url: "https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss"
duration_minutes: 87
duration: 1h 27m
level: Intermediate
updated: 2/2/2024
learners: 45821
skills:
  - Machine Learning
  - Artificial Intelligence (AI)
  - Decision Trees
exercise_files: true
thumbnail: "https://media.licdn.com/dms/image/v2/D4D0DAQGkW8sKlvpD8w/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1707244900036?e=2147483647&amp;v=beta&amp;t=kgcJg172G0Ffnl_R7FccMyBG55mvsYU_6lxFvVwZvJU"
linkedin_topic: Artificial Intelligence (AI)
learning_paths:
  - '[Develop Your SPSS Skills](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Develop%20Your%20SPSS%20Skills.md)'
prev_courses:
  - '[Machine Learning and AI Foundations- Classification Modeling](../Data%20Science/Machine%20Learning%20and%20AI%20Foundations-%20Classification%20Modeling.md)'
next_courses:
  - '[Machine Learning and AI- Advanced Decision Trees with SPSS](Machine%20Learning%20and%20AI-%20Advanced%20Decision%20Trees%20with%20SPSS.md)'
path_nav: '[{"path":"Develop Your SPSS Skills","position":4,"total":6,"prev":"Machine Learning and AI Foundations- Classification Modeling","next":"Machine Learning and AI- Advanced Decision Trees with SPSS"}]'
path_count: 1
tags:
  - course
  - topic/artificial-intelligence
  - topic/data-science
  - skill/machine-learning
  - skill/artificial-intelligence-ai
  - skill/decision-trees
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Artificial%20Intelligence%20%28AI%29/Machine%20Learning%20and%20AI%20Foundations-%20Decision%20Trees%20with%20SPSS.md)

![Machine Learning and AI Foundations: Decision Trees with SPSS](https://media.licdn.com/dms/image/v2/D4D0DAQGkW8sKlvpD8w/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1707244900036?e=2147483647&amp;v=beta&amp;t=kgcJg172G0Ffnl_R7FccMyBG55mvsYU_6lxFvVwZvJU)

# Machine Learning and AI Foundations: Decision Trees with SPSS

> Many data science specialists are looking to pivot toward focusing on machine learning. This course covers the essentials of machine learning, including predictive analytics and working with decision trees. Explore several popular tree algorithms and learn how to use reverse engineering to identify specific variables. Demonstrations of using the IBM SPSS Modeler are included so you can understand 

> [LinkedIn Learning](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss) | 1h 27m | Intermediate | 46K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (4 videos)
  - [Decision trees in SPSS Modeler](#decision-trees-in-spss-modeler)
  - [What you should know](#what-you-should-know)
  - [Modeler 18.4](#modeler-184)
  - [Using the exercise files](#using-the-exercise-files)
- [**1. Decision Trees in IBM SPSS Modeler**](#1-decision-trees-in-ibm-spss-modeler) (5 videos)
  - [Decision tree options in SPSS Modeler](#decision-tree-options-in-spss-modeler)
  - [Building a quick CHAID model](#building-a-quick-chaid-model)
  - [Adding a second model with C&RT](#adding-a-second-model-with-crt)
  - [Analysis nodes](#analysis-nodes)
  - [Lift and gains chart](#lift-and-gains-chart)
- [**2. Understanding CHAID**](#2-understanding-chaid) (9 videos)
  - [What is an algorithm?](#what-is-an-algorithm)
  - [Chi-squared overview](#chi-squared-overview)
  - [Buliding a tree interactively](#buliding-a-tree-interactively)
  - [Bonferonni adjustment](#bonferonni-adjustment)
  - [What is level of measurement?](#what-is-level-of-measurement)
  - [How CHAID handles nominal variables](#how-chaid-handles-nominal-variables)
  - [How CHAID handles ordinal variables](#how-chaid-handles-ordinal-variables)
  - [How CHAID handles continuous variables](#how-chaid-handles-continuous-variables)
  - [A quick look at the complete CHAID tree](#a-quick-look-at-the-complete-chaid-tree)
- [**3. Understanding C&RT**](#3-understanding-crt) (6 videos)
  - [What is the Gini coefficient?](#what-is-the-gini-coefficient)
  - [How does C&RT weigh purity and balance?](#how-does-crt-weigh-purity-and-balance)
  - [How C&RT handles nominal, ordinal, and continuous variables](#how-crt-handles-nominal-ordinal-and-continuous-variables)
  - [How C&RT handles missing data](#how-crt-handles-missing-data)
  - [Understanding pruning](#understanding-pruning)
  - [A quick look at the complete C&RT tree](#a-quick-look-at-the-complete-crt-tree)
- [**4. Improving Your Model**](#4-improving-your-model) (4 videos)
  - [Stopping rules in CHAID and C&RT](#stopping-rules-in-chaid-and-crt)
  - [Exhaustive CHAID](#exhaustive-chaid)
  - [Tree-AS node](#tree-as-node)
  - [The Autoclassifier tuning trick](#the-autoclassifier-tuning-trick)
- [**Conclusion**](#conclusion) (1 videos)
  - [Next steps](#next-steps)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Decision trees in SPSS Modeler](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/decision-trees-in-spss-modeler?u=76281980)

#### [What you should know](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/what-you-should-know?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/what-you-should-know?u=76281980&t=0)** - [Instructor] If you've ever taken a class or read a book about [Statistics](../../Skills/Data%20Science/Statistics.md) or [Data Mining](../../Skills/Data%20Science/Data%20Mining.md) or maybe even written code in R, but you never really understood what it was actually doing behind the scenes, this class will be a good fit for you. It's not about the point and click or the programming commands, but rather how the [Algorithms](../../Skills/Software%20Development/Algorithms.md) work, how to interpret the results, and how I act on those results to improve the model. So if you're interested in what trees are doing under the hood, this is going to be a good course for you. On occasion, I'll mention statistics terms like type one error. If you don't recognize a term like that, don't worry. I'll always explain terms like this when they come up. There won't be a lot of heavy math. Many books on the subject are filled with a lot of sigmas and alphas and betas. There's a place for that, but we'll have a different focus. We'll explain the concepts thoroughly, but won't get bogged down with a lot of formulas. I've allowed the software to fade into the background. It's not the focus of the course. It's just a tool we use to experience the techniques, manipulate the settings, to get different results. If you've ever used SPSS Modeler before or if you have a reason to learn it, my use of it might be a nice bonus for you. But you can get a lot of benefit out of the course even if you intend to use other software options to build [Decision Trees](../../Skills/Artificial%20Intelligence%20(AI)/Decision%20Trees.md). Let me show you just a couple of quick examples. This is a [Knime](../../Skills/Software%20Development/Knime.md) stream to build a decision tree. KNIME is a very popular open source software, and once the tree is built, it looks like this. It has a slightly different look and feel to SPSS Modeler
>
> **[1:36](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/what-you-should-know?u=76281980&t=96)** but structurally it's exactly the same. Here's what the Titanic data looks like in SPSS Statistics. SPSS Statistics is on virtually every university campus and widely used software. You can also build decision trees in it. Here's an example of a decision tree built in SPSS Statistics and it looks almost identical to the one in SPSS Modeler. In addition to those options, you have R, you have [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md), you have SAS, there are many. There's truly no [Predictive Modeling](../../Skills/Data%20Science/Predictive%20Modeling.md) technique that is more common or more foundational than decision trees. It's a fantastic way to start a journey in understanding a whole variety of topics in [Data Science](../../Topics/Data%20Science.md).

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Statistics](../../Skills/Data%20Science/Statistics.md) (5), [Decision Trees](../../Skills/Artificial%20Intelligence%20(AI)/Decision%20Trees.md) (3), [Knime](../../Skills/Software%20Development/Knime.md) (2), [Data Mining](../../Skills/Data%20Science/Data%20Mining.md) (1), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1)
> **Env Vars:** spss (6), knime (2), sas (1)
> **Definitions:** is a  (2)
> **CLI Commands:** python (1)
> **Speakers:** - [instructor] (1)

#### [Modeler 18.4](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/modeler-18-4?u=76281980)

#### [Using the exercise files](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/using-the-exercise-files?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/using-the-exercise-files?u=76281980&t=0)** - [Instructor] I've provided a handful of files for you in the Exercise Files folder. You won't need these for every video so I'll refer to them when you need them. The Train.csv file is our practice data involving the passengers of the Titanic. I'm going to show you how to download that now. You can download it from a website called [Kaggle.com](https://Kaggle.com). So if you simply search for keywords 'kaggle titanic', you'll find it and let's go to the page. You will have to sign up for Kaggle but of course it's completely free data and you may actually find some of the supporting information interesting. If you click on Get the Data, the only file that we need is this initial file 'train', the csv file. If you want to click along, and I encourage you to do so, you'll want to get a copy of the [IBM SPSS](../../Skills/Data%20Science/IBM%20SPSS.md) model or trial. You will have to get an IBM ID but it's completely free and the trial will last about 30 days, which will give you plenty of time to work through the course.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [IBM SPSS](../../Skills/Data%20Science/IBM%20SPSS.md) (1)
> **Env Vars:** ibm (2), spss (1)
> **CLI Commands:** find (2)
> **UI Navigation:** go to (1), click on (1)
> **File Paths:** train.csv (1)
> **URLs:** [kaggle.com](https://kaggle.com) (1)
> **Exercise Files:** exercise files (1)
> **Speakers:** - [instructor] (1)


### 1. Decision Trees in IBM SPSS Modeler

[↑ Back to Table of Contents](#table-of-contents)

#### [Decision tree options in SPSS Modeler](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/decision-tree-options-in-spss-modeler?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/decision-tree-options-in-spss-modeler?u=76281980&t=0)** - [Instructor] Let's take a look at the SPSS Modeler interface. Modeler's all about building Streams. Here's an example of a Stream that builds to [Decision Trees](../../Skills/Artificial%20Intelligence%20(AI)/Decision%20Trees.md) and we draw these Streams on the canvas and down at the bottom, there's a whole collection of these different shapes called Nodes that we use to build the Streams. So let's take a closer look at modeling, and especially classification. And you can see that there's a very large number of choices here, but we're going to stay focused on just two kinds of Decision Trees, the CHAID algorithm and the CRT algorithm. Let's take a look at a definition of Decision Tree Learning. Decision Tree Learning uses a decision tree as a predictive model which maps observations about an item to conclusions about the item's target value. Let's take a look at a definition of Decision Tree Learning. Decision Tree Learning uses a decision tree as a predictive model which maps observations about an item to conclusions about the item's target value. So in our case, the target is individual passengers' survival or not on the Titanic. So we're trying to predict who's going to survive and who's not going to survive. So let's take a closer look at a CHAID model that's already been built and I can look inside by double-clicking on the icon. And one of the things that you'll notice is that these trees can get fairly large and complicated. In fact, many trees will get larger and more complicated
>
> **[1:33](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/decision-tree-options-in-spss-modeler?u=76281980&t=93)** than this one. Now something to note is that although the colors are arbitrary, in this case, red means they survived and blue means they died. So let's [Zoom](../../Skills/Software%20Development/Zoom.md) in and take a closer look. In particular, you'll notice that Node 4 down here represents a group of passengers where the survival rate is quite high compared to some of the others. We can actually look at this in a numerical way by calling up the numbers and what we'll find is that up at the top, we have our overall survival rate of 38.5%, but females in second class represented by Node 4, have a survival rate that's much higher, 91%. Now we're going to have many opportunities to talk about tree diagrams just like this. So why so many [Algorithms](../../Skills/Software%20Development/Algorithms.md) and why are we going to stay focused on CHAID and CRT? I've chosen CHAID and CRT because they're common, they're easy to understand and quite different from each other. In fact, CHAID for instance, comes from the [Statistics](../../Skills/Data%20Science/Statistics.md) field whereas CRT is associated more with machine learning. So you can learn a lot about Decision Trees just by comparing CHAID and CRT.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Decision Trees](../../Skills/Artificial%20Intelligence%20(AI)/Decision%20Trees.md) (3), [Zoom](../../Skills/Software%20Development/Zoom.md) (1), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1), [Statistics](../../Skills/Data%20Science/Statistics.md) (1)
> **Env Vars:** chaid (6), crt (5), spss (1)
> **CLI Commands:** node (2), find (1)
> **Versions:** node 4 (2), 38.5 (1)
> **Analogies:** just like (1), for instance (1)
> **Speakers:** - [instructor] (1)

#### [Building a quick CHAID model](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/building-a-quick-chaid-model?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/building-a-quick-chaid-model?u=76281980&t=0)** - [Instructor] Let's build our first CHAID model. I'm going to use the open an existing stream icon to open Source_and_Type_Node.str. It's got just two nodes. The first node, our source node, has the location of the file. Now, remember that your path might be different than mine. Also remember that there's some important instructions that have been given here, but don't worry, I've done that for you. Next node is a type node. This also has some important instructions, but at the moment, I'm just going to focus on the variables that have been declared as input. Those are the variables that we're going to be using to predict survival of the passengers. So the first one is Pclass. That stands for Passenger class, whether or not they're traveling in first, second or third class. Next is Sex, male or female, followed by Age, and the next two are interesting: this one is sibling, spouse, that's what that stands for, and the one after that is parent, child. So taken together, that indicates how many dependents that they might be traveling with. The notion is, if you have to get a young child or an elderly parent to the lifeboats, that might impact your own individual survival. Next is the fare they paid for the ticket, and then finally embarkation. You may not know this, but it actually made three stops before crossing the Atlantic, so that's whether or not the passenger started their voyage in England, Ireland or France. Let's go back to our stream, and we have to add a very important node here.
>
> **[1:34](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/building-a-quick-chaid-model?u=76281980&t=94)** It's called the Partition node, and what this is going to do is segment our data into two partitions. Let's take a look inside. When the data set is a bit on the small side, as it is here, it's a really good idea to increase the percentage of the training partition. I'm going to go up to 80%, and then lower the percentage for the testing partition. So that's going to be 20%. What the training partition is, is the data that we're going to use to actually build the model and then we're going to check it against the testing partition to make sure that the model does a good job on data that hasn't been used. So let's return to the stream. We're going to add our CHAID modeling node now, and attach that and when we look inside, what we find out is that the Type node has done its job: it's automatically declared what variable will be the target and which of the variables will be the inputs and we're ready to run that. Our model's been created, just like that. We can take a look inside. Specifically at the Viewer tab, and we can see that we've got this fairly complex model that's been built. Now, we're going to have lots of opportunity to take a look at tree diagrams like this, but now what we're going to do is, we're going to move on to the next step, and in the next movie, we're going to go ahead and build a cart model.

> [!info]- Semantic Content
>
> **CLI Commands:** node (8), make (1), find (1)
> **Definitions:** is a  (2), stands for (2)
> **Env Vars:** chaid (2)
> **Cross-References:** go back to (1), in the next (1)
> **Tools:** notion (1)
> **Analogies:** just like (1)
> **Speakers:** - [instructor] (1)

#### [Adding a second model with C&RT](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/adding-a-second-model-with-c-rt?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/adding-a-second-model-with-c-rt?u=76281980&t=0)** - [Instructor] The current model will have similar steps but pay particular attention to how I'm going to organize the two models on the screen. I'm going to bring in my cart modeling node and I'm going to connect this to the partition node. My favorite way to do that is pressing the wheel mouse and dragging out and releasing. Let's edit that modeling node. And we notice that the type node is automatically declared the target and the inputs. That's actually what this setting means, use predefined roles, it means that the type node is in charge and we can run the model. Here's the step that I cautioned you about. If we keep this organized the way that it is now, the Chaid results will go one way and the Cart results will go another way, and that's actually not what we want. We want to hook those up like train cars, one after the other so that the predictions of both models will go to the same place. It may seem at first, that the cart model benefits in some way from the chaid model but it's literally coming after, but it's really not the case and we can show that with a table node. So I double clicked on the table node to add that and I'm going to double click again to run it. And lets take a look. So we have all the variables that we started with but the interesting stuff is over here on the right hand side and we see that partition node, variable that was created and we also now have the prediction of the chaid
>
> **[1:34](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/adding-a-second-model-with-c-rt?u=76281980&t=94)** and the confidence of the chaid, the prediction of the cart and confidence of the cart, so it's really just two different predictions. And the reason that I can see the chaid results and the cart results in the same table is because of how I hooked them up on the screen. So it's really just two different predictions. Now let's find out which model did a better job.

> [!info]- Semantic Content
>
> **CLI Commands:** node (8), find (1)
> **Definitions:** means that (1)
> **Speakers:** - [instructor] (1)

#### [Analysis nodes](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/analysis-nodes?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/analysis-nodes?u=76281980&t=0)** - [Instructor] The easiest way to compare models is the analysis node. So let's add an analysis node and run it. Again I'm using the wheel mouse to drag out to make the connection from the second of our two models. Notice that I'm running this without making any additional commands or any additional instruction. Now there's a lot of information here, so we're going to go by step-by-step. The CHAID indicated by $R is simply the first of the two models. So we know that's the CHAID, because the CHAID occurred first in the stream. And we've got the performance on the training data at 85.45%. And then we've got the performance on the testing data. Now a rule of thumb that's commonly used is we don't want more than a 5% drop. And unfortunately, in this case there is more than a 5% drop between the train and the test. If we subtract 5% from 85 we get to just over 80 and 78.41 is lower than that. So what we would say is the CHAID is a bit unstable. It hasn't tested that well. We're certainly not going to give up on the CHAID. In fact we have a whole chapter on how CHAID works under the hood and how to improve it. But at the moment, that's a little bit of a bad indication. Let's more on to the CART. The CART has a lower accuracy on the training data. Only about 80%, but it's more stable, because the performance over here to the testing data has only dropped about 3% or a little bit more than 3%. So the CART is stable and it actually makes it
>
> **[1:35](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/analysis-nodes?u=76281980&t=95)** the stronger performer so far. So again, the CART, we're going to have a whole chapter on how that works under the hood and how to improve it. But we have more information in this table, so let's proceed. If we move down to the third area of information, we see that most of the time they agree. On the train data, more than 82% of the time the CHAID and the CART actually make the same predictions about these passengers. And on the testing data, again almost 83% of the time, the CHAID and the CART make the same predictions about the same passengers. The next part's interesting as well. Notice the sample sizes have changed. Rather than having 715, we drop down to 590. So what's going on? This little part of the table was only telling us what happens when there's a consensus. When there is a consensus between CHAID and CART, when they agree the combined model, you could kind of think of it like a committee, is correct almost 90% of the time. But on the testing data it drops quite a bit to just under 83 and 1/2. So this notion of an ensemble or a committee seems really accurate for us, but it's not all that stable. And that's probably because the CART is stable, but not the CHAID. But that's what's being described in that fourth section of the table is how accurate would a model be that required consensus between the two models? So let's return to our stream
>
> **[3:08](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/analysis-nodes?u=76281980&t=188)** and again, the analysis node is the key way that we compare two models, but there are other ways. Next we'll see the evaluation node.

> [!info]- Semantic Content
>
> **Env Vars:** chaid (10), cart (8)
> **CLI Commands:** node (4), make (3)
> **Versions:** 85.45 (1), 78.41 (1)
> **Definitions:** is a  (2)
> **Tools:** notion (1)
> **Analogies:** think of it like (1)
> **Best Practices:** rule of thumb (1)
> **Speakers:** - [instructor] (1)

#### [Lift and gains chart](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/lift-and-gains-chart?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/lift-and-gains-chart?u=76281980&t=0)** - [Instructor] A great way to compare models visually is the evaluation node. I'm going to go ahead a hook that up, again using the wheel mouse, and it's worth noting that the evaluation node automatically recognizes the naming conventions that have been passed to it from the modeling nodes. So, I don't have to give this node a lot of instruction. Let's edit it to take a look. The one thing I am going to do is change the chart type. There are several, and I'm going to choose the lift chart type. Now we already know that our model has told us which passengers are most likely to survive and which passengers are least likely to survive. The lift chart's going to give us some sense of how much more likely, twice as likely, three times as likely, so on. Let's run it, take a look. Now, on the left we have the results on the training data set, and on the right we have the results from the testing data set. The drop from the upper left hand corner, a little bit lower, indicates at first that maybe we're not doing as well on the testing data set, but we're actually doing okay, because if you take a closer look, we're going from about 2.5% lift, to 2.2% lift, so it's close enough that we're okay. So, let's define the axes. Along the bottom, we basically are arranging from the most likely to survive, near the zero percentile, all the way over to the least likely to survive at the 100 mark. So, you can picture it in the following way,
>
> **[1:35](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/lift-and-gains-chart?u=76281980&t=95)** imagine that you have your tree, and you've got your leaf segments, one of those leaf segments is the most likely to survive. They're over here on the left hand part of the chart. The other end of the chart is those leaf segments that are the least likely to survive. What about the y axis? Well, the y axis is the lift, so if we take a look at those passengers that are in the top 20% to survive, they're likely to survive. If we follow up to here, we find out that the top 20th percentile is more than twice as likely to survive as the general population on the ship, and if we move over to the 40th percentile, they're almost twice as likely to survive as well. Their lift is 1.83, notice that it starts to drop, well of course, that's not a coincidence, because only about a third of passengers survived. So, once we get to the 40th percentile, we've identified most of the passengers that are going to survive. So, what does the lift chart tell us? It tells us a couple of things in this instance, the first thing that we notice, is that other than this odd little twist in the blue line, the maroon line and the blue line are similar. Now, remember, the chaid was first in the stream, so R is the chaid, and maroon is R1 is the cart, for the most part they match each other, so the model was agreeing most of the time, that's one of the things that we learn.
>
> **[3:07](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/lift-and-gains-chart?u=76281980&t=187)** The other thing we learn from the lift chart is we get some indication, again, of how much greater the survival rate is for the top 20%. So, imagine now that we're going to use thing like lift charts and analysis nodes in lots of different application areas, we're not always going to be talking about the Titanic, we could be talking about credit card fraud, we could be talking about the likelihood that a cellphone customer is going to churn, so when we go to tell management that the top 20th percent of our churns are two and a half times as likely, or four times as likely to churn, that's quantifying that in an important way. So, along with the analysis node, the lift chart is a powerful way of comparing our models.

> [!info]- Semantic Content
>
> **CLI Commands:** node (4), find (1)
> **Versions:** 2.5 (1), 2.2 (1), 1.83 (1)
> **Analogies:** imagine (2), picture (1)
> **UI Navigation:** go to (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)


### 2. Understanding CHAID

[↑ Back to Table of Contents](#table-of-contents)

#### [What is an algorithm?](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/what-is-an-algorithm?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/what-is-an-algorithm?u=76281980&t=0)** - [Instructor] We've discussed [Decision Trees](../../Skills/Artificial%20Intelligence%20(AI)/Decision%20Trees.md) in general. We've even discussed how there are several different methods for building them. But now we'll discuss a specific algorithm for building trees. Wikipedia has a good definition of an algorithm. An algorithm is a self-contained step by step set of instructions to be performed. Let's go a level deeper. Starting from an initial state and initial input, the instructions describe a computation that when executed, proceeds through a finite number of well-defined successive states, eventually producing an output and terminating at a final ending state. Now of course in our case that's going to be the tree diagram. If you want to be an advanced user of the decision tree method, you have to understand which algorithm you're using. It's the only way to truly understand what the different menu options mean. Our first algorithm is among the oldest approaches used for building decision trees. Its name is an acronym. Chi-square autoamtic interaction detection, or CHAID, was developed by Gordon Kass in 1980 but was based on early approaches going way back to the 60s and 70s. As you can guess from its age, it's not the latest and it's probably no longer the greatest either but its easy to learn and its still what many people have in mind when they talk about decision trees. Also as we're going to see, it's easy to explain to a broad audience, including colleagues and management. Techniques don't need to be new or fancy to be useful. CHAID's a good algorithm to understand, and knowing it will help us
>
> **[1:32](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/what-is-an-algorithm?u=76281980&t=92)** understand newer techniques as well. I wanted to give you just a little taste of what the CHAID algorithm looks like. This is just a small piece of what would run for several pages. You can see that it goes step by step. We're actually going to be experiencing this. We're going to actually get to see CHAID in action. If you get really curious about CHAID, you can actually go all the way back to the original 1980 paper, it's easy enough to find online and you can read it for free. It would go through the whole algorithm and tell you what the whole thought process was behind CHAID. Again we're going to see CHAID in action so you don't necessarily have to do this, but if you're curious it can actually be quite interesting to look at where these [Algorithms](../../Skills/Software%20Development/Algorithms.md) originally came from.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Decision Trees](../../Skills/Artificial%20Intelligence%20(AI)/Decision%20Trees.md) (3), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1)
> **Env Vars:** chaid (7)
> **Definitions:** is a  (1), is an  (1)
> **CLI Commands:** find (1)
> **Speakers:** - [instructor] (1)

#### [Chi-squared overview](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/chi-squared-overview?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/chi-squared-overview?u=76281980&t=0)** - [Instructor] CHAID is based on the chi-square statistic. The fastest way to understand CHAID is to start by understanding the chi-square statistic itself. In Modeler, the matrix node uses this statistic. But pretty much all data-mining and statistical software will have some way of running a chi-square test. Go ahead and open the Source_and_Type_Node stream from the exercise files. And I'm going to go ahead and add a matrix node to this. Going to double-click to go inside. I'm going to choose Survived as my row variable and Sex as the column variable. And under the Appearance tab here, I'm going to make one little change. I'm going to include row and column totals and Run. So let's take a quick look. For women, 233 out of 314 women survived. And for men, 109 out of 577 survived. Way down at the bottom of my matrix node there's some information that certainly seems to be referring to chi-square. So how does the chi-square work? Well, let's add an additional statistic. I'm going to go to Appearance and add Percentage of column. That will make it more clear what's going on. Take a look. Overall survival rate is 38 and a half percent, roughly. So, if gender has nothing to do with survival,
>
> **[1:35](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/chi-squared-overview?u=76281980&t=95)** then we would expect the survival rate for women to be around 38% and the survival rate for men to be around 38%. But of course that's not what we see. The survival rate for women is substantially higher. And the survival rate for males is substantially lower. What that is causing to happen is that the chi-square [Probability](../../Skills/Data%20Science/Probability.md) is very, very small. It's probably not exactly zero, but it's very close to zero. And that means that there is a statistically significant relationship between gender and survival. If, on the other hand, male and female survival was both around 38%, this number would be large. It would be near 1.0. And then it would not be significant. So how does CHAID work? It's really as simple as this. It tries all the variables using chi-square, and it picks the variable with the lowest probability value, the lowest p-value we often say. That becomes the top branch. That becomes the top of the tree. In the next video, we're going to see what the next steps are and how it all comes together in a complete tree.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Probability](../../Skills/Data%20Science/Probability.md) (2)
> **CLI Commands:** node (3), make (2)
> **Env Vars:** chaid (3)
> **UI Navigation:** open the (1), double-click (1), go to (1)
> **Versions:** 1.0 (1)
> **Cross-References:** in the next (1)
> **Exercise Files:** exercise files (1)
> **Definitions:** means that (1)

#### [Buliding a tree interactively](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/buliding-a-tree-interactively?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/buliding-a-tree-interactively?u=76281980&t=0)** - [Instructor] Let's see CHAID in action. We're going to be building CHAID interactively, meaning that we're going to build it step by step, branch by branch. To begin, open the source and type node stream. Now if we were actually building a final model now, it would be very important to have a partition node, but we're just doing this to understand how CHAID works, so we won't need a partition node at the moment. We're going to grab the CHAID modeling node, hook it up to the data, and we're going to change two important settings. The first setting that we're going to change is we're going to tell it that we want to launch an interactive session. Also, we're going to take the overfit prevention setting and drop it all the way to zero. That's an important setting. It naturally helps prevent overfitting, but we're only exploring how CHAID works at the moment. We're not really attempting to build a tree. I'm going to go ahead and run that. Let's take a look at the so called root node. We see that we have an overall survival rate of about 38.5%. If we go up to tree and grow branch with custom split, and then further click on predictors, we can actually see all of the different predictors listed with the lowest adjusted probabilities up at the top.
>
> **[1:36](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/buliding-a-tree-interactively?u=76281980&t=96)** So the sex variable that we saw in the previous video is in fact the best predictor of the available input variables. Let's go ahead and let that branch grow. Click on sex, click on OK, and click on grow. Now just like we saw in the matrix node, the survival rate for women is much higher than the 38%, and the survival rate for males is much lower than 38%, which is why we have a very small adjusted P value. But the beauty of working with this interactively is we don't have to examine only the number one predictor. We can look at other variables as well. So if we go back to tree, grow branch with custom split, we can choose another variable, let's say like passenger class. And we find that the survival rate for first class passengers is much higher, at about 63%, and the survival rate for third class passengers is much lower, only around 24%. We're going to have plenty of opportunity in future videos to look at all of the variables, but interactive mode is a really powerful way to get a sense of how CHAID works.

> [!info]- Semantic Content
>
> **CLI Commands:** node (6), find (1)
> **Env Vars:** chaid (6)
> **UI Navigation:** click on (4), open the (1)
> **Cross-References:** previous video (1), go back to (1)
> **Versions:** 38.5 (1)
> **Definitions:** is a  (1)
> **Analogies:** just like (1)
> **Speakers:** - [instructor] (1)

#### [Bonferonni adjustment](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/bonferonni-adjustment?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/bonferonni-adjustment?u=76281980&t=0)** - [Instructor] One of the unique things about CHAID is its use of the Bonferroni adjustment. So, what is this check box referring to in SPSS modeler? Carlo Bonferroni was an Italian mathematician who lived about 100 years ago. He came up with a concept that we've grown to call the Bonferroni correction. There's actually an entire Wikipedia page dedicated to the Bonferroni correction. We're going to discuss this so that you'll know what the check box is and when to use it. When Kass designed CHAID back into 1980, he borrowed this notion from Bonferroni. So it's not specific to Modeler. All implementations of CHAID should allow you to control this. So what is it doing? What the adjustment is trying to address is that the more tests you perform, the greater the risk of type one error. That's the fancy way that we refer to it in [Statistics](../../Skills/Data%20Science/Statistics.md). But it's just like the boy who cried wolf. You think you found something, but you haven't. Another phrase that folks use for this is the notion of a false positive. The basic idea is, we think we've discovered something meaningful, something statistically significant. But in reality, it's just a fluke, an accident of chance. Let's take a look at the numbers. If you set alpha to 0.05, or 5%, that means that you have a 95% chance of avoiding type one. We'd also say that you're operating at 95% confidence. Well, that's fine if you're only doing one test.
>
> **[1:35](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/bonferonni-adjustment?u=76281980&t=95)** But in a tree, with dozens of independent variables, we'd also say that you're operating at 95% confidence. That's fine if you're only doing a single test, but when we're building a tree, you're going to be doing dozens or hundreds of tests. Imagine that you're doing exactly 100. Now your risk of avoiding type one is less than 1%. Bottom line, it's going to happen. So the notion that Bonferroni came up with is simply to take alpha and divide by the number of tests. So the more tests you perform, the more conservative your confidence level becomes. However, there's a trade-off. As the numbers get larger, and realize that it would be easy to imagine a tree where several hundred or even 1,000 tests were being performed, the adjusted alpha becomes so low that it's difficult to find variables that can achieve that level of significance. And what ends up happening is the tree doesn't grow. So let's take a quick look at an actual tree, or rather, a branch of the tree, to see how this works. And then I'm going to give you some advice on how to handle this. In the tree, we can see that Bonferroni is turned off on the left and it's turned on on the right. On the left, the p-value is 0.0001. That's going to be the same value that you would find in a matrix node, just like we saw in an earlier video.
>
> **[3:08](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/bonferonni-adjustment?u=76281980&t=188)** On the right, we can see that it's labeled Adjusted P-value. It's 0.0008. It's larger. Since the p-values have been adjusted to be larger, the tree on the right is more conservative. It's harder to grow. It's harder to find values that can come in at the necessary threshold. So what do you do with all this information? What's the advice? First thing. This is an important adjustment, so generally, leave it on. However, if the tree doesn't grow, and sometimes it won't grow at all, experiment by turning it off. And you'll often find that the tree actually does grow. Next, be careful when you turn it off. Consider making the significance lower than 0.05. So, for instance, here's where you would make the changes in Modeler, on the same screen that you turn Bonferroni on or off. So if you're considering turning Bonferroni off, maybe go to 99% confidence by setting this at 0.01. Or maybe even 99.9% confidence by setting this a 0.001. Now, keep in mind that this is how you make the change in Modeler, but this is fundamental to CHAID. So any software is going to allow you to make these changes. Finally, changing this is risky, because you might build an overly complex tree that doesn't work well on new data. The whole overfit problem.
>
> **[4:40](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/bonferonni-adjustment?u=76281980&t=280)** So be careful and always validate on new data before you use any tree.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Statistics](../../Skills/Data%20Science/Statistics.md) (1)
> **CLI Commands:** find (4), make (3), node (1)
> **Versions:** 0.05 (2), 0.0001 (1), 0.0008 (1), 0.01 (1), 99.9 (1)
> **Env Vars:** chaid (4), spss (1)
> **Analogies:** just like (2), imagine (2), for instance (1)
> **Tools:** notion (3)
> **Warnings:** be careful (2), keep in mind (1)
> **Definitions:** means that (1), is an  (1)

#### [What is level of measurement?](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/what-is-level-of-measurement?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/what-is-level-of-measurement?u=76281980&t=0)** - [Narrator] Level of measurement is a very important statistical concept. It's discussed throughout [Statistics](../../Skills/Data%20Science/Statistics.md), so it's certainly not unique to CHAID, nor is it unique to Modeler. We have to talk about level of measurement because the type node settings and the type node declarations we make have a direct impact on how CHAID is going to grow. Level of measurement, or sometimes called scale of measure, was developed by a psychologist named Stanley Smith Stevens. And you'll notice listed here the fourfold typology, nominal, ordinal, interval and ratio. In the type node, we're going to be talking about nominal, ordinal and scale. Scale simply is both interval and ratio. I'm going to open the source and type node stream, found in the exercise files, and I'm going to look inside the type node. The column in question is the Measurement column. And we're going to notice some terms that we didn't see in the fourfold typology. So for instance, in SPSS Modeler terms, and this part is somewhat unique to Modeler, we have the level of measurement called Typeless. That's simply a unique identifier, or in this case, its passenger ID. A Flag variable type has only two possible values, so it's binary. If you're a computer science person you might recognize that as a boolean. So our survived variable is of that type. Passenger class is an ordinal variable.
>
> **[1:34](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/what-is-level-of-measurement?u=76281980&t=94)** That means that it's an ordered set of categories. Not only are they separate and distinct categories, but the ordering is meaningful. First class, second class, third class. Age is a continuous or scale variable. And again, that represents both interval and ratio. It's really pretty simple. Continuous variables are the kinds of variables that we do arithmetic on. So it makes sense to talk about average age. We don't talk about average zip code. Finally, nominal variables like Embarked are separate and distinct categories but they're not meaningfully ranked. So in this case we have whether they got onboard in France, Ireland or England, but there's no sense in which those are ordered. So in that sense it's different than passenger class. Flag variables in Modeler are just a bit of a special case. They're simply nominal variables with two categories. So in the next three movies, we're going to be seeing step-by-step how CHAID handles nominal, ordinal and continuous variables.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Statistics](../../Skills/Data%20Science/Statistics.md) (1)
> **CLI Commands:** node (5), make (1)
> **Env Vars:** chaid (3), spss (1)
> **Definitions:** is a  (2), is an  (1), means that (1)
> **Cross-References:** in the next (1)
> **UI Navigation:** open the (1)
> **Exercise Files:** exercise files (1)
> **Analogies:** for instance (1)

#### [How CHAID handles nominal variables](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-chaid-handles-nominal-variables?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-chaid-handles-nominal-variables?u=76281980&t=0)** - [Instructor] Let's take a closer look at how CHAID is going to split a nominal variable. We'll start with Embarked. Notice that when it scanned the data, Modeler found four values for Embarked. Blank, C, Q and S. See what CHAID has done? It has automatically grouped. I did not tell it how to group them. Queenstown and South Hampton are combined. But Cherbourg is on its own, along with the missing data which is indicated in Modeler with the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) blank. I can actually force it to break the data into all three groups, plus a separate Node for missing. So why did it form these particular groups? Notice that Q and S have very similar survival rates, rates who's difference is not statistically significant. So CHAID has automatically combined them. On the other hand, the left side doesn't look very similar in terms of survival rates, so why did CHAID combine them? It's because sample size is a factor. There's only one passenger for whom we don't know their embarkation point, so there isn't enough data to get a statistically significant difference. So CHAID has taken the one person with missing embarkation and lumped them in with Cherbourg. Next, let's take a look at how CHAID splits ordinal variables.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1)
> **Env Vars:** chaid (6)
> **CLI Commands:** node (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [How CHAID handles ordinal variables](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-chaid-handles-ordinal-variables?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-chaid-handles-ordinal-variables?u=76281980&t=0)** - [Instructor] Our ordinal variable will be passenger class. CHAIDs combined first class with second class indicated in model or with the notation less than or equal to two. Actually I can force it to break into three groups. So why did it form those particular groups? Why did it combine first and second and not second and third? Well first and second aren't terribly close. They're closer to each other than they are to third class at 62 and 48 percent survival. to third class at 62 and 48 percent survival. Third class is at 26 percent survival, but also CHAID is running a statistical test, which as we've seen is effected by factors like sample size. First and second class are not significantly different. So they've been combined. If the sample size were 10,000 the notes seven and eight would almost certainly have been kept apart. What's the difference between this example and the last one? Well with embarked, anything could be combined with anything. With first class, first could not be combined with third. The CHAID rules for ordinal would not allow that. Only first with second or second with third, or of course they could be left apart. In the next movie, we're going to see how CHAID handles continuous variables.

> [!info]- Semantic Content
>
> **Env Vars:** chaid (3)
> **Cross-References:** in the next (1)
> **Speakers:** - [instructor] (1)

#### [How CHAID handles continuous variables](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-chaid-handles-continuous-variables?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-chaid-handles-continuous-variables?u=76281980&t=0)** - [Instructor] Our continuous variable will be age. CHAID actually starts by converting age into deciles. It has to do this because chi square can't be run on continuous variables, yet in this case we get only two notes. So what's going on? It seems like age, 13, is an important cut off, It seems like age, 13, is an important cut off, which certainly is consistent with this notion of women and children first. So how does CHAID do it? When we force it into more segments, we get a better sense of what the deciles must have looked like. In fact if we take a closer look at the sample size we can see that node 14 has 41 records we can see that node 14 has 41 records out of a total in this particular tree of 500. So about the size we would expect a decile to be. By the way deciles aren't going to be exactly 50 because we're talking about integers here and for that reason you're not going to get that exact number. If we move on to node 15, we see that that has 48. Also about what we expect the decile to be. And we notice the same for 16 and 17. Until we get to node 18, where the sample size is substantially larger at 240. is substantially larger at 240. So it seems like node 18 must represent 5 deciles. So it seems like node 18 must represent 5 deciles. So why did CHAID break at 13? So why did CHAID break at 13? Well take a look at the survival rate for node 15, 16, 17, and 18. for node 15, 16, 17, and 18. It's around 40 percent.
>
> **[1:32](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-chaid-handles-continuous-variables?u=76281980&t=92)** Now there is this little dip at node 16. It drops down to 25. But because of sample size and other factors CHAID didn't want to break it up into that many deciles so there you go we get node 14 with its high survival rate and then nodes 15, 16, 17, and 18 and then missing gets combined with the group that its most like. And that's how we got the pattern that we originally saw, just two nodes, less than or equal to 13, compared to 13 and older plus missing. In the next video we're going to get a chance to look at the whole tree.

> [!info]- Semantic Content
>
> **CLI Commands:** node (10)
> **Versions:** node 14 (3), node 15 (3), node 18 (3), node 16 (1)
> **Env Vars:** chaid (5)
> **Definitions:** is an  (2)
> **Cross-References:** in the next (1)
> **Tools:** notion (1)
> **Speakers:** - [instructor] (1)

#### [A quick look at the complete CHAID tree](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/a-quick-look-at-the-complete-chaid-tree?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/a-quick-look-at-the-complete-chaid-tree?u=76281980&t=0)** - Let's take a closer look at our current shade tree. A quick caution; remember that the partition node, or any partition, is drawn at random, so trees built on a different 80% would look different than this, even if you're starting with the same original data set. I've put the tree in a bar chart mode, without the detailed percentages, so that we can get a sense of the overall pattern. Notice the nodes on the left are dominated by red, so more survivors. And the nodes on the right have more blue, so fewer survivors. Something to consider, obviously, trees can get larger and more complex than this. So many software packages will allow you to export trees as text or [HTML](../../Skills/Web%20Development/HTML.md) or other formats. When trees get very large and complex, especially with a little practice interpreting them, this can be a good choice. Let's take a closer look, and work through this step by step. We're looking only at the portion of the tree that reflects the information for female passengers. Notice that although we know, from earlier videos, that the overall survival rate is about 38.5%, females have an overall survival rate of nearly 75%. Also notice, and this is interesting, down in the corner there, Node 8, of just 57 of the younger first and second class female passengers, they've all survived, all 57. Note that there's an odd pattern, though,
>
> **[1:34](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/a-quick-look-at-the-complete-chaid-tree?u=76281980&t=94)** in Node 9, right next to it. All of a sudden, the survival rate drops down to two thirds. But out of only 9. And then the survival rate goes back up to nearly 100%, but 67 out of 68. Node 9 is exactly the kind of fluke finding that might be something interesting, but there's a very real chance it's just because this tree is a bit overfit. The leaf nodes are a bit on the small side, and that pattern with just nine female passengers looks like an exception, but it could just be random chance, the sample size is so small. Now we'll take a look at the male passengers. Males have an overall survival rate of under 20%. A big exception are young males with few siblings. Notice Node 15 and Node 16. Node 15 are very young males, 12 or under, with one or possibly no siblings. 95% survival rate. More siblings, and then the survival rate drops, down to 15. So does that have something to do with large families, or could it be the sample size? Could it just be random chance? You have just 17 passengers in Node 15, and just 13 passengers in Node 16. That's exactly the kind of thing that you want to keep your eyes open for, leaf nodes with fairly modest sample sizes. Obviously, something that can be adjusted, and we're going to be discussing those kinds of adjustments
>
> **[3:08](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/a-quick-look-at-the-complete-chaid-tree?u=76281980&t=188)** in later videos. Also notice an odd pattern with young men, in this case teens and 20's, who boarded at Cherbourg, Embarked code C, Node 17. Why would Cherbourg have a 31% survival rate, compared to the other two embarkation points, having a survival rate of less than 5%? That's a six to one difference. It's fairly dramatic. An expert on the data might have some insight, so on real-world projects, I frequently speak to accountants, engineers, medical doctors, about exactly these kinds of things. Maybe there's some expertise that they have that can explain that there's a real world difference between these different embarkation points, or it could simply again be the sample size. Although the overall sample size here is a little bit more, Node 17 has only 13 passengers. Now we've zoomed in, and we're looking only at adult men in this image. Notice the unmarried men didn't do as well as the married men. Take a look at Node 21. Those are first class passengers that have zero for sibling spouse. Survival rate 29%. Greater than zero sibling spouse, 56.5% survival rate. Substantive difference. If you take a closer look at Node 21,
>
> **[4:42](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/a-quick-look-at-the-complete-chaid-tree?u=76281980&t=282)** age makes a big difference. If you look at Node 25, survival rate goes all the way up to almost 73%. If you look at older than 35, or missing, but we don't have all that many missing for age, survival rate is all the way down to 20%. Again, can we figure out what these findings might be, or could it possibly be sample size? Remember that when we explored this tree using the analysis node in an earlier video, we concluded that it might be a bit overfit. Later in the course, we'll learn how to adjust the settings, and make this tree a little smaller, and check to see if that results in an overall improvement. In a real project, you're going to make several different versions of a tree, but it's always a good idea to take a really good look at each one, just as we're doing now.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (1)
> **CLI Commands:** node (15), make (2)
> **Versions:** node 15 (3), node 9 (2), node 16 (2), node 17 (2), node 21 (2)
> **Definitions:** is a  (2)
> **Warnings:** caution (1), note that (1)
> **Env Vars:** html (1)
> **Cross-References:** later in (1)
> **Speakers:** - let (1)


### 3. Understanding C&RT

[↑ Back to Table of Contents](#table-of-contents)

#### [What is the Gini coefficient?](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/what-is-the-gini-coefficient?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/what-is-the-gini-coefficient?u=76281980&t=0)** - [Instructor] Classification and Regression Trees was developed in 1984 by Leo Breiman and his colleagues. Implementations of it are widely available in many different software packages, although it's interesting to note that Breiman, himself, collaborated with colleagues at a software company named Salford Systems. They're still around, and they're still making their own implementation of CART, and Breiman worked with them, on their version of CART, until shortly before his death in 2005. If you're intrigued with his work, he's written a very interesting article called The Two Cultures in Statistical Modeling. It compares the kind of work that we're doing in this course, [Data Mining](../../Skills/Data%20Science/Data%20Mining.md) with techniques like [Decision Trees](../../Skills/Artificial%20Intelligence%20(AI)/Decision%20Trees.md), to more traditional [Statistics](../../Skills/Data%20Science/Statistics.md). It's somewhat academic in nature, but it's absolutely worth a read. Fundamental to CART is the idea of impurity, which is closely related to something called the Gini Coefficient. You'll actually see Gini referred to in the menus, for instance. The Gini Coefficient, in economics, measures whether everyone has the same income or if there is income inequality. A Gini Coefficient of zero expresses perfect equality, where all values are the same, for instance, where everyone has the same income. A Gini Coefficient of 1 expresses maximal inequality among values. It's difficult to achieve in a real situation, but that would be, for instance, if one person had all the income and everyone else had no income at all. It can be very interesting to look at that on a map,
>
> **[1:36](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/what-is-the-gini-coefficient?u=76281980&t=96)** so here's a map of the world that's been colored with the Gini Coefficient values. For instance, residents of the Scandinavian countries have a fairly similar income. In this map, that's indicated with the green, and especially the dark green. Whereas, residents of the countries of Southern Africa have fairly disparate incomes, and that, in this map, is colored red. So, what does this have to do with trees? By the time we work our way down the tree, we want the leaf nodes to be increasingly pure. In our case, that would mean some leaf nodes have mostly survivors, and other leaf nodes have mostly those who died on the ship. In the next video, we'll have more to say about this notion of purity and impurity in CART.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Mining](../../Skills/Data%20Science/Data%20Mining.md) (1), [Decision Trees](../../Skills/Artificial%20Intelligence%20(AI)/Decision%20Trees.md) (1), [Statistics](../../Skills/Data%20Science/Statistics.md) (1)
> **Env Vars:** cart (4)
> **Analogies:** for instance (4)
> **Cross-References:** in the next (1)
> **Tools:** notion (1)
> **Speakers:** - [instructor] (1)

#### [How does C&RT weigh purity and balance?](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-does-c-rt-weigh-purity-and-balance?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-does-c-rt-weigh-purity-and-balance?u=76281980&t=0)** - C&rt weighs two factors equally, purity and balance. Purity is typically measured with a variation of the Gini coefficient. Balance is simply the left branch and the right branch having the same or similar number of cases. C&RT always produces binary splits, meaning that it always splits into two. Let's take a look at an example. This is the age variable from the Titanic data set. This split shows where C&RT wants to split. Note that it's not terribly balanced. However, purity has changed. The root node shows roughly two thirds blue and one third red. Remember that red is survival here. The leaf node on the right is similar, but the leaf node on the left has moved in a new direction, showing nearly two-thirds red. This would favor age as a potential predictor. It is showing a sharp contrast between the very young and everyone else. If this process were to continue, we'd eventually end up with leaf nodes that were much more pure than the root node, which, of course, is what we want. Let's take a look. I've forced it to be more in balance, so, out of the 514 passengers, 238 are on the left and 276 are on the right. So, certainly, we would give ourselves a good score for balance, but notice that we're really not achieving purity, in the sense that we have two thirds blue in the root node, we have two thirds blue in node 19, and we have two thirds blue in node 20.
>
> **[1:35](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-does-c-rt-weigh-purity-and-balance?u=76281980&t=95)** It's only moved a little bit. So, as far as progress on purity goes, not as good as where C&RT wanted to split. Finally, be careful what you wish for. Here's an instance where we've achieved perfect purity in node 22, but there's only one passenger, obviously not something that's desirable. This is the main reason that balance is so important to weigh equally with purity. If we didn't consider both factors, this phenomenon might occur quite frequently, where we would get nodes that had only one passenger in them. In the next video, we're going to be taking a closer look at how C&RT handles continuous, nominal, and ordinal variables.

> [!info]- Semantic Content
>
> **CLI Commands:** node (8)
> **Versions:** node 19 (1), node 20 (1), node 22 (1)
> **Warnings:** note that (1), be careful (1)
> **Cross-References:** in the next (1)
> **Speakers:** - c (1)

#### [How C&RT handles nominal, ordinal, and continuous variables](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-c-rt-handles-nominal-ordinal-and-continuous-variables?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-c-rt-handles-nominal-ordinal-and-continuous-variables?u=76281980&t=0)** - [Narrator] Back in the 80s, C&RT had the reputation of being slow. It's very computationally intensive. Our look at continuous variables will make it clear why this was so. It's considering all possible cut points. Back in the 80s, that definitely made it slow, but computers are so much faster now that it's really no longer an issue. Continuous variables will also help us understand why C&RT always produces binary splits. Let's take a look at this example. In the case of age, again from the Titanic data set, it's going to find the youngest passenger age and place that in the node on the left and take all other passengers and put them on the right, and then it's going to consider the youngest two passengers on the left, and everybody else on the right, and then it's going to consider the youngest three, and so on and so on. So it's clearly considering many, many cut points. C&RT therefore is capable of a more precise cut point on continuous variables than Shade. Shade, as you recall, only considered the borders between the deciles, and those borders are somewhat arbitrary. In contrast to just nine possible cut points, C&RT is considering dozens or hundreds of cut points. With some continuous variables, it might consider nearly as many cut points as there are cases. What about nominal variables? The categories can be sent to either side. All combinations are essentially considered, and the best improvement on purity wins, so you could have Cherbourg together with Queensland or other combinations.
>
> **[1:35](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-c-rt-handles-nominal-ordinal-and-continuous-variables?u=76281980&t=95)** Notice that blank is not being treated as a separate category as it was in Shade. In fact, it's not being treated as blank or missing at all. The reason is it hasn't been declared as missing in modeler. If it had been declared as missing, C&RT actually would have treated it differently. We're going to have an entire video dedicated to missing data in C&RT. Ordinal variables are very much like the nominal variables, but remember that we're always going to do binary splits, so essentially, the possibilities for passenger class are going to be first class passengers versus second and third, or first and second on the left and only third on the right. Those are really the only two possibilities because first will never be combined with third since it's an ordinal variable. In the next video, we're going to take a closer look at missing data in C&RT.

> [!info]- Semantic Content
>
> **CLI Commands:** make (1), find (1), node (1)
> **Cross-References:** in the next (1)
> **Speakers:** - [narrator] (1)

#### [How C&RT handles missing data](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-c-rt-handles-missing-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-c-rt-handles-missing-data?u=76281980&t=0)** - [Instructor] Now we're going to talk about how CART handles missing data. And as it turns out, it's a very interesting aspect of CART. This stream is available to you in the Exercise Files folder. It's called CHAID and CART stream. Let's remind ourselves of how CHAID handled age. If you take a look at node seven, you'll find that not only are those the male passengers older than 24, it also includes those passengers for whom we don't know their age. Frankly, that's how CHAID handles missing. It treats it as a separate category. So why did missing get folded in with the older than 24? Because the survival rate for missing was most like the survival rate for older than 24. So let's take a look at CART. The CART tree broke age at just three and a half years old. So the male passengers that were four or older are shown in node six. But where's the missing data? We don't see it. Well, CART processed the missing in a very interesting way. It's called surrogates. And if we take a look at the settings, we can actually see that there's a listing here, Maximum surrogates and the number five. This is what CART is doing, and it's very clever. When a variable is not known, let's say age, CART automatically identifies the five variables, or up to five variables, that are correlated with age and uses them as a surrogate or a proxy.
>
> **[1:36](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/how-c-rt-handles-missing-data?u=76281980&t=96)** In other words, we find variables that are related to age so that we can answer a very simple question. Is the age four or older? That's all we have to know. We don't need an estimate of their age. We don't have to know if they're 25 or 45 or so on. We simply have to know if they're four or older. So, if they're married for instance, they're almost certainly four or older. And that would be the notion behind that. Of course, this is a small data set, so you might have trouble imagining what up to five variables could be. But surrogates is very effective. So how best to take advantage of this information? How do I, for instance, myself use all this information when I'm doing my work? Well, since CHAID shows the missing data, when I'm in an exploratory mode and I'm not building the final model yet, I'm almost always doing that in CHAID, because I want to see where that missing data is. However, surrogates are very effective. So, if I have a modest amount of missing data, let's say five or 10% or even a bit more, surrogates really works well. And let's face it, it's pretty slick. So, over the years, I have deployed CART models more often than I have deployed CHAID. And it does a great job with missing data.

> [!info]- Semantic Content
>
> **Env Vars:** cart (9), chaid (6)
> **CLI Commands:** node (2), find (2)
> **Definitions:** in other words (1), is a  (1)
> **Analogies:** for instance (2)
> **Tools:** notion (1)
> **Exercise Files:** exercise files (1)
> **Speakers:** - [instructor] (1)

#### [Understanding pruning](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/understanding-pruning?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/understanding-pruning?u=76281980&t=0)** - [Narrator] We're going to talk about an aspect of Cart that's truly fundamental to how it works. I'm going to open the CHAID and CART stream. And we're going to talk about pruning. So, first, I'm going to remind you what our Cart model looked like. Here it is. I'm going to [Zoom](../../Skills/Software%20Development/Zoom.md) out one click. And, that's the whole tree. So we can see that it has two levels and four leaf nodes.
>
> **[0:32](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/understanding-pruning?u=76281980&t=32)** And, the cart algorithm deselect prune tree to avoid over fitting. And, that might sound a bit ominous. It really needs to be because pruning is a pretty serious thing, as we're going to see. It's going to have a big impact on the tree. We're going to run that. Here we are. I'm going to zoom out a bit so that you can see. But I have to zoom out some more and it keeps going. That's still not the entire tree. That's almost the whole tree, but, obviously, it's had a really dramatic impact. So, what is it doing? What is pruning? Well it's full name is cost complexity pruning. Starting from the bottom of the tree, what Cart is doing, is looking for branches that are complex, but don't contribute very much to the accuracy of the tree. How do we measure complexity or cost? It's simple, it's the number of leaf nodes. So, if a branch has a lot of leaf nodes, but isn't aiding in the accuracy of the tree, then they're pruned. Back when Bryman and his co-authors came up with Cart, they experimented with many ways of building the algorithm and what they found was that they really got the best results if they grew the tree and then pruned it back in this way. So, it's fundamental to how Cart works. So, why would you ever turn it off? Well, obviously, by turning it off, we get to see more information about where the tree might go
>
> **[2:06](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/understanding-pruning?u=76281980&t=126)** if it grows another layer or two. So, frankly, you should not turn it off except for an experiment. But, if looking at this, you're tempted to go one more layer or so, that indeed might make sense. And that's simply a matter of changing the settings. Settings that we're going to discuss, when we talk about Cart's stopping rules.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Zoom](../../Skills/Software%20Development/Zoom.md) (3)
> **Env Vars:** chaid (1), cart (1)
> **CLI Commands:** make (1)
> **UI Navigation:** open the (1)
> **Definitions:** is a  (1)
> **Speakers:** - [narrator] (1)

#### [A quick look at the complete C&RT tree](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/a-quick-look-at-the-complete-c-rt-tree?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/a-quick-look-at-the-complete-c-rt-tree?u=76281980&t=0)** - [Instructor] We're looking at the entire C&RT tree. This is so dramatically different than the CHAID tree that we probably begin by stating the obvious, it's a much smaller tree. I want you to recall something, though, about our discussion of the analysis node. Recall that initially C&RT looked like it might be somewhat less accurate than CHAID, but it was stable, where the performance on the train data set and the test data set were similar. Whereas in CHAID, there was a dramatic drop in performance between the train data set and the test data set and that made us nervous. It made us concerned that perhaps that tree was overfit. Well you're looking at a tree that would exhibit those behaviors in an analysis node. There's relatively few leaf nodes at all, and there's only one leaf node with a small sample size. Node five has a sample size of 12, so we would expect a tree like this to be very different. If anything, in fact, we might be tempted to change the settings and experiment, and see if it made sense to try to build additional branches beneath node six, the one that has 328 records. Again, in future videos, we're going to be exploring how to tune the trees, how to make adjustments to improve them. Let's talk though about the overall pattern. So overall survival rate is consistent with what we expect, and isn't it remarkable, you know, how similar some of the numbers are, but of course, it's the same data set so we have an overall survival rate for women, and of course it's the same data.
>
> **[1:32](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/a-quick-look-at-the-complete-c-rt-tree?u=76281980&t=92)** Overall survival rate for men is about 18%, but then when we get into those four leaf nodes we can find that the highest survival rate is the first and second class female passengers, at 98% survival rate, and the lowest in this tree is the older males, but by older here we basically mean that they're not infants, you know, the four years and older males overall have a survival rate of just 16%. So again, dramatic difference between the two. That won't always be the case for CHAID and C&RT that they're that dramatically different, but this tree could probably benefit from growing a bit more, and the CHAID tree in retrospect could probably benefit from growing a bit less. One final thought, take a look at age. It's cutting at just three years old, so three and younger in node five, and four and older in node six. What if C&RT decided that age had to be broken into three? We've already discussed how C&RT does only binary splits. Well quite simply, it could split on age again beneath node six. And there you go, it's as simple as that, you could have greater granularity on age. In the next chapter, we're going to be moving on how to make the changes to the settings to improve these trees.

> [!info]- Semantic Content
>
> **CLI Commands:** node (8), make (2), find (1)
> **Env Vars:** chaid (5)
> **Cross-References:** in the next (1)
> **Speakers:** - [instructor] (1)


### 4. Improving Your Model

[↑ Back to Table of Contents](#table-of-contents)

#### [Stopping rules in CHAID and C&RT](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/stopping-rules-in-chaid-and-c-rt?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/stopping-rules-in-chaid-and-c-rt?u=76281980&t=0)** - [Narrator] CHAID and C&RT both have three important stopping rules. What do we mean by stopping rules? Just quite simply, what makes the tree come to a halt and complete. So we've built the trees, how might we change some settings to alter the trees, and improve them? The first stopping rule is essentially identical, in CHAID and C&RT. It's the parent, child, sample size limits. Let me show you in the modeler software. I'm in the CHAID and C&RT string and we'll start looking at the CHAID. In the stopping rules tab, we can see that we can actually set these settings by percentage or absolute value. Let's start by talking about absolute value. And of course software will differ a little bit in how you control this. In my experience, setting by absolute value will be somewhat more common than setting by percentage. But it's referring to the same thing. Minimum records in a parent branch of 100 means, that unless a node has at least 100 cases, in the case of Titanic that would be 100 passengers. It won't even consider splitting. And then the minimum records in the child branch, are going to put a limit on how small a leaf node can be. In our CHAID example, more than a dozen leaf nodes have sample sizes lower than 50. so clearly, it wasn't run on that setting. It was run on the percentage setting. Let's do the math together, with about 700 passengers, one percent is only about seven
>
> **[1:35](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/stopping-rules-in-chaid-and-c-rt?u=76281980&t=95)** and two percent is only about 14. So you might argue that these settings are a bit low. I would recommend, go ahead and try it with the default settings, at about this level. But then consider pairing it back a little bit. So in CHAID, you may on occasion want to make the tree a little bit smaller, using exactly these settings. In C&RT, they're exactly the same. Except, there's an additional caution when it comes to C&RT. Pruning, as we've learned is fundamental to C&RT. If you see this too conservatively, when the tree is growing, it won't grow as much, and there's not as much to prune back. Pruning is important to C&RT. Let that tree grow, let pruning do its job. So therefor, be careful about setting these too conservatively. You might choose different settings, in other words in C&RT, than you might in CHAID. The second stopping rule in CHAID and C&RT is tree depth. In ESPSS Modeler, the default settings are both set at five. So what is tree depth? Quite simply, it's the number of levels the tree is allowed to continue until it simply halts at that maximum. The style of CHAID and C&RT are different. So you may choose to set these differently. Let's take a look at the interface. Here we are in CHAID. And we can see that the maximum tree depth is five. CHAID by its nature, grows wide trees. Frankly, even with that fact in mind,
>
> **[3:11](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/stopping-rules-in-chaid-and-c-rt?u=76281980&t=191)** I tend to go a tad higher with CHAID. Maybe six or seven. The reason is I tend not to want tree depth to be the limiting factor. I'd rather have the parent, child, settings be the limiting factor. So if the parent, child, settings allow it to go to six, I'd hate to have the tree depth halt it at five. Somewhat personal preference, but also something that I've learned over time is probably good advice to try. In C&RT on the other hand, even though the default setting is five, I might go as high as eight, in C&RT. The reason is, it is the nature of C&RT to produce tall, skinny trees. So if you were to look at the complexity of the tree, or if you were to count leaf nodes, you might find that a C&RT set to eight, was similar in complexity to a CHAID set to six. And that's something that you want to keep in mind, because of the very different nature of the two [Algorithms](../../Skills/Software%20Development/Algorithms.md). The third stopping rule in CHAID, is confidence level. In other words, alpha, or the level at which we've statistical significance. We'll circle back in a bit to talk about the third stopping rule in C&RT. First let's take a closer look at CHAID. In the CHAID interface, we can go down to advanced, and we got a quick look at this earlier when we were talking about the Bonferroni method. But what you want to do is alter this number, which is the alpha,
>
> **[4:46](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/stopping-rules-in-chaid-and-c-rt?u=76281980&t=286)** to let's say point zero one. That would represent 99 percent confidence. And that would grow the tree less. So for instance, the current tree we fear is a bit over fit. We could potentially change that to 99 percent confidence, both for splitting and merging. And we would expect that that might have the impact of making the tree smaller. We actually might change the settings and it might not change at all. We could even go to 99 point nine percent. Like this. Something I would not recommend going all the way to that level with Bonferroni turned on, because the combination of the two is making the confidence extremely high. What if the tree was not growing? And you actually want to grow it more? You could consider going in the opposite direction. And going to 90 percent confidence like this. If you're getting the sense that this is probably one of the most important ways that you would grow the tree more or less, you would be right. This is the most technical of the three. But arguably the most important of the three. The equivalent in C&RT is a bit different. Same basic idea, make the tree bigger or smaller, by making this technical adjustment. But of course we don't use statistical significance in C&RT. We use Gini, we use impurity. Let's take a look. Going into C&RT, and going to the advanced settings,
>
> **[6:19](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/stopping-rules-in-chaid-and-c-rt?u=76281980&t=379)** there it is, it's the minimum change in impurity. And since this is not in a metric or in a number system that you'd be familiar with, you're just looking at this point zero zero zero one, you might not be sure, how to adjust it to make the tree bigger or smaller. The logic is pretty straight forward. If we make the minimum change smaller, it's easier to achieve. And if it's easier to achieve, the tree will get bigger. So adding a zero, and I usually change it by an order of magnitude. Adding a zero will make the tree, bigger. Dropping a zero, would make the tree smaller. And again, if you're getting the sense that this would be one of the most important ways that you might cause a tree to grow more or grow less, you would be right. So avoid the temptation in C&RT to simply turn off pruning. Avoid the temptation in CHAID to simply turn off Bonferroni. This is really where the action is, in these final technical adjustments.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1)
> **Env Vars:** chaid (17), espss (1)
> **CLI Commands:** make (6), node (2), find (1)
> **Definitions:** in other words (2), is a  (2)
> **Warnings:** caution (1), be careful (1), keep in mind (1)
> **UI Navigation:** go to (2)
> **Analogies:** for instance (1)
> **Speakers:** - [narrator] (1)

#### [Exhaustive CHAID](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/exhaustive-chaid?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/exhaustive-chaid?u=76281980&t=0)** - [Instructor] There's a variation of CHAID that we haven't had an opportunity to talk about yet. David Biggs proposed Exhaustive CHAID back in 1991, and it's widely available, so let's take a couple of moments to talk about how Exhaustive CHAID is different, and what impact it might have on the tree. First, let's take a moment to remind ourselves of what the original CHAID looked like. Let's count the levels. We've got one, two, three, four, five levels. What makes CHAID and Exhaustive CHAID different is how they merge. So let's take a closer look at the portion of the tree with the female passengers, and in particular, look at the Fare variable. Let's remind ourselves of how CHAID would handle this variable. It would begin by breaking it into deciles. Then it's going to find the pair that is not significantly different, in fact it rank orders them, and it's going to combine them. Then it finds the next pair to combine, and the next pair to combine. When there's no more pairs to combine, it stops, and that's how we got four. Exhaustive CHAID is different in exactly this part of the process. Even when it gets down to these four, it keeps going. It keeps collapsing beyond that point, and it keeps track of which of those combinations is going to do the best job at predicting survival.
>
> **[1:37](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/exhaustive-chaid?u=76281980&t=97)** So it's working harder, it's trying more combinations, and again, that always, historically, has made it a little slower as well. Thus the name, Exhaustive CHAID. Let's take a look at the entire Exhaustive CHAID tree. All other settings are the same. The data's the same. But let's count together. One, two, three levels. So clearly something about that is different. But Exhaustive CHAID doesn't split differently, it merges differently. Let's take a little bit of a look at Fare again. We don't seem to notice a difference, so what could be going on? Well, we know that Exhaustive CHAID is working harder, it's doing more tests. And what have we talked about that involved the number of tests that we're performing? It's the bonferroni adjustment. If you adjust for more tests, the whole tree becomes more conservative. Let's take a closer look. If we look in particular at the section of the tree for male passengers, we find, if you look very closely, I'm not going to compare them in detail now, but if you look very closely at a variable like Embarked, the adjusted p value is going to be a little bit different for Exhaustive CHAID, and a little bit higher because it's adjusting for more tests. It makes the tree more conservative, and it grows less. That's exactly the kind of little puzzle that you can figure out when you're spending
>
> **[3:10](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/exhaustive-chaid?u=76281980&t=190)** several days building trees and you're trying to figure out why the trees are behaving in different ways. That's why it's so helpful to know even just a little bit of how the [Algorithms](../../Skills/Software%20Development/Algorithms.md) work under the hood.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1)
> **Env Vars:** chaid (13)
> **CLI Commands:** find (2)
> **Cross-References:** we talked about (1)
> **Speakers:** - [instructor] (1)

#### [Tree-AS node](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/tree-as-node?u=76281980)

#### [The Autoclassifier tuning trick](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/the-autoclassifier-tuning-trick?u=76281980)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Next steps](https://www.linkedin.com/learning/machine-learning-and-ai-foundations-decision-trees-with-spss/next-steps-23418218?u=76281980)


## Instructor

- [Keith McCormick](../../Instructors/Data%20Science/Keith%20McCormick.md)

## Resources

- Exercise files available

## Skills Covered

- Machine Learning
- Artificial Intelligence (AI)
- Decision Trees

## Path Context

### In [Develop Your SPSS Skills](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Develop%20Your%20SPSS%20Skills.md)
← [Machine Learning and AI Foundations- Classification Modeling](../Data%20Science/Machine%20Learning%20and%20AI%20Foundations-%20Classification%20Modeling.md) | **4 of 6** | [Machine Learning and AI- Advanced Decision Trees with SPSS](Machine%20Learning%20and%20AI-%20Advanced%20Decision%20Trees%20with%20SPSS.md) →

## Appears In

- [Develop Your SPSS Skills](../../Paths/Artificial%20Intelligence%20(AI)/Learning%20Paths/Develop%20Your%20SPSS%20Skills.md)

## Related Courses

_Courses sharing skills:_

- [Machine Learning and AI- Advanced Decision Trees with SPSS](Machine%20Learning%20and%20AI-%20Advanced%20Decision%20Trees%20with%20SPSS.md) — Artificial Intelligence (AI), Machine Learning, Decision Trees
- [Machine Learning and AI Foundations- Advanced Decision Trees with KNIME](Machine%20Learning%20and%20AI%20Foundations-%20Advanced%20Decision%20Trees%20with%20KNIME.md) — Artificial Intelligence (AI), Machine Learning, Decision Trees
- [Machine Learning and AI Foundations- Decision Trees with KNIME](Machine%20Learning%20and%20AI%20Foundations-%20Decision%20Trees%20with%20KNIME.md) — Artificial Intelligence (AI), Machine Learning, Decision Trees
- [Machine Learning with Python- Decision Trees](Machine%20Learning%20with%20Python-%20Decision%20Trees.md) — Artificial Intelligence (AI), Machine Learning, Decision Trees
- [Machine Learning and AI Foundations- Clustering and Association](Machine%20Learning%20and%20AI%20Foundations-%20Clustering%20and%20Association.md) — Artificial Intelligence (AI), Machine Learning

---

[↑ Back to top](#)