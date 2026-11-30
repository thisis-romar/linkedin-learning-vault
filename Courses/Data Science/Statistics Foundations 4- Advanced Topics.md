---
type: course
cssclasses:
  - lle-course
slug: statistics-foundations-4-advanced-topics
url: "https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics"
duration_minutes: 94
duration: 1h 34m
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/C560DAQHKfvcGCiimkg/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1660065129587?e=2147483647&amp;v=beta&amp;t=SovuylB0qZPGQ7vUUlDvanxxVMOAhrFX9B8mk3ZxuVk"
linkedin_topic: Data Science
learning_paths:
  - '[Statistics Foundations Professional Certificate by Wolfram Research](../../Paths/Data%20Science/Professional%20Certificates/Statistics%20Foundations%20Professional%20Certificate%20by%20Wolfram%20Research.md)'
  - '[Build Your Analytical Skills with Statistical Analysis](../../Paths/Data%20Science/Learning%20Paths/Build%20Your%20Analytical%20Skills%20with%20Statistical%20Analysis.md)'
  - '[Moving from Data Analyst to Data Scientist](../../Paths/Data%20Science/Learning%20Paths/Moving%20from%20Data%20Analyst%20to%20Data%20Scientist.md)'
prev_courses:
  - '[Statistics Foundations 3- Using Data Sets](Statistics%20Foundations%203-%20Using%20Data%20Sets.md)'
  - '[Statistics Foundations 3- Using Data Sets](Statistics%20Foundations%203-%20Using%20Data%20Sets.md)'
  - '[Statistics Foundations 3- Using Data Sets](Statistics%20Foundations%203-%20Using%20Data%20Sets.md)'
next_courses:
  - '[Excel Statistics Essential Training- 1](Excel%20Statistics%20Essential%20Training-%201.md)'
  - null
  - '[Complete Guide to Tableau for Data Scientists](Complete%20Guide%20to%20Tableau%20for%20Data%20Scientists.md)'
path_nav: '[{"path":"Statistics Foundations Professional Certificate by Wolfram Research","position":4,"total":7,"prev":"Statistics Foundations 3- Using Data Sets","next":"Excel Statistics Essential Training- 1"},{"path":"Build Your Analytical Skills with Statistical Analysis","position":4,"total":4,"prev":"Statistics Foundations 3- Using Data Sets","next":null},{"path":"Moving from Data Analyst to Data Scientist","position":8,"total":11,"prev":"Statistics Foundations 3- Using Data Sets","next":"Complete Guide to Tableau for Data Scientists"}]'
path_count: 3
tags:
  - course
  - topic/data-science
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Data%20Science/Statistics%20Foundations%204-%20Advanced%20Topics.md)

