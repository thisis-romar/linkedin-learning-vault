---
type: course
cssclasses:
  - lle-course
  - lle-level-beginner
slug: learning-java-17
url: "https://www.linkedin.com/learning/learning-java-17"
duration_minutes: 136
duration: 2h 16m
level: Beginner
updated: 9/14/2023
learners: 25892
skills:
  - Java
exercise_files: true
thumbnail: "https://media.licdn.com/dms/image/v2/D560DAQE8E7oMwSMsOg/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1694720556757?e=2147483647&amp;v=beta&amp;t=j2AhaizeL3wiRqfBHmet8Db9R1n7QM5ZkqtSGAF3sEI"
linkedin_topic: Software Development
learning_paths:
  - '[A Quick Start Guide to Java Programming](../../Paths/Software%20Development/Learning%20Paths/A%20Quick%20Start%20Guide%20to%20Java%20Programming.md)'
prev_courses:
  - '[Programming Foundations- Beyond the Fundamentals](Programming%20Foundations-%20Beyond%20the%20Fundamentals.md)'
next_courses:
  - '[Hands-On Introduction- Java](Hands-On%20Introduction-%20Java.md)'
path_nav: '[{"path":"A Quick Start Guide to Java Programming","position":3,"total":5,"prev":"Programming Foundations- Beyond the Fundamentals","next":"Hands-On Introduction- Java"}]'
path_count: 1
tags:
  - course
  - topic/software-development
  - skill/java
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Software%20Development/Learning%20Java%2017.md)

