---
type: course
cssclasses:
  - lle-course
  - lle-level-beginner
slug: data-ethics-making-data-driven-decisions-2022
url: "https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022"
duration_minutes: 65
duration: 1h 5m
level: Beginner
updated: 2/15/2022
learners: 50573
skills:
  - Data-driven Decision Making
  - Data Ethics
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/C560DAQH5bKMkxYAYxA/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1644606814036?e=2147483647&amp;v=beta&amp;t=BZdzlrx7ALv9QBKEOeuaTNVMfukAeIoCoSu9iPozW_I"
linkedin_topic: Data Science
learning_paths:
  - '[Mastering Data Governance and Ethics](../../Paths/Data%20Science/Learning%20Paths/Mastering%20Data%20Governance%20and%20Ethics.md)'
prev_courses:
  - '[Data Ethics- Watching Out for Data Misuse](Data%20Ethics-%20Watching%20Out%20for%20Data%20Misuse.md)'
next_courses:
  - '[Foundations Of Responsible Ai](../Artificial%20Intelligence%20(AI)/Foundations%20Of%20Responsible%20Ai.md)'
path_nav: '[{"path":"Mastering Data Governance and Ethics","position":7,"total":9,"prev":"Data Ethics- Watching Out for Data Misuse","next":"Foundations Of Responsible Ai"}]'
path_count: 1
tags:
  - course
  - topic/data-science
  - skill/data-driven-decision-making
  - skill/data-ethics
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Data%20Science/Data%20Ethics-%20Making%20Data-Driven%20Decisions.md)