![Statistics Foundations 4: Advanced Topics](https://media.licdn.com/dms/image/v2/C560DAQHKfvcGCiimkg/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1660065129587?e=2147483647&amp;v=beta&amp;t=SovuylB0qZPGQ7vUUlDvanxxVMOAhrFX9B8mk3ZxuVk)

# Statistics Foundations 4: Advanced Topics

> Statistics are everywhere, in every industry, but they're a must for anyone working in data science, business, or business analytics. If you're in one of these specialized fields, chances are you need an advanced understanding of statistics. Complete your mastery in this course, part four in our Statistics Foundations series. Eddie Davila covers concepts such as small sample sizes, t-distribution,

> [LinkedIn Learning](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics) | 1h 34m
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (1 videos)
  - [The power of advanced statistics](#the-power-of-advanced-statistics)
- [**1. Comparing Two Populations: Proportions**](#1-comparing-two-populations-proportions) (3 videos)
  - [Explanation of two population comparisons](#explanation-of-two-population-comparisons)
  - [Two population: Confidence interval example](#two-population-confidence-interval-example)
  - [Two population: Hypothesis test example](#two-population-hypothesis-test-example)
- [**2. Comparing Two Populations: Means**](#2-comparing-two-populations-means) (4 videos)
  - [Explanation of two population mean comparisons](#explanation-of-two-population-mean-comparisons)
  - [Visualization: Re-randomizing](#visualization-re-randomizing)
  - [Two population means: Confidence interval example](#two-population-means-confidence-interval-example)
  - [Two population means: Hypothesis test example](#two-population-means-hypothesis-test-example)
- [**3. T-Tests**](#3-t-tests) (3 videos)
  - [T-distribution vs. z-distribution](#t-distribution-vs-z-distribution)
  - [T-score tables and degrees of freedom](#t-score-tables-and-degrees-of-freedom)
  - [Use T-scores to develop confidence intervals](#use-t-scores-to-develop-confidence-intervals)
- [**4. ANOVA: Analysis of Variance**](#4-anova-analysis-of-variance) (4 videos)
  - [ANOVA: What is analysis of variance?](#anova-what-is-analysis-of-variance)
  - [One-way ANOVA and the sum of squares total (SST)](#one-way-anova-and-the-sum-of-squares-total-sst)
  - [Sum of squares within (SSW) and sum of squares between (SSB)](#sum-of-squares-within-ssw-and-sum-of-squares-between-ssb)
  - [F-statistic and ANOVA hypothesis test example](#f-statistic-and-anova-hypothesis-test-example)
- [**5. Regression Analysis**](#5-regression-analysis) (4 videos)
  - [What is regression?](#what-is-regression)
  - [Regression best fit line](#regression-best-fit-line)
  - [Coefficient of determination (R-squared)](#coefficient-of-determination-r-squared)
  - [The correlation coefficient](#the-correlation-coefficient)
- [**Continuing Your Advanced Statistics Learning Journey**](#continuing-your-advanced-statistics-learning-journey) (1 videos)
  - [Next steps and additional resources](#next-steps-and-additional-resources)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [The power of advanced statistics](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/the-power-of-advanced-statistics?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/the-power-of-advanced-statistics?u=76281980&t=0)** - [Statistics](../../Skills/Data%20Science/Statistics.md) are everywhere and the world is taking notice. It doesn't matter what industry you're in. It doesn't matter what your passions and hobbies include. Nearly everyone is using statistics to discover, improve, and predict. Welcome to Statistics Foundations: Advanced Topics. If you've come this far, you're obviously a person that appreciates, respects, and perhaps loves statistics but you also know there is much more to statistics. Maybe when you are looking at detailed data sets, you wonder which specific factors are influencing the results. Perhaps you wonder how to compare two different medicines, three different colleges, or four different companies. Perhaps you've always wondered what is regression? Hi, my name is Eddie Davila and I'm a university instructor with degrees in business and engineering. And I love to develop engaging and informative online educational content. On top of that, I'm a huge sports, music, and movie fan and I'm passionate about health and science. And I can tell you that in every important facet of my life, having a better understanding of statistics allows me to improve my performance and often to find greater levels of satisfaction, whether I'm working or playing. In this course, we'll look at the special case of small sample sizes. We'll compare two populations.
>
> **[1:33](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/the-power-of-advanced-statistics?u=76281980&t=93)** I'll introduce you to the world of regression analysis. And I'll add to our statistics alphabet soup by talking about T statistics, F statistics, and R squared. I'll share things that may sound intimidating but really aren't that scary. Things like degrees of freedom and ANOVA. Along the way, you'll discover more of the wonderfully intricate layers of statistics and hopefully also improve your powers of analysis. So, if you're ready to begin, let's jump in.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Statistics](../../Skills/Data%20Science/Statistics.md) (10)
> **CLI Commands:** find (1)
> **Env Vars:** anova (1)
> **Speakers:** - statistics (1)


### 1. Comparing Two Populations: Proportions

[↑ Back to Table of Contents](#table-of-contents)

#### [Explanation of two population comparisons](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/explanation-of-two-population-comparisons?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/explanation-of-two-population-comparisons?u=76281980&t=0)** - In a previous course, [Statistics](../../Skills/Data%20Science/Statistics.md) foundations using data sets, we discovered two very helpful concepts, confidence intervals and hypothesis-testing. Both have the power to give us helpful information with only a single sample. To quickly recap, confidence intervals use a single sample. We use that single sample to create an interval. For example, if our sample has a proportion of 40%, our interval might be from 33% to 47%, and with the correct calculations, we would be 95% confident that the real population proportion is somewhere in-between 33% and 47%. As for hypothesis testing, if we have the proportion for a single sample, we can test to see if that sample proportion was the result of chance or if it is more likely that an external force impacted that sample. We're now moving on to comparing two populations. In this section, we will look to answer questions like, "Does aspirin reduce the chance of heart attack?" "Are young male drivers more likely to get into car accidents than young female drivers?" Are people in Los Angeles more likely to be victims of violent crime than people in New York City? Notice, we keep using the wording more likely in each scenario. What makes all of these questions similar is that each situation can be analyzed
>
> **[1:35](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/explanation-of-two-population-comparisons?u=76281980&t=95)** by comparing two independent random samples, one from each population. Those that take aspirin versus those that take a placebo. A sample of a young male driver versus a sample of young female drivers. A sample of citizens of Los Angeles versus a sample of New Yorkers. In this chapter we'll look at the comparison of proportions for two independent populations. We'll have data from two independent samples. First, we'll create a confidence interval for the difference between these two population proportions. Second, we'll use hypothesis testing to compare the difference between the proportions for each independent sample. Yeah, I know. That sounds like a whole lot of work. But rather than just talk about it, let's walk through some examples.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Statistics](../../Skills/Data%20Science/Statistics.md) (1)
> **Analogies:** for example (1)
> **Speakers:** - in (1)

#### [Two population: Confidence interval example](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-confidence-interval-example?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-confidence-interval-example?u=76281980&t=0)** - So let's compare two independent populations. Those two populations will help us figure out if a new drug is effective in reducing the chances of people getting a heart attack. These tests often require many years and many phases of testing. But for this example, we'll just look at one phase of testing. Let's imagine a drug company gathers a large number of subjects. These subjects are randomly placed into two groups. Group one is given a placebo, a pill with no medicinal value. Group two is given the new drug. Each member of each group takes their assigned pill every day for three years. Here are the results of this long-term study. The placebo group had a sample size of 2,035 test subjects. 46 of those people had a heart attack. So to find our p-hat-- Remember, p-hat is the proportion of our sample. So to find our p-hat for the placebo group, we divide 46 by 2,035. The new drug group had a sample size of 2,219 test subjects. 26 of those people had a heart attack during the three-year study. So our p-hat for the new drug group is 26 divided by 2,219. In comparing the two groups, we can see the placebo group had a heart attack at a rate of 0.0226, or 2.26%.
>
> **[1:41](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-confidence-interval-example?u=76281980&t=101)** We'll call this p-hat one. The new drug group had a heart attack at a rate of 0.0117, or 1.17%. Let's call this p-hat two. If we subtract these two numbers, we find that the difference between our placebo group and the new drug group is 0.0109. According to these two independent samples, the new drug group had heart attacks at a rate that was 1.09% lower than that of the placebo group. That's pretty good. It seems like a positive result. Based on these two independent samples, it looks like the new drug is having an impact. But remember, these are just samples. So while the central limit theorem tells us that these rather large samples are likely to be representative of the population, they're still only samples. Obviously, what we'd really like to know is what is the true difference between the rate of heart attacks for the entire population if the entire population took the new drug versus if the entire population took the placebo. That type of drug test, aside from unethical, would be expensive, impractical, and likely impossible. But here's what we can do. We can create a confidence interval.
>
> **[3:14](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-confidence-interval-example?u=76281980&t=194)** This would give us an interval or range that would very likely include the actual difference between the two pills for the entire population. For our original confidence intervals, we used this formula, p-hat plus or minus our Z value times the standard error. Here is the confidence interval formula for two populations. Like I said, very similar. So let's plug in the numbers to create a 95% confidence interval. First, we know the difference between the p-hat values for the two groups is 0.0109. How about our critical Z value for 95% confidence intervals? Well, from what we learned in the previous course, using data sets, we know we'd go to the Z distribution chart and find the Z score for 0.9750. And we find the now very familiar Z score of 1.96. So now all we need is our standard error. I'm going to warn you, this formula is a bit scary. Here it is. But before you run away screaming, notice we have everything we need, p-hat one is the sample proportion from our placebo group, 0.0226, n1 is the sample size for the placebo group, 2,035.
>
> **[4:51](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-confidence-interval-example?u=76281980&t=291)** p-hat two is the sample proportion for our new drug group, 0.0117. And n2 is the sample size for the new drug group, 2,219. One very important note. For this video and subsequent videos in this course, the numbers in our standard error formula are quite small. If you plug them into a spreadsheet, you might get different numbers than if you plug them into a standard calculator. In plugging in these numbers, I did my best to manage the significant digits, and I used a spreadsheet. Nonetheless, your numbers may vary slightly. Let's focus on the steps rather than the exact calculations of the numbers. Back to our example. Time to plug in the numbers we have so far. Once we do the calculation, we find that our standard error is 0.0040. And now, we can calculate the limits of our confidence interval. Our upper limit and lower limit are just 0.0109 plus or minus 1.96, the critical Z value, times 0.004. Therefore, our upper limit is 0.0188. Our lower limit is 0.0030. What do these numbers mean?
>
> **[6:27](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-confidence-interval-example?u=76281980&t=387)** It means that there is a 95% chance the real difference between these two pills is somewhere between 0.3% and 1.88%. In other words, our entire confidence interval shows that the placebo group is more likely to have a heart attack than the group that takes the new drug. We are 95% confident this new drug is more effective than taking the placebo.

> [!info]- Semantic Content
>
> **Versions:** 0.0109 (3), 0.0226 (2), 0.0117 (2), 1.96 (2), 2.26 (1)
> **CLI Commands:** find (6)
> **Definitions:** is a  (2), means that (1), in other words (1)
> **UI Navigation:** go to (1)
> **Analogies:** imagine (1)
> **Warnings:** important note (1)
> **Speakers:** - so (1)

#### [Two population: Hypothesis test example](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-hypothesis-test-example?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-hypothesis-test-example?u=76281980&t=0)** - A company is trying to figure out if a new drug is effective in reducing the chance of a heart attack. The company gathers a large number of test subjects. The subjects are randomly placed into two groups. One group took the new drug. The other group took the placebo. The placebo group had heart attacks at a rate of 0.0226 or 2.26%. The new drug group had heart attacks at a rate of 0.0117 or 1.17%. These results, as well as the confidence intervals we created in a previous video, provide evidence that the new drug did help reduce the rate of heart attacks. But here's the question. Is it possible that this was all just the result of chance? Was this just a lucky outcome? In other words, we had 4,254 people in the study. 72 of those people suffered a heart attack. What's the [Probability](../../Skills/Data%20Science/Probability.md) that even without the new drug or placebo, these same people would've suffered heart attacks. Perhaps these 4,254 people were randomly put into two groups and one group just happened to get a lot more of the people that would end up having a heart attack. In a previous course, we learned that in cases like this, performing a hypothesis test can lead us to some helpful information.
>
> **[1:33](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-hypothesis-test-example?u=76281980&t=93)** So let's go ahead and perform a hypothesis test on these two independent groups. Step one, we need to develop the hypotheses. H-nought, or null hypothesis, indicates that the new drug had no impact. The new drug and the placebo were the same. Both proportions are identical. So, H-naught would be the population proportion of the placebo group, P sub one, minus the population proportion of the new drug group, P sub two is equal to zero. Notice, these are population proportions not sample proportions. That's why we're using Ps, not p-hats. Our alternative hypothesis indicates that the new drug did have some effect. Thus, our alternative hypothesis, H sub a is P sub one minus P sub two, is not equal to zero. The alternative hypothesis indicates that the rate of heart attacks for people that took the new drug, was different than those that took the placebo. Our significance level for this test will be 5%. The null hypothesis states the difference between the two groups is zero. This is a two tail test, it's possible the Ps are not equal. And P sub one is bigger or perhaps P sub two is bigger. If we center our distribution chart at zero
>
> **[3:08](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-hypothesis-test-example?u=76281980&t=188)** and we use the data from our two samples, we know the difference in p-hats for the two samples is 0.0109, 1.09%. If the actual difference in population proportions is zero and our two samples have a difference of 0.0109 on the distribution chart. How far from the center zero is our result? If our outcome of 0.0109 is less than 5% likely in this distribution, well, we'd reject the null hypothesis and we could feel fairly confident that our sample data did not happen by chance. As in previous hypothesis tests, what we've seen in the [Statistics](../../Skills/Data%20Science/Statistics.md) foundation series, the test statistic will be a Z statistic. In this case, we're using the Z statistic for a hypothesis test for the difference between two proportions. Yes, a very ugly formula. So let's start plugging in the numbers. Once again, remember p-hats are sample proportions. Ps without hats, are the population proportions. So let's start with our numerator. P-hat one is the proportion of heart attacks for the placebo sample group 0.0226. P-hat two is the proportion of heart attacks for the new drug sample group 0.0117.
>
> **[4:44](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-hypothesis-test-example?u=76281980&t=284)** Remember, we're testing the null hypothesis. The null hypothesis assumes that the difference between the two population proportions should be zero. This means, on the right hand side of our numerator, P one minus P two, it's zero. Therefore our numerator is 0.0109. How about that scary denominator with the square root? This is actually our standard error. We calculated this in a previous video but we'll recap that calculation here again. Let's fill in our two sample sizes first. N one is 2,035, the size of our placebo group. N two is 2,219, the sample size of the new drug group. That leaves us with our p-hats. P-hat one is 0.0226, p-hat two is 0.0117.
>
> **[5:49](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-hypothesis-test-example?u=76281980&t=349)** When we calculate our denominator, which is our standard error, we find that we get 0.004. Our numerator is 0.0109. Our denominator is 0.004. Therefore our Z statistic is 2.73. Our Z statistic for this test is 2.73. If we took this number up on a C-score chart, you'll find that 2.73 leads you to 0.9968. So our P value is one minus 0.9968, which is equal to 0.0032 or 0.32%. Time to compare our P value to our fixed significance level. Our fixed significance level alpha was 5% or 0.05. Our P value of 0.32% or 0.0032 is much smaller than our 0.05 significance level. Therefore, we must reject our null hypothesis. In other words, if the actual difference between the real population proportions is zero, our outcome would be rather extreme. We would expect 99.68% of all sample differences to be smaller than ours
>
> **[7:26](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-hypothesis-test-example?u=76281980&t=446)** which means we can feel fairly confident that the positive results exhibited by the group that took the new drug, did not occur by chance.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Probability](../../Skills/Data%20Science/Probability.md) (1), [Statistics](../../Skills/Data%20Science/Statistics.md) (1)
> **Versions:** 0.0109 (5), 0.0226 (3), 0.0117 (3), 2.73 (3), 0.004 (2)
> **Definitions:** in other words (2), is a  (1)
> **CLI Commands:** find (2)
> **Cross-References:** previous video (2)
> **Speakers:** - a (1)


### 2. Comparing Two Populations: Means

[↑ Back to Table of Contents](#table-of-contents)

#### [Explanation of two population mean comparisons](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/explanation-of-two-population-mean-comparisons?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/explanation-of-two-population-mean-comparisons?u=76281980&t=0)** - Consider this situation. A large national corporation has 100 senior executives. About 40 of those senior executives are women. The other 60 are men. It's found that the average salary for a male senior executive is about $15,000 per year greater than the salaries of the female senior executives. Why is the mean salary for male executives higher than the mean salary for female executives? Let's look at another scenario. 100 obese males in their 20s are randomly assigned to two groups for a period of three months. One group of males is required to exercise two hours per day, but they're allowed to eat whatever they want. The other group of males are not required to exercise, but they must adhere to a very strict diet. The males on the strict diet, they lose an average of four pounds more during the three month period versus the individuals that are required to exercise daily. Is diet a more effective weight loss technique versus daily exercise for young, obese males? In both of these scenarios, we had two independent groups. In one case, the groups were determined by gender. In the other case, the groups were randomly assigned but the groups were treated differently. In each case, the results of one of the two groups
>
> **[1:36](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/explanation-of-two-population-mean-comparisons?u=76281980&t=96)** differed from the other group. One group had a higher mean salary. One group experienced a higher mean weight loss. Were these the result of chance or did the differences between the groups play a role in the differences between the measured means? In other words, maybe the gender of the senior executives did not play a role in the salaries. Perhaps this group of female executives didn't hit their profitability goals for the year, which in turn impacted their salaries. In the other scenario, perhaps, the weight loss program was not the differentiator. Maybe it was genetics. Perhaps one group had more men genetically inclined to lose more weight if they were part of any weight loss program. In this section, we'll look at different ways to figure out whether population means for two populations are different because of the differences between the two groups, or whether the difference in the population means could have just been the result of the selection of these groups. Using data, charts, and randomizations, we'll look at different ways to figure out whether stimuli or chance influenced our statistical outcomes.

> [!info]- Semantic Content
>
> **Prerequisites:** required to (2)
> **Definitions:** in other words (1)
> **Speakers:** - consider (1)

#### [Visualization: Re-randomizing](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/visualization-re-randomizing?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/visualization-re-randomizing?u=76281980&t=0)** - A certain school has 200 students. The students are randomly assigned to two different groups of 100 students. Group A is given a math textbook to learn a certain math concept. Group B is asked to watch an online video to learn the same math concept. Each group is given 30 minutes to learn the math concept. After the 30 minutes are up, each of the 200 students takes a 20-question math exam on this particular math concept. Group A, the textbook group, had an average score of 12 out of 20 on the exam. Group B, the online video group, had an average score of 17 out of 20 on the same exam. The students that learned from the online video, Group B, they had a mean test score that was five questions higher than the students that learned from the textbook, Group A. Does this mean the video is a more effective teaching tool? Or did this outcome just happen by chance? In other words, is it possible that the better math students were assigned to the online video group? Maybe the video wasn't that helpful. Maybe those students were going to perform better on the exam no matter what the learning tool. One way to visualize the likelihood that this might have happened by chance is by taking all 200 test scores and then randomly assigning them
>
> **[1:34](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/visualization-re-randomizing?u=76281980&t=94)** to two different groups of 100 students. So we take all 200 student test scores, throw them into a bowl, pick out 100 at random, and put them in a group we'll call A1. And the other 100 will go into a group we call B1. For these two new, re-randomized groups, we get a mean score of 15 and 14 respectively. Here, the difference between the two group means is only 1. Let's throw all 200 test scores back into the bowl. One more time, let's randomly divide them up into two new groups, Groups A2 and B2, This time, the means for these two groups are 13 for A2 and 16 for B2. Here, the difference between the group means is 3. Each time we re-randomize our data, we get different outcomes. But we've only re-randomized the data two times. How about if we did this again and again? We re-randomize the 200 test scores into two groups, each group with 100 test scores, and we don't do this twice. No, we do it 100 times. And each time, we log the difference between the averages for the new Group A and the new Group B. 100 different measured differences between the groups.
>
> **[3:12](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/visualization-re-randomizing?u=76281980&t=192)** Then we take those 100 logged differences and we put them on a distribution chart. Suppose that this was the resulting distribution. Note, on the axis, we have both positive and negative numbers. Positive numbers indicate that Group B had a higher average. Negative numbers indicate Group A had a higher average. We had 100 re-randomizations, so we have 100 data points on our distribution. Notice on the axis, we've also indicated how many re-randomizations resulted for each listed outcome. We can see that in 18 re-randomizations of the 200 test scores, the exam average for each group was equal. You can also see that only in five re-randomizations were the scores of Group A four questions higher than the scores for Group B. That would be negative 4 on our axis. Now let's get back to the original results of our study, the actual results. Remember, in our experiment, we found that the group that used the online video had an average score that was five questions higher than the group that used the textbook. On our distribution chart, that would be measured as positive 5. From the distribution chart
>
> **[4:44](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/visualization-re-randomizing?u=76281980&t=284)** of our 100 test score randomizations, we can see that only on three occasions did the mean test score for the online video group, Group B, exceed the mean test score for Group A by five questions or more. If our significance level was 5%, we can see that our experiment results were significant. According to the distribution chart, this outcome is less than 5% likely to have occurred by chance. In fact, it's 3% likely to have occurred by chance. Granted, this was only 100 re-randomizations of the data, and this was a rather limited statistical exercise. But this simple example allowed us to both understand and visualize how statisticians test whether an outcome was potentially meaningful or if it may have occurred by chance.

> [!info]- Semantic Content
>
> **Definitions:** is a  (1), in other words (1)
> **Speakers:** - a (1)

#### [Two population means: Confidence interval example](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-means-confidence-interval-example?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-means-confidence-interval-example?u=76281980&t=0)** - In the previous video, we discussed a situation where 200 students were randomly placed into two groups. One group of students used an online video to learn a math concept. The other group used a textbook. After 30 minutes, the students in both groups took a 20 question exam. Let's run this experiment again at a small local college. This college has five math classes. Each class has 40 students. Three classes with a total of 120 students will use the online video. Two classes with a total of 80 students, will use the textbook. The online video group or sample group A, average 16.2 correct questions on the exam. We'll call this X bar one. The standard deviation of the test scores for this group is 2.5. We'll call this S sub one. The textbook group, or sample group B, average 14.1 correct questions on the exam. We'll call this X bar two. The standard deviation of test scores in this group is 3.6. We'll call this S sub two. As you can see, the average score for the online video group was 2.1 questions higher than that of the textbook group. But, this is only two independent random samples from only one college. If all college students
>
> **[1:33](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-means-confidence-interval-example?u=76281980&t=93)** in the entire country use the online video or if they use the textbook, would we expect the entire country to have numbers similar to our two small samples? Well, we don't have data for every student, but what we can do is use these two samples to create a 95% confidence interval. Remember, our two samples differed by 2.1 questions. Our confidence interval will provide us the expected range of outcomes for the entire population of college students. In other words, this 95% confidence interval would very likely include the actual difference between the population means score of students preparing using the online video versus the population means score of students that prepared using the textbook. Formulas for confidence intervals typically look like this, X bar, the sample mean, plus or minus our Z value, times some measure of standard deviation. Our formula for comparing two population means is very similar. The true difference of population means is equal to the observed difference between the sample means plus or minus our critical value times the standard error. Here's what it looks like using our [Statistics](../../Skills/Data%20Science/Statistics.md) notation. So, let's start plugging in our sample data. X bar one is 16.2, X bar two is 14.1. Next, our critical value.
>
> **[3:11](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-means-confidence-interval-example?u=76281980&t=191)** Remember, we want a 95% confidence interval an interval that excludes 2.5% of the outcomes on either end of the distribution. From a previous course, we know we'd need to find 0.9750 on a Z distribution chart. When we find this on the chart, we realize our critical Z score value is the very familiar 1.96. So, we have 2.1 as the difference between our X bars. We have 1.96 as our Z score. Now we're just missing our standard error. Here is the formula for our standard error. Looks sort of scary. Squared numbers, lots of different inputs, square roots, but let's keep our cool and start plugging in our numbers. S sub one is the standard deviation of the video sample 2.5, N sub one is sample size of the video sample 120, and S sub two is the standard deviation of the textbook sample 3.6. N sub one is the sample size of the textbook sample 80. Once we plug in our numbers, we just need to do the math and we find our standard error is about 0.463. And now we can calculate the limits of our confidence interval.
>
> **[4:45](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-means-confidence-interval-example?u=76281980&t=285)** Our upper limit is 3.01. Our lower limit is 1.19. So, what does this mean? Well, it means that we are 95% confident that the online video helps improve the exam scores for this particular test by at least 1.19 questions and perhaps as high as 3.01 questions. Remember we're only 95% confident, but since our lower limit is 1.19, we're pretty confident that the online video will improve the average test score of the population by at least one question versus the average score of this population if these students instead use the textbook to study.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Statistics](../../Skills/Data%20Science/Statistics.md) (1)
> **Versions:** 2.5 (3), 2.1 (3), 1.19 (3), 16.2 (2), 14.1 (2)
> **CLI Commands:** find (3)
> **Cross-References:** previous video (1), we discussed (1)
> **Definitions:** in other words (1), means that (1)
> **Analogies:** similar to (1)
> **Speakers:** - in (1)

#### [Two population means: Hypothesis test example](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-means-hypothesis-test-example?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-means-hypothesis-test-example?u=76281980&t=0)** - So, let's continue the same example as the last video, 200 students preparing for a math test. 120 had access to an online video, this group averaged 16.2 of the 20 questions on the exam. The standard deviation for this group is 2.5. in another group, 80 students learned from a textbook, this group averaged 14.1 correct questions on this exam. The standard deviation for their scores was 3.6. The average score for the online video group was 2.1 questions higher than that of the textbook group. So, does this data make you feel like the online video is more effective than the textbook? This sounds like a great opportunity to use a hypothesis test. Let's begin by setting up our two hypotheses. Step one, we need to develop the hypothesis. Our null hypothesis will be that this online video and the textbook are equally effective, there is no difference in their ability to prepare students for this exam. In other words, the difference between the population means of these two groups would be zero. We would state this null hypothesis as Mu-sub-1 minus Mu-sub-2 is equal to zero. Mu-sub-1 is the population's mean exam score
>
> **[1:37](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-means-hypothesis-test-example?u=76281980&t=97)** if they use the online video to prepare. Mu-sub-2 is the population's mean exam score if they use the textbook to prepare. Our alternative hypothesis would be that the online video is more effective in preparing students for this math exam. We would state this alternative hypothesis as Mu-sub-1, the population's mean exam score if they use the online video to prepare, minus Mu-sub-2, the population's mean exam score if they use the textbook to prepare, is greater than zero. Our significance level for this test will be 1%. That is an extremely high threshold, it looks like the colleges want to be very, very confident that the video is more effective than the textbook. Let's take a look at what we're testing. Here we have a normal curve, the curve is centered at zero. Remember, our null hypothesis states that this would be the difference between these two populations. Our two samples though revealed that the video group scored 2.1 questions higher than the textbook group. So the difference between our two samples is out here to the right. Our hypothesis test has a 1% significance level, this means that if our outcome, 2.1, has less than a 1% chance of occurring,
>
> **[3:11](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-means-hypothesis-test-example?u=76281980&t=191)** we will reject the null hypothesis. Since our significance level is 1%, we need a z-score that is associated with 0.99. On a z distribution chart, we find the z-score for 0.99 is 2.33. So, if our outcome of 2.1 is more than 2.33 standard deviations from zero, then we will reject our null hypothesis. Well then, let's figure this out. We'll need to know the size of one standard deviation. Remember, we do not have the population data, we only have sample data. But since our sample sizes are fairly large, we can use the standard error of the difference between the two means as our standard deviation. We plug in each sample's standard deviation for the two sigmas in this formula. For sigma one, we plug in 2.5. For sigma two, we plug in 3.6. We then plug in the appropriate sample sizes into the denominators. M-sub-1 is 120. M-sub-2 is 80. With all of our numbers plugged in, we can now calculate our standard error of 0.463. Remember, we're going to use that as our standard deviation. So, to find our z-score, we use this formula,
>
> **[4:47](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-means-hypothesis-test-example?u=76281980&t=287)** X-bar-1 minus X-bar-2 is the difference between our sample means, 2.10. And from our null hypothesis, we know that Mu-sub-1 minus Mu-sub-2 is equal to zero. Our denominators should look familiar, it's the standard deviation we just calculated, 0.463. With all of our numbers plugged in, we can now calculate our z-score. The z-score is 4.54. Time to compare our calculated z-score to the z-score associated with our significance level. Earlier, we established that for a 1% significance level, the threshold to reject the null hypothesis was that if our sample mean difference of 2.1 test questions was more than 2.33 standard deviations from the center of our distribution, zero, we would reject the null hypothesis. Well, as we just saw, we are far beyond 2.33 standard deviations from the mean, we are 4.54 standard deviations. This puts us in the zone where we must reject our null hypothesis. This means that we reject that the online video and the textbook were equally effective in preparing students, which means we feel there is strong support for our alternative hypothesis.
>
> **[6:22](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/two-population-means-hypothesis-test-example?u=76281980&t=382)** It does seem that the online video is more effective than the textbook in preparing students for the exam.

> [!info]- Semantic Content
>
> **Versions:** 2.1 (5), 2.33 (4), 2.5 (2), 3.6 (2), 0.99 (2)
> **Definitions:** means that (2), in other words (1), is an  (1)
> **CLI Commands:** find (2), make (1)
> **Speakers:** - so (1)


### 3. T-Tests

[↑ Back to Table of Contents](#table-of-contents)

#### [T-distribution vs. z-distribution](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/t-distribution-vs-z-distribution?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/t-distribution-vs-z-distribution?u=76281980&t=0)** - Sometimes we come across a small, but interesting data set. Other times we run our own experiment or survey, but our number of available observations is limited. A single sample that is very small. This can present us with a few issues. For these types of small data sets, we almost certainly do not have access to the population's standard deviation, and the small sample size creates issues in estimating the population's standard deviation from the small sample. Also with small sample sizes, while the distribution may look symmetrical, it doesn't exactly look like the bell-shaped curve you're used to seeing, and thus the central limit theorem cannot be applied to its full effect, which leads us to the Z-score. Without normally distributed data, we can't use the Z-score, and thus trying to create confidence intervals with these types of formulas without a Z-score, you can't do it. So what can you do? Well, you can use something called the T-distribution. Before we discuss the differences between the Z and T-distributions, let's first discuss how they're similar. Both are symmetrical bell-shaped distributions. In both cases, the area under the curve is equal to 1.0. So how is the T-distribution different from our Z-distribution?
>
> **[1:35](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/t-distribution-vs-z-distribution?u=76281980&t=95)** Well, the T-distribution isn't one curve, but rather a series of curves. Each curve is representative of the distribution for a different sample size, the smaller the sample size, the flatter the curve. But as the sample sizes increase, our T-distribution curves begin to look more and more like our traditional bell-shaped normal distribution curve. Remember our Z-scores are based on the area under the normal curve at different points on the X axis. Since all of our T-distribution curves are flatter than the Z-distribution curve. The critical scores for T-distributions are higher than those for Z-distributions. You might remember, the appropriate Z-score for a 95% confidence interval was 1.96. Remember, that stands for 1.96 standard deviations. How does the 95% Z-score compare to a 95% T-score? Well, it depends on the sample size. For a sample size of three, The T score is 4.303. For a sample size of 10, the T-score is 2.262. For a sample size of 20, the T-score drops to 2.093. And by the time our sample size
>
> **[3:10](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/t-distribution-vs-z-distribution?u=76281980&t=190)** is equal to 100, our T-score goes to 1.98. As you can see, the larger our sample size, the closer the T-score gets to the Z-score. So where do we get the T-scores for all the different possible sample sizes? Let's take a look at that in our next video.

> [!info]- Semantic Content
>
> **Versions:** 1.96 (2), 1.0 (1), 4.303 (1), 2.262 (1), 2.093 (1)
> **Cross-References:** next video (1)
> **Definitions:** stands for (1)
> **Speakers:** - sometimes (1)

#### [T-score tables and degrees of freedom](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/t-score-tables-and-degrees-of-freedom?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/t-score-tables-and-degrees-of-freedom?u=76281980&t=0)** - Z-scores are based on the standard deviation of the entire population, but, if we have a small sample size and we don't have access to the population's standard deviation, we can't use the z-score. Instead, we need to utilize t-distribution charts. Yes, you heard me right. There is not one single t-distribution chart, but rather multiple charts. From the previous video, you hopefully remember the curves associated with t-distributions are dependent on the sample size. The smaller the sample size, the flatter the distribution curve. The larger the sample size, the closer the curve gets to the normal distribution. That's why for each sample size, we need a different t-score distribution table. Just in case you forgot, here's a snapshot of just one part of the z-score table. So imagine having a different table for each unique sample size. Yeah, that would be a lot of really big tables, but let's face it. Most of the time, we're looking for the most common confidence intervals. 90% confidence intervals, 95% confidence intervals, 99% confidence intervals. That's why you're more likely to see t-distribution tables that look like this. As you can see along the top, you see the confidence levels. They are listed as ts with a [Probability](../../Skills/Data%20Science/Probability.md),
>
> **[1:35](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/t-score-tables-and-degrees-of-freedom?u=76281980&t=95)** and also as one or two tail tests. Along the left side, you have a column labeled as DF. This stands for degrees of freedom. What are degrees of freedom? The easy answer is that degrees of freedom is just our sample size minus one, also referred to as n minus one. N is the amount of data points in our sample. So, for a sample size of five, we have four degrees of freedom. For a sample size of 10, we have nine degrees of freedom. Yes, there's a more complex explanation of degrees of freedom, but let's leave that for another day. Let's go back to our t-distribution table. Once we have our sample size, let's say n is equal to four. We have our degrees of freedom, n minus one, which means we have three degrees of freedom. And let's say we want to create a 95% confidence interval, thus, we want to exclude 5% of the distribution. 2.5% on either end of the distribution. So, at the top of the column, we're looking for t sub 0.975, or the two tail 0.05.
>
> **[2:54](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/t-score-tables-and-degrees-of-freedom?u=76281980&t=174)** Once we find this column, we isolate the column for 95%. We then find the row for three degrees of freedom. And at the intersection of DF three row and the 0.05 column, we discover our critical t-score, 3.182. How about if our sample size is 10? Now we look at the row for nine degrees of freedom. Our critical t-score is now 2.262. As you can see, our sample size gets larger. Our critical t-score gets smaller. This is because the larger sample size is associated with the curve that is closer to our normal z-distribution. So, now you can find t-scores. Let's use this to create a confidence interval.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Probability](../../Skills/Data%20Science/Probability.md) (1)
> **Versions:** 0.05 (2), 2.5 (1), 0.975 (1), 3.182 (1), 2.262 (1)
> **CLI Commands:** find (3)
> **Cross-References:** previous video (1), go back to (1)
> **Definitions:** stands for (1)
> **Analogies:** imagine (1)
> **Speakers:** - z (1)

#### [Use T-scores to develop confidence intervals](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/use-t-scores-to-develop-confidence-intervals?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/use-t-scores-to-develop-confidence-intervals?u=76281980&t=0)** - Let's develop a confidence interval using T scores. A national testing service is making some major changes to their very popular college exam. The old college exam typically had a range of scores between 50 points and 200 points, and the old exam had an average score of 130 points. They'd like to see how the average score for the updated exam compares to the old version of the exam. Further, this testing organization wants to create a 98% confidence interval for the updated exams mean score. In order to do so, they administer the updated college exam to a random sample of 10 aspiring college students. The scores for these 10 students are as follows, 120, 105, 100, 130, 115, 100, 185, 105, 130 and 170. The average or mean score for these 10 students is 126. For the updated exam, we don't know the standard deviation of scores for the entire population of aspiring college students. So instead, we can calculate the standard deviation for the sample. The standard deviation for our small sample is 29.51. We also know that since our sample size, N, was 10, our degrees of freedom is N minus one. So in this case, we have nine degrees of freedom.
>
> **[1:37](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/use-t-scores-to-develop-confidence-intervals?u=76281980&t=97)** We'd like to create a 98% confidence interval. So when we go to our T distribution table, we first find the column for T sub 99. Why? Well, we want to exclude 1% of the probabilities on either end of the distribution, which then leaves us with the 98% in the middle or using similar logic, you can also look at the two-tail column-labeled 0.02. Now that we found the correct column, we find the row with nine degrees of freedom. At the intersection of that row and column, we find our T score of 2.821. Next, we calculate the upper and lower limits of our confidence interval using these formulas. We have our sample mean, 126. We found our T-score, 2.821. So now, we need to find our standard error. For this, we'll use this formula. Remember, our standard deviation of our small sample was 29.51. Our sample size, N, is 10. Therefore, we can calculate our standard error, 9.34. Now we have everything we need to calculate our 98% confidence interval. Our upper and lower control limits will be 126 plus and minus our T score of 2.821
>
> **[3:14](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/use-t-scores-to-develop-confidence-intervals?u=76281980&t=194)** times our standard error of 9.34. So we can see that we are 98% confident that the real mean for this updated college exam is between 99.7 and 152.3.
>
> **[3:33](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/use-t-scores-to-develop-confidence-intervals?u=76281980&t=213)** That's a rather big range for an exam where scores historically range between a low of 50 and a high of 200. Suppose we were content with a 95% confidence interval. We can go back to our T distribution table. We find that the critical T score for a 95% confidence interval with nine degrees of freedom is 2.262. We plug in this new value into our confidence interval limit formulas, and we get our upper and lower limits as 126 plus and minus our critical T score, 2.262, times 9.34. Our 95% confidence interval would be from about 104.9 to 147.1, still pretty big, but nonetheless, a bit smaller. You're probably thinking that is still a huge confidence interval. Well, I think the big lesson here is that without the availability of the population's standard deviation, a larger sample size is needed to provide us with a more meaningful confidence interval. So perhaps, this testing organization should go back and administer the updated exam to a larger random sample.

> [!info]- Semantic Content
>
> **Versions:** 2.821 (3), 9.34 (3), 29.51 (2), 2.262 (2), 0.02 (1)
> **CLI Commands:** find (5)
> **Cross-References:** go back to (1)
> **UI Navigation:** go to (1)
> **Speakers:** - let (1)


### 4. ANOVA: Analysis of Variance

[↑ Back to Table of Contents](#table-of-contents)

#### [ANOVA: What is analysis of variance?](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/anova-what-is-analysis-of-variance?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/anova-what-is-analysis-of-variance?u=76281980&t=0)** - Earlier in this course, we learned how to compare two different populations. For example, which group had better results? The group that took a new drug or the group that took a placebo? In this section, we'll cover analysis of variants often referred to as ANOVA. ANOVA will allow us to compare three or more populations. For example, suppose there are four different mobile service companies, Air Mobile, Binge Tech, ComMobile, Data Roam. Customers are asked to rank their mobile service from a scale of 1 to 10, one being very poor, 10 being excellent. Here's the individual survey data for four different customers for four different companies. For each company, you can see four customer scores as well as the mean of the score for each company's data set. ComMobile looks to have a pretty good rating. Well, at least the best in this group of four companies. Air Mobile is on the opposite end of the spectrum. They seem to have very poor scores based on their small set of customer responses. Here's the question though, is ComMobile actually the best company and Air Mobile the worst? Or is the variation in the score simply the result of chance? This is where analysis of variance, or ANOVA, can be helpful.
>
> **[1:34](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/anova-what-is-analysis-of-variance?u=76281980&t=94)** But before we dive into ANOVA, let's define a few important terms, factors and levels. Factor is the item being studied. In this case, we are studying mobile service companies, in particular, does it matter which mobile service company a consumer chooses? So we have one factor, the company. So what's a level? The number of different groups studied or in this case, the number of companies studied. We're looking at four independent companies so in this example, we have four levels. Let's change it up a moment. Suppose we had three companies, each company is located in four different cities. Each city provides a satisfaction score for each of the three companies. We would have two factors related to our satisfaction scores, factor one, the company, factor two, the city. For company, we would have three levels, the three companies. For city, we would have four levels, the four different cities. So what does ANOVA do? Well, it allows us to look at situations with multiple factors or multiple levels and even cases where you have both, multiple factors and multiple levels. In our mobile service example,
>
> **[3:06](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/anova-what-is-analysis-of-variance?u=76281980&t=186)** we have different data for each company, but is it possible the small data sets are showing us differences between the companies, even though the real population means for all the companies are the same? This is what ANOVA tries to help us determine, how much variance do we have in the data sets? What kind of variance is it? And is the variance significant? This is an example of one-way ANOVA, we are comparing one factor, company, across multiple levels, four companies. Other types of ANOVA include two-way ANOVA, as you may have guessed, here we may add a second factor, instead of just looking at customer satisfaction, we might also consider the cost of monthly service for the people that were surveyed. Maybe the more customers pay, the lower their satisfaction scores. There are other types of ANOVA as well, but in this course, we'll only cover one-way ANOVA. The hope is that this one example related to our four mobile service companies will help you discover both the goals of ANOVA as well as some of the mechanics of ANOVA.

> [!info]- Semantic Content
>
> **Env Vars:** anova (13)
> **Analogies:** for example (2)
> **Cross-References:** earlier in (1)
> **Definitions:** is an  (1)
> **Speakers:** - earlier (1)

#### [One-way ANOVA and the sum of squares total (SST)](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/one-way-anova-and-the-sum-of-squares-total-sst?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/one-way-anova-and-the-sum-of-squares-total-sst?u=76281980&t=0)** - As we begin our one-way analysis of variance, or one-way ANOVA, we'll first want to calculate our total sum of squares, which is referred to as SST. In case you're wondering, SST stands for the slightly more awkward sounding sum of squares total. Once again, here are the data for our four small independent data sets. Remember, these are customer ranks of four different mobile service companies. Customers rated the companies on a scale of one to 10. Before we move on, I want to note that while our very simple example has the same number of responses for each of the four companies, ANOVA actually allows us to have different numbers of data points for each individual data set. In any case, let's get back to calculating our SST, our total sum of squares. First, we want to calculate the mean score for each company's data set. Air Mobile's average was three. Binge Mobile and Data Roam both average five. And ComMobile average seven. Next we find the grand mean. The grand mean is the mean of all the data points across all four data sets. Thus, our grand mean, the average of all 16 data values, is 5.0. With the mean of each of the four data sets
>
> **[1:35](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/one-way-anova-and-the-sum-of-squares-total-sst?u=76281980&t=95)** and also the grand mean, we are now in a position to calculate the total sum of squares. This is easy, but it requires a bit of work. Let's begin with our Air Mobile data. We'll take our first data point, 4, and subtract from it the grand mean, 5. So we have 4 minus 5, which is negative 1, and we're going to square that, so that equals 1. The second data point for Air Mobile is 2. So 2 minus the grand mean, 5, is negative 3, and we square negative 3, so this gives us 9. We will then do this for every data point under Air Mobile. Actually, we're going to do this for all 16 values, the ones for Air Mobile, Binge, ComMobile and Data Room. If we add all this up, the sum of squares for Air is 20. The sum of squares for Binge is 14. The sum of squares for ComMobile is 22. And the sum of squares for Data Roam is 20. Now we add those four sums. 20 plus 14 plus 22 plus 20, this gives us 76. So SST, our total sum of squares, is 76. What does this mean? It means that the total amount of variation between each individual data value and the grand mean is 76.
>
> **[3:12](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/one-way-anova-and-the-sum-of-squares-total-sst?u=76281980&t=192)** While our total sum of squares gives us a measure of the overall variance of the four data sets, in the next video, we'll begin to uncover the different types of variants that contribute to the total sum of squares.

> [!info]- Semantic Content
>
> **Env Vars:** sst (4), anova (2)
> **Definitions:** stands for (1), means that (1)
> **CLI Commands:** find (1)
> **Versions:** 5.0 (1)
> **Cross-References:** in the next (1)
> **Speakers:** - as (1)

#### [Sum of squares within (SSW) and sum of squares between (SSB)](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/sum-of-squares-within-ssw-and-sum-of-squares-between-ssb?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/sum-of-squares-within-ssw-and-sum-of-squares-between-ssb?u=76281980&t=0)** - So far within our consumer survey data relating to our four mobile service providers we used ANOVA to calculate the level of variance between our 16 individual data points and our grand mean, the mean of all 16 data points. We measured that using our total sum of squares, SST, and we found it to be 76. Let's continue to look at variance, but now instead of the variance between each data point and the grand mean, now I want to look at the variance within each individual company's data set. We'll start with Air Mobile's four data points and find the variance between each data point and the mean for only Air Mobile. We'll then do this for the other companies too. So let's measure the variance within each data set. Remember, Air Mobile's mean score was three. Similar to what we saw in the prior video, we take the first data point in the Air Mobile data, four. We then calculate four, our data point, minus three, the mean for this group. This gives us one, and we square this value. We do the same for the other three data values under Air Mobile. If we add all our squares, we get a sum of squares within. The sum of squares within for Air Mobile data is four.
>
> **[1:35](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/sum-of-squares-within-ssw-and-sum-of-squares-between-ssb?u=76281980&t=95)** But I don't want to do this only for Air Mobile, I'm going to do this for all four companies. So you can see that this is very similar to calculating our total sum of squares. The big difference is that for Air, we subtract by three. For Binge and Data we subtract by five since both of those companies had mean scores of five. And for ComMobile, we will subtract their mean score, seven. As you can see, the individual sum of squares within for each of our four companies are 4, 14, 6 and 20. So when we add up all of these squares, we get 44. That means that our total sum of squares within each company's data, often noted as SSW, our SSW is 44. We'll come back to this number shortly because we aren't done with variance yet. There's another type of variance, the variance between the mean score for each company and the grand mean. We'll need to remember that the grand mean, the average of all 16 of our data values is five. So to calculate the variance between the Air Mobile mean of three and the grand mean of five, we calculate Air Mobile mean of three minus the grand mean of five, and then we square the answer.
>
> **[3:11](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/sum-of-squares-within-ssw-and-sum-of-squares-between-ssb?u=76281980&t=191)** So the variance between the Air Mobile mean and the grand mean is equal to four. We then perform this same calculation for each of our four companies, but we're not done yet. Since each company had four data values we multiply each company's square by four, why? Remember, each company mean was made up of four data values, so we need to multiply by four so each square is representative of each data value. So now we add all of these together and we find that our sum of squares between the companies, often noted as SSB, is 32. So to recap, in a previous video we calculated for the same data set that the total sum of squares, SST, was 76. In this video, we found our sum of squares within, SSW, was 44. And we also found that the sum of squares between, SSB, was 32. Look at that. The sum of squares within, 44, and the sum of squares between, 32, they add up to 76, which just happens to be our total sum of squares. This did not happen by chance. The sum of squares within plus the sum of squares between it always equals the total sum of squares.

> [!info]- Semantic Content
>
> **Env Vars:** ssw (3), sst (2), ssb (2), anova (1)
> **CLI Commands:** find (2)
> **Cross-References:** previous video (1)
> **Definitions:** means that (1)
> **Analogies:** similar to (1)
> **Speakers:** - so (1)

#### [F-statistic and ANOVA hypothesis test example](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/f-statistic-and-anova-hypothesis-test-example?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/f-statistic-and-anova-hypothesis-test-example?u=76281980&t=0)** - [Instructor] So far, we've been able to calculate our total sum of squares, SST 76, our sum of squares within, SSW 44, and our sum of squares between, SSB 32. We also found the relationship between these three values. SST is always equal to SSW plus SSB. The next and perhaps obvious question would be so, what can we do with this? Well, we can start to test our data set. From our small data set, it looks like Com Mobile is providing better service than it's competitors, and it looks like Air Mobile is providing the worst service. The question is, is it possible that these data values happened by chance? And that perhaps the services are equal. In other words, perhaps if the entire population of mobile service users, every user, if they all got to try all four companies, we would find that there really is not a difference between these companies. This sounds like a great opportunity to perform a hypothesis test. As usual, first, we need our hypotheses. Here's the nice thing about ANOVA. The null hypothesis is always the same. The null hypothesis always states that all populations are equal.
>
> **[1:35](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/f-statistic-and-anova-hypothesis-test-example?u=76281980&t=95)** H naught is all service providers have equal population means. In turn, our alternative hypothesis, H sub a, at least one of the four service provider means is not equal to the other three means. As we consider our null hypothesis, remember this. If we reject our null hypothesis, this doesn't mean all four are necessarily different. It simply means that at least one of the four companies is not equal to the others. Next, let's establish a 5% significance level. If there is less than a 5% chance that our present samples are possible, if all four companies are in fact equal, we will reject the null hypothesis. So, how will we test this? What is our test statistic? Well, for this, we're going to introduce something new called the F statistic. Here is the formula for the F statistic. Notice what the formula is doing. It's a ratio. A ratio of the variance between the different companies, SSB and variance within each individual company's data, SSW. So, if our F statistic is big, that means there probably is a big difference between the companies. This pushes us to reject the null hypothesis.
>
> **[3:10](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/f-statistic-and-anova-hypothesis-test-example?u=76281980&t=190)** But of course, if the F statistic turns out to be small, that means there probably is not a big difference between the companies. This means most of our variants is the result of chance. The companies are likely similar. This would guide us to not reject our null hypothesis. So, let's get to work. As we look at our F statistic formula, we know what SSB and SSW stand for. But how about m and n sub t? Well, m is the number of levels or groups. In this case, we had four companies, so m is equal to four. And, this means m minus one is three. You may also recognize this as our degrees of freedom between the companies. Now we need n sub t. N sub t is the total number of observations in our data set. We had 16 different values in our data set. So this is our n sub t. So, n sub t minus m, 16 minus four, gives us 12. So, what is n sub t minus m? We call this our degrees of freedom within. We have 12 degrees of freedom within the data set. Why? Because for each of the four companies, we had four values.
>
> **[4:43](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/f-statistic-and-anova-hypothesis-test-example?u=76281980&t=283)** That means for each individual company, we had three degrees of freedom. Four companies each, three degrees of freedom, that gives us a total of 12 degrees of freedom. So, now we have everything we need to calculate our F statistic. In this problem, our F statistic is equal to 2.91. So now it's time to go to our F distribution table. I will warn you, this could get ugly for you at home. Why? Because there is a different F distribution table for every level of significance. So, there is a whole table for a significant level of 1%, another for 10%, and still another for a 5% significance level. Here is a small excerpt of this 5% table. Notice, along the top, we have the degrees of freedom in our numerator. The degrees of freedom between, we had three degrees of freedom in our numerator. And along the left side, we have the degrees of freedom in our denominator. The degrees of freedom within. We had 12 degrees of freedom in our denominator. So, if we go to that intersection, we find that our critical F value is 3.49. So, if our F statistic is greater than 3.49, we must reject our null hypothesis.
>
> **[6:18](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/f-statistic-and-anova-hypothesis-test-example?u=76281980&t=378)** If our F statistic is less than 3.49, we do not reject our null hypothesis. Well, our F statistic was 2.91, so we do not reject our null hypothesis. This means that there is not enough evidence to support that there is a significant level of difference between the four mobile service providers. It is likely that the reported difference in their mean scores occurred by chance.

> [!info]- Semantic Content
>
> **Env Vars:** ssw (4), ssb (4), sst (2), anova (1)
> **Definitions:** is a  (5), means that (2), in other words (1), we call this (1)
> **Versions:** 3.49 (3), 2.91 (2)
> **CLI Commands:** find (2)
> **UI Navigation:** go to (2)
> **Speakers:** - [instructor] (1)


### 5. Regression Analysis

[↑ Back to Table of Contents](#table-of-contents)

#### [What is regression?](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/what-is-regression?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/what-is-regression?u=76281980&t=0)** - Welcome to regression. If you're in any research based field, any field where you need to forecast the future, regression will be or perhaps already is part of your life. So, what is regression? Well, do you ever wonder about the correlation between variables, whether they're somehow related? For example, consider these two variables, education level and lifetime earnings. Does one of these variables impact the other? And if so, by how much? If you're faced with these types of questions, regression can be a useful tool. You see, regression helps us investigate the relationship between two variables. Let's take a look at an example of how regression works. Consider this very simple data set. It has me wondering, what's the relationship between study time and exam scores? Rather than looking at the table, I'm going to put these data points on a scatter diagram. For these five students, my X axis tracks study time, my Y axis tracks exam scores. These five data points are sort of all over the place. The goal of regression is to help us bring some order to our scatter diagram. Regression will help us find the line that best fits our data. Now obviously, we aren't going to have a single line that can hit every one of these data points. That's why I said,
>
> **[1:33](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/what-is-regression?u=76281980&t=93)** we want the line that best fits our data. Now, before we find the best fitting line, let's have a short refresher on the equation of a line. The formula for a line is often expressed in slope intercept form y=mx+b. What does that mean? Well, let's take a look at this line. The variable B represents the Y intercept, the point where the line crosses the Y axis. Then we have M. M represents the slope of our line. It tells us how steep our line is. A positive M indicates a positive slope, meaning that the line is rising from left to right. A negative M tells us our line is falling from left to right. An M of zero means our line is flat horizontally. So let's say that M is equal to two and B is equal to three. That means our line looks like this. In our formula, if we plug in one for X, we'll find that Y would be five. So if through regression we found that this formula represented our best fitting line, that line would tell us that if the variable X was equal to one, we would expect the variable Y to be five. But it's rarely quite that easy in regression. Let's go back to our example. Let's say that this
>
> **[3:05](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/what-is-regression?u=76281980&t=185)** was found to be our regression line. As you can see, the regression line doesn't hit any of our data points directly. The line is simply the one that best fits this data. And I think this is a good setup for our next few videos. We're going to learn how to find the formula for our regression line. We're going to use something called R squared to understand the relationship in variation between our X and Y variables. And we'll also look at something called the correlation coefficient, which will help us understand our regression line and how it fits our data. So, welcome to the world of regression.

> [!info]- Semantic Content
>
> **CLI Commands:** find (4)
> **Cross-References:** go back to (1)
> **Definitions:** is a  (1)
> **Analogies:** for example (1)
> **Prerequisites:** setup (1)
> **Speakers:** - welcome (1)

#### [Regression best fit line](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/regression-best-fit-line?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/regression-best-fit-line?u=76281980&t=0)** - The starters for a certain men's college basketball team have the following heights and weights. Here's what this would look like on a scatter diagram. The X axis measures height, the Y axis measures weight. Now using some sort of ugly formulas will find the regression line that best fits this data set. Remember, we're going to express the line using the slope intercept form, Y = MX + B. M is the slope of our line. B will be the Y intercept. So let's find M and B. First we'll need to set up a large table with six columns. Our first three columns are already filled out. The player number, the player height, X, their weight, Y. Our last three columns will require some work. Our fourth column, XY, is just the product of height times weight for that player. The fifth column is the player height squared, X squared. The sixth column is the player weight squared, Y squared. Then, notice at the bottom of each column I've added up or summed all the values in that column. Our table is now complete. A few things to consider though. This is a very small sample size and still we had a ton of calculations. And while our table may be done, we have quite a few more calculations to go.
>
> **[1:35](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/regression-best-fit-line?u=76281980&t=95)** As you deal with larger real life sample sizes you'll definitely want to consider using a spreadsheet or perhaps a statistical software package. Nonetheless, let's get back to our calculations. As you look at this table, the bottom row, the one that contains the sums, those are the numbers we'll end up using to find our slope and intercept for our best fit line formula. So let's plug in our sums from the table we created into the formula for our slope, M. Once we calculate this, we find our slope is 8.83, which means that for every inch in height, the weight of the player is expected to increase by 8.83 pounds. Let's now move to the Y intercept, B. Here's the formula. Again, we plug in the summed totals from our table. Notice in this formula, we'll be using M, our calculated slope, 8.83. Once we calculate this, we find our Y intercept, B, is -479 pounds. So based on our limited data set, if we had a player that was zero inches tall, we would expect him to weigh -479 pounds. Okay, we never said the line was perfect. In any case, we can now use the line to make some educated guesses
>
> **[3:09](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/regression-best-fit-line?u=76281980&t=189)** about player weights and heights. Imagine that we have a player that is 6'7" tall. That's 79 inches. I can plug in 79 inches for the value of X in our formula. According to the regression line we might expect him to weigh 218.7 pounds. So we have our line and it may not work for all men in the population, but perhaps it works well for male college basketball players. The question is, was this formula a good fit or just the best we could do given this limited data set? To answer that question we'll be introducing a new concept, the coefficient of determination.

> [!info]- Semantic Content
>
> **CLI Commands:** find (5), make (1)
> **Versions:** 8.83 (3), 218.7 (1)
> **Definitions:** is a  (1), means that (1)
> **Analogies:** imagine (1)
> **Prerequisites:** set up (1)
> **Speakers:** - the (1)

#### [Coefficient of determination (R-squared)](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/coefficient-of-determination-r-squared?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/coefficient-of-determination-r-squared?u=76281980&t=0)** - In the previous video, we used regression to help us see the relationship between player heights and weights. Through the use of a scatter plot, we could see a pattern, and the resulting best-fit regression line provided even more clarity. We could see the strong relationship between the data points and the line. But what happens when you have a huge data set? When the scatter plot is messy and the regression line is not necessarily logical, how can you tell if the regression line is a good fit for your data? Well, for this, we have something called R-squared. It's called the coefficient of determination. R-squared is a number between zero and one. R-squared of one indicates the line is a perfect fit for our data points. R-squared of zero indicates the line is a very poor fit for our data points. So how do we calculate R-squared? Well, the formula for R-squared looks pretty simple. R-squared is equal to SSR divided by SST, where SSR stands for the sum of squares regression and SST stands for the total sum of squares. Don't be fooled, though, calculating SSR and SST will require some work. Let's go to the table with our original data. Notice we also calculated the means of our x and y values. Next, we'll add a column with our expected Ys.
>
> **[1:38](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/coefficient-of-determination-r-squared?u=76281980&t=98)** In other words, using the formula for our regression line from our previous video, Y hat = 8.83x - 479. For each player, we will plug in their height, x. This will give us the associated expected y, which we will call Y hat. I calculated them for you, and here they are. Now that we have our Y hats, we can calculate SSR, the sum of squares regression. For this, we will use this formula to find the individual square regressions. Our first player was expected to be 156.8 pounds. That is our Y hat. The mean y was 199. So the square regression for this player is 1,784.2. We do the same calculation for our four other players. SSR is equal to the sum of squares regression. As you can see, I've calculated the regression squared for all five players in the fourth column. Then I added those values so at the bottom of the fourth column you see the sum of the squares regression. As you see, our SSR is 4,272.8. Now for our total sum of squares, SST. To calculate our individual squares here,
>
> **[3:14](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/coefficient-of-determination-r-squared?u=76281980&t=194)** we use a very similar formula, except instead of using the predicted weight for each player, we'll use the actual weight. Our first player weighed 160 pounds. This is our observed y. The mean y was 199. So the square for this player is 1,521. As you can see, we've done the same calculation for the other four players. SST is equal to the total sum of squares. We now add up those five values and we find our total sum of squares. Our SST is 4,520. We have SSR, we have SST, so now we're ready to calculate R-squared. Remember, our R-squared formula is SSR divided by SST. SSR, the sum of squares regression, is 4,272.8. SST, the total sum of squares, is 4,520. So R-squared is equal to 0.945. That is very close to 1.0, which means our regression line is an excellent fit for our data points, just as we expected. Again, R-squared is 0.945. What exactly does that mean?
>
> **[4:49](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/coefficient-of-determination-r-squared?u=76281980&t=289)** Well, it means that 94.5% of the variation is explained by height. The other 5.5% of the variation can be attributed to error. Now calculating R-squared when you have 1000 data points would be really tough, but with the help of a spreadsheet or a statistical software package, it wouldn't be that tough. And once you have your R-squared, you better understand the relationship between your regression line and your data points.

> [!info]- Semantic Content
>
> **Env Vars:** ssr (9), sst (9)
> **Versions:** 272.8 (2), 0.945 (2), 156.8 (1), 784.2 (1), 1.0 (1)
> **Definitions:** is a  (4), stands for (2), in other words (1), is an  (1), means that (1)
> **CLI Commands:** find (2)
> **Cross-References:** previous video (2)
> **UI Navigation:** go to (1)
> **Speakers:** - in (1)

#### [The correlation coefficient](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/the-correlation-coefficient?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/the-correlation-coefficient?u=76281980&t=0)** - In our previous video, we calculated R squared. For our basketball player, data set R squared was 0.945. And note, the R in R squared is a capital R. In our world of regression though, we also have a lowercase r. This lowercase r is called the correlation coefficient. And there's a relationship between R squared and r, the correlation coefficient, r, the correlation coefficient, is equal to the square root of R squared. And the sign of our correlation coefficient is the same as the slope of our regression line. In the case of our basketball player data set, the regression line had a slope of positive 8.83. So we know that in this case, our correlation coefficient, r, will have a positive sign. Now that we have our sign, we need to take the square root of R squared, 0.945. And just like that, we found our correlation coefficient, r, is positive 0.972.
>
> **[1:14](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/the-correlation-coefficient?u=76281980&t=74)** And what does this mean? Well, let's look at a range of different r's and their associated scatter plots. This is what the scatter plot for r of positive 1 would look like. And here is the scatter plot for an r of negative 1. In both cases, the data is organized in a way where if we connected the dots, we'd get a perfect straight line. The positive and negative sign simply tell us if the line is climbing from left to right or if it's declining. How about an r of negative 0.85? Here we can see that as we move to the right, our dots are heading in a downward direction. Thus the negative sign on our r. We can also see that if we did develop a best fit regression line, the fit of the dots and the line wouldn't be perfect, but we could definitely see a relationship. Alternately, here is an r of positive 0.42. The dots are trending upward from left to right, as we would expect from the positive sign on our r, but any regression line we would draw would miss a majority of the dots by a rather large margin. Thus, we have a relatively low r of 0.42. How about an r of zero? As you can see, no real trend is visible and the dots are sort of just a disorganized mess,
>
> **[2:49](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/the-correlation-coefficient?u=76281980&t=169)** no shape and no slope. So while r, the correlation coefficient, does not provide specific information about the regression line, it does tell us the tightness of fit of our data points and also the upward or downward trend of the data from left to right on our x-axis. And now when you see someone reporting an r, use that as a guide to tell you about the trend of the data and whether there seems to be a strong linear relationship between our two variables.

> [!info]- Semantic Content
>
> **Versions:** 0.945 (2), 0.42 (2), 8.83 (1), 0.972 (1), 0.85 (1)
> **Definitions:** is a  (1), is called (1), is an  (1)
> **Cross-References:** previous video (1)
> **Analogies:** just like (1)
> **Speakers:** - in (1)


### Continuing Your Advanced Statistics Learning Journey

[↑ Back to Table of Contents](#table-of-contents)

#### [Next steps and additional resources](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/next-steps-and-additional-resources?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/statistics-foundations-4-advanced-topics/next-steps-and-additional-resources?u=76281980&t=0)** - Congratulations, you made it. Your adventure through my four-part "[Statistics](../../Skills/Data%20Science/Statistics.md) Foundations" series is complete. Means, medians, standard deviations, probabilities, sampling, confidence intervals and hypothesis tests. And as of today, you're ready to compare two populations. You discover that in addition to Z-distributions there are also T-distributions. You survived ANOVA and regression analysis is now a part of your statistics vocabulary. Whether your field of interest is science, business, politics, or sports you now have the ability to present and defend sound statistical results. And you'll be keenly aware when people try to abuse statistics. So now you're wondering, what's next? Well, by no means should you consider your statistical journey complete. There are many more layers to every area of statistics and the deeper you go the more interesting and complex the conversations. But good statistical skills can take you so many places. Perhaps you can start your journey into analytics or maybe you can begin to build business solutions that are based on data. If any of that sounds interesting, you can follow me here on [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) for more statistics and business courses. Whatever you do, your statistics skills will be an excellent tool in meeting nearly any challenge. Again, congratulations.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Statistics](../../Skills/Data%20Science/Statistics.md) (6), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (1)
> **Env Vars:** anova (1)
> **Speakers:** - congratulations (1)


## Instructor

- [Eddie Davila](../../Instructors/Data%20Science/Eddie%20Davila.md)

## Path Context

### In [Statistics Foundations Professional Certificate by Wolfram Research](../../Paths/Data%20Science/Professional%20Certificates/Statistics%20Foundations%20Professional%20Certificate%20by%20Wolfram%20Research.md)
← [Statistics Foundations 3- Using Data Sets](Statistics%20Foundations%203-%20Using%20Data%20Sets.md) | **4 of 7** | [Excel Statistics Essential Training- 1](Excel%20Statistics%20Essential%20Training-%201.md) →

### In [Build Your Analytical Skills with Statistical Analysis](../../Paths/Data%20Science/Learning%20Paths/Build%20Your%20Analytical%20Skills%20with%20Statistical%20Analysis.md)
← [Statistics Foundations 3- Using Data Sets](Statistics%20Foundations%203-%20Using%20Data%20Sets.md) | **4 of 4**

### In [Moving from Data Analyst to Data Scientist](../../Paths/Data%20Science/Learning%20Paths/Moving%20from%20Data%20Analyst%20to%20Data%20Scientist.md)
← [Statistics Foundations 3- Using Data Sets](Statistics%20Foundations%203-%20Using%20Data%20Sets.md) | **8 of 11** | [Complete Guide to Tableau for Data Scientists](Complete%20Guide%20to%20Tableau%20for%20Data%20Scientists.md) →

## Part of

- [Statistics Foundations Professional Certificate by Wolfram Research](../../Paths/Data%20Science/Professional%20Certificates/Statistics%20Foundations%20Professional%20Certificate%20by%20Wolfram%20Research.md)

## Appears In

- [Statistics Foundations Professional Certificate by Wolfram Research](../../Paths/Data%20Science/Professional%20Certificates/Statistics%20Foundations%20Professional%20Certificate%20by%20Wolfram%20Research.md)
- [Build Your Analytical Skills with Statistical Analysis](../../Paths/Data%20Science/Learning%20Paths/Build%20Your%20Analytical%20Skills%20with%20Statistical%20Analysis.md)
- [Moving from Data Analyst to Data Scientist](../../Paths/Data%20Science/Learning%20Paths/Moving%20from%20Data%20Analyst%20to%20Data%20Scientist.md)

---

[↑ Back to top](#)