![Learning Java 17](https://media.licdn.com/dms/image/v2/D560DAQE8E7oMwSMsOg/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1694720556757?e=2147483647&amp;v=beta&amp;t=j2AhaizeL3wiRqfBHmet8Db9R1n7QM5ZkqtSGAF3sEI)

# Learning Java 17

> Java is one of the top five programming languages, and is used for websites, embedded controllers, and Android app development. Interested in learning how to code with Java? Join instructor Kathryn Hodge as she helps you get up and running with this popular language. Kathryn covers all the basics: data types, strings, functions, and loops. She helps you control the flow and logic of your code, and

> [LinkedIn Learning](https://www.linkedin.com/learning/learning-java-17) | 2h 16m | Beginner | 26K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (4 videos)
  - [Learn Java code](#learn-java-code)
  - [What you should know](#what-you-should-know)
  - [Working with the exercise files](#working-with-the-exercise-files)
  - [Coderpad challenges](#coderpad-challenges)
- [**1. Getting Started with Java**](#1-getting-started-with-java) (6 videos)
  - [What is Java?](#what-is-java)
  - [Install the Java Development Kit](#install-the-java-development-kit)
  - [How to build and execute Java programs](#how-to-build-and-execute-java-programs)
  - [Explore the IntelliJ IDEA](#explore-the-intellij-idea)
  - [Write your first Java program](#write-your-first-java-program)
  - [Run your first Java program](#run-your-first-java-program)
- [**2. Building Strong Foundations**](#2-building-strong-foundations) (6 videos)
  - [Primitive data types](#primitive-data-types)
  - [Data types and variables in Java](#data-types-and-variables-in-java)
  - [Strings in Java](#strings-in-java)
  - [Using indexes with strings](#using-indexes-with-strings)
  - [Concatenating strings](#concatenating-strings)
  - [Input and output in Java](#input-and-output-in-java)
- [**3. Control Flow in Java**](#3-control-flow-in-java) (6 videos)
  - [Map program control flow](#map-program-control-flow)
  - [Operators in Java](#operators-in-java)
  - [Decision-making with if in Java](#decision-making-with-if-in-java)
  - [Understanding scope](#understanding-scope)
  - [Understanding while loops](#understanding-while-loops)
  - [Using loops in Java](#using-loops-in-java)
- [**4. Debugging in Java**](#4-debugging-in-java) (2 videos)
  - [Debugging with print statements](#debugging-with-print-statements)
  - [Debugging with an IDE](#debugging-with-an-ide)
- [**5. Functions in Java**](#5-functions-in-java) (7 videos)
  - [What are functions?](#what-are-functions)
  - [Defining functions in Java](#defining-functions-in-java)
  - [Calling functions in Java](#calling-functions-in-java)
  - [Parameters in Java](#parameters-in-java)
  - [Return types in Java](#return-types-in-java)
  - [Using built-in functions in Java](#using-built-in-functions-in-java)
  - [Solution: Employee salary](#solution-employee-salary)
- [**6. Classes in Java**](#6-classes-in-java) (9 videos)
  - [What is a class?](#what-is-a-class)
  - [What is a constructor?](#what-is-a-constructor)
  - [Creating a class in Java](#creating-a-class-in-java)
  - [Creating an instance in Java](#creating-an-instance-in-java)
  - [Instance versus class members](#instance-versus-class-members)
  - [Using instance and class methods in Java](#using-instance-and-class-methods-in-java)
  - [Instance and class variables in Java](#instance-and-class-variables-in-java)
  - [Reviewing classes versus instances](#reviewing-classes-versus-instances)
  - [Solution: Book name](#solution-book-name)
- [**Conclusion**](#conclusion) (1 videos)
  - [Continue your Java learning](#continue-your-java-learning)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Learn Java code](https://www.linkedin.com/learning/learning-java-17/learn-java-code?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/learn-java-code?u=76281980&t=0)** - [Kathryn] Do you want to learn [Java](../../Skills/Software%20Development/Java.md) and become a Java programmer? If so, this is the course for you. We'll walk through programming fundamentals such as loops, functions and classes. And we'll use them to create programs in Java. Along the way, we'll be using real world examples. And you'll be challenged with writing programs that include these new topics. I'm also going to show you how to debug your programs. So when you run into errors, and every developer does, you'll know right where to look to start solving them. Hi, I'm Kathryn. And I'm a software engineer with experience working on Java [Microservices](../../Skills/Software%20Development/Microservices.md) that get millions of requests per day. Let's get started learning Java.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (5), [Microservices](../../Skills/Software%20Development/Microservices.md) (1)
> **Analogies:** such as (1)
> **Speakers:** - [kathryn] (1)

#### [What you should know](https://www.linkedin.com/learning/learning-java-17/what-you-should-know?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/what-you-should-know?u=76281980&t=0)** - [Instructor] To take this course, you do not need to have any prior knowledge of [Java](../../Skills/Software%20Development/Java.md) or programming. But keeping that in mind, you won't learn everything about Java. This course will give you a good introduction and foundation to the Java programming language, that can take you to more advanced Java courses and projects. This is also a great course if you want to refresh your Java fundamentals. You should be aware that there will be a few things you'll download to your computer, but all you need to start is a computer and an excitement to learn Java. In this course, we'll be using Java 17, the latest long term support release from Oracle. This means that Java 17 will be supported for a really long time, up to eight years. Now technically, Java gets a new release every six months, but these are non long term support releases. They are only supported for six months, until the next non long term support release. For this reason, we'll be using Java 17, which will be supported with extended support until September, 2029. Now, if you're still stressing about the Java version you're using and whether it's correct, don't worry. Most of the beginner and foundational features that we'll be covering in this course
>
> **[1:35](https://www.linkedin.com/learning/learning-java-17/what-you-should-know?u=76281980&t=95)** have existed in Java unchanged for a really long time. This means, even if you're using a slightly older or newer version of Java, you should be all right, because we're sticking with the basics. As you continue to grow in your Java skills, the features released in new Java versions will become more relevant. With that out of the way, let's get started.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (15)
> **Versions:** java 17 (3)
> **Definitions:** is a  (1), means that (1)
> **Warnings:** be aware (1)
> **Speakers:** - [instructor] (1)

#### [Working with the exercise files](https://www.linkedin.com/learning/learning-java-17/working-with-the-exercise-files?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/working-with-the-exercise-files?u=76281980&t=0)** - [Instructor] You have access to the same files that I'll be using in this course. Simply follow the link on the main course page to download them. I'm showing them here on my desktop, but you can place them wherever's convenient for you. Inside the exercise files folder, you'll find a folder for each chapter of the course. Inside each chapter. you'll find start and in states containing the individual files that I used at the beginning and ending of each video. These are great for checking your code and following along throughout the course.

> [!info]- Semantic Content
>
> **CLI Commands:** find (2)
> **Exercise Files:** exercise files (1)
> **Speakers:** - [instructor] (1)

#### [Coderpad challenges](https://www.linkedin.com/learning/learning-java-17/coderpad-challenges?u=76281980)


### 1. Getting Started with Java

[↑ Back to Table of Contents](#table-of-contents)

#### [What is Java?](https://www.linkedin.com/learning/learning-java-17/what-is-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/what-is-java?u=76281980&t=0)** - [Instructor] [Java](../../Skills/Software%20Development/Java.md) is a commonly-used programming language and it's often the first language beginners learn. When we say programming language, we do mean that it's an actual language, but we use it to talk to a computer. Just like a regular language, it has a vocabulary and a set of grammatical rules so that we can communicate with a computer to complete certain tasks. With the Java programming language, software engineers can create applications on a computer. Think web applications, mobile applications, desktop applications, embedded systems, and more. We call these applications Java applications or Java programs because they're built with the Java programming language. Chances are, you've downloaded a program that requires the JRE, or the Java Runtime Environment. This is what's needed to execute or run Java programs and it's often what you've installed in the past in order to run Java applications on your computer. You may not have thought of them as Java applications back then, but anytime you were asked to install or update Java in order to run the application, they were indeed Java programs. Now, you might be wondering why is the JRE needed? Why can't any machine just interpret my Java code? Well, there are two processes that happen when we create Java programs.
>
> **[1:33](https://www.linkedin.com/learning/learning-java-17/what-is-java?u=76281980&t=93)** First, we write the code in Java. Then, when we want to test the code, we compile it into Java by code. This is what we mean when we say we build or compile Java programs. It's essentially transforming it into another format so that it can be executed. In the case of Java, we transform it or compile it into Java bytecode. And this can only be run by machines with the JRE, or the Java Runtime Environment, installed. So if the JRE is needed to run Java programs, what's needed to build and compile a Java program? Well, you need to install the JDK, or the Java Development Kit. The JDK is a full-featured [Software Development](../../Topics/Software%20Development.md) kit that includes everything from the JRE as well as compilers, debuggers, and tools to create Java programs. This means we can just install the JDK, or the Java Development Kit, and we get the JRE, or the Java Runtime Environment, automatically.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (25), [Software Development](../../Topics/Software%20Development.md) (1)
> **Env Vars:** jre (6), jdk (3)
> **Prerequisites:** install (3)
> **Definitions:** is a  (2)
> **Analogies:** just like (1)
> **Speakers:** - [instructor] (1)

#### [Install the Java Development Kit](https://www.linkedin.com/learning/learning-java-17/install-the-java-development-kit?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/install-the-java-development-kit?u=76281980&t=0)** - Let's install the [Java](../../Skills/Software%20Development/Java.md) development kit so we can build and run Java applications on our computer. Remember the JDK includes the Java runtime environment. So we'll not only be able to build applications but we'll also be able to run them. SE stands for standard edition. And this is exactly what we want. In this course, we'll be using Java 17.0.2 because it's the latest version of the Java platform at the time of this recording. When you're viewing this course, there may be newer versions available which you're fine to use as well. As we mentioned before, the difference between Java versions matters more as you get deeper into the Java programming language. You'll want to download the JDK for your specific operating system. Since I'm using a Mac, I'll use the Mac option. Let's install it. It's installed. We're able to build and run Java programs on our computer.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (8)
> **Env Vars:** jdk (2)
> **Versions:** java 17 (1), 0.2 (1)
> **Prerequisites:** install (2)
> **Cross-References:** we mentioned (1)
> **Exercise Files:** download the (1)
> **Definitions:** stands for (1)
> **Speakers:** - let (1)

#### [How to build and execute Java programs](https://www.linkedin.com/learning/learning-java-17/how-to-build-and-execute-java-programs?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/how-to-build-and-execute-java-programs?u=76281980&t=0)** - [Instructor] There are a few different ways you can build and execute [Java](../../Skills/Software%20Development/Java.md) programs. One way is with the text editor and the command line. You write your code in the text editor, such as Sublime or Atom, and then you compile and execute your code using the command line. For example, you might use the text editor to write some code that displays, "Hello" in the console. Then, you type in the commands in the command line to build and execute your code. However, as your program gets larger and larger, it can take more time to build and execute your code in this way. It can also get harder to keep track of all the files with the changes you need to rebuild or recompile. It's often faster to use something called an IDE. IDE stands for integrated development environment, and it's a specialized software for building and running programs. The main difference between these is that the IDE is specifically built for building and executing code. Given that, it has lots of useful built in tools that makes the [Software Development](../../Topics/Software%20Development.md) process a lot easier. For example, an IDE has a GUI, or a graphical user interface, meaning, we will don't have to type in commands manually in order to build or run our code. We can just click a button for our code to compile and execute.
>
> **[1:34](https://www.linkedin.com/learning/learning-java-17/how-to-build-and-execute-java-programs?u=76281980&t=94)** It also contains a debugger, which we can use to figure out errors in our program. Similar to how we use Photoshop to edit our photos, we can use a special software and IDE to edit and run our code. It makes writing code a lot easier and faster. There are many different IDEs that you can use to develop applications, but in this course, we'll be using IntelliJ, which is made by a company called JetBrains. This is an IDE that's meant specifically for Java development. IntelliJ has two versions, a paid ultimate version, and a free community version. The community version will work fine for this course. Let's download it. Once you have it downloaded and installed, you'll be to set up your first Java program. Let's install it. I already have it installed, so I won't proceed with this process. And it's installed. We're ready to set up our first Java program.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (4), [Software Development](../../Topics/Software%20Development.md) (1)
> **Env Vars:** ide (6), gui (1)
> **Tools:** command line (3), intellij (2), sublime (1), atom (1)
> **Analogies:** for example (2), such as (1), similar to (1)
> **Prerequisites:** set up (2), install (1)
> **Definitions:** stands for (1), is an  (1)
> **Speakers:** - [instructor] (1)

#### [Explore the IntelliJ IDEA](https://www.linkedin.com/learning/learning-java-17/explore-the-intellij-idea?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/explore-the-intellij-idea?u=76281980&t=0)** - [Instructor] Let's explore the IntelliJ IDE. Every large scale program you create should be its own IntelliJ project. Since we're learning the fundamentals in this course, we'll be using one project for the whole course. Let's click New Project. We'll set up some configurations. One configuration is the [Java](../../Skills/Software%20Development/Java.md) version. What version of Java will we be using to write and run our code? We just downloaded Java 17. So we'll use that option. If Java 17 isn't showing up, make sure you have the JDK for Java 17 downloaded. In fact, you can actually use IntelliJ to directly download specific Java versions. From here, we'll select Next, Next, and now we'll name our project learning Java and we'll create a new folder for it on our desktop. We're ready to create our project. Let's click Finish. All right, IntelliJ is configured. Let's walk through how to use it. On the left we have the navigation pane. This allows us to navigate to different files in our project. For example, the .idea folder holds [Metadata](../../Skills/Web%20Development/Metadata.md)
>
> **[1:35](https://www.linkedin.com/learning/learning-java-17/explore-the-intellij-idea?u=76281980&t=95)** about the IntelliJ project. Now the most important folder here is the SRC folder or the source code folder. This is where the main code for our Java program will live. And it's where we'll spend most of our time. We also have in a external library section. This is where the JDK is linked. At the top right hand corner, there's some buttons that allow us to run and debug our program. We'll talk more about what debugging means later on in the course but this play button is all we'll need in order to compile and run our program. Right now, the button is grayed out and that's because we haven't written any code yet. There's no Java program to run. Let's write some Java code.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (10), [Metadata](../../Skills/Web%20Development/Metadata.md) (1)
> **Tools:** intellij (5)
> **Env Vars:** jdk (2), ide (1), src (1)
> **Versions:** java 17 (3)
> **Prerequisites:** set up (1), make sure you have (1)
> **CLI Commands:** make (1)
> **Exercise Files:** source code (1)
> **Analogies:** for example (1)

#### [Write your first Java program](https://www.linkedin.com/learning/learning-java-17/write-your-first-java-program?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/write-your-first-java-program?u=76281980&t=0)** - [Instructor] We're ready to write our first [Java](../../Skills/Software%20Development/Java.md) program. Let's create a Java file. We'll left click the SRC folder and hover over New. we'll create a new Java class. And we'll name it Hello World. Another option is to select File from the navigation bar, hover over New, and create a new Java class this way. Java is a verbose programming language. So there's some boiler plate code that we add with every program. When we say verbose, we mean there are lots of words we have to write compared to other languages in order to get a simple program to work. For beginners, I think this is a good thing, because it reveals concepts you may not have known and it makes what you're trying to do very straightforward and clear. Everything is written out. Every Java program has to have a class. And in fact, all Java code must be inside of a class. That's why this file is pre-populated with public class and then the name of the class, Hello World. The idea of Hello World is a bit of a tradition in computer science. When you're first learning a new language or framework or technology, all you want to do is make the program output Hello World. And that's exactly what we'll be doing today.
>
> **[1:36](https://www.linkedin.com/learning/learning-java-17/write-your-first-java-program?u=76281980&t=96)** This main pane is called the code editor, and it's where we'll edit our code. If we exit out of the file, we can easily access it again inside the SRC folder. We'll double click it and it reappears. This allows us to access and edit our code pretty easily. Let's add some more Java code in between the curly brackets. Public static void main string args, and more curly braces.
>
> **[2:13](https://www.linkedin.com/learning/learning-java-17/write-your-first-java-program?u=76281980&t=133)** This might look a little overwhelming, but don't worry. All we need to know about this piece of code is that it's a main function. It's the entry point to our program. This means any code between these curly brackets will be executed when we run the program. Everything we've written so far is boiler plate, or stuff we must have for any Java program to run. The thing that will make our program unique is what we add in those curly brackets. With the Hello World program, we want our program to output the text Hello World. We can do that by adding system.out.println, Hello World, it's me, Kathryn. The system.out.println gives us access to the outputting or printing functionality of Java.
>
> **[3:21](https://www.linkedin.com/learning/learning-java-17/write-your-first-java-program?u=76281980&t=201)** In between the parentheses, we write out what we want to output. In this case, it's Hello World, it's me, Kathryn. Now you might be wondering what public means and how it relates to Java, but that's out of the scope for this introductory course. However, we will talk about what void and static mean in later chapters. Before we build and run our program, it's really important to check that the file name and the class name match. The name of the file is Hello World. And this must match the name of the class written in the Java code. Otherwise, we'll get errors. Our Java program is written. Let's build and execute our code.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (13)
> **Definitions:** is a  (3), is called (1)
> **CLI Commands:** make (2)
> **Env Vars:** src (2)
> **Speakers:** - [instructor] (1)

#### [Run your first Java program](https://www.linkedin.com/learning/learning-java-17/run-your-first-java-program?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/run-your-first-java-program?u=76281980&t=0)** - [Instructor] We have a few options for running a [Java](../../Skills/Software%20Development/Java.md) program in IntelliJ. One option is to left-click the class name and select Run HelloWorld.main. HelloWorld is the class and main is the function. By selecting Run HelloWorld.main, the IDE compiles the program and it runs it for us. There are no manual commands to type in. We just click the button and it runs. After running the program, you'll notice a small window at the bottom of the screen. This contains our output. Hello World! It's me, Kathryn. This window is called the console. It's a text display where the executor of the program can see output messages. Now when we ran this program, we had to do two button clicks. We left-clicked the HelloWorld class and then we selected Run HelloWorld.main. What if we could run the program with just one button click? When we initially ran the program, we actually created a run configuration. We can look at this configuration in the top right-hand corner. Let's edit it. The name of this configuration is HelloWorld. It's using Java 17 and the entry point for this program lives
>
> **[1:35](https://www.linkedin.com/learning/learning-java-17/run-your-first-java-program?u=76281980&t=95)** in the HelloWorld class. The entry point is that main function. We don't want to change anything, so let's click Cancel. The Play button in the right-hand corner is now green. It's not grayed out. Let's click it. In the console, we get what we expect, that same HelloWorld message. You just developed and executed your first Java program using an IDE.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (3)
> **Env Vars:** ide (2)
> **Versions:** java 17 (1)
> **Tools:** intellij (1)
> **Definitions:** is called (1)
> **Speakers:** - [instructor] (1)


### 2. Building Strong Foundations

[↑ Back to Table of Contents](#table-of-contents)

#### [Primitive data types](https://www.linkedin.com/learning/learning-java-17/primitive-data-types?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/primitive-data-types?u=76281980&t=0)** - [Instructor] In computer science, data is information that is stored or processed by a computer. While that might seem fairly abstract, there are many data points we use in everyday life. Your name, your age, the number of apples in your pantry, whether the kitchen light is on or off, these can all all be considered pieces of data. We represent pieces of data in code using data types. Similar to other programming languages, [Java](../../Skills/Software%20Development/Java.md) classifies different pieces of data based on their value. It classifies them into data types. For example, there's a data type for letters and symbols, and there's a data type for a whole number. Ultimately, a data type provides a set of possible values. If a piece of data is one of these values, it's classified as that specific type. Java separates its data types into two main categories that then break down further into more distinct data types. One of these two categories is called primitive data types, and this consists of the most basic data types in the Java language. Some primitive data types include Boolean, Int, Double, and Char. The second category is called reference types. And we'll talk about reference types in a later lesson. Diving deeper into these primitive types, the Boolean type represents a true or false value.
>
> **[1:36](https://www.linkedin.com/learning/learning-java-17/primitive-data-types?u=76281980&t=96)** This means the data piece of whether the kitchen light is on or off could be represented with the Boolean data type and code. It might have the value true. It might have the value false. But it can never have both. It must be either true or false. An Int, short for integer, represents a whole number. The number of siblings you have could be represented in code as an Int. You could have zero siblings, three siblings, 10 siblings, any whole number of siblings. A Double represents a decimal number. With a Double, you can represent your GPA, say 3.4. The last primitive type we'll talk about is a Char. This is short for character. A Char represents a single letter or symbol. Some possible values for a Char could be your first or last initial, your favorite letter, or the hashtag symbol. We call these data types primitive types, because they're the basis and foundation for all other data types within the Java programming language. Let's try using primitive types in Java.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (5)
> **Definitions:** is called (2), short for (2), is a  (1)
> **Analogies:** similar to (1), for example (1)
> **Env Vars:** gpa (1)
> **Versions:** 3.4 (1)
> **Speakers:** - [instructor] (1)

#### [Data types and variables in Java](https://www.linkedin.com/learning/learning-java-17/data-types-and-variables-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/data-types-and-variables-in-java?u=76281980&t=0)** - [Instructor] Let's create some data in [Java](../../Skills/Software%20Development/Java.md). In this lesson, we'll be creating a few pieces of data that could represent attributes of a given high school student. Before we get to the code, let's assign a Java data type to each of these pieces of data. The age could be represented with either an int or a double, depending on how exact we want to be. In this case, we'll be using an int to represent the age. Potential values for a student's GPA could be 3.4, 2.75, 4.0. These are all decimal values. So the data type for a student's GPA would be a double. A student's first initial and last initial are each a single character. So both of these would be represented with the data type "char." A student can have either perfect attendance or not have perfect attendance. There's no in between. So has perfect attendance should be a boolean. Let's represent these pieces of data in Java. We'll have the student's age be 15. The GPA will be 3.45. These are pieces of data. We know what they are and what they refer to, but we need to tell Java these things too. We can do this with something called a variable. A variable is a way to label data
>
> **[1:36](https://www.linkedin.com/learning/learning-java-17/data-types-and-variables-in-java?u=76281980&t=96)** and reference it later in your program. So instead of saying 15, we'll give it a label, studentAge, and assign it the value 15. Now, we'll still get an error here, and that's because we need to add the data type. We can add int to the beginning of the line with int and then a semicolon to end the statement. If we remove the 3.45, all our errors are gone. Congratulations, you just created your first variable in Java! A variable has a data type, label and value. In this case, the data type is int. The label is studentAge, and the value is 15. The equal sign is the assignment operator, and it assigns the int variable with the label studentAge the value 15. Let's create another piece of data in Java, the student's GPA. We'll need to create another variable, and we decided before that the data type should be double. So we'll write double, then we'll give the variable a label, studentGPA, and we'll assign it the value 3.45. Second variable done, three more to go. Next, we'll represent a student's first initial with the data type "char."
>
> **[3:14](https://www.linkedin.com/learning/learning-java-17/data-types-and-variables-in-java?u=76281980&t=194)** We'll give it the value K. We'll do the same thing for the last initial, studentLastInitial, and we'll give it the value H. For all of these variables, you can put a different value as long as it can still be represented by that initial data type. For example, you couldn't put a letter or a symbol as the value of studentAge, but you could another whole number, say 17 instead of 15. The last piece of data we want to represent is has perfect attendance. Like the other variables, we'll write the data type, the label, the equal sign and then the value. The data type is boolean. The label will be hasPerfectAttendance, and the value will be "true." Now, you may notice a squiggly line or the graying out of our variables. That's because although we represented each piece of data in Java, we don't use it or referred to it in our program. One way we could reference it or refer to it is to print it out to the console. We'll write system.out.println, and we'll write the name of the variable, studentAge. Since the studentAge variable has the value 15, this program will print out 15 to the console.
>
> **[4:52](https://www.linkedin.com/learning/learning-java-17/data-types-and-variables-in-java?u=76281980&t=292)** Let's try it, and there's 15 in the console. You'll also notice that studentAge is no longer grayed out. We're actually using the variable in our program. Let's do the same for the others, and let's run it, and we get the other values as expected.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (7)
> **Code Identifiers:** studentage (7), studentgpa (1), studentlastinitial (1), hasperfectattendance (1)
> **Versions:** 3.45 (3), 3.4 (1), 2.75 (1), 4.0 (1)
> **Env Vars:** gpa (4)
> **Cross-References:** later in (1)
> **Definitions:** is a  (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Strings in Java](https://www.linkedin.com/learning/learning-java-17/strings-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/strings-in-java?u=76281980&t=0)** - [Instructor] So far, we've learned about a few data types in [Java](../../Skills/Software%20Development/Java.md), Int, Double, Boolean, and Char. These were primitive types and they were great for storing a whole or decimal number, a single letter or symbol, and a true or false value. But what if you want to use some text data in your code, something that requires more than just a single character? In this lesson we'll be looking at the second overarching category of Java data types called reference types. One reference type is called a string. A string is a sequence of ordered characters. Before we could represent a single character with a char. But now we can represent a [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) or a person's name with the string data type. To create a string, we surround a series of characters with quotation marks. This represents a string value. To create a string variable, we just state the string data type, give the variable a label and then use the assignment operator to assign the variable the string value. It's important to note that the order of the characters does matter. So let's say we have a string desserts and then we have different string stressed. Although these two strings have the same letters, they would not be considered as having equal value
>
> **[1:34](https://www.linkedin.com/learning/learning-java-17/strings-in-java?u=76281980&t=94)** because the letters are in different orders. So what makes a string a reference type? Unlike the other data types we've looked at, a string is built out of character. It's not a basic data type. It's created out of organizing char pieces of data in a significant way. The deeper meaning behind reference types is out of the scope of this course. But I highly recommend you check out [Programming Foundations](../../Skills/Software%20Development/Programming%20Foundations.md) [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) to find out more. Now that we know about strings, let's create a string in Java. Using our program from the last lesson, we'll add a student name variable that holds the student's name. In this case we'll have the student's name be Kayla Harley and we'll print it out to the console. Let's run it. And there we see the name. For this variable, I included the students first and last name. This is a design choice. Instead, we could create two separate strings, one holding the first name and another holding the last name. Let's do that. Then we'll print them out separately. Let's run it.
>
> **[3:08](https://www.linkedin.com/learning/learning-java-17/strings-in-java?u=76281980&t=188)** And we get each name separately in the console.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (3), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1), [Programming Foundations](../../Skills/Software%20Development/Programming%20Foundations.md) (1), [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) (1)
> **Definitions:** is a  (2), is called (1)
> **CLI Commands:** find (1)
> **Speakers:** - [instructor] (1)

#### [Using indexes with strings](https://www.linkedin.com/learning/learning-java-17/using-indexes-with-strings?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/using-indexes-with-strings?u=76281980&t=0)** - [Instructor] The student's first name and last name are separated into different strings. Instead of hard coding the initials, we can now calculate them. All we need to do is grab the first letter of the first name and the first letter of the last name to create each initial. Earlier, we talked about how the ordering of the letters within a string matters, and this is one place where that comes into play. For the string, Kayla, we say that K is at index or location zero. A is at index one, Y at index two, L at index three, and A at index four. This means to calculate the first initial of the first name, we'll want to access the character at index zero or the zeroth slot in the string. To do this, we can use a special string operator to access the letters inside first name. To grab the first character, we can use an operation called charAt. CharAt allows us to access a character at a specific location within a string. It takes one input, and that's the index or location of the character we want to access. Going back to the code, we can change the value of student first initial. We can have it be calculated from student first name. We'll use the charAt operation
>
> **[1:34](https://www.linkedin.com/learning/learning-java-17/using-indexes-with-strings?u=76281980&t=94)** to access the zeroth character. That's our input, zero. Let's run it. And we get the same output. K for the student's first initial. Let's review what we just did. We referenced the first name string because that's the variable we want to access the character from. We wrote dot because the operation we want to use, charAt, is a string operation. We get this for free with the string data type. Then we write the name of the operation we want to use, charAt. Finally, we add our input, the index of the character we want to access, zero. The output of this operation is the character at index zero, and that's saved in the student first initial variable. Let's do the same for the last initial. We'll access student last name because that's the string we want to get the character from. We'll use charAt, and access the character at index zero, H. Let's run it again. And we get the same results. We just calculated data from another piece of data, a student's initials from the student's first and last name. We also learned that the concept of a data type
>
> **[3:07](https://www.linkedin.com/learning/learning-java-17/using-indexes-with-strings?u=76281980&t=187)** consists not only of the different values it can store, but also the different operations we can use with it.

> [!info]- Semantic Content
>
> **Code Identifiers:** charat (5)
> **Cross-References:** we talked about (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Concatenating strings](https://www.linkedin.com/learning/learning-java-17/concatenating-strings?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/concatenating-strings?u=76281980&t=0)** - [Instructor] So far, we've printed out a few strings individually but now we're going to print them together on the same line. Using the example from the last lesson, we could print out a student's full name and say the student has a GPA of X, with X being the student's current GPA. In the code, we'll write out system.out.println in as usual. Then, we'll reference the student first name variable. To add on the last name, we'll use the plus sign to combine the value of these two strengths. This is called concatenation and we refer to the plus sign as the concatenation operator. Now, since we're printing these variables one after the other, there will be no space between them when they're displayed to the user. We can add a space by adding a literal string and it'll contain a space. In addition to the name, we'll also want to add on, has a GPA of, and then the student's GPA. We'll tack on the string, has a GPA of, and then concatenate the variable studentGPA. Let's run it. In the console
>
> **[1:32](https://www.linkedin.com/learning/learning-java-17/concatenating-strings?u=76281980&t=92)** there's a statement with the student's name and GPA.

> [!info]- Semantic Content
>
> **Env Vars:** gpa (6)
> **Code Identifiers:** studentgpa (1)
> **Definitions:** is called (1)
> **Speakers:** - [instructor] (1)

#### [Input and output in Java](https://www.linkedin.com/learning/learning-java-17/input-and-output-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/input-and-output-in-java?u=76281980&t=0)** - So far, we've learned how to output information to the user using system.out.println. We've created several variables and printed out their values to the user, both in the same line and on separate lines. In this lesson, we'll look at how we can create a program that allows the user to input information, affecting the program's output. Thinking back to the student program, we might need to update a student's GPA. With some modifications to the code, we can let the user dynamically change the value of a student's GPA. In the previous lesson, we wrote a print statement that tells a given student their GPA. Before updating the GPA, we should ask the user what they want to update it to. That's the print statement I've added here. Next, we need to get access to the user's input. The user should be able to use the console window at the bottom of intelligae, and input what they want the updated value to be. To do this, we can create a scanner with system.n and save the scanner in a variable called input. This is the opposite of system.out. That's what we've been using to print to the console. The scanner has some built in operations that will allow us to retrieve input from the user. This means we'll write input equals new scanner system.n.
>
> **[1:38](https://www.linkedin.com/learning/learning-java-17/input-and-output-in-java?u=76281980&t=98)** This creates a new scanner that will scan system.n for the user's input. Now, we get an error here, because we need to add a data type to the variable. The data type is scanner. There are lots of data types in [Java](../../Skills/Software%20Development/Java.md), but for now you can think of the scanner as a tool that has operations that allow us to get the input. In order to use those operations, we have to create the scanner first. We also need to import Java.util.scanner, in order to use the scanner. You can think of it as a special data type that we need to import in order to use. Similar to how we used the char at operation on strings, we'll use the next double operation on the scanner. We'll want to save this value that the user enters in a variable. Specifically, the student GPA variable. To do this, we'll add student GPA equals... And, this will assign the value that the user inputs to this variable. Since we've already already introduced and defined the variable, we do not need to add a data type. Java recognizes this variable as a double from its initial definition and it can only store double values. Let's create a nice output string,
>
> **[3:13](https://www.linkedin.com/learning/learning-java-17/input-and-output-in-java?u=76281980&t=193)** so the user can see that the student GPA has been updated. We'll use the same print statement as before, and add the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) now. Let's run it. The GPA starts at 3.45 and we'll update it to a 4.0. The student now has a GPA of 4.0. We overwrite the value in the student GPA variable with one provided by the user. Now, you might be thinking wouldn't it be awesome if the program could automatically calculate the GPA given a series of grades? As we go deeper into the fundamentals of Java, we'll be able to create more complicated programs like this. You also might be thinking, does this scale? No, right now it only works for one student. For the way we have the program structured right now, we would have to execute this program and edit some of the source code for each student in the class. It's also important to note that nothing about the GPA update is saved externally. The GPA update works for the program's single execution, but it doesn't save it indefinitely. There are ways to make this program more scalable,
>
> **[4:47](https://www.linkedin.com/learning/learning-java-17/input-and-output-in-java?u=76281980&t=287)** but this chapter is meant to be an introduction to how we can store and reference simple data pieces using the Java programming language. We'll be building more complicated programs in later chapters.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (5), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1)
> **Env Vars:** gpa (13)
> **Versions:** 4.0 (2), 3.45 (1)
> **Analogies:** think of it as (1), similar to (1)
> **CLI Commands:** make (1)
> **Exercise Files:** source code (1)
> **Speakers:** - so (1)


### 3. Control Flow in Java

[↑ Back to Table of Contents](#table-of-contents)

#### [Map program control flow](https://www.linkedin.com/learning/learning-java-17/map-program-control-flow?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/map-program-control-flow?u=76281980&t=0)** - [Instructor] In the last chapter, we looked at how we can represent data in [Java](../../Skills/Software%20Development/Java.md) using data types and variables. In this chapter, we're going to add some [Decision-Making](../../Skills/Data%20Science/Decision-Making.md) logic that allows our programs to have different outcomes. We saw this a little bit in the last lesson where we printed out whatever the user inputted. But this time, we'll create more sophisticated [Control Flow](../../Skills/Software%20Development/Control%20Flow.md) using conditions. A program's control flow is the order in which the program's instructions are executed. All of the programs we've looked at so far execute one statement after the other. We create a variable and then print it. Or we create two variables and print them both. Each line of code was executed sequentially. Using special control flow statements, and conditions, we can manipulate which line of code is executed. A line of code might be never executed. It might be executed once, or it might be executed multiple times. The conditions determine how many times if at all, a given line of code is executed. Let's take a look at the control flow of a virtual fortune teller program. With the fortune teller, the user will pick a number between one and 10. Depending on the number the user picks, the user will receive a certain fortune. This diagram maps out the control flow of this program.
>
> **[1:34](https://www.linkedin.com/learning/learning-java-17/map-program-control-flow?u=76281980&t=94)** It describes how we want the program to work. We start with the fortune teller asking the user to pick a number between one and 10. The circle represents the start, and the parallelogram represents input or output. The diamond represents a condition. Something that's true or false. And that condition determines which print statement is run. If the inputted numb is less than five, meaning the condition is true, the left lower block is run. If the inputted numb is not less than five, meaning it's equal to five or greater than five, the lower right block is run. Only one of the fortune teller print statements will run. Not both or neither. So we already know how to program some of this. We know how to output, pick a number between one and 10. We also know how to get access to the user's input, and save it to a variable. What we do not know is how to write or implement Java code for a decision block. We call these decision blocks or control flow statements because they make a decision. They decide which code statements to run on each execution of the program. In our case, the decision block is asking the question, if. With the condition, inputted numb less than five. Depending on whether the condition is true or false,
>
> **[3:06](https://www.linkedin.com/learning/learning-java-17/map-program-control-flow?u=76281980&t=186)** meaning if inputted numb is less than five or not, a decision is made, and a given code statement will be run. Of course right now, this is just a diagram. It's a representation of how we want our program to work in Java. We can use this diagram as a guide to implement our Java program.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Control Flow](../../Skills/Software%20Development/Control%20Flow.md) (6), [Java](../../Skills/Software%20Development/Java.md) (4), [Decision-Making](../../Skills/Data%20Science/Decision-Making.md) (1)
> **Cross-References:** in the last (2)
> **CLI Commands:** make (1)
> **Speakers:** - [instructor] (1)

#### [Operators in Java](https://www.linkedin.com/learning/learning-java-17/operators-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/operators-in-java?u=76281980&t=0)** - Thinking back to the decision block in our [Control Flow](../../Skills/Software%20Development/Control%20Flow.md), we have three main components. We have a condition, the code that gets run if the condition is true, and the code that gets run if the condition is false. To simplify our condition, we can write it out with the less than sign instead of plain English. This is closer to what it will look like in our code. Ultimately, the value of inputted num or the number that the user inputs will determine which code statement is run, which is exactly what we want. We call the less than sign a relational operator. Its inputs are inputted num and five. The relational operator states a comparison between these two inputs and the result of this comparison will be true or false. Since the inputted num less than five comparison evaluates to a Boolean, we call it a Boolean expression. A Boolean expression can be used as a condition for decision blocks. Less than is just one relational operator. There are many others we could use instead. This is a list of the other relational operators. If we wanted to make our relational operator be less than or equal to, instead of just less than, we can add an equal sign. This would test if inputted num is less than or equal to five.
>
> **[1:32](https://www.linkedin.com/learning/learning-java-17/operators-in-java?u=76281980&t=92)** Similarly, for the greater than sign, we would just add an equal sign to test if the inputted num is greater than or equal to eight. To check for equality, we can use the double equal signs. This would check if inputted num is equal to eight. If it is, the statement would be true, otherwise it would be false. To check for inequality, we use an exclamation point and an equal sign. In this case, the statement would be true as long as inputted num does not equal three. It would be false in the case that inputted num equals three. Ultimately, a condition in a decision block evaluates to true or false depending on some variable. That's what makes it a condition that can be evaluated during the program's execution, and manipulate a program's control flow.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Control Flow](../../Skills/Software%20Development/Control%20Flow.md) (2)
> **CLI Commands:** make (1)
> **Definitions:** is a  (1)
> **Speakers:** - thinking (1)

#### [Decision-making with if in Java](https://www.linkedin.com/learning/learning-java-17/decision-making-with-if-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/decision-making-with-if-in-java?u=76281980&t=0)** - [Instructor] There are two main parts to the fortune-teller program. First, we ask the user to pick a number between one and 10. Then we output the user's fortune depending on which number is inputted. Let's implement it in [Java](../../Skills/Software%20Development/Java.md). In the code, we already have a print statement that asks the user to pick number between one and 10. We also have a scanner that reads in the next integer a user inputs with the next int operation. We save the output in a variable called inputtedNum. Now we have to make a decision in our program. If the inputtedNum is less than five, the program should output the good luck fortune. If the inputtedNum is equal to or greater than five, the program should output the shoe selection fortune. Before we were just using blocks. But there's a specific type of [Control Flow](../../Skills/Software%20Development/Control%20Flow.md) statement that starts with if so we call it an if statement. An if statement is a control flow statement where if the condition is true, it performs some kind of action. For our program, if the inputtedNum is less than five, meaning the condition is true, we execute the code and the if block or in those curly braces. The print statement would only be executed if the condition is true, meaning inputtedNum is less than five.
>
> **[1:34](https://www.linkedin.com/learning/learning-java-17/decision-making-with-if-in-java?u=76281980&t=94)** So what if inputtedNum is not less than five? Well, then the condition evaluates to false. When we mapped out our program in an earlier lesson, we said that if the inputtedNum is not less than five, we want to print out the other fortune. To do this, we can add an else statement to the if statement. The else curly braces encompass the code that will be run if the condition is false. Similar to the if block, the code inside the else block only runs if the condition is false. We don't always have to have an else block associated with the if block, but we do in this case because we want to perform an action if the condition is not true. We want to print out that other fortune. Let's add an if statement to the code. We'll write if inputtedNum is less than five, we'll print out the good luck fortune. Otherwise we'll print out the other fortune.
>
> **[2:49](https://www.linkedin.com/learning/learning-java-17/decision-making-with-if-in-java?u=76281980&t=169)** Only the if block or else block will be run in an execution of the program because the condition cannot be true and false at the same time. The condition can be true or it can be false, but only one fortune will be printed. This means that the code inside the if block doesn't know about the code inside the else block. And the code inside the else block doesn't know about the code inside the if block. This will become more important later on. Let's run our program. We'll pick four, a number less than five and we get the first fortune. Let's run it again. We'll input 10 and we get the second fortune.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Control Flow](../../Skills/Software%20Development/Control%20Flow.md) (2), [Java](../../Skills/Software%20Development/Java.md) (1)
> **Code Identifiers:** inputtednum (8)
> **Definitions:** is a  (1), means that (1)
> **CLI Commands:** make (1)
> **Cross-References:** in the next (1)
> **Analogies:** similar to (1)
> **Speakers:** - [instructor] (1)

#### [Understanding scope](https://www.linkedin.com/learning/learning-java-17/understanding-scope?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/understanding-scope?u=76281980&t=0)** - [Instructor] In the fortune teller program, only the if block or the else block was executed, not both. This has to do with a topic called scope. Scope refers to the region of a program where a piece of code is accessible or in which it can be used. Every time we use curly braces in [Java](../../Skills/Software%20Development/Java.md), we're creating a block in the program. This is why the if block and the else block are separate. They are in different sets of curly braces. Why does this matter? Let's say I created an int variable called favoriteNumber with the value five in the if block. The variable's scope is within the block in which it's created. That's where the variable is accessible and can be used. I can reference it or change its value anywhere inside the if block. However, since it wasn't created in the curly braces of the else block, it cannot be used in the else block because the else block is outside the variable scope. Now let's say we create a string variable called favoriteFood outside the if-else block. It's in the main function and we give it the value pizza. Since favoriteFood is created outside the if-else block in the parent set of parentheses, the variable can be accessed and assigned a new value within both the if block and the else block. The favoriteFood scope or where favoriteFood can be accessed
>
> **[1:38](https://www.linkedin.com/learning/learning-java-17/understanding-scope?u=76281980&t=98)** is anywhere within the curly braces it was created in.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (1)
> **Code Identifiers:** favoritefood (4), favoritenumber (1)
> **Definitions:** refers to (1)
> **Speakers:** - [instructor] (1)

#### [Understanding while loops](https://www.linkedin.com/learning/learning-java-17/understanding-while-loops?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/understanding-while-loops?u=76281980&t=0)** - [Presenter] IF statements aren't the only way we can add decision making to our programs. We also have loops. A loop is similar to an IF statement except it allows code to be repeatedly executed based on a condition instead of just one time. There are several different types of loops in [Java](../../Skills/Software%20Development/Java.md), but the one we'll be focusing on in this course is the while loop. A while loop looks like this. We start at the start and then follow the arrow to check a condition. If the condition evaluates to true, we execute a series of statements and then check the condition again. If condition is false, we exit the loop and continue to the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of the code. On your smartphone, you've probably listened to music. If you find a song you like you put the song on repeat. When a song is on repeat it plays over and over again until you take it off repeat. We can represent this type of functionality in a Java program. Filling in the condition of the while loop, we can say our condition is isCurrentSongOnRepeat. This will be a Boolean variable evaluating to true or false. If the condition is true we can print playing same song again and give an option for the user to take the song off repeat. If the condition is false,
>
> **[1:34](https://www.linkedin.com/learning/learning-java-17/understanding-while-loops?u=76281980&t=94)** we can print out playing next song. Now, if isCurrentSongOnRepeat is never true, then playing same song again will never be printed. If the user never takes the song off repeat, then the condition will always be true and playing same song again will be continuously printed. That's why we call it a while loop. While the condition is true, keep running these given statements. Now that's a while loop. Let's try implementing it.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (2), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **Code Identifiers:** iscurrentsongonrepeat (2)
> **CLI Commands:** find (1)
> **Analogies:** similar to (1)
> **Speakers:** - [presenter] (1)

#### [Using loops in Java](https://www.linkedin.com/learning/learning-java-17/using-loops-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/using-loops-in-java?u=76281980&t=0)** - [Instructor] Let's create a while loop in [Java](../../Skills/Software%20Development/Java.md). In the previous lesson, we diagrammed a while loop to represent a song playing on repeat. If the current song is not on repeat, we exit the loop and play the next song. If the user never takes the song off repeat, the current song will play forever. We only exit the loop if the user takes the song off repeat. Let's jump to the code. The first thing we'll do is create a scanner to set us up for user input. We'll also create a Boolean variable that if the current song is on repeat. We'll start it off at true. We'll also import that scanner class. Now the while loop. While the current song is on repeat, meaning is on repeat is true, we want to run a series of statements. To do this, we'll use the keyword while and then our condition in parentheses. While is on repeat, we'll do what's in the curly brackets. Let's add those statements. We'll start out by printing that the current song is playing. On the next line, we'll ask the user if they want to take the song off repeat. After these print statements,
>
> **[1:35](https://www.linkedin.com/learning/learning-java-17/using-loops-in-java?u=76281980&t=95)** we'll access the user's input with scanner.next. We'll save what the user inputs in a string called input. To check the user's answer, we can use an if statement. If yes equals the user's input, we'll want to take the song off repeat. So we'll set is on repeat equal to false. Equals is a string operation we can use to check if the user's input is a certain value. In this case, we check it with yes. If the condition is true, we set is on repeat to false because the user wants to take the song off repeat. All right, we're almost done. We just need to add a print statement for when the program exits the loop. We'll print out playing next song. Let's run it. Playing current song. We'll keep it on repeat. So we'll say, no. So we play it again. We'll answer no again. It's still on repeat. Let's take it off repeat. We'll answer yes and we move on to the next song.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (1)
> **Definitions:** is a  (2)
> **Speakers:** - [instructor] (1)


### 4. Debugging in Java

[↑ Back to Table of Contents](#table-of-contents)

#### [Debugging with print statements](https://www.linkedin.com/learning/learning-java-17/debugging-with-print-statements?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/debugging-with-print-statements?u=76281980&t=0)** - [Instructor] When writing code, sometimes we can make mistakes and get errors. These errors can cause our code to give the wrong output or crash our program entirely. And you've probably already experienced this a little bit so far. The term debugging involves the process of locating and correcting code errors in your program. We often call these errors bugs because computer scientist pioneer Grace Hopper coined the term bug when she found a moth causing an error in her early computer. In this chapter, we'll look at some strategies for how to debug our programs and fix some common errors. Now, in order to fix our code, we have to understand how our program works. One way to do this is with print statements. For example, we can use a print statement to find out the value of a given variable. We can also use them to follow the [Control Flow](../../Skills/Software%20Development/Control%20Flow.md) of our code. There's a few different categories of errors a given program can have, but we're going to look at syntax errors first. Syntax errors cause your program to fail before it's even executed, because the computer has to understand your code in order to run it. This means if something's misspelled or a certain symbol is missing, the program won't run because your code is not in the correct format. Now, in this lesson, we'll take a look at our multiple choice program
>
> **[1:33](https://www.linkedin.com/learning/learning-java-17/debugging-with-print-statements?u=76281980&t=93)** from the last challenge, with a few errors introduced. Let's find some syntax errors. These can be easier to see with an IDE because an IDE tells you what line has the error. It might not be that specific line you have to change, but it's probably something around it. On line 11, we have this red error, answerThree. We need to change this to choiceThree because answerThree is not a valid variable, it's not something we've defined. So let's change that. We can also see that correctAnswer is grayed out. This means this variable is not used. Here we have correctAnswer, but it's in red. It looks like we missed that r at the end of this [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md),. Let's add it. On line 19, we have another red squiggly. We can add semicolon here and that completes the statement, eliminating that error. Here's another bit of red. We just need another parenthese to close this if statement. Now all the errors are gone and we can run the program. Let's run it. The correct answer is Jupiter, but it says we're incorrect. So even though we can run the program, we still have some bugs. These bugs are different from the syntax errors because they deal with the logic of our program. The correct answer is not considered correct.
>
> **[3:08](https://www.linkedin.com/learning/learning-java-17/debugging-with-print-statements?u=76281980&t=188)** We call these errors logical errors. A logical bug is an error where the program is able to run, but it doesn't act as the user expects. And that's exactly what we're seeing here. Jupiter is the correct answer, but the program doesn't know it's correct. In order to debug this, we often look for parts of the program that aren't working as expected, find its respective code, add some print statements, and fix it. Let's print out what the correct answer is as well as what the user input is. We'll add some print statements here. We'll say user's answer, and then we'll add the correct answer. Let's run it. We'll put in Jupiter. So it says the user's answer is Jupiter and the correct answer is Saturn. Saturn's not the correct answer, so the correctAnswer variable has the wrong value. Let's scroll up to where we set it. We set correctAnswer to be the value of choiceThree. We need to set the correctAnswer to choiceTwo. Let's run it again. We'll put in Jupiter, the user's answer's Jupiter and the correct answer's Jupiter, but we're incorrect.
>
> **[4:43](https://www.linkedin.com/learning/learning-java-17/debugging-with-print-statements?u=76281980&t=283)** Let's scroll down. So up to this point, the program works as expected. The issue must be in this comparison. Here, we convert the input to lower case, but we don't convert the correct answer to lower case. CorrectAnswer has the value Jupiter with a capital J, so we need to change this to a lower j. And we'll do this for the other choices as well. Let's save it and run it again. We'll put in Jupiter, and it's correct. Now, this is a fairly trivial example, but as our programs get more complicated, understanding the values of our variables and the way our program is executing code becomes more and more important.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Control Flow](../../Skills/Software%20Development/Control%20Flow.md) (1), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1)
> **Code Identifiers:** correctanswer (5), answerthree (2), choicethree (2), choicetwo (1)
> **CLI Commands:** find (3), make (1)
> **Env Vars:** ide (2)
> **UI Navigation:** scroll up (1), scroll down (1)
> **Definitions:** is an  (1), is a  (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Debugging with an IDE](https://www.linkedin.com/learning/learning-java-17/debugging-with-an-ide?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/debugging-with-an-ide?u=76281980&t=0)** - [Instructor] Adding print statements for debugging and removing them later on can get a little annoying. There's another way we can debug our programs. At the beginning of the course, we installed an IDE to compile and run our [Java](../../Skills/Software%20Development/Java.md) programs, but there's another benefit to using an IDE. An IDE comes with some built-in debugging tools that we can use to find and solve errors in our programs. We saw one already when our variable name was misspelled. Now it's time to dig a little deeper. Another tool that an IDE gives us is a break point. A break point is an intentional stopping point put into a program for debugging purposes. This allows us to temporarily halt a program in its execution in order to inspect the program's internal state. A program's internal state includes the values of its variables, the result of certain lines of code and weather or not the program reaches a certain line in its execution. Instead of using print statements to reveal the program's internal state, we can pause the program during its execution and inspect its state as it executes. Let's see how this works. Here we have the multiple choice program code, but the value of correct answer is choice three. Let's add a break point then on the line with our if statement.
>
> **[1:36](https://www.linkedin.com/learning/learning-java-17/debugging-with-an-ide?u=76281980&t=96)** We can add a break point on a specific line by clicking the space just after the line number. Now we have a break point on line 26. With this break point, our program will pause its execution just before this line. In order for these break points to work, we'll need to run our program in debug mode. Instead of clicking the play button, we'll click the bug in the right hand corner. Debug hello world. Another option is to left click the file and debug in this way. Let's enter our answer, Jupiter. Our program is paused and it paused just before the if statement was executed. At the bottom of our screen, we get a window and it has various details about our program's internal state. We have each variable, question, choice one, choice two, along with its value. We can also see the line we're paused on or in the main function on line 26. Looking at the value of correct answer, this is one way we could detect our program's bug. Correct answer should have the value Jupiter. Now the variables shown here are the variables in scope. Remember, a variable scope refers
>
> **[3:12](https://www.linkedin.com/learning/learning-java-17/debugging-with-an-ide?u=76281980&t=192)** to where we can access and use the variable in our program. If the variable is created with a certain block, it can only be used within that block and not outside of it. Now that we've inspected the program state, how do we make the program continue its execution? In the debugger window, we have a few buttons that can help us. The play button will resume the program and it will we stop again if it runs into another break point. If we just want to run the next line of code, we can click the step over button. In fact, we can click this button continuously to run each line of code until the program has finished. If we find an error and want to fix it, we can always stop the program with the stop button. We can use the button in the debugger or the button and the top right. There are other buttons here that are useful for debugging but they're out of the scope of this introductory course. Ultimately, the debugger is useful because we can add a break point to inspect a program's internal state, instead of adding a bunch of print statements. Next, you'll get the chance to debug a program all on your own using the tools we've covered in this chapter.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (1)
> **Env Vars:** ide (4)
> **CLI Commands:** find (2), make (1)
> **Definitions:** is a  (1), is an  (1)
> **Speakers:** - [instructor] (1)


### 5. Functions in Java

[↑ Back to Table of Contents](#table-of-contents)

#### [What are functions?](https://www.linkedin.com/learning/learning-java-17/what-are-functions?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/what-are-functions?u=76281980&t=0)** - [Instructor] So far, we've created code that runs sequentially, one line after the other. We've also written code that manipulates a program's [Control Flow](../../Skills/Software%20Development/Control%20Flow.md) with "if" statements and loops. The way we've written code so far has more to do with the way it's executed rather than the way it's designed. In these next two chapters, we'll be focusing more on [Program Design](../../Skills/Data%20Science/Program%20Design.md) and how we can create programs that are readable and easily understood by other software engineers. One way to do this is with functions. In [Software Development](../../Topics/Software%20Development.md), a function is just a series of finite steps that accomplish some task. Let say, we have the task of creating a peanut butter and jelly sandwich. The first step would be to gather the ingredients. The next step, spread peanut butter on one slice and jelly on the other slice. Next, you would put the two slices together to create a sandwich. And finally, you would place them on the plate. Each of these steps is a defined step that we take in order to complete the make PB and J task. We call the combination of these steps, in association with the task, a function. So how do you use a function in code? We use its label or the name we give the task. In this case, the task name is makePBandJSandwich. This means every time we want to make a PB and J,
>
> **[1:35](https://www.linkedin.com/learning/learning-java-17/what-are-functions?u=76281980&t=95)** we just use the name of the function, instead of listing out every single step. We would write the name of the function with open and closed parentheses. This pseudo code makes three peanut butter and jelly sandwiches because it executes the function three times. Without functions, we would have to copy and paste these steps three times, which is unnecessarily wordy. We want our code to be designed as we live and work in everyday life. When I tell someone to make a peanut butter and jelly sandwich, I don't need to tell them all the steps. I just use the name of the task. But at some point long ago, that person learned how to make a peanut butter and jelly sandwich and they associated the steps with accomplishing that task. In programming, we have to write the code that defines the task, as well as all the steps needed to complete the task or make the peanut butter and jelly sandwich. Once it's defined, we can use the task name to execute the function or perform the task as many times as we want. Now, our functions don't have to be a bunch of steps. Let's say we wanted to create a function that prints out it's teatime whenever it's time for tea. The name or label for the function would be announceTeatime. And for the steps, it would wait for the appropriate time and then print out, "It's teatime!" To use the function,
>
> **[3:09](https://www.linkedin.com/learning/learning-java-17/what-are-functions?u=76281980&t=189)** we would just need to use the name, announceTeatime. So why use functions? Functions help developers organize their code in a more meaningful way. Organizing a series of steps under a label helps us keep track of certain tasks we might want our program to accomplish. It also helps us define a single task once so we can use it all throughout the program. For example, once we know how to make a P B and J, we can just use the task name to make one. Now, what if we want to change how we make a peanut butter and jelly sandwich or we want to change how we announce teatime? Instead of having to change a bunch of separate lines in the code, we can go to the function steps and modify the step we want to change. For example, if we wanted to change our announcement to "It's teatime! It's time for some snacks", we would just change the one print statement in the announceTeatime step instead of changing a bunch of lines in separate areas of the code. Functions make it easier to change what our code is doing.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Control Flow](../../Skills/Software%20Development/Control%20Flow.md) (1), [Program Design](../../Skills/Data%20Science/Program%20Design.md) (1), [Software Development](../../Topics/Software%20Development.md) (1)
> **CLI Commands:** make (9)
> **Code Identifiers:** announceteatime (3), makepbandjsandwich (1)
> **Analogies:** for example (2)
> **UI Navigation:** go to (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Defining functions in Java](https://www.linkedin.com/learning/learning-java-17/defining-functions-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/defining-functions-in-java?u=76281980&t=0)** - [Instructor] To use a function in [Java](../../Skills/Software%20Development/Java.md), we have to define it first. For the Make PB&J Sandwich function, we had to define the steps needed to accomplish the given task, make a peanut butter and jelly sandwich. For Announce Teatime, we had to define the steps to announce teatime. It's important to that just because we're defining a function doesn't mean we're using it. Just because I've given you the instructions on how to make a PB&J does not mean you've actually made the sandwich. This means the way we'll write this code will be a little different than the things we've written previously. Let's try implementing our Announce Teatime function in Java. To define this function, we're going outside of the main function for the first time. Everything we've done so far has been about executing code, not defining new functionality that could potentially be used. To define the new series of steps that we want associated with Announce Teatime, we'll go just above the main function and write public static void. Then, we'll label our function Announce Teatime. We won't be covering what the keyword public means in this course, but we will look at static and void later on. The name of our function is Announce Teatime. We'll follow this up with some open-close parentheses
>
> **[1:35](https://www.linkedin.com/learning/learning-java-17/defining-functions-in-java?u=76281980&t=95)** and then some open-close curly brackets. We'll talk about the open and close parentheses in a later lesson, but for now, we're going to put the steps for our function in between the curly brackets. These will be the lines of code that will be executed when our function is used. Thinking back to the steps we laid out before, the first step is to wait for teatime. To keep this as simple as possible, we're going to make our program pause until the user types in a random [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) and presses Enter on their keyboard. There are other ways we could implement this waiting for teatime step, but this is the most straightforward with what we know so far. For this function, once the user types in a random word and presses Enter, we'll announce teatime. Let's tell the user to type in a random word and press Enter. To check if the user has entered a word in the console, we'll need to create a scanner. Then, we can use the next operation as we've done before. We won't need to reference or use the random word that the user enters, so we just write input.next. We don't need to save it in a variable. Finally, let's announce teatime. It's teatime.
>
> **[3:11](https://www.linkedin.com/learning/learning-java-17/defining-functions-in-java?u=76281980&t=191)** Awesome. We just defined our first function. The function name is Announce Teatime and it has five step or five lines of code to execute. With our function defined, we can now use it in our program.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (5), [Java](../../Skills/Software%20Development/Java.md) (2)
> **CLI Commands:** make (4)
> **Speakers:** - [instructor] (1)

#### [Calling functions in Java](https://www.linkedin.com/learning/learning-java-17/calling-functions-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/calling-functions-in-java?u=76281980&t=0)** - [Instructor] Now that we've defined our announceTeaTime function, we can proceed to the next step, using functions in [Java](../../Skills/Software%20Development/Java.md). To use a function, we just call it by name. We often refer to this as calling the function. We're recalling the steps we defined previously and we're executing them. Let's call this function in Java. We defined our function outside of the main function, but we're going to use our function inside the main function. We'll use it by name, announceTeatime. This will call the announceTeatime function, execute its steps, and then continue to execute whatever's left in the main function sequentially. Let's run this in debug mode so we can see what's happening. We'll add a break point to where we call the function and then run it. The program's execution has just started and we're about to call the announceTeatime function. Notice we have no variables in our variables window, which means no variables are in scope. We have a parameter P, which is args, and we'll talk about that later on. Let's hit Step Into. This will step into the implementation of announceTeaTime. We're in steps to an announceTeaTime to the user. Calling a given function by name means executing the steps associated with that function name.
>
> **[1:37](https://www.linkedin.com/learning/learning-java-17/calling-functions-in-java?u=76281980&t=97)** The first step to be executed is the print statement. If we hit Step Over, we'll execute this line of code, and in the console, we see Waiting for tea time. Let's hit Step Over again. We execute the next line. Let's enter a random [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md), treat, and we'll hit Enter. We'll hit Step Over. We'll hit Step Over again. And we'll finally print It's tea time. Now you'll notice we create a local variable called input. This will disappear once we exit the announceTeaTime function. The input scope is only in this function. Let's hit Step Over and it disappears. No more input variable. Let's hit Continue. It works as expected. Let's add some more code to this main func, rephrase. So it works as expected. Let's add some more code to the main function to make sure we understand the [Control Flow](../../Skills/Software%20Development/Control%20Flow.md).
>
> **[2:58](https://www.linkedin.com/learning/learning-java-17/calling-functions-in-java?u=76281980&t=178)** Now let's run the program again, but we'll move our break point. We'll move it to the first line of the announceTeaTime implementation. Let's run it. In the console, we see the print statement, Welcome to your new job. The next step is to announceTeaTime. Let's hit Continue. We'll type in a random word, treaty. So the program announces teatime and then goes back to the main function. We continue to perform these steps. We write code, we review code, we learn stuff and we print that all to the console. Then we call announceTeaTime again so we return to announceTeaTime steps. Let's hit Continue. We'll type in trick. Then we go through the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of the steps. We announce it's teatime and return to the main function. Then we get promoted and that's what's printed to the console. Awesome, we just called our first function. Now you might be thinking this teatime function looks pretty similar to the main function and that's because they're both functions. Whenever we hit the Play button and execute a program, the main function is automatically called. It's automatically used. Every time we've been writing code,
>
> **[4:32](https://www.linkedin.com/learning/learning-java-17/calling-functions-in-java?u=76281980&t=272)** we've been defining the main function that's automatically called at execution.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (2), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (2), [Control Flow](../../Skills/Software%20Development/Control%20Flow.md) (1), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **Code Identifiers:** announceteatime (11)
> **CLI Commands:** make (1)
> **Analogies:** similar to (1)
> **Speakers:** - [instructor] (1)

#### [Parameters in Java](https://www.linkedin.com/learning/learning-java-17/parameters-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/parameters-in-java?u=76281980&t=0)** - [Instructor] The announceTeatime function had no inputs. It was just a series of steps that the program followed every time the function was called. The output was always the same. There was nothing dynamic about it. What if we wanted the output to be different depending on what was inputted into the function? For example, let's say we wanted to calculate the total cost of a meal, including tip and tax. To calculate this, we would first figure out the tip by multiplying the tip rate with the listed price of the meal, then we'd figure out the tax by multiplying the tax rate with the listed price. At the end, we would add the tip, tax and listed price and then output the result. These are finite steps that we can label as calculateTotalMealPrice. Of course, almost every meal you order will have a different listed price, and sometimes you might want to tip at a different rate depending on the service you get. Sales tax rates are also different depending on what state or country you're in. How can we account for this in our function? What value could we give listed meal price, tip rate and tax rate in our function if it changes every time? In this lesson, we're going to create a function with inputs. Adding inputs is going to allow us to insert a specific listed meal price, tip rate
>
> **[1:36](https://www.linkedin.com/learning/learning-java-17/parameters-in-java?u=76281980&t=96)** and tax rate into the function every time we use it. The listed price, tip rate and tax rate inputs will be defined in the function's definition, but the value of these inputs will be assigned when we call the function. Let's try implementing this in [Java](../../Skills/Software%20Development/Java.md). Our function will start off with public static void, and it'll have the name TotalMealPrice. Using our formula from before, we'll calculate the tip by multiplying the tip rate with the listed price,
>
> **[2:18](https://www.linkedin.com/learning/learning-java-17/parameters-in-java?u=76281980&t=138)** then we'll calculate the tax by multiplying the tax rate with the listed price. Finally, we'll calculate the result. We'll add together listed price, tip and tax. We'll also output it to the console. Your total meal price is the result. Now, you might notice that the listed price, tip rate and tax rate are red, and that's because we have not defined these as inputs to our function. To define an input, we add code between the parentheses. The first input will be listed price. It'll have the data type "double" since it could be a decimal number. So we just defined our first input, and now listed price is no longer red. Let's do this for tip rate and tax rate. These will also be doubles. Thinking back to our discussion of scope, these inputs are only accessible within the function's implementation. We'll give these inputs a value later on, but since they're created here as a part of the function's definition, they can only be used within the function. Now that our inputs are defined, let's use the function. So if we try calling this function
>
> **[3:53](https://www.linkedin.com/learning/learning-java-17/parameters-in-java?u=76281980&t=233)** like announceTeatime, it won't work. Unlike announceTeatime, we define inputs to this function, and we have to give a value for each of those inputs. The first input is listed price. We can give this the value 15 by adding 15 within the parentheses, but we still have an error. That's because we need to add a value for each input, not just the first. We can add a .2 tip rate and a .08 tax rate. Each input now has a value for this function call. So the error goes away. It's important to remember that order does matter here. So the first input defined in the function will get the first value in the parentheses, same for the second and for the third. Let's run this code and see what happens, and we get an output. Your total meal cost is 19.2. Let's try changing the values of these inputs and see what happens. Instead of 15, we'll say the listed price is 25. We'll only want to tip 18% or .18, and we'll keep the same tax rate. Let's run it again. The total meal price is now 31.5. Changing the inputs to our calculateTotalMealPrice
>
> **[5:31](https://www.linkedin.com/learning/learning-java-17/parameters-in-java?u=76281980&t=331)** function affects the output. This is the first time we've used a function with different input values. The function's definition had a set of defined steps, calculating the tip tax and result and then finally displaying them to the console. The function also had a defined list of parameters, listed price, tip rate and tax rate. We called the function with different arguments or different values each time. This resulted in different outputs to the console.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (1)
> **Code Identifiers:** announceteatime (3), calculatetotalmealprice (2)
> **Versions:** 19.2 (1), 31.5 (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Return types in Java](https://www.linkedin.com/learning/learning-java-17/return-types-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/return-types-in-java?u=76281980&t=0)** - [Instructor] So far, the only way we've outputted data is System.out.println. And this outputs data to the user. We've gathered input from the user in the past with the scanner. And in the last lesson, we learned how to input data into functions using parameters. Now, we're going to learn how to output data from functions. Imagine you go to a restaurant with four of your friends and you all order the same meal. The listed meal price for the five of you comes out to be $100. You want to tip 20%, or 0.2, as a group, and the sales tax is 0.08. With the function we created in the last video, we could calculate the total meal cost. This would come out to 128, and that would get printed to the console. Now, what if I wanted to split the bill among me and my friends? The total meal cost is 128, but I want to know what each person owes on the bill. There are a few ways we could approach this. We could add another parameter to our function that represents the number of people at the meal. Then, we could divide the final total by that number. However, if we do that, then the function name doesn't make sense, because the printed out statement should represent the total meal cost, not my portion. What I really want to do is somehow get access
>
> **[1:39](https://www.linkedin.com/learning/learning-java-17/return-types-in-java?u=76281980&t=99)** to the data outputted by the calculateTotalMealCost function and then manipulate it some more. For my example, I want to divide it by five, my four friends plus myself. We can do this with something called return types. For the functions we've created, we've always prefixed them with public static void. Void is actually the return type. Every function in [Java](../../Skills/Software%20Development/Java.md) returns some value, or nothing. And every function we've created so far has returned void, meaning nothing. For our calculateTotalMealCost function, we'll want to return the value of the result variable, rather than just printing it out. The result variable is a double, so we'll change void to double to make double our return type. With a double return type, we have to make our function return a double value. We can do this using the return keyword. We'll write return, and then the value we want the function to return. In this case, it's the value stored in the result variable. Awesome, now our function returns the result. We can access and save the result in the main function. How do we save the result? Just like we save any value in Java. We create a variable.
>
> **[3:13](https://www.linkedin.com/learning/learning-java-17/return-types-in-java?u=76281980&t=193)** First, we'll call the function, calculateTotalMealPrice, and we'll give it the of values 100, for the listed meal price, 0.2 for the tip rate, and 0.08 for the tax rate. Then, we'll save the output in a variable called groupTotalMealCost. It'll be a double because that's what the function returns, a double. Let's run it. We'll run it in debug mode so we can walk through the code and see what's happening. I'll add a break point on line 13. And we'll run it. Here we are, so the execution stopped right before the function call. CalculateTotalMealPrice will be called and the result will be saved in groupTotalMealCost, the variable. Let's step into it. We're inside the function. Listed price has the value 100, tip rate has the value 0.2, and the tax rate is 0.08. These are the values we gave in the functions call. Back in the main function. Let's step over, step over, step over. The result is 128. That's what we'll see printed in the console.
>
> **[4:49](https://www.linkedin.com/learning/learning-java-17/return-types-in-java?u=76281980&t=289)** And there it is, 128. Returning a value allows us to take the value of a variable within a function and allow it to be accessed at a different scope of our program. Before, variables and values created within a function could only be accessed within that function. With return types, we can calculate a value and make it accessible to a different part of our program. Now, the ultimate goal was to figure out how much each person in the group owes if the meal is split. There are five people in the group, so we can divide groupTotalMealCost by five and then we'll save it in a variable called individualTotalMealCost. Then, we'll print it to the user. Let's run it. Looks like we need to add that TotalMealCost in and we'll run it again. Awesome, we just made our function a little more sophisticated by adding a return type. In this case, our return type happened to be a double, but it could be a boolean, int, char, string, or any other data type.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (2)
> **Code Identifiers:** grouptotalmealcost (3), calculatetotalmealcost (2), calculatetotalmealprice (1), individualtotalmealcost (1)
> **Versions:** 0.2 (3), 0.08 (3)
> **CLI Commands:** make (4)
> **Cross-References:** in the last (2)
> **Analogies:** imagine (1), just like (1)
> **UI Navigation:** go to (1)
> **Definitions:** is a  (1)

#### [Using built-in functions in Java](https://www.linkedin.com/learning/learning-java-17/using-built-in-functions-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/using-built-in-functions-in-java?u=76281980&t=0)** - [Instructor] In this chapter, we've been creating our functions from scratch. We've defined various functions, added parameters, added return types, and then called them in the main function. We refer to these functions as user-defined functions because we, as the users of [Java](../../Skills/Software%20Development/Java.md) and software engineers are creating them. We're defining the finite steps, naming the function appropriately and then calling it in our code. There are many functions that are commonly used, and as a courtesy, the creators of Java have defined some of them for us. We just have to call the function by name, we don't have to define it. One function that we've been using a lot that's built into Java is println. We never defined println, but we can call it because it's a built-in function in Java. Back at the beginning of this course, we talked about operations on data types. Operations we can run on Strings on ends, and many of these operations are really functions. The charAt operation that we've run on Strings is really a String function. The value we add between the parentheses is the index for the character we want to access. The way we call built-in functions might seem a little different than our user-defined functions,
>
> **[1:33](https://www.linkedin.com/learning/learning-java-17/using-built-in-functions-in-java?u=76281980&t=93)** and that's because it is. We're often using the dot operator to get access to these built-in functions. For system.out.println, we have to access out from system and then println from out. For charAt, we have to have a String that's already created in order to access it. We'll talk more about the dot operator in the next chapter, but the main takeaway here is that sometimes we'll define our own custom functions and sometimes we'll use built-in functions. So how do you find out about all these built-in functions? Let's say you want to create a custom function for exponentiation, something that will take a given number to the second power or the fifth power. This is a common task and there might be something in Java that already does this. So you'll [Google](../../Glossary/Service/Google.md) around and try to find some examples of a built-in function that already does exponentiation, or an example of a user-defined function. Let's try doing that now. All right, here's one. There's no operator, but there's a method. Math.pow. We access pow from the math class. Let's see if we can find something more official like the Java documentation. Here we have the math class. If we scroll down or rather search for exponentiation,
>
> **[3:10](https://www.linkedin.com/learning/learning-java-17/using-built-in-functions-in-java?u=76281980&t=190)** here's something that might help us. And there's the pow operation. It returns the value of the first argument or the first input raised to the power of the second argument or the second input. A to the power of B, where A and B are inputs. With this function, we take the base to the power of the exponent, hence the name P-O-W or pow. The way we'll access it is through math using the dot operator since it's in the math class. Let's try writing this in our program. We'll write math. and a whole bunch of stuff pops up. These are all the built-in functions that live in the math class, a class that's already in Java. we'll want to use pow, which takes in a double A and a double B and it returns a double. This is another benefit to using an IDE. You get so much information about what's built into Java. Let's use it. We'll have two as our base or the value of A in this formula, in this function, and we'll have B be five. So we're taking two to the power of five. We'll save it in a variable called result, and then we'll print it to the console. Let's run it.
>
> **[4:47](https://www.linkedin.com/learning/learning-java-17/using-built-in-functions-in-java?u=76281980&t=287)** We get 32. That's two to the power of five. Now these functions that we saw with math. are actually part of the standard library, the Java standard library. It contains some different built-in functions that we can access. So what's the benefit of using built-in functions? Well, you don't have to write the implementation of the function yourself, it's already defined and you can just call it. All you have to know is what the function takes as input and what the expected output is. Usually, if there's a built-in function for the thing you want to accomplish, you should use it instead of creating your own custom function. Built-in function have been tested a lot by the creators of the programming language, so they're basically guaranteed to do what they're described to do.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (9), [Google](../../Glossary/Service/Google.md) (1)
> **CLI Commands:** find (3)
> **Code Identifiers:** charat (2)
> **Cross-References:** we talked about (1), in the next (1)
> **Env Vars:** ide (1)
> **UI Navigation:** scroll down (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Solution: Employee salary](https://www.linkedin.com/learning/learning-java-17/solution-employee-salary?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/solution-employee-salary?u=76281980&t=0)** - [Lecturer] Let's create a function in [Java](../../Skills/Software%20Development/Java.md) that calculates an employee's salary. Your function may look different than mine, and that's okay. There are many solutions to this challenge. To start off, we'll calculate the weekly paycheck. (mouse clicking) (keyboard typing) We can do that by multiplying the amount made per hour and the number of hours worked per week. (keyboard typing) There are 52 weeks in a year so to calculate the yearly salary, we multiply this by 52.
>
> **[0:39](https://www.linkedin.com/learning/learning-java-17/solution-employee-salary?u=76281980&t=39)** (keyboard typing) We'll also add error checking here to make sure hours per week and amount per hour are above zero. (keyboard typing)
>
> **[1:04](https://www.linkedin.com/learning/learning-java-17/solution-employee-salary?u=76281980&t=64)** If they're not above zero, we'll return zero. You can't make a negative salary. To simplify this we can combine our checks with the OR operator. (keyboard typing) The OR operator, or the two parallel lines allow us to combine these Boolean conditions. If hours per week is less than zero or amount per hour is less than zero, we will return zero. Let's run it. The code works as expected. With this challenge, we implemented a function in Java with math and Boolean operators.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (2)
> **Non-Speech:** (keyboard typing) (5), (mouse clicking) (1)
> **CLI Commands:** make (2)
> **Speakers:** - [lecturer] (1)


### 6. Classes in Java

[↑ Back to Table of Contents](#table-of-contents)

#### [What is a class?](https://www.linkedin.com/learning/learning-java-17/what-is-a-class?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/what-is-a-class?u=76281980&t=0)** - [Instructor] In this chapter we'll keep discussing [Program Design](../../Skills/Data%20Science/Program%20Design.md), and how we can make our programs readable to other software engineers. As you enter the workforce there are often several engineers working on the same program, so it's essential to write code that's easy to read and understand. A lot of times I forget about the code I've written six months ago, and if it's written in a way that's hard to understand I have to take a significant amount of time to understand it before I can add functionality to it. We want to prevent that. One way to make our programs easier to read is by using classes. We've seen classes a little bit before because all of our code has been contained in the Hello World class, but now we're going to dive a little deeper. Many of the things we see, hear, or experience in everyday life can be represented in code. We've represented the on repeat functionality of a music player, the final total that's on a restaurant receipt, and more. How well something is represented is up to us, and what we decide to code. Although we've used functions to represent these so far most of the time we'll want to use classes to represent these things. A class acts as a blueprint for something we want to represent in code. It's a user-defined blueprint with a set of attributes and behaviors. Let's say we wanted to create a class or a blueprint for a triangle.
>
> **[1:35](https://www.linkedin.com/learning/learning-java-17/what-is-a-class?u=76281980&t=95)** When we think of a triangle it has a base, height, and three sides with various lengths. These are attributes or properties of a triangle, so we can define them as that for our class. Each of these attributes will have a data type, and they'll act as variables in our blueprint. Every triangle we create will have a base, height, and three side lengths. That's what makes a triangle a triangle. The value of every triangle will likely not be the same. Some might have a greater base or a smaller height, but every triangle will have these attributes or properties. These attributes are really variables that will store a particular value for a given triangle. A class can also have behavior. The behaviors are defined as functions that are related to the class. In the debugging chapter we debugged some code that calculated the area of a triangle. We can turn that into a function called findArea, and add that as a behavior to the Triangle class. The functionality would be the same, but it's nice to make it a function so we can reuse it as well as organize it by putting it inside of our Triangle class. We often refer to these behaviors as methods. We could say findArea is a method of the Triangle class. Another behavior we could add is a calculation function.
>
> **[3:13](https://www.linkedin.com/learning/learning-java-17/what-is-a-class?u=76281980&t=193)** It would determine whether the triangle is equilateral, isosceles, or scalene. If you're familiar with geometry an equilateral triangle has equal side lengths, an isosceles triangle has two side lengths that are equal, and a scalene triangle has all unique side lengths. Using some if statements and some comparisons we could implement a function called calculateTriangleType, and it would return the type of triangle. Now, one could argue that the fact that the triangle is equilateral, isosceles, or scalene is more of an attribute or a property rather than something to be calculated, but this is just one programmatic design. There are a bunch of different ways you could represent a triangle in code. It just depends on what functionality you want, and what data you want to store.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Program Design](../../Skills/Data%20Science/Program%20Design.md) (1)
> **CLI Commands:** make (3)
> **Code Identifiers:** findarea (2), calculatetriangletype (1)
> **Definitions:** is a  (2), defined as (1)
> **Speakers:** - [instructor] (1)

#### [What is a constructor?](https://www.linkedin.com/learning/learning-java-17/what-is-a-constructor?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/what-is-a-constructor?u=76281980&t=0)** - [Instructor] In order to use a function, it has to be defined first. The same is true with classes. We have to define a blueprint or a class in order to use it. In the last lesson, we defined the Triangle class but we didn't create any triangles yet. We defined the attributes and behavior in a blueprint. In this lesson, we're going to learn how to create individual Triangle instances in our program. An instance is an object created from the class blueprint. Just like we make buildings from blueprints in real life, we use a class blueprint to create objects or instances in code. Thinking back to our Triangle class, a triangle has a base, height and three side lengths. Another instance of a Triangle could have base, 3, height, 2.598 and side lengths, three, three and three. From our single Triangle class, we can create as many instances as we want. Each instance will have its own base, height and side length attribute values. So how do we create these instances? Well, we use a special method or behavior called a constructor. Every class has a constructor and it's how we construct and initialize each triangle instance.
>
> **[1:34](https://www.linkedin.com/learning/learning-java-17/what-is-a-constructor?u=76281980&t=94)** It's how we can create Triangle A with a specific base, height and side length values. Then we can construct Triangle B with different attribute values. We just have to call the special function inside the Triangle class. So what does a constructor look like? Since it's a function, it has a name and that name is always the same name as the class. In this case, that's Triangle. We have open, close parentheses for the inputs to the function and then brackets for the implementation. Right now, they're empty. In the implementation, we won't be using the return keyword either because no matter what we do in the constructor, it will always return an instance of the class, in this case, Triangle. We could set these to an default value but ideally, this constructor would be dynamic and on the fly decide what values to give these attributes.
>
> **[2:44](https://www.linkedin.com/learning/learning-java-17/what-is-a-constructor?u=76281980&t=164)** To do this, we can add parameters representing each Triangle attribute to the function. Just like our parameters in other functions, each parameter does not have to have the same name as the attribute their data represents but that's often the case. This might look a little intimidating but stick with me. This was tough for me too when I first got started with [Java](../../Skills/Software%20Development/Java.md). With parameters, we have access to the appropriate values we want to assign each attribute. To access the attribute variable for the object we're constructing, we use the this keyword and the dot operator. The this keyword helps our program make a distinction between the attribute variable and the parameter variable. We use the keyword this because we're talking about an attribute of the Triangle we're constructing, rather than the parameter variable. When we use the dot operator on the keyword this, we can access the to-be-created instance's attribute variables. This allows us to access the instance's base, height and side lengths so we can initialize them or give them a value. With the code below, we use the corresponding parameters to give values to the attributes of the new Triangle instance. In the constructor, we set the Triangle's base attribute
>
> **[4:17](https://www.linkedin.com/learning/learning-java-17/what-is-a-constructor?u=76281980&t=257)** to be the value given in the base parameter. We initialize the new Triangle's height attribute with the value in the height parameter. We do this for each attribute of the Triangle we're creating. And that's our constructor function defined. How do we use it? Just like any other function, we call it with a set of inputs and it will return a Triangle. The only difference is that because we're creating a new Triangle instance, we have to use the new keyword. In this example, we create two Triangles. One Triangle is triangleA and the other is triangleB. We use the new keyword and call the constructor with the appropriate attribute values we want. Each call returns a triangle that is now stored in the respective Triangle variable. The triangleA instance will have a base with the value 15, height with the value 8, side length 1, 15, 8 and then side length 3 with value 17. The triangleB instance will have a base with the value 3, a height, 2.598 and all side lengths with the value three. Now, you might be thinking Triangle is now a data type? And yes, it is. When we create a class, we're essentially creating a new way to store a group of data.
>
> **[5:51](https://www.linkedin.com/learning/learning-java-17/what-is-a-constructor?u=76281980&t=351)** Think about all those double values we're storing. Our class is a particular way we've decided to store and organize data about a triangle. This means when we create a triangle or store it in a variable, or perhaps even use it as a parameter, we must remember to use Triangle as our data type.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (1)
> **Code Identifiers:** trianglea (2), triangleb (2)
> **Analogies:** just like (3)
> **CLI Commands:** make (2)
> **Versions:** 2.598 (2)
> **Definitions:** is an  (1), is a  (1)
> **Cross-References:** in the last (1)
> **Best Practices:** remember to (1)

#### [Creating a class in Java](https://www.linkedin.com/learning/learning-java-17/creating-a-class-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/creating-a-class-in-java?u=76281980&t=0)** - [Instructor] With an understanding of classes, instances in the constructor, we can begin to write [Java](../../Skills/Software%20Development/Java.md) code that represents a triangle. First, we need to write code that defines our triangle blueprint and we can do that with a triangle class. In Java we can create a new class file. Alt control click the SRC folder and create a new Java class. We'll name it Triangle. We could have also created that class by going File, New, and Java Class using the navigation bar. Inside the curly braces is where we'll add our attributes and behaviors. In earlier lessons we said a triangle has a base, height, and three different side lengths. We can add these as attributes with double base, double height, and then each side length. These are the attributes of our triangle class. We have five attribute variables but they don't have a value yet. These attribute variables are also called instance variables because they're variables that each instance will have an individual value for. We could assign a default value to these but usually we'll use a constructor to initialize to them. With a constructor we can create a triangle instance with a specific base, height, and side lengths.
>
> **[1:34](https://www.linkedin.com/learning/learning-java-17/creating-a-class-in-java?u=76281980&t=94)** To create a constructor we'll write public, triangle, and then add the parameters. These will allow us to input data to the class and assign each attribute value. We'll access this triangles base and assign it the value base that we input into the function. We'll access the height and do the same thing for that attribute as well, taking the inputted value from the parameter and assigning it to the value of the attribute. The attribute for the triangle we're creating. You may notice that as we use each attribute it becomes highlighted because it's now in use by the program. It's not just some attribute or variable that's never used. This is a feature of our IDE. Now, if we think of the code in relation to scope the attributes are accessible throughout the triangle class but the constructor's parameters are only accessible inside the constructor. Since the attribute and the constructor parameter have the same name we use the dot operator on this instance, the instance we're creating, to keep them separate. So with this code, we have a constructor that takes in unique values using parameters and then assigns those values to their corresponding attribute. The constructor is just one behavior our class has
>
> **[3:09](https://www.linkedin.com/learning/learning-java-17/creating-a-class-in-java?u=76281980&t=189)** but we can add as many behaviors as we want. In an earlier lesson we talked about adding a function that finds the area of a triangle to this class. Let's do that. The function we'll be creating will return a double and we'll call it, findArea. We do need a return type double because findArea is not the constructor, it's just a regular behavior of the class. We'll also take in no inputs. Instead we'll use the this keyword to get access to the appropriate attribute values. That's the base and height. Our formula for finding the area of a triangle is base times height divided by two. So we'll return this dot base times this dot height, divided by two. We can access this dot base and this dot height here because the base and height attribute variables are created within the triangle class. We also have parentheses so the multiplication is evaluated before the division, similar to the calculator rules. With this last behavior, our class is defined.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (4)
> **Code Identifiers:** findarea (2)
> **Env Vars:** src (1), ide (1)
> **Cross-References:** we talked about (1)
> **Definitions:** is a  (1)
> **Analogies:** similar to (1)
> **Speakers:** - [instructor] (1)

#### [Creating an instance in Java](https://www.linkedin.com/learning/learning-java-17/creating-an-instance-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/creating-an-instance-in-java?u=76281980&t=0)** - [Instructor] Let's create some triangle instances in our [Java](../../Skills/Software%20Development/Java.md) code. Continuing our program from the last lesson, we'll create a main class with a Main method. We could add a method to the triangle class and run that file instead, but I find the separation of the blueprint and the code we're actually running makes it easier to understand at first. To create a triangle, we'll create a triangle variable. We'll call it triangleA. We'll give it a value using the triangle constructor, new Triangle, and will feed in some attribute values. The base will be 15, the height 8, 15, 8, and 17 for the sideLengths, and we'll hit enter here to separate it up. Then we'll create a triangleB. It'll have the data type Triangle, named triangleB. We'll reuse that constructor, but with different attribute values. So 3, 2.598, and then 3, 3, and 3.
>
> **[1:13](https://www.linkedin.com/learning/learning-java-17/creating-an-instance-in-java?u=76281980&t=73)** So we have two triangle instances. Let's add a breakpoint and walk through the program so we can see what's going on behind the scenes. We'll add a breakpoint on line four just before we create triangleA. Let's run it in Debug mode. All right, so we're about to create our triangle instance. We're passing in 15 for the base, 8 for the height and the sideLengths. Let's Step Into the triangle call, the call to the triangle constructor. Now we're in the constructor itself where we'll be creating the triangle instance that will be stored in triangleA. Our parameters have the values that we passed in for the input. The base is 15, the height is 8, sideLengthOne is 15, 8, and 17. In the following lines of code, we'll assign these values to the attributes of the triangle that's currently being created. All of our attributes for this new triangle have defaulted to zero. That's what we see up here with the magic of the IDE. In the constructor, we'll initialize each attribute for this triangle we're creating. So we'll hit Step Over, Step Over. Base now has the value 15, and we see that up here with the attribute.
>
> **[2:48](https://www.linkedin.com/learning/learning-java-17/creating-an-instance-in-java?u=76281980&t=168)** We'll do same with the height, sideLengthOne, Two and Three. Each attribute is getting assigned the value we passed into the constructor. In the variables window at the bottom, if we open the this pane, this is the triangle that we're constructing. As we initialize it, the values within this triangle object are initialized. Let's hit Step Over, and we'll return to the main class. Now it's time to initialize triangleB. Let's Step Into this triangle call. Using the constructor again, we're creating yet another triangle instance. This triangle instance, like the other, has its default attribute values set to zero. They are not connected to the attribute values of triangleA because different triangles can have different values for their base, height, and side lengths. Each instance created from the constructor is independent of each other. The attribute values of one triangle do not affect the other. Let's initialize this triangle, the triangle that will be stored in triangleB. Base will get the value 3 starting at zero, zero here as well. We'll hit Step Over, and we're starting to initialize the triangle. Let's initialize each attribute.
>
> **[4:24](https://www.linkedin.com/learning/learning-java-17/creating-an-instance-in-java?u=76281980&t=264)** We initialize the height, the sideLengthOne, Two, and then Three. At the end of this constructor's execution, all of the attributes for this triangle have been initialized, and now this newly created triangle instance is stored in triangleB. We've created two triangle instances using the constructor from our triangle class. Our program not only knows how to represent triangles but it's built to triangle objects.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (1)
> **Code Identifiers:** triangleb (5), trianglea (4), sidelengthone (3), sidelengths (2)
> **CLI Commands:** find (1)
> **Env Vars:** ide (1)
> **Versions:** 2.598 (1)
> **UI Navigation:** open the (1)
> **Speakers:** - [instructor] (1)

#### [Instance versus class members](https://www.linkedin.com/learning/learning-java-17/instance-versus-class-members?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/instance-versus-class-members?u=76281980&t=0)** - [Instructor] Let's calculate the area of each triangle using the findArea method. We'll store the area of triangleA in a variable. It'll be a double, because that's what the findArea function returns. To access the findArea function, we'll use the dot operation on the triangleA instance. We'll write, triangleA findArea. Now you might be thinking, why didn't we write triangle findArea? Isn't that what we did when we used pow from the Math class with Math.pow? And yes, this is a where a lot of people get confused. The reason we did triangleA.findArea instead of triangle.findArea is because in order to find the area of a given triangle you have to have a triangle instance. You can't calculate the area of a triangle that doesn't exist. The implementation of findArea relies on the attribute values of a given triangle. The base might be eight or 10 or 15, we don't know until the triangles actually create it. Because we have to have a triangle instance already created to use the findArea method, we can say findArea is an instance method. For Math.pow, we did not need to create an instance of Math
>
> **[1:37](https://www.linkedin.com/learning/learning-java-17/instance-versus-class-members?u=76281980&t=97)** in order to use the pow function. We just accessed the class and used the function we wanted. That's because pow is not an instance method, it's a class method because you do not need to create an instance of the Math class in order to use the function. Because of this instance methods are often referred to as non-static methods, since you have to create an instance in order to use them. You do not need an instance created to use a class method or often called a static method. You can just reference the class. We've actually already used instance methods earlier in this course. We used charAt with a string. This retrieved a character at a certain index in the string. In order to use this function, a string already needed to be created. Otherwise, what character would we retrieve? In our code from earlier, we wrote, studentFirstName.charAt(0) and studentLastName.charAt(0). Both student first name and student last name evaluated to string values. For each of these we used the dot operator on an instance of a String in order to get access to the charAt method. Because we used the dot operator on an instance and not on the class name,
>
> **[3:11](https://www.linkedin.com/learning/learning-java-17/instance-versus-class-members?u=76281980&t=191)** charAt is an instance method and not a class method. Understanding the differences between instance method and class methods is very important as you continue to learn [Java](../../Skills/Software%20Development/Java.md).

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (1)
> **Code Identifiers:** findarea (10), charat (5), trianglea (4), studentfirstname (1), studentlastname (1)
> **Definitions:** is an  (2), is a  (1)
> **CLI Commands:** find (1)
> **Cross-References:** earlier in (1)
> **Speakers:** - [instructor] (1)

#### [Using instance and class methods in Java](https://www.linkedin.com/learning/learning-java-17/using-instance-and-class-methods-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/using-instance-and-class-methods-in-java?u=76281980&t=0)** - [Instructor] Let's get back to the triangle program. In the main function, we create two triangles. Then, we use the dot operator on triangleA to access the findArea function, so we can find the area of triangleA. Let's print it out. system.out.println and we'll print the area of triangleA. Let's add a break point to where we make the findArea call. We'll run it in debug mode. Here, we're about to call the findArea function on triangleA. In the variables window, we can see our triangleA instance and the triangleB instance. They each have their specific attribute values. Let's hit step into to step into this call. findArea. Now we're in the implementation. For triangleA, the base attribute has the value 15 and the height attribute has the value eight. We use the this keyword to access the base and height values of triangleA. Then, we use the formula, base times height divided by two, to calculate triangleA's specific area. Let's hit Continue and switch over to the console. We see 60. Eight times 15 divided by two is 60. We can find the area for triangleB as well.
>
> **[1:39](https://www.linkedin.com/learning/learning-java-17/using-instance-and-class-methods-in-java?u=76281980&t=99)** Of course, since triangleB has different attributes for the base and height, we'll get a different output for the area. Let's create a double variable called triangleBArea and we'll calculate the area of triangleB. We'll access triangleB and use the findArea function. findArea the instance method. Then, we'll display that area in the console. We'll also move our break point. We'll have it be at line 11. Let's run in debug mode. Here, we have triangleB. We're about to find the area. triangleA's area is 60 and we just saw how that was calculated. Let's step into findArea, but we'll step into triangleB's call of this function. This time around, triangleB has a base three and a height of 2.598. These are the values that will be used to calculate the area of triangleB. We use its attribute values. 60's already in the console, and if we hit Continue, we see 3.897. That's the base times the height divided by two for triangleB. With this program, we used the findArea instance method on two different triangle instances.

> [!info]- Semantic Content
>
> **Code Identifiers:** triangleb (10), trianglea (9), findarea (8), trianglebarea (1)
> **CLI Commands:** find (3), make (1)
> **Versions:** 2.598 (1), 3.897 (1)
> **Speakers:** - [instructor] (1)

#### [Instance and class variables in Java](https://www.linkedin.com/learning/learning-java-17/instance-and-class-variables-in-java?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/instance-and-class-variables-in-java?u=76281980&t=0)** - [Instructor] With the findArea call, we used the dot operator to access the behavior for a specific triangle instance. What about accessing attributes? We've used this keyword inside the Triangle class to access these attributes, but we can also access them outside the class. In the main method, we can print out triangle A's side length three. System.out.println will access triangle A and use the dot operator to print out side length three. We can also print out triangle B's base. System.out.println will access triangleB.base. The rule here is it has a parentheses if it's a function. FindArea is a function. So we have those parens. For attributes, we don't add parentheses. Side length three and base are both attributes. So no parentheses are added. Let's run it. For triangle A, we get side length 17 and for triangle B, we get three. This is what's expected. Both side length three and base are instance variables. They depend on the values of the instance. It's important to note that both of these attributes hold information about specific triangle instances.
>
> **[1:36](https://www.linkedin.com/learning/learning-java-17/instance-and-class-variables-in-java?u=76281980&t=96)** Just like we had instance in class functions, we have instance in class variables. We refer to our instance variables as non-static because they do not stay static or the same between triangle instances. The values of base, height and the side lengths change depending on the triangle. A static variable is something that will not change per instance. They hold a value for the whole class to use. Hence, the name variable. We might use a static variable to store how many sides there are to a triangle. It's always three. This is something that will not change per instance, but rather if you change it, it should affect every instance and every triangle. We can access a static variable using the class name. Since it belongs to the class, rather than a single instance, a static variable is accessed with the dot operator using the class name. Let's try adding a static variable to our triangle class. Inside the triangle class, we'll add a static variable above our instance variables. The static variable will be an int, and it'll be called numOfSides. We'll give it the value three. To denote it as static, we use the static keyword. Going back to the main class,
>
> **[3:14](https://www.linkedin.com/learning/learning-java-17/instance-and-class-variables-in-java?u=76281980&t=194)** we can access the static variable with the class name, triangle. We'll print out the number of sides. System.println. We'll use the class name, triangle, with the dot operator and then the variable name, numOfSides. Let's run it. There's three in our console. Of course, this representation of a triangle isn't perfect. Right now we assume the values inputted to the construction are valid. None of them are zero or negative, and together they meet the requirements for a triangle. This is something you can add later if you want to, but we're keeping this as simple as possible for now. In this chapter, we've introduced a lot of new concepts. So next, we'll take some time to review what we've learned.

> [!info]- Semantic Content
>
> **Code Identifiers:** numofsides (2), findarea (1), triangleb (1)
> **Definitions:** is a  (1)
> **Analogies:** just like (1)
> **Warnings:** note that (1)
> **Speakers:** - [instructor] (1)

#### [Reviewing classes versus instances](https://www.linkedin.com/learning/learning-java-17/reviewing-classes-versus-instances?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/reviewing-classes-versus-instances?u=76281980&t=0)** - So, what are the big takeaways from this chapter? First, we can create classes in [Java](../../Skills/Software%20Development/Java.md) to organize our code. In the main example, we used a triangle class to organize data related to a triangle. We also used it to calculate things with triangle data. A class contains attributes and behavior. Every class also contains a constructor, which is a specific type of behavior that allows us to create instances of the class. Ultimately, a class is just a blueprint and we have to use a constructor in order to create instances in our code. Some of these attributes are associated with each individual instance, and we call these instance variables. These were the height, base, and side length attributes. in our example. They were accessed through the instance itself and we used the dot operator on the instance to access these variables. Along with instance variables, each instance also had instance functions or non-static functions. Similarly, these are accessed using the instance, with the dot operator and parentheses. We also have class variables and class methods. These are static, and we access them with the class name and the dot operator. Since they do not vary from instance to instance,
>
> **[1:38](https://www.linkedin.com/learning/learning-java-17/reviewing-classes-versus-instances?u=76281980&t=98)** we do not need to create an instance in order to use them. Now, this new vocabulary can sometimes be overwhelming, but when you're debugging, [Google](../../Glossary/Service/Google.md) searching, and trying to figure out how to fix your code, these words often come up. That's why I've brought them up here. Understanding these concepts is a big hurdle in Java, but once you get it, everything starts to make more sense.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (2), [Google](../../Glossary/Service/Google.md) (1)
> **Definitions:** is a  (2)
> **CLI Commands:** make (1)
> **Speakers:** - so (1)

#### [Solution: Book name](https://www.linkedin.com/learning/learning-java-17/solution-book-name?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/solution-book-name?u=76281980&t=0)** - [Instructor] Let's implement a book class and initialize the book name. The first thing we'll do is set up the constructor. We're already passing in the name we want the book to have, so we just have to set our instance variable to it. We'll set our instances name or this.name, to the name passed into the function. That's name. We only have one instance variable, so that's it for our constructor. Next, we'll implement the get name function. This should return our book's name. We can access it with this.name. We access this instance in the instance variable we want, here that's name. Then we return it from the function.
>
> **[0:59](https://www.linkedin.com/learning/learning-java-17/solution-book-name?u=76281980&t=59)** Let's run it. The code works as expected. While this might seem simple, it's really important to know where to put certain pieces of code. Here we navigated putting code in different scopes and within different functions, so the class as a whole would work as expected.

> [!info]- Semantic Content
>
> **Prerequisites:** set up (1)
> **Speakers:** - [instructor] (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Continue your Java learning](https://www.linkedin.com/learning/learning-java-17/continue-your-java-learning?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/learning-java-17/continue-your-java-learning?u=76281980&t=0)** - [Kathryn] Congrats on finishing the course. You've learned a lot. You went from creating your first [Java](../../Skills/Software%20Development/Java.md) program to understanding the fundamentals of classes and instances. From here, you can use some of your Java foundations to build your own programs. Whether it's a [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) counting program or a card game, practice makes perfect when learning a new programming language. If you want to dive deeper into Java, check out Java Essential Training or the Java Code Clinic series here on [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) Learning. If you want to build advanced programs that store more complicated data, check out my, [Programming Foundations- Data Structures](Programming%20Foundations-%20Data%20Structures.md) course. I hope you enjoyed this course as much as I enjoyed making it. I'll see you next time and happy coding.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Java](../../Skills/Software%20Development/Java.md) (5), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (1), [Programming Foundations](../../Skills/Software%20Development/Programming%20Foundations.md) (1), [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) (1)
> **Speakers:** - [kathryn] (1)


## Instructor

- [Kathryn Hodge](../../Instructors/Software%20Development/Kathryn%20Hodge.md)

## Resources

- Exercise files available

## Skills Covered

- Java

## Path Context

### In [A Quick Start Guide to Java Programming](../../Paths/Software%20Development/Learning%20Paths/A%20Quick%20Start%20Guide%20to%20Java%20Programming.md)
← [Programming Foundations- Beyond the Fundamentals](Programming%20Foundations-%20Beyond%20the%20Fundamentals.md) | **3 of 5** | [Hands-On Introduction- Java](Hands-On%20Introduction-%20Java.md) →

## Appears In

- [A Quick Start Guide to Java Programming](../../Paths/Software%20Development/Learning%20Paths/A%20Quick%20Start%20Guide%20to%20Java%20Programming.md)

## Related Courses

_Courses sharing skills:_

- [Practice It- Java](Practice%20It-%20Java.md) — Java
- [Hands-On Introduction- Java](Hands-On%20Introduction-%20Java.md) — Java
- [Creating a Book Search Engine from Scratch Using Java and GitHub Copilot](../Artificial%20Intelligence%20(AI)/Creating%20a%20Book%20Search%20Engine%20from%20Scratch%20Using%20Java%20and%20GitHub%20Copilot.md) — Java
- [Advanced Java- Hands-on with Streams, Lambda Expressions, Collections, Generics and More](../Data%20Science/Advanced%20Java-%20Hands-on%20with%20Streams%2C%20Lambda%20Expressions%2C%20Collections%2C%20Generics%20and%20More.md) — Java
- [Data Science for Java Developers](../Data%20Science/Data%20Science%20for%20Java%20Developers.md) — Java

---

[↑ Back to top](#)