![Data Ethics: Making Data-Driven Decisions](https://media.licdn.com/dms/image/v2/C560DAQH5bKMkxYAYxA/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1644606814036?e=2147483647&amp;v=beta&amp;t=BZdzlrx7ALv9QBKEOeuaTNVMfukAeIoCoSu9iPozW_I)

# Data Ethics: Making Data-Driven Decisions

> Most companies have complex computer algorithms deciding who gets a bank loan, job interview, or health insurance. Do you have an ethical obligation to explain the decision-making back to your customer? How do you design systems that are free of gender or racial bias? These systems will define your organization. Yet many of these decisions aren’t happening in the boardroom. Instead they’re made in

> [LinkedIn Learning](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022) | 1h 5m | Beginner | 51K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (1 videos)
  - [Ethical decisionmaking](#ethical-decisionmaking)
- [**1. Thinking about ethics**](#1-thinking-about-ethics) (6 videos)
  - [Being a moral company](#being-a-moral-company)
  - [How to approach ethics](#how-to-approach-ethics)
  - [Start with ethical objectivism](#start-with-ethical-objectivism)
  - [Think about your categorical imperatives](#think-about-your-categorical-imperatives)
  - [What would a virtuous person do?](#what-would-a-virtuous-person-do)
  - [The seven major data ethics challenges](#the-seven-major-data-ethics-challenges)
- [**2. Decision Traceability**](#2-decision-traceability) (7 videos)
  - [The right to algorithmic traceability](#the-right-to-algorithmic-traceability)
  - [Data accessibility and comprehensibility](#data-accessibility-and-comprehensibility)
  - [Can anyone access their data?](#can-anyone-access-their-data)
  - [Trace your black box decisions](#trace-your-black-box-decisions)
  - [Open the box with Explainable AI (XAI)](#open-the-box-with-explainable-ai-xai)
  - [Self-driving cars' trolley problem](#self-driving-cars-trolley-problem)
  - [Decide how to crash a self-driving car](#decide-how-to-crash-a-self-driving-car)
- [**3. Objectivity**](#3-objectivity) (5 videos)
  - [What does data objectivity mean?](#what-does-data-objectivity-mean)
  - [Ways to think about bias](#ways-to-think-about-bias)
  - [How to fix data bias](#how-to-fix-data-bias)
  - [Can data be objective?](#can-data-be-objective)
  - [What is fairness?](#what-is-fairness)
- [**Conclusion**](#conclusion) (1 videos)
  - [Next steps](#next-steps)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Ethical decisionmaking](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/ethical-decisionmaking?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/ethical-decisionmaking?u=76281980&t=0)** - Now more than ever, computer systems are making complex decisions about you. You might have machine learning systems that make decisions about your job applicants, or computer [Algorithms](../../Skills/Software%20Development/Algorithms.md) that make decisions about your customers. But there are a lot of ethical challenges around these decisions. This course is designed for managers, directors, and developers that work with organizational data. It'll give you a framework for how to make decisions about [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) in a typical [office](../../Skills/Web%20Development/Microsoft%20Office.md) meeting. First, we'll talk about whether or not your decisions need to be traceable. Does your customer have a right to know exactly how a decision was made? Do you have an ethical responsibility to tell someone why the system denied them a loan or gave them a low rating? Then we'll look at the balance between objectivity and fairness when you see bias in your data. Should your organization change the data to make it fair based on income, race, or gender? It's a difficult balance between your business interests, fairness, and transparency. Algorithms can certainly help you make quick decisions. The challenge is making sure that these decisions reflect the best interest of your customer and your organizational values.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (2), [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) (1), [Office](../../Skills/Web%20Development/Microsoft%20Office.md) (1)
> **CLI Commands:** make (5)
> **Speakers:** - now (1)


### 1. Thinking about ethics

[↑ Back to Table of Contents](#table-of-contents)

#### [Being a moral company](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/being-a-moral-company?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/being-a-moral-company?u=76281980&t=0)** - One of the earliest ethical debates was in Plato's "Republic." Plato's older brother Glaucon tells a story about a poor shepherd named Gyges. In this story, Gyges finds a magic ring. While wearing the ring he accidentally discovers that it allows him to become invisible. So, he uses this power to seduce the local queen. He then kills the king, and takes over his kingdom. Plato's brother argues that any man who found the ring would've done the same thing. He says that this access to unlimited power will lead anyone, even someone who's virtuous, to look out for their own self-interest. If someone had the power to become invisible, then they would be free to act immoral. In the end, everyone would be corrupted by the power of the ring. For hundreds of years, this story has influenced othered authors. It became part of H.G. Wells in "The Invisible Man." And if you're a fan of J.R.R. Tolkien, you'll recognize this theme in "The Lord of the Rings." These books and movies dive deeper into this idea that the power to be invisible would mean that you wouldn't have to worry about right or wrong. You could simply act in your own self-interest. In many ways, this debate is really an early discussion on morality over self-interest. Now, organizations have recreate their own version of the ring of Gyges. Your company can invisibly gather data. This allows you to understand the motivations and actions of your customer.
>
> **[1:33](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/being-a-moral-company?u=76281980&t=93)** With data, you can invisibly stand over the shoulder of your customer and carefully manipulate their behavior. So now 2,000 years later, you have to decide Glaucon was right. Should you use this new power to simply work in your organization's self-interest? Or, should you try to control your appetites and reign in this behavior? Each company will have to decide how to deal with this kind of power. Some organizations will gather as much data as they can and use it as they see fit. They might leverage their customers' weaknesses and insecurities to sell them [products](../../Skills/Software%20Development/Microsoft%20Products.md). They could even freely sell this information to other companies. Other companies will have more restraint. They'll ignore what they see, or choose not to gather as much data as possible. This might mean lost profit opportunities or even some customers, but this restraint might help build long term trust. Where you fall in this debate will govern how your organization is seen by its employees and customers. Try to imagine what the people of Gyges' kingdom would've thought if they found out that their new king gained his power through invisible trickery. The same thing might happen with your customers. You've already seen that some companies are suffering because of bad ethical decisions. Remember that a lot of these decisions are going to be made by people just like you in typical [office](../../Skills/Web%20Development/Microsoft%20Office.md) meetings, and your employees and your customers trust you to look out for their best interests. In the end, the decisions you make in these meetings will say a lot about your organization's morality, culture, and values.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1), [Office](../../Skills/Web%20Development/Microsoft%20Office.md) (1)
> **Analogies:** imagine (1), just like (1)
> **CLI Commands:** make (1)
> **Speakers:** - one (1)

#### [How to approach ethics](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/how-to-approach-ethics?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/how-to-approach-ethics?u=76281980&t=0)** - Anytime you bring a group of people together, you're going to have different sets of beliefs. This will hold true whether you're in a small group or working in a large organization. When you're part of an organization, everyone agrees to an unwritten set of rules on how to operate well together. If you're in a meeting and you don't agree with someone, then you don't roll your coffee or threaten your coworkers. You understand that you'll be fired from the organization if you break these rules. These rules that everyone agrees on are called morality. It's the agreed upon principles of good and bad behavior. Everyone brings their own set of moral values, but as you can imagine, not everyone agrees on what's good or bad behavior. So one of the first challenges is to try and come up with some agreed upon moral way to operate. That's because how an organization handles moral conflict is a key part of its identity. And people like to work for companies that have a high sense of morality. Everyone wants to feel like they're doing good work. The philosophical study of morality is called [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md). Sometimes it's even called moral philosophy. This is when you're trying to understand each other's moral beliefs and how this can lead to better behaviors. The desire to create a common sense of what's right and wrong is as old as human communities. In many ways, it's necessary
>
> **[1:32](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/how-to-approach-ethics?u=76281980&t=92)** as a way to live with one another. Organizations that are part of your community are expected to follow these same rules. Now ethics, or moral philosophy, is a really large field. There's different branches of it for business, religion and the citizens role in their government. We're going to focus on the moral dilemmas around handling massive amounts of organizational data. This has been a big challenge in the last few years because organizations have gathered up more data than ever before. This data gives companies new power and insight into almost everyone who interacts with them. This new power can create serious moral challenges. So now all these organizations have to think carefully about their own morality. What are the acceptable ways to use this data? For that, you have to think about your organization's [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md). What are the different moral guidelines that your organization has to create to make sure you don't break these rules? How do you make sure that your organization knows right from wrong when working with data? We've seen that sometimes organizations break these rules or don't create them at all. And like almost all rules of morality, they might get along just fine in the short term. But in the long term, it will be the organizations that defend their own morality that will have a distinct advantage. No one likes to feel like they're working for an amoral company.
>
> **[3:04](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/how-to-approach-ethics?u=76281980&t=184)** Plus customers don't usually trust companies if they don't appear to have a sense of morality. Organizational trust is a very difficult thing to earn and almost impossible to repair. So the long term success of your organization might depend on how well you tackle these moral questions.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) (2), [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) (1)
> **Definitions:** is a  (3), is called (1)
> **CLI Commands:** make (2)
> **Cross-References:** in the last (1)
> **Analogies:** imagine (1)
> **Speakers:** - anytime (1)

#### [Start with ethical objectivism](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/start-with-ethical-objectivism?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/start-with-ethical-objectivism?u=76281980&t=0)** - One of the biggest challenges is to try and come up with an ethical answer that everyone agrees is morally right. It's tough because there are moral philosophers, and probably people at your company who believe that there aren't universally right or wrong answers. They argue that everything is relative to the situation and the people involved. But this relativistic approach doesn't work well for organizations. In an organization, you probably won't get everyone to agree on an objectively correct answer. But you need to get everyone to agree that the question has an answer. Otherwise you won't be able to make any decisions. So the flip side of ethical relativism is something called ethical objectivism. These are ethical theories that focus on a one-size-fits-all approach to complex ethical questions. In this course, we're going to look at three of these theories. There's the deontological approach of Immanuel Kant, the utilitarian approach, and finally, virtue [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md). To start, let's look at the deontological approach. This is an ethical approach that focuses on a series of duties. Immanuel Kant was an 18th century German philosopher. He believed that moral laws guided everyone's actions. He felt that these moral laws were objective and universal, that there was a clear right and wrong answer. He also thought that these moral laws
>
> **[1:34](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/start-with-ethical-objectivism?u=76281980&t=94)** are best understood through reasoning. In his view, it wasn't enough to discover why something was right or wrong, you had to able to explain why something was right or wrong. Even though many people experienced a push and pull between what they want to do and what they should do, Immanuel Kant said that what you want to do is irrelevant. Instead, you should focus on what he called dutifulness. It's where you follow moral rules regardless of the consequences. Deontological ethics clearly defines right from wrong. And this ethical objectivism made it easier to answer moral questions in a consistent way. But as you can imagine, a lot of people disagreed with this approach. To them, it seemed like occasionally there was a moral justification for lying. Your duties also shouldn't be so rigid that you end up doing things that seem cold or unjust. That's why two philosophers, Jeremy Bentham and [John](../../Glossary/Tool/John%20the%20Ripper.md) Stuart Mill, came up with a competing theory that they called utilitarianism. Here, instead of focusing on absolute duties, you look to see if the action's harm exceeds its benefits. They called this the Greatest Happiness Principle. Utilitarianism is a consequentialist theory. That's because it focuses on the consequences of an action. Does taking this action make people more or less happy? This is the opposite of Kant's deontology.
>
> **[3:12](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/start-with-ethical-objectivism?u=76281980&t=192)** Here, you have to do what's right no matter what the consequences. So instead of thinking of strict duties, you should instead ask yourself what creates the greatest amount of good for the greatest number of people. Finally, there's virtue ethics. Here, you'll try to have your organization act as one virtuous person. Then you figure out what this virtuous person would do to answer a complex moral question. Virtue ethics is a little bit of a mix between deontology and utilitarianism. On the one hand, virtue ethics sees each person as having a set of virtues. On the other hand, virtue ethics is also deeply concerned with the consequences. You want a moral person to do the right thing, because it's the right thing to do. We'll consider these theories as we take a closer look at common ethical questions that arise when it comes to [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md).

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) (6), [John](../../Glossary/Tool/John%20the%20Ripper.md) (1), [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) (1)
> **Definitions:** is a  (2), is an  (1)
> **CLI Commands:** make (2)
> **Analogies:** imagine (1)
> **Speakers:** - one (1)

#### [Think about your categorical imperatives](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/think-about-your-categorical-imperatives?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/think-about-your-categorical-imperatives?u=76281980&t=0)** - Organizations face difficult ethical choices all the time. A lot of these choices can be broken down into what you want to do versus what you ought to do. When I'm driving my car, I might want to ignore the red light so I can get there faster, but I feel a duty to stop my car, even if there's no other traffic. I do what I ought to do instead of what I want to do. Immanuel Kant called these the categorical imperatives. A categorical imperative is pretty much what it sounds like. You must categorically do something or not do something to act morally. And, remember, you should act this way no matter what the consequences. Kant said what you want to do is irrelevant. The moral law binds to everyone. Kant spent a lot of time trying to settle on the smallest number of imperatives. He came up with the four formulations of the categorical imperative, but the first three are the most famous. The first formulation is usually called the Universalizability Principle. It means that if you're doing something that would create a problem if everyone was doing it, then it's usually immoral. So think of it this way. When you're sitting in your car at a stoplight, you're following the duty to not act immoral, but you're also following the first formulation of the categorical imperative. That's because if everyone ignored stoplights, then it would be impossible to drive.
>
> **[1:34](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/think-about-your-categorical-imperatives?u=76281980&t=94)** It would create a serious problem if everyone acted this way. So it's not universalizable. The second formulation of the categorical imperatives is often called the Rule of Humanity. It says that you should not use other people as a means to an end. On the one hand, it's okay to use objects like a car as a means to an end, but you can't use people the same way. You might use your car to get to work, and if it breaks down, you might decide to sell it for parts but you can't treat people the same way. Cars exist to drive, but people exist for the benefit of themselves. Still, there are many ways to use people without acting immorally. You might use someone to fix your car, but your mechanic is doing this of their own free will. So it's not a means to an end. Now, if you knowingly wrote them a bad check, then you'd be acting immorally. The third formulation of the categorical imperative is often called the Formula of Autonomy. Kant says that you should always act in a way that encourages others to use their own free will. This is one of the reasons that Kant always says that you have a duty to tell the truth. If you lie, then you're taking away their ability to be autonomous. So if you have a terrible haircut, I have a duty to tell you the truth, even if it hurts your feelings. Otherwise, I'd be taking away your autonomy to try and improve your hairstyle.
>
> **[3:09](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/think-about-your-categorical-imperatives?u=76281980&t=189)** As you'll see later, a lot of issues around [Data-driven Decision Making](../../Skills/Data%20Science/Data-driven%20Decision%20Making.md) conflicts with this third categorical imperative. You might have to ask yourself some hard questions, like whether your organization is always fair and transparent with its customers.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data-driven Decision Making](../../Skills/Data%20Science/Data-driven%20Decision%20Making.md) (1)
> **Definitions:** means that (1)
> **Best Practices:** you should always (1)
> **Speakers:** - organizations (1)

#### [What would a virtuous person do?](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/what-would-a-virtuous-person-do?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/what-would-a-virtuous-person-do?u=76281980&t=0)** - Aristotle, the philosopher from the fourth century BC, wrote one of the earliest books on [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md). He believed that true happiness could only be found when someone lived a life of virtue. That's why moral philosophers call this Virtue Ethics. To Aristotle, there were two kinds of virtues. There were intellectual virtues and moral virtues. Intellectual virtues are the ability to reason and seek out knowledge. Moral virtues are character traits, things like honesty, justice, and empathy. It's someone's natural disposition to do the right thing. So imagine you work for an organization that allows people to upload short videos and share 'em with their friends. You market your app to young people between the ages of 13 and 18. Your app becomes extremely popular, and now millions of teens are uploading and sharing videos. Your platform has a few hundred users called super sharers. These young people have tens of millions of followers. So imagine that one of these super sharers uploads a short video of them smoking an electronic cigarette. They talk about how much healthier it is than traditional cigarettes and list some of their favorite flavors. When you see this video, you decide to get together with a group of managers and decide whether or not you should come up
>
> **[1:33](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/what-would-a-virtuous-person-do?u=76281980&t=93)** with a policy to take down this video. One person argues that your organization doesn't have a duty to regulate what kids say in their videos. This one super sharer is over the age of 18 and they're just talking about the benefits of a legal product. In their eyes, it's about deontological ethics, and there's no clear duty to remove the video. Plus, they argue that the rule is not universalizable. Remember, this is about whether or not there'd be a problem if everyone followed your rule. You can't censor all the super sharer videos based on the legal [products](../../Skills/Software%20Development/Microsoft%20Products.md) they use. Then you'd have to ban the videos of kids who eat potato chips or drink too much soda. So in this person's view, you shouldn't censor the video. Another person argues for a utilitarian approach. Here you're trying to determine what brings about the greatest good for the largest number of people. It doesn't benefit society to have someone use your platform to promote e-cigarettes. It really only benefits the one super sharer. So more people would be happier if you take down this video. Finally, one person looks at it through the lens of virtue ethics. Remember that virtue ethics, like the utilitarian approach, cares about the consequences of your actions, but instead of trying to improve overall happiness, virtue ethics zeros in on what would be the actions of a virtuous person? So what would a virtuous person do
>
> **[3:08](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/what-would-a-virtuous-person-do?u=76281980&t=188)** if they saw an 18-year-old trying to convince younger kids that e-cigarettes are safer than tobacco? A virtuous person protects the young and vulnerable. So your organization should act the same way as a virtuous person and block young people from seeing the video. Each one of these arguments just took a different approach to the same question. You'll want to keep this in mind when you're talking about these [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) issues. It'll be important as you try to understand each other's arguments. That's the best way to come up with some agreement.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) (6), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1), [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) (1)
> **Analogies:** imagine (2)
> **Speakers:** - aristotle (1)

#### [The seven major data ethics challenges](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/the-seven-major-data-ethics-challenges?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/the-seven-major-data-ethics-challenges?u=76281980&t=0)** - [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) challenges can come in many different [Forms](../../Skills/Web%20Development/Forms.md). And a lot of it depends on your industry and organization. No one course could cover all of the data ethics challenges. So my goal is to give you the tools you need to tackle the challenges that come your way. Here's a pneumonic to help you remember some of the data ethics challenges. You just need to remember the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) Potomac. This pneumonic will give you an overview of the types of data ethic challenges that you'll likely run into in your organization. The P in Potomac stands for [Privacy](../../Skills/Data%20Science/Privacy.md). The O stands for data ownership. The T is for algorithmic traceability. The next O is for data objectivity. The M is for data misuse. The A is for data accuracy. And finally the C is for consent. You're certainly going to run into at least some of these common ethical challenges in every organization that collects data. In my previous data ethics course we talked about privacy and data ownership. Privacy is how much data can be collected and shared with those outside your organization. Data ownership is about some of the ethical challenges around who owns your data. This course will go over the T and the second O in Potomac. These are the ethical challenges
>
> **[1:33](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/the-seven-major-data-ethics-challenges?u=76281980&t=93)** around algorithmic traceability and data objectivity. First let's look at algorithmic traceability. These days, [Data Processing](../../Skills/Database%20Management/Data%20Processing.md) technologies can make decisions about your customers in milliseconds. So if your customer is denied a loan based on an algorithm do you have an ethical responsibility to tell them why they were denied? Do you need to trace back your decisions or can you simply point to the machine? Second, you'll see challenges around data objectivity. Does your organization need to ensure that data is objective? Most of the data you collect will be describing human activity that is subjective and biased. Should your company try to correct for that bias? We won't dive into them fully now, but the last three letters in Potomac deal with data misuse, accuracy and consent. There are plenty of opportunities to misuse data. Should insurance companies have access to your credit card information so they can see if you're leaving a healthy lifestyle? Does your company need to make sure that the data uses is accurate? Should you correct false data or simply trust what the customer provides? Finally, there are the data ethics issues around consent. Your customer might hit the agree button when they use your software. But how does an organization really know when your customer has consented to sharing their data? Each of these groups has their own data ethics issues.
>
> **[3:10](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/the-seven-major-data-ethics-challenges?u=76281980&t=190)** That's why having a good understanding of different ethical theories can help you come up with your own strategies on how to deal with your organization's challenges.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) (6), [Privacy](../../Skills/Data%20Science/Privacy.md) (3), [Forms](../../Skills/Web%20Development/Forms.md) (1), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1), [Data Processing](../../Skills/Database%20Management/Data%20Processing.md) (1)
> **CLI Commands:** make (2)
> **Definitions:** stands for (2)
> **Cross-References:** we talked about (1)
> **Speakers:** - data (1)


### 2. Decision Traceability

[↑ Back to Table of Contents](#table-of-contents)

#### [The right to algorithmic traceability](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/the-right-to-algorithmic-traceability?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/the-right-to-algorithmic-traceability?u=76281980&t=1)** - Computer [Algorithms](../../Skills/Software%20Development/Algorithms.md) are a set of instructions that solve specific problems. And more and more we're relying on these algorithms to make decisions. Your fitness watch tells you when it's time to move around, your navigation software tells you where you should drive, your computer tells you when it's time for your next appointment. Throughout the day you might have hundreds of algorithms giving you suggestions and supplying you with information. After a while, it just becomes second nature to listen. The better these algorithms are at doing their jobs, the easier it is to just follow along. Navigation software has gotten so good that most people just follow whatever route the program suggests. When our fitness tracker suggest more activity, we take those few extra steps without even thinking. But these decisions don't stop with driving directions or fitness habits. These algorithms are also in your organization. They're busy trying to understand and predict your customer's behavior. And people working at organizations are just like the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of us. Soon they start following the suggestions without even thinking. This happens so often that it's extremely difficult to trace back all the steps the algorithm took in making its decision. This is called the challenge of algorithmic decision traceability. This is one of the seven [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) issues for your organization. You can think of them as the Potomac issues. These are [Privacy](../../Skills/Data%20Science/Privacy.md), data ownership, decision traceability, objectivity, data misuse, accuracy, and consent.
>
> **[1:39](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/the-right-to-algorithmic-traceability?u=76281980&t=99)** The decision traceability challenges are often referred to as a customer's right of explanation. What do you owe your customer after you made a decision about them using an algorithm? Think of it this way. We know that companies like [Facebook](../../Glossary/Service/Facebook.md) and [Google](../../Glossary/Service/Google.md) put people into many different advertising groups. They call these affinity groups. They help these companies target customers based on their affinity with other customers. So if one person in the group will likes a product, then it's more likely other people in the group will like it as well. But your organization might use the same technique to put people in their own groups. You might decide that a customer is risk averse or financially irresponsible. So that customer might be grouped as a high risk loan candidate. Your company might put this customer in this group but the customer will have no idea why they're in this group or how to get out. The ethical challenge is how much traceability there is and how these algorithms make these decisions. That's because your company's algorithms will make decisions about your customer based on these affinity groups. A customer might be denied a car loan but have no idea how the algorithm made the decision. They might pay more for insurance, but have no idea what decisions went in to making them a higher risk. When the algorithm is making the rules you have to think about what right of explanation your organization owes its customers. That's why when you're working for an organization you have to think about the ethical challenges around making sure that your customer understands each of the steps that were taken
>
> **[3:12](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/the-right-to-algorithmic-traceability?u=76281980&t=192)** when making your decision. As the algorithms become more complex it becomes much more difficult to retrace your steps and explain these decisions back to your customer.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (8), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1), [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) (1), [Privacy](../../Skills/Data%20Science/Privacy.md) (1), [Facebook](../../Glossary/Service/Facebook.md) (1)
> **CLI Commands:** make (3)
> **Definitions:** is called (1)
> **Analogies:** just like (1)
> **Speakers:** - computer (1)

#### [Data accessibility and comprehensibility](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/data-accessibility-and-comprehensibility?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/data-accessibility-and-comprehensibility?u=76281980&t=0)** - Algorithmic traceability has two main challenges. The first is accessibility. That's who can have access to the [Decision-Making](../../Skills/Data%20Science/Decision-Making.md). The second is comprehensibility. That means if someone does get access to the algorithmic decision-making, will they understand how the machine made the decision? In machine learning, they call this the problem of the black box. So let's imagine that you work for a new credit reporting agency. This agency not only looks at bank accounts, loans, and credit cards. It also looks at social media usage and real time spending. Your agency combines this data and comes up with a comprehensive credit score. Your customers are banks and credit card companies. They want to research customers before they offer them a loan. Many of your customers appreciate the comprehensiveness of your credit reports. With a comprehensive credit score, they can see a person's overall financial health in real time, but your company is in the news lately. People are questioning how you come up with these scores. They want insight into the algorithmic decision-making behind your scores. So, you call a meeting to decide how to describe the decision-making that goes into your scoring. The first thing to consider is whether the people you're scoring have any right to their own credit report. Remember that this is the first challenge in decision traceability. Should you give access to your algorithm's decision-making?
>
> **[1:37](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/data-accessibility-and-comprehensibility?u=76281980&t=97)** You can start by thinking about your duties to your customer, but remember your customers aren't the people being scored. In a sense, the people being scored are your product. Your customers are the banks and credit card companies. So do you have an ethical obligation to explain your decision-making to the people you're scoring? If you think back to Immanuel Kant, he thought that it was immoral to treat people as a means to an end. Remember that this is the second formulation in the categorical imperative. Since many of the people that you're scoring aren't going to benefit, you could argue that you're just using them. On the other hand, you could take a much more utilitarian approach. There you consider everyone's overall happiness. You could argue that nobody would get credit cards if it wasn't for this reporting. So, you're not really exploiting people so much as creating credit opportunities. Even if you do decide you do want to give your customers access, you still have to decide whether or not the data is comprehensible to them. Remember that this is the second challenge of decision traceability. Keep in mind that your organization is looking through several [Big Data](../../Skills/Data%20Science/Big%20Data.md) sets. The machine learning [Algorithms](../../Skills/Software%20Development/Algorithms.md) may have found patterns that are hard for humans to understand. Your organization doesn't want to advertise all the different data sets that you need for your comprehensive report. It also doesn't want to share all of the machine learning algorithms. One thing you might consider is
>
> **[3:08](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/data-accessibility-and-comprehensibility?u=76281980&t=188)** developing a simplified reading of how the algorithm comes up with a comprehensive score. For that you might think of it in terms of virtue [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md). You might share are some of your sensitive information to show that your organization is acting virtuously. Choosing this approach might be especially helpful with those people who are unhappy with their comprehensive score.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Decision-Making](../../Skills/Data%20Science/Decision-Making.md) (6), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (2), [Big Data](../../Skills/Data%20Science/Big%20Data.md) (1), [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) (1)
> **Analogies:** imagine (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - algorithmic (1)

#### [Can anyone access their data?](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/can-anyone-access-their-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/can-anyone-access-their-data?u=76281980&t=0)** - One of the challenges with decision traceability is trying to figure out who can have access to your decision making. This is called the problem of decision accessibility. Now when it comes to data, people are often the product. So companies try to gather up data about groups of people and sell it to other organizations. That means one of the biggest hurdles in data accessibility is sorting out who's your product and who's your customer? Imagine that you're a [human resources](../../Skills/Artificial%20Intelligence%20(AI)/Human%20Resources%20(HR).md) company. Your software scans the top 5% of all employees that work for Fortune 500 companies. Then it searches their biographical data to see if it can find common patterns. When a new job applicant comes up that matches these patterns, then your software gives them a higher score. In a sense, you're trying to find the newest top 5% of employees before they even start their job. Your software has become so successful that if someone wants work for a Fortune 500 company, then your candidate score often decides whether or not they get hired. One day, your manager forwards you a letter from Morehouse College. It says that many of its graduates received low scores from your company's software. So the manager asks you to take a look and see if there's a bug in the software. So you get together with your team and run a few tests. You find that Morehouse students are getting much lower scores than other students at comparable universities. But the [Data Science](../../Topics/Data%20Science.md) team says it's because there aren't
>
> **[1:36](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/can-anyone-access-their-data?u=76281980&t=96)** that many Morehouse graduates in the top 5% of employees at Fortune 500 companies. The graduates are simply less represented in the data. So there's no bug in the software, it's just simply matching patterns based on existing data. You shared the findings with your manager and discussed whether or not you have an ethical obligation to tell Morehouse why their graduates received lower scores. Does the college have a right to an explanation? Should they get access to your data and decision making? If you look at it through the lens of deontology, then you most likely have a duty to tell the college about their low candidate scores. To keep them from the truth would be to limit their autonomy to improve their placement. But your manager points out that the underlying problem is in the data. Morehouse is a traditional liberal arts college for African American men. So the real problem is a lack of diversity in Fortune 500 companies. That means that you'd be shining a light on some of your customers' challenges with diversity in their workforce. If you tell a college that, then they might go back to your customers and question their commitment to diversity. They'd be doing that with the data and decision making that you supply. Your manager views it from a utilitarian perspective. You should keep the truth from the college. They don't have a right to an explanation because it's not your data, and the consequences for your company could be severe. You could also think of it in terms of virtue [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md).
>
> **[3:13](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/can-anyone-access-their-data?u=76281980&t=193)** A virtuous person tries to eliminate inequality and promote diversity. So if you look at it through the lens of virtue ethics, then your organization has an obligation to try and promote diversity even if it damages its own customers.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) (2), [Human resources](../../Skills/Artificial%20Intelligence%20(AI)/Human%20Resources%20(HR).md) (1), [Data Science](../../Topics/Data%20Science.md) (1)
> **Definitions:** is a  (2), is called (1), means that (1)
> **CLI Commands:** find (3)
> **Analogies:** imagine (1)
> **Speakers:** - one (1)

#### [Trace your black box decisions](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/trace-your-black-box-decisions?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/trace-your-black-box-decisions?u=76281980&t=0)** - Remember that in algorithmic decision traceability, the two biggest challenges are accessibility and comprehensibility. You have to figure out if you have a moral obligation to give people access to the data and your decision making, then see if you have an obligation to help them understand it. The biggest challenge around comprehensibility, or understanding the data, is the widespread use of machine learning. Machine learning is when a machine looks at data and makes decisions based on different patterns. In the past, people at your organization would typically make explicit decisions. So a health insurance company might say that you have higher health risks because you smoke. You might also be seen as a higher risk because your parents have a history of disease. A human made each of these decisions. They might have even created a way to measure this, like a health score. They bumped you up and down based on the data you supplied in an application. But newer machine learning [Algorithms](../../Skills/Software%20Development/Algorithms.md) don't need explicit programming. The machine creates a predictive model that assesses customers based on their data. The machine looks for patterns in [Big Data](../../Skills/Data%20Science/Big%20Data.md) and then provides different suggestions. The challenge here is that no human explicitly created these connections. Instead, the machine sees patterns in the data that are imperceptible to humans. With machine learning, this is often called
>
> **[1:34](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/trace-your-black-box-decisions?u=76281980&t=94)** the problem of the black box. It's making decisions in a black box where humans can't see in. These machines are pattern matching in ways that humans aren't meant to understand. The datasets are just too large and the algorithms are just too complex. The machine learning algorithm might find patterns in the data suggesting that you have a higher risk of respiratory infections. It doesn't look for the cause of the connection, It just recommends that you pay slightly more for insurance. That means that the human health insurance agent and even the managers of the company may have no idea why the algorithm found that you had a greater chance of respiratory infections, it just acts on it. And the more machine learning algorithms there are, the more difficult it is for humans to untangle all the decisions. As it stands, you as a customer don't have any ability to peek into the black box and try to understand these decisions. The algorithm made a decision based on your data and you have no way to trace the steps it took to get there. And this is just one decision. As organizations get access to more data, they'll start using machine learning to make decisions all the time. The ethical challenge then is to try and build in some traceability. But the whole point of machine learning algorithms is to try and find patterns in the data that humans can't see without the help of a computer. So in a sense, having the machine explain the patterns
>
> **[3:07](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/trace-your-black-box-decisions?u=76281980&t=187)** to a human is almost like trying to explain a poem to someone who doesn't speak the same language. Your organizational decision making might be so complex that it's not even comprehensible to your own teams, so it may be nearly impossible to explain it to others. As decision making becomes more and more complex, you must consider what responsibility you have in helping people understand these decisions.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (4), [Big Data](../../Skills/Data%20Science/Big%20Data.md) (1)
> **CLI Commands:** make (2), find (2)
> **Definitions:** means that (1)
> **Speakers:** - remember (1)

#### [Open the box with Explainable AI (XAI)](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/open-the-box-with-explainable-ai-xai?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/open-the-box-with-explainable-ai-xai?u=76281980&t=0)** - One of the biggest challenges with decision traceability is dealing with the mystery of the machine learning black box. Machine learning [Algorithms](../../Skills/Software%20Development/Algorithms.md) are designed to see patterns that are nearly impossible for humans to understand. These algorithms are used to make decisions all the time, and not knowing exactly how these decisions are made creates this black box problem. These black box decisions make it very difficult to enforce a right of explanation. If you can't understand how the machine made the decision, then there's no way to explain that decision to someone else. That's why over the last few years, there's been a big push to start adopting explainable [artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) or XAI. These systems put the human in the loop when making decisions with machine learning algorithms. These systems design algorithms that can be explained by human expert. XAI emphasizes, fairness, [Accountability](../../Skills/Data%20Science/Accountability.md) and transparency. These are sometimes referred to as FAT Systems. These systems should be fair in how they make decisions accountable to a human being, and transparent for your customer. XAI systems are becoming more and more popular. Increasingly, organizations are deciding that there's an ethical obligation for some level of decision traceability. In 2017, a company called the SAS Institute developed software that helps school districts evaluate their teaching staff.
>
> **[1:34](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/open-the-box-with-explainable-ai-xai?u=76281980&t=94)** The software used machine learning algorithms to come up with a comprehensive teaching score. The Houston School District used the software to evaluate eight thousands of teachers. Each teacher was given a simple numerical score but no explanation about how the system came up with that number. Many of the teachers were promoted or fired based on this score. The teachers successfully sued the school district because there was no decision traceability. The machine learning algorithm wasn't explainable. So they couldn't figure out how they were evaluated or ways to improve. There was no way to see if it was being fair to the teachers. So the court found that using the software violated the teacher's rights. Let's say you work for a bank that uses machine learning algorithms to help review mortgage applications. The system looks at a variety of different data sources to assess someone's ability to repay the loan, but all the decisions are made in a black box. When someone applies for a loan, they simply get approved or rejected. They don't receive any explanation. It turns out that a lot of your customers are getting upset because they don't know why they're rejected? Plus your customer service representatives don't have any other information to help them improve their next application. So in a meeting, you might suggest using an XAI system, This type of system would be explainable by the representatives. So instead of just being a black box, the machine would provide
>
> **[3:05](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/open-the-box-with-explainable-ai-xai?u=76281980&t=185)** more helpful information. It would say that if someone's income was $5,000 higher, they would've been approved. Or if they had their job for longer than just a few years, they would've been approved. With an XAI system, the representative could trace the algorithmic decision, and explain it back to your customer.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (6), [Artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) (1), [Accountability](../../Skills/Data%20Science/Accountability.md) (1)
> **Env Vars:** xai (5), fat (1), sas (1)
> **CLI Commands:** make (3)
> **Speakers:** - one (1)

#### [Self-driving cars' trolley problem](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/self-driving-cars-trolley-problem?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/self-driving-cars-trolley-problem?u=76281980&t=0)** - In the 1960s, an English philosopher named Phillipa Foot came up with an ethical thought experiment. It's commonly known as the trolley problem. So imagine you see a runaway trolley. There's a fork in the tracks, and in one direction you see five people sleeping on the track. They're unaware of the oncoming train. On the other track, you see one lone workman with their back turned to the trolley. Just a few feet in front of you, there's a lever that controls which track the trolley runs on. You can pull the lever and decide the correct moral answer. If you don't do anything, the trolley will fly by and head toward the five people sleeping the track. You can save these five people by pulling the lever, but then you'd kill the lone workman. So what's the correct moral answer? If you believe in Kant's deontological approach, then you can't ethically pull the lever. Kant says that killing people is always morally wrong. That's true no matter what the consequences. You can't take part in killing another human being. That's bad news for the five people sleeping on the track. If you believe in utilitarianism, you actually have a moral obligation to pull the lever. Here, you have to be keenly aware of the consequences of your behavior, and you have to consider how the overall all happiness of everyone is involved. So you're sparing four families from having to deal with the death of a loved one. That doesn't look good for the lone workman.
>
> **[1:34](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/self-driving-cars-trolley-problem?u=76281980&t=94)** Virtue [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) is much more open. Remember, it's designed to solve these questions by asking what a virtuous person might do, and a virtuous person would have courage and compassion. That means a courageous person would deal with the guilt of killing the workman, while having compassion for the five people sleeping on the track. So again, it seems like bad outcome for the lone workman. This trolley problem has started out as a hypothetical thought experiment, but now with self-driving cars, this become the real [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) challenge. There are millions of cars on the road each day, and the software has to deal with multiple versions of the trolley problem. Imagine you're in a self-driving car and a truck pulls out in front of you. The driving software has to make a split-second decision. It can veer to the right and into the wall of a building, or it can veer to the left and hit someone in the bike lane. If your car hits the wall of the building, then you could be severely injured. If your car hits a bicyclist, then their fate is even worse. So what's the correct data ethics answer? When [Google](../../Glossary/Service/Google.md) was asked this question about their self-driving cars, they said that the software was programmed to run into the smaller object. So that's bad news for the bicyclist. What do you think of Google's approach? Is it immoral to run over the smaller object to protect the driver? Should drivers be able to access why Google made that decision? Maybe they could create a preference on what to do. What if the decision becomes more complex,
>
> **[3:08](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/self-driving-cars-trolley-problem?u=76281980&t=188)** and balances out hundreds of factors? Is it important for the decision to be traceable and comprehensible? Does the driver need to know why the car made its decision? So you can see that the trolley problem has become even more relevant than ever.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google](../../Glossary/Service/Google.md) (3), [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) (2), [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) (1)
> **Analogies:** imagine (2)
> **CLI Commands:** make (1)
> **Definitions:** known as (1)
> **Speakers:** - in (1)

#### [Decide how to crash a self-driving car](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/decide-how-to-crash-a-self-driving-car?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/decide-how-to-crash-a-self-driving-car?u=76281980&t=0)** - Self-driving cars present some complex ethical challenges. Say you're in a car, when suddenly a truck swerves in front of you. The car must either swerve to the right into a wall or left into a bicyclist. How does it choose? We know [Google](../../Glossary/Service/Google.md) has designed them to veer into the smaller object, but other car companies haven't been so forthcoming about how they make their driving decisions. So imagine you're a project manager working for a company and you're testing out your own version of the self-driving car. In a meeting, you're trying to decide how your self-driving cars should deal with some variation of this problem. If you look at it from the perspective of Immanuel Kant and deontology, then you have to program the car to avoid killing other people at all costs. Remember that deontology focuses on ethical rules and one rule is to never kill other people. You have to apply the rule no matter what the consequences. The first categorical imperative says that rules must be universalizable. So you can't universalize killing. If everyone could freely kill everyone else, then no one could survive. You can't kill anyone under any circumstances, even to save your own life. You could mimic Google's approach and prioritize protecting the driver. That way the car will always try to run into the smallest object. The thinking must be that the small object would cause the least amount of damage to the car and the driver. You could also try the utilitarian approach. Here, you're trying to do the greatest amount of good
>
> **[1:35](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/decide-how-to-crash-a-self-driving-car?u=76281980&t=95)** for the greatest number of people. You're trying to maximize everyone's happiness. Unfortunately, that might mean that the car might decide to take a hit for the team. A self-driving car may decide that the best way to save the most people is to drive itself over a bridge. And that would be bad news for the driver. Virtue [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) would be the most difficult to program. It would be nearly impossible to try and program all the decisions of a virtuous person into a self driving car. Remember that in virtue ethics, you have to look at each scenario and consider the behaviors of a virtuous person. A virtuous person may protect others at all cost. So the car would always sacrifice itself to save others. That might be bad news for the driver, especially if they don't share the same beliefs. But all of these decisions have the overall challenge of decision traceability. Do your customers have a right to know how the car is programmed to crash? Do you have an ethical obligation to let your customer know that a car might drive itself off a bridge to save the greatest number of people? Maybe if you gave the customer access to this decision making, they could make changes based on their own moral code. So as a project manager for a car company, you might argue to give people a few options when programming their car. That way, they can make a decision that's consistent with their own morality. But so far, most car companies have kept their algorithmic decision making a closely guarded secret.
>
> **[3:08](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/decide-how-to-crash-a-self-driving-car?u=76281980&t=188)** They haven't given their customers access to these decisions and even if they did, many customers might have trouble comprehending all the different ethical options.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google](../../Glossary/Service/Google.md) (2), [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) (2)
> **CLI Commands:** make (3)
> **Analogies:** imagine (1)
> **Speakers:** - self (1)


### 3. Objectivity

[↑ Back to Table of Contents](#table-of-contents)

#### [What does data objectivity mean?](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/what-does-data-objectivity-mean?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/what-does-data-objectivity-mean?u=76281980&t=0)** - I want to start out with an old English riddle. Let's see if you can guess the right answer. A father and a son are in a car together and they get into a pretty bad accident. Two different ambulances take the father and the son to two different hospitals. When the son arrives at the hospital, the nurses decide that he needs a difficult surgery. So they contact the head of surgery and prepare the son for the operating room. The head of surgery arrives and sees the young man on the table and cries out, "I can't operate on him. "This boy's my son." How could this be possible? Some people say that the son might have two fathers or maybe he's a stepdad. But the more straight-forward answer is that the head of surgery is the son's mother. Most people don't guess the correct answer. In fact, when Boston University students were asked the same question, only 14% of them guessed that the doctor was the son's mother. This was roughly the same whether or not the students were men or women. The reason most people have a difficult time with this riddle is that they have an image in their mind of what the head of surgery looks like. Typically, it's a middle-aged white male. That means without even thinking about it we have a certain bias. This bias shows up all the time in organizational data and newer machine learning [Algorithms](../../Skills/Software%20Development/Algorithms.md) can amplify this bias. Staying objective means just presenting the raw data. You don't want to change the data based on your own ideas,
>
> **[1:36](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/what-does-data-objectivity-mean?u=76281980&t=96)** but sometimes it can be difficult to remain objective and also be fair. This is part of the seven key [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) issues for your organization. You can think of them as the POTOMAC issues. These are [Privacy](../../Skills/Data%20Science/Privacy.md), data ownership, decision traceability, objectivity, data misuse, accuracy and consent. So imagine you work for a hospital. This hospital uses a patient evaluation system. It's a simple survey that allows patients to rate their experience. The hospital uses these evaluations to figure out which doctors get promotions and raises. One of the questions is did this doctor meet your expectations? As a project manager, you start to notice that middle-aged men typically receive higher ratings. As a result, the hospital is much more likely to promote and give raises to male specialists. So over time, there ends up being a larger salary disparity between male and female doctors. But if you go back and ask the administration about the disparity, they say that they're simply following the data. They say that objectively the male doctors receive higher ratings. So, of course, they're promoting the doctors that provide better medical treatment. As a project manager, you have to ask yourself whether or not you have an ethical obligation to try and correct any potential bias in the data. Based on the surgeon example, we know that people have an image in their head
>
> **[3:09](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/what-does-data-objectivity-mean?u=76281980&t=189)** of what they think a doctor should look like. On the one hand, you could argue that the data is objective. It's a simple five-star system. Beside, how would you even go about removing the bias? Should men get a half a star taken off just because they're men? Should women get an extra point just for being women? On the other hand, to simply act on this data would be unethical. Why should men make more money for doing the same job just because the data shows that people think that they look more like doctors? The answers to these questions are some of the toughest ethical challenges around data objectivity.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1), [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) (1), [Privacy](../../Skills/Data%20Science/Privacy.md) (1)
> **CLI Commands:** make (1)
> **Env Vars:** potomac (1)
> **Analogies:** imagine (1)
> **Speakers:** - i (1)

#### [Ways to think about bias](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/ways-to-think-about-bias?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/ways-to-think-about-bias?u=76281980&t=0)** - As you can imagine, a company like Amazon receives hundreds of applications for each opening position. So in 2014, they created a [human resources](../../Skills/Artificial%20Intelligence%20(AI)/Human%20Resources%20(HR).md) system to help them find the best candidates. The system would process these applications and then rate each one with a five star rating system. It was designed to be sent simple and elegant. Each current employee was ranked by their manager using a five star system. Then they looked at all the five star employees and had a machine learning algorithm look for patterns in their original applications. Then the algorithm would look for similar patterns in the new job applications. In 2015, they started using the system on all their new job applicants. The problem was that about 60% of Amazon employees were men. So there were more five star male employees. The machine learning algorithm learned that males are better applicants. And so the system began the strongly favor men. That meant that the system was penalizing applicants who listed things like women's chess club or attended traditional women's colleges. The machine learning algorithm reinforced this bias. And so the vast majority of the new five star applicants were men. Eventually, the system became so biased that they had to shut it down. Now Amazon decided to throw away the system instead of trying to fix the machine learning algorithm. But instead, let's imagine that they hired you
>
> **[1:35](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/ways-to-think-about-bias?u=76281980&t=95)** to help understand the [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) issues. You could look at it using the deontological approach of Immanuel Kant. Remember that Kant puts a categorical imperative on always telling the truth. You have a duty to tell the truth no matter the consequences. The machine learning algorithm wasn't lying. It was simply learning the bias in Amazon's hiring process. Then it used that bias to hire new candidates. In a sense it was getting into trouble because it was doing too good of a job at telling the truth. To replace the truth with a lie, just because you don't like the consequences, takes power away from Amazon to better understand the truth. Plus if you penalize men to make it fair, then you would be limiting their autonomy, which is another categorical imperative. So Kant might argue that you're penalizing men by removing the objectivity and the data and tilting the scales in favor of women. Now, obviously there are a lot of people who would be concerned about the consequences of allowing this bias to continue. If you're a woman, you're not as concerned about Amazon seeing the truth. You just want to make sure that you have a fair opportunity to get hired for the job. So as a consultant, you might argue that Amazon should try a more utilitarian approach. There are many advantages to having a more diverse workplace. Studies show that they're less prone to groupthink and have fewer blind spots. So a utilitarian approach would be to fix the algorithm so it has less bias.
>
> **[3:09](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/ways-to-think-about-bias?u=76281980&t=189)** Finally, virtue [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) looks at the motivations behind a virtuous person. A virtuous person tries to eliminate inequality because it's the right thing to do. That means you have to stop using the algorithm until it's fair for everyone.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Human resources](../../Skills/Artificial%20Intelligence%20(AI)/Human%20Resources%20(HR).md) (1), [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) (1), [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) (1)
> **CLI Commands:** make (2), find (1)
> **Analogies:** imagine (2)
> **Speakers:** - as (1)

#### [How to fix data bias](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/how-to-fix-data-bias?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/how-to-fix-data-bias?u=76281980&t=1)** - Data objectivity and bias doesn't always show up in ways you'd expect. Sometimes you'll find it in places where you wouldn't think to look. In 2011, the city of Boston came up with a very elegant solution to fix potholes. They developed an app called Street Bump. You install the app on your smartphone, and then the accelerometer in the phone would tell when you hit a pothole. The app would then send these GPS coordinates to city officials. Over time, the Street Bump app created a wonderfully detailed map of all the potholes in the city. But one of the city's employees noticed that most of the potholes being reported were in wealthier areas. It turned out that the Street Bump app was strongly biased in favor of these wealthier neighborhoods. Now, remember, this was 2011, and smartphones weren't quite as common as they are now. And what the employees found was that younger people in wealthier areas were much more likely to have smartphones. So they got more useful data from potholes in wealthier areas. At the time, people in lower income groups were much less likely to have smartphones. In some areas, they were as low as 16%. Because the potholes in wealthier areas were much more broadly reported, the city prioritized repairing them first. So over time, the city started fixing potholes in nicer areas at the expense of the ones in less wealthy neighborhoods. This left the city employees with an ethical challenge.
>
> **[1:35](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/how-to-fix-data-bias?u=76281980&t=95)** They could remain objective and just report the raw data or they could try and correct this bias. They could also just delete the app and go back to paper reporting. If you're a data scientist on the team, you might argue that you're not qualified to change the data. If the citizens in wealthier areas are the ones reporting potholes, then why should you ignore these bumps? It turns out that the Boston's [Office](../../Skills/Web%20Development/Microsoft%20Office.md) of New Urban Mechanics decided to look at this through the lens of virtue [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md). A virtuous person is concerned with fairness and equality. It doesn't seem virtuous to have a finite amount of resources only go to the wealthiest people in the city. So even though the raw data was objective, it wasn't necessarily fair. The team worked with a group of academics to come up with a method to weigh the data based on the neighborhood. This way they could prioritize a pothole equally. In a sense, they corrected the data to decide which pothole to repair. This was the decision that the city of Boston came up with to deal with the bias in their data. They went with virtue ethics over deontology or utilitarianism. So do you agree with their reasoning? You might argue that putting less value on the data just because it comes from a wealthier area is immoral. In fact, that's probably what Immanuel Kant would argue. You could also argue that this decision might not bring the greatest good to the greatest number of people. Maybe the wealthier areas have more cars,
>
> **[3:09](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/how-to-fix-data-bias?u=76281980&t=189)** so it makes sense to prioritize those repairs. The city of Boston took one approach, but it's not the only approach. Which one makes the most sense to you?

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) (2), [Office](../../Skills/Web%20Development/Microsoft%20Office.md) (1)
> **CLI Commands:** find (1)
> **Env Vars:** gps (1)
> **Cross-References:** go back to (1)
> **UI Navigation:** go to (1)
> **Prerequisites:** install (1)
> **Speakers:** - data (1)

#### [Can data be objective?](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/can-data-be-objective?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/can-data-be-objective?u=76281980&t=0)** - In the United States, when someone commits a crime their sentence might come down to a risk score that's developed by an algorithm. This software, which is called COMPAS, analyzes past court cases and uses a short questionnaire to determine the risk that this person might reoffend. If the software says that the person is likely to reoffend, then they'll receive a higher score. Then the judge typically gives that person a longer sentence. The software is owned by a private company, so there's no decision traceability. You don't know exactly how the software arrived at that score. The software company doesn't give anyone access to the [Algorithms](../../Skills/Software%20Development/Algorithms.md) because the company considers it a trade secret. But there's also a serious challenge with the system's data objectivity. COMPAS is twice as likely to label African Americans as repeat offenders. This means that the system incorrectly recommends longer sentences for African Americans, but as a lot of academic research has shown, because of everyday human bias, it's impossible for the software to be both objective and fair. The real challenge is in the raw data. The data shows that juries are more likely to convict African Americans for similar crimes. So if the company reports the data objectively, then they're perpetuating this injustice. So the ethical question is, should the company correct the raw data to make up for this injustice?
>
> **[1:33](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/can-data-be-objective?u=76281980&t=93)** Should your organization forget about objectivity in favor of fairness? Imagine you're the product manager for this company and you're meeting discussing this challenge. You could look at it from the content perspective and say that the data objectively reflects jury decisions. Juries can be prejudiced and so the data reflects that reality. You're just showing the truth in the data. If someone is African American and they commit a crime, then juries are more likely to convict. But if you take this content approach, then the consequences is that your organization is helping perpetuate this injustice. If you look at it from a utilitarian approach, then you should try to change the data to make it more fair. Here, you're trying to do the greatest amount of good for the greatest number of people. Perpetuating injustice harms all of society. So your organization is ethically obligated to change the data. But that has its own set of ethical challenges. Now your organization will no longer be objectively reporting the raw data. You'd be tweaking the data to make up for the shortcomings in jury trials. Most states wouldn't use the software if they thought that your organization was using its own judgements in place of jury verdicts. Virtue [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) also encourages you to be less objective and change the data. A virtuous person wouldn't allow someone to spend more time in prison simply because of their race. So that means that your organization
>
> **[3:05](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/can-data-be-objective?u=76281980&t=185)** cannot use this objective data. You'll need to change it to make it more fair. Most organizations try to be objective with their data but as you can see, some of the greatest ethical challenges are around being too objective. If you work for this organization how would you deal with this injustice in the data? Would you tweak it to make it more fair or leave it as it is to ensure that it's always objective?

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1), [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) (1)
> **CLI Commands:** make (5)
> **Definitions:** means that (2), is called (1)
> **Env Vars:** compas (2)
> **Analogies:** imagine (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - in (1)

#### [What is fairness?](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/what-is-fairness?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/what-is-fairness?u=76281980&t=0)** - When you think about data objectivity and bias, it's tempting to think of it as just a minor problem for just a few high tech companies. In reality, it's actually a very significant problem that just doesn't get very much attention. For example, nearly 55% of organizations report using [Algorithms](../../Skills/Software%20Development/Algorithms.md) to handle job applications. So chances are if you're applying for a job or looking through job applicants, then you've already encountered a rating system. We've learned that these kinds of algorithms are prone to bias, so you might be working with a biased pool of job applicants and not even know. Plus, algorithms are becoming even more widely used. There's also been an increase in rating systems. Your organization is probably rating your performance. Your customers are probably rating your [products](../../Skills/Software%20Development/Microsoft%20Products.md). What type of bias do you think exists in your data? If your organization is delivering software or using algorithms, then you're probably creating bias when you're collecting this raw data. Does your app need to be installed on the latest smartphone? Well then that might make your data biased against people with lower incomes who may not have the latest technology. Do you have machine learning algorithms that look for complex patterns in people's behavior? Well, that raw data might reflect the prejudices and biases of the people you're are observing. When you start looking for it, you can see the struggle between objectivity and fairness in almost any large data set. And even if you do find this bias,
>
> **[1:34](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/what-is-fairness?u=76281980&t=94)** then you still have another ethical challenge. How will your organization define fairness? What would the absence of bias look like in your data? In an earlier example, we saw that Amazon's HR system was biased against female applicants. Their solution was to stop using the system. But did that actually make their hiring process more fair? If not, what would a fair system look like? Should women be given an advantage over men in order to improve the hiring system? We've also seen that when the city of Boston switched to an app-based system of reporting potholes, wealthier neighborhoods tended to see the most repairs. Boston decided to put more emphasis on lower income areas. That was their solution. But does that make the system fair? Is it fair to fix the data so a pothole in a low-income area gets more attention? The key challenge is that society doesn't tend to think of fairness in the same way a computer uses algorithms. People don't like to think of race, gender, and income as points to be added or subtracted from overall score. But that's exactly the types of discussions you'll have to have to stay away from raw objective data. You could look to virtue [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) or even utilitarianism to try and fix this raw data and make it fair. But then you have to be ready for some difficult discussions about what fairness means in your organization. It often means you'll be tipping the scales of one group over another to try and improve your data.
>
> **[3:09](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/what-is-fairness?u=76281980&t=189)** Or your organization could always choose to take the approach of Immanuel Kant. Then you could simply focus on truth, objectivity, and reason. You could argue that the numbers speak for themselves. It's not the data scientists' job to try and focus on the consequences. Of course, when the numbers speak for themselves, not everyone might like what they're saying.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (6), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1), [Ethics](../../Skills/Artificial%20Intelligence%20(AI)/Ethics.md) (1)
> **CLI Commands:** make (4), find (1)
> **Analogies:** think of it as (1), for example (1)
> **Speakers:** - when (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Next steps](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/next-steps?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/data-ethics-making-data-driven-decisions-2022/next-steps?u=76281980&t=0)** - Thank you for watching this course. I hope you enjoyed it, and you've learned more about the ethical challenges involved in [Data-driven Decision Making](../../Skills/Data%20Science/Data-driven%20Decision%20Making.md). Remember, it's important to think about how your organization's decisions are made. Do your customers have a right of explanation? We need to trace back all the decisions behind complex machine learning [Algorithms](../../Skills/Software%20Development/Algorithms.md). Also keep in mind that your organizational data might include a lot of human bias. You should think about whether or not you have an ethical obligation to make sure that your decisions are fair. Try to use these ethical tools and theories to come up with thoughtful guidelines on how your organization can make better decisions. Is it important for your organization to be seen as virtuous? What duties do you have to explain your data or remove bias from it? Maybe you'll have to decide what brings the greatest good to the largest number of people. Also keep in mind that these are just a few of the ethical challenges that you'll run into when working with data. So be sure to search for other [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) courses in the library. Please feel free to follow me on [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) for the latest in data ethics. And be sure to keep these ethical challenges in mind the next time you're using data to make decisions.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Ethics](../../Skills/Data%20Science/Data%20Ethics.md) (2), [Data-driven Decision Making](../../Skills/Data%20Science/Data-driven%20Decision%20Making.md) (1), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (1)
> **CLI Commands:** make (3)
> **Warnings:** keep in mind (2)
> **Speakers:** - thank (1)


## Instructor

- [Doug Rose](../../Instructors/Artificial%20Intelligence%20(AI)/Doug%20Rose.md)

## Skills Covered

- Data-driven Decision Making
- Data Ethics

## Path Context

### In [Mastering Data Governance and Ethics](../../Paths/Data%20Science/Learning%20Paths/Mastering%20Data%20Governance%20and%20Ethics.md)
← [Data Ethics- Watching Out for Data Misuse](Data%20Ethics-%20Watching%20Out%20for%20Data%20Misuse.md) | **7 of 9** | [Foundations Of Responsible Ai](../Artificial%20Intelligence%20(AI)/Foundations%20Of%20Responsible%20Ai.md) →

## Appears In

- [Mastering Data Governance and Ethics](../../Paths/Data%20Science/Learning%20Paths/Mastering%20Data%20Governance%20and%20Ethics.md)

## Related Courses

_Courses sharing skills:_

- [Data Ethics- Watching Out for Data Misuse](Data%20Ethics-%20Watching%20Out%20for%20Data%20Misuse.md) — Data Ethics
- [Actionable Insights and Business Data in Practice](Actionable%20Insights%20and%20Business%20Data%20in%20Practice.md) — Data-driven Decision Making
- [Ethical Data Collection for AI Implementation](Ethical%20Data%20Collection%20for%20AI%20Implementation.md) — Data Ethics
- [Data-Driven Decision-Making for Business Professionals](../Artificial%20Intelligence%20(AI)/Data-Driven%20Decision-Making%20for%20Business%20Professionals.md) — Data-driven Decision Making
- [Decision Intelligence](Decision%20Intelligence.md) — Data-driven Decision Making

---

[↑ Back to top](#)