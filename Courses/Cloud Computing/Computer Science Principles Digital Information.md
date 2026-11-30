---
type: course
cssclasses:
  - lle-course
  - lle-level-beginner
slug: computer-science-principles-digital-information
url: "https://www.linkedin.com/learning/computer-science-principles-digital-information"
level: Beginner
updated: 7/14/2016
learners: 70757
skills:
  - Computer Science
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/C4E0DAQE1lLV5zX5Kdg/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1567117531373?e=2147483647&amp;v=beta&amp;t=WPdX17wliMw9xycoBKUQwQBcxYd_GkQITCT2VGB21L8"
linkedin_topic: Cloud Computing
learning_paths:
  - '[Cybersecurity Fundamentals](../../Paths/Cloud%20Computing/Learning%20Paths/Cybersecurity%20Fundamentals.md)'
  - '[Networking and Administration Fundamentals](../../Paths/Cloud%20Computing/Learning%20Paths/Networking%20and%20Administration%20Fundamentals.md)'
  - '[Software Development Fundamentals](../../Paths/Software%20Development/Learning%20Paths/Software%20Development%20Fundamentals.md)'
next_courses:
  - '[Computer Science Principles- The Internet](Computer%20Science%20Principles-%20The%20Internet.md)'
  - '[Computer Science Principles- The Internet](Computer%20Science%20Principles-%20The%20Internet.md)'
  - '[Computer Science Principles- The Internet](Computer%20Science%20Principles-%20The%20Internet.md)'
path_nav: '[{"path":"Cybersecurity Fundamentals","position":1,"total":12,"prev":null,"next":"Computer Science Principles- The Internet"},{"path":"Networking and Administration Fundamentals","position":1,"total":10,"prev":null,"next":"Computer Science Principles- The Internet"},{"path":"Software Development Fundamentals","position":1,"total":10,"prev":null,"next":"Computer Science Principles- The Internet"}]'
path_count: 3
tags:
  - course
  - topic/cloud-computing
  - topic/security
  - topic/network-and-system-administration
  - topic/software-development
  - skill/computer-science
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Cloud%20Computing/Computer%20Science%20Principles%20Digital%20Information.md)

![Computer Science Principles Digital Information](https://media.licdn.com/dms/image/v2/C4E0DAQE1lLV5zX5Kdg/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1567117531373?e=2147483647&amp;v=beta&amp;t=WPdX17wliMw9xycoBKUQwQBcxYd_GkQITCT2VGB21L8)

# Computer Science Principles Digital Information

> Computers, at their most basic level, store information in bits—a series of on and off states represented by ones and zeroes. Using this binary language, the information in images, audio, video, text, and other files can be saved and shared. This principle is the basis of all computing, including programming. Here Doug (Rich) Winnie explains the basics of binary: how digital information is represe

> [LinkedIn Learning](https://www.linkedin.com/learning/computer-science-principles-digital-information) | Beginner | 71K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (3 videos)
  - [Welcome](#welcome)
  - [What you should know beforehand](#what-you-should-know-beforehand)
  - [Contact](#contact)
- [**1. Innovation and Technology**](#1-innovation-and-technology) (2 videos)
  - [History of innovation](#history-of-innovation)
  - [Impact of coding and programming](#impact-of-coding-and-programming)
- [**2. Computer Communications**](#2-computer-communications) (4 videos)
  - [Yes and no answers with binary](#yes-and-no-answers-with-binary)
  - [Binary and bits](#binary-and-bits)
  - [Communicating with bits](#communicating-with-bits)
  - [Digital communication](#digital-communication)
- [**3. Number Systems**](#3-number-systems) (4 videos)
  - [Abstraction of numbers](#abstraction-of-numbers)
  - [Binary numbers](#binary-numbers)
  - [Bit size and values](#bit-size-and-values)
  - [Overflow](#overflow)
- [**4. Encoding and Sending Text**](#4-encoding-and-sending-text) (2 videos)
  - [ASCII and Unicode](#ascii-and-unicode)
  - [Encoding formatted text](#encoding-formatted-text)
- [**5. Working with Large Amounts of Data**](#5-working-with-large-amounts-of-data) (4 videos)
  - [File sizes and bytes](#file-sizes-and-bytes)
  - [Text compression](#text-compression)
  - [Encoding images](#encoding-images)
  - [Image compression and file formats](#image-compression-and-file-formats)
- [**Conclusion**](#conclusion) (1 videos)
  - [Summary](#summary)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Welcome](https://www.linkedin.com/learning/computer-science-principles-digital-information/welcome?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/welcome?u=76281980&t=1)** - Computer science is more than just coding and programming. It's about understanding how [Hardware](../../Topics/Hardware.md) and software work together to create tools that the world uses every day. Information in tons of different [Forms](../../Skills/Web%20Development/Forms.md) from text, values, pictures, to logic need to be represented in a way that the hardware and software understand. That requires abstracting what we see, hear, and understand and represent it in a digital way. A way that a computer can accept, process, and return back to us. My name is Doug Winnie and in this course, you'll learn about the lowest level of how a computer understands the world around us in binary. Yes and no, ones and zeroes. Binary is the basis for everything we do with computers. It plays a huge part in how we program, transmit, and process information and data. Using this baseline system, we're able to represent numerical values, characters, text, images, and video. Through continued innovation, this will extend to virtual and augmented reality in forms that we can't even imagine. To understand how to control and harness this technology, it is important to learn how it all works and comes together. By starting with the principles of computer science, you can begin you journey to be a better coder and programmer.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hardware](../../Topics/Hardware.md) (2), [Forms](../../Skills/Web%20Development/Forms.md) (2)
> **Analogies:** imagine (1)
> **Speakers:** - computer (1)

#### [What you should know beforehand](https://www.linkedin.com/learning/computer-science-principles-digital-information/what-you-should-know-beforehand?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/what-you-should-know-beforehand?u=76281980&t=1)** - This course is designed for anyone who is curious about how computers, [Hardware](../../Topics/Hardware.md), and software work. You don't have to have any programming experience in order to complete this course and you don't need any specific devices or computers. This course is designed around The College Board Computer Science Principles Advance Placement Curriculum. And is designed for anyone from high school to adult and wants to learn about computers or as a foundation for entering into computer science programs, careers, or just to learn programming and coding. For educators, this course covers four of the seven big ideas from the AP curriculum. Specifically the topics we'll cover big idea number 1, creativity, 2, abstraction, 3, creativity, 2, abstraction, 3, data and information, and 7, global impact. This course is part of a series of courses that will cover all areas of the AP curriculum and extend beyond into practical application of the concepts taught in this series.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hardware](../../Topics/Hardware.md) (1)
> **Speakers:** - this (1)

#### [Contact](https://www.linkedin.com/learning/computer-science-principles-digital-information/contact?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/contact?u=76281980&t=1)** - [Voiceover] There are multiple ways to contact me or keep up with my courses or other materials that I cover. In addition to creating courses here, I also do a lot of writing and publishing in other places as well. So, here's how to find me. Years ago, I created a handle for myself called sfdesigner and it's kind of just stuck, even though I've added programming and coding to my design shops. So, you'll see that pop up a lot if you try to find me online. The first place you can go to is my webpage, [dougwinnie.com](https://dougwinnie.com). On this site, I have a lot of information on the projects I'm working on and general updates and additional information on the courses, apps, and materials I create. On [LinkedIn](../../Skills/Web%20Development/LinkedIn.md), you can follow me and read my posts and updates at [linkedin.com/in/sfdesigner](https://linkedin.com/in/sfdesigner). On LinkedIn, I do a lot of articles and posts on working, teaching, and living in a technology industry. Plus other anecdotes from my professional life that I hope can be valuable to you. Next, you can find me on Twitter under @sfdesigner. On Twitter, I share a lot about my professional and personal life. But I generally use hashtags if there are areas that you are specifically looking for. I love [Instagram](../../Glossary/Service/Instagram.md) and I post all kinds of photos and also I have a number of Instagram series that might be valuable to you. You can find me on Instagram under @sfdesignerdw. Note the extra dw at the end. Finally, there's [Facebook](../../Glossary/Service/Facebook.md). While I have a personal Facebook account, I'd recommend that you go to my Facebook fan page, which is located at [facebook.com/sfdesignerdw](https://facebook.com/sfdesignerdw). I'd love to hear from you, so check out the website and reach out whichever means works best for you.
>
> **[1:34](https://www.linkedin.com/learning/computer-science-principles-digital-information/contact?u=76281980&t=94)** But just a heads-up, while I love hearing from everyone, just remember that I can't answer any [Technical Support](../../Skills/Network%20and%20System%20Administration/Technical%20Support.md) questions about the course. For those, be sure to follow the appropriate links on the site. Talk to you soon.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Facebook](../../Glossary/Service/Facebook.md) (4), [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) (3), [Instagram](../../Glossary/Service/Instagram.md) (3), [Technical Support](../../Skills/Network%20and%20System%20Administration/Technical%20Support.md) (1)
> **CLI Commands:** find (4)
> **URLs:** [dougwinnie.com](https://dougwinnie.com) (1), [linkedin.com](https://linkedin.com) (1), [facebook.com](https://facebook.com) (1)
> **UI Navigation:** go to (2)
> **Speakers:** - [voiceover] (1)


### 1. Innovation and Technology

[↑ Back to Table of Contents](#table-of-contents)

#### [History of innovation](https://www.linkedin.com/learning/computer-science-principles-digital-information/history-of-innovation?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/history-of-innovation?u=76281980&t=1)** - Innovation with technology we attribute to things like smartphones, virtual reality or the internet. But in reality almost everything that has evolved for thousands of years is based on expansion of technology. While we think of technology as processors or pixels today, in centuries past it was about steam, electricity, iron, language, and even fire. Today innovation has hundreds of different paths that go out in almost all different directions, ranging from biology, chemistry, physics, communication, mathematics, geography, fashion and medicine. There are times of great leaps of innovation like the classical age with the Greeks and the Romans. And the renaissance in Italy and the industrial revolution in Britain and France. But even in times of great struggle like the middle ages times of war and conflict innovation has a way to help societies break out of these periods of difficulty with the printing press, physics and computer science. At each break through of innovation along the timeline it disrupts what was done before and creates a new field for us to explore and expand upon. Sometimes it replaces a previous field of study. Sometimes it creates a completely new parallel branch that grows and expands on its own. But each point of innovation, new jobs and paths are created. In this course we'll focus on the innovation of computer science which has transformed how we communicate, process information and conduct our daily lives. The idea of a computer was first created
>
> **[1:33](https://www.linkedin.com/learning/computer-science-principles-digital-information/history-of-innovation?u=76281980&t=93)** by Charles Babbage in the analytical engine. Many of the basic concepts of computer logic today existed in Babbage's work back in the early 19th century. The analytical engine was programmed by Ada Lovelace who is considered the first computer programmer. The birth of modern computer science is largely credited to Alan Turing who formalized the concepts of algorithm and computation using a general purpose computer called the Turing machine. With the concepts of computers and computer science this new industry started to take off. Throughout the 20th and 21st centuries the center of gravity of computers moved from the room the size of a house to a desktop, to your lap and now in your pocket or even on your wrist. But all this innovation goes back to the basic principles of computer science. Programming, the internet and [Data Storage](../../Skills/Data%20Science/Data%20Storage.md) are all possible through the basic abstraction of information that we all recognize into the native language of modern computer can interpret and understand. While we might be here today, when you look towards future innovation it will be based on the principles that have been built and have evolved in the past century. Even as new innovations like speech, virtual reality and social networking grow and expand they will do so based on the groundwork that exists today. The impact of the innovation of computers and computer science extends far beyond the computer. In the areas of art and fashion computers are used
>
> **[3:07](https://www.linkedin.com/learning/computer-science-principles-digital-information/history-of-innovation?u=76281980&t=187)** to build 3D printed clothing and pieces of art using code that generates patterns and designs using [Algorithms](../../Skills/Software%20Development/Algorithms.md) found in nature such as fractals. In the area of medicine robotics and sensors are able to enter the body and detect medical conditions that would otherwise have gone unnoticed and could lead to misdiagnosis or future complications. In transportation analyzing the data of how people commute and use vehicles and mass transit informs cities and urban planners on how to best configure train and bus routes, timing of traffic lights and the number of lanes needed to reduce congestion. All of these are industries that through computer science and technology have their own breakthroughs in innovation.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Storage](../../Skills/Data%20Science/Data%20Storage.md) (1), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1)
> **Analogies:** such as (1)
> **Prerequisites:** configure (1)
> **Speakers:** - innovation (1)

#### [Impact of coding and programming](https://www.linkedin.com/learning/computer-science-principles-digital-information/impact-of-coding-and-programming?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/computer-science-principles-digital-information/impact-of-coding-and-programming?u=76281980&t=0)** - With all the innovation that exists with computers, there is one undisputed fact. Computers are dumb. They are! If it wasn't for programmers that tell computers what to do, they would just sit there. Coding and programming are what allow all the [Hardware](../../Topics/Hardware.md) innovations that have been created come alive. The way the programming works with hardware can happen at many levels. So here are some examples. To work with hardware you need to have a system that can communicate directly to the hardware components on your computer. That can be the processors, memory or devices that are attached through ports on your computer. The software that does this is called the operating system. This is the overall system that interfaces the software that we work with every day to the hardware that is in the machine. It used to be that the operating system was very simple. It used to be a simple text terminal that you would enter commands to and execute basic programs. Over the years the operating system has become more sophisticated and easier to use. But the operating system has other components to it as well. It defines how information is stored on the storage devices using various file formatting systems. It also defines how programmers can access the hardware on the machine for use in their own applications. This is done through what is called an API or application programming interface. Let's say you have an awesome new computer. You are excited to play the latest game on it and blast the alien into smithereens. The operating system provides an API for how the game can interact with the hardware.
>
> **[1:34](https://www.linkedin.com/learning/computer-science-principles-digital-information/impact-of-coding-and-programming?u=76281980&t=94)** It defines what the game can and cannot do. Without the API a game could do very bad things to your computer. So the API protects your system and creates a clearly defined way that programmers can work with hardware and with other software. The operating systems we work with every day are things like macOS, [Linux](../../Skills/Network%20and%20System%20Administration/Linux.md), [Windows](../../Glossary/Service/Windows.md), iOS and [Android](../../Glossary/Sdk/Android.md). Each of these are the base system that allows the apps we use interact with the hardware of the system and they give us a way to navigate and access information and resources on all of our devices. The makers of the operating system also provide a set of tools that allow developers to build applications that work with the system. These are called SDKs or [Software Development](../../Topics/Software%20Development.md) kits. These kits are tools that help programmers build applications that can be installed on top of the operating system. The SDKs include three basic parts. The first are a bunch of pre-built sets of code that do a lot of the heavy lifting for you. It defines things like numbers, arithmetic, working with the file system, user interface controls like buttons and windows, and a way to navigate the app using a keyboard, mouse, touch, motion or other sensors. The second piece is the programming language. This is the language that the programmer uses to tell the computer what to do when the user wants to run the app. The programming language communicates instructions to the computer just like we would do with each other
>
> **[3:08](https://www.linkedin.com/learning/computer-science-principles-digital-information/impact-of-coding-and-programming?u=76281980&t=188)** using a language like English. Some operating systems support multiple different types of languages. But they all essentially do the same thing. It's like someone that speaks English and someone that speaks Spanish both talking to a person that knows both. They're all able to communicate with the operating system. The third piece is the most critical. It's called the interpreter or compiler. The interpreter takes the instructions that are written and when needed, is able to instruct the operating system on what to do. It interprets the language that you understand as a programmer to the language that's understood by the computer and it does it live as the program runs. Its sibling is called a compiler. Instead of interpreting everything live, it takes everything you program and converts it all to the native language that is understood by the operating system and the hardware. With this, the code can run much more efficiently. But the limitation is, if you want to change it you need to reprogram it and recompile it. All three of these components have one thing in common. In the end they need to be translated into the native language of the computer. Whether you're writing a novel, playing a game or composing music, every single application, including the operating system itself, has to be translated into the language that the computer can understand. It is the basis for storage, communication and logic for all computers and networks throughout the world and even some things outside of our world.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hardware](../../Topics/Hardware.md) (10), [Windows](../../Glossary/Service/Windows.md) (2), [Linux](../../Skills/Network%20and%20System%20Administration/Linux.md) (1), [Android](../../Glossary/Sdk/Android.md) (1), [Software Development](../../Topics/Software%20Development.md) (1)
> **Env Vars:** api (4)
> **Definitions:** is called (3)
> **Code Identifiers:** macos (1), ios (1)
> **Analogies:** just like (1), it's like (1)
> **Tools:** terminal (1)
> **Prerequisites:** you need to have (1)
> **Speakers:** - with (1)


### 2. Computer Communications

[↑ Back to Table of Contents](#table-of-contents)

#### [Yes and no answers with binary](https://www.linkedin.com/learning/computer-science-principles-digital-information/yes-and-no-answers-with-binary?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/yes-and-no-answers-with-binary?u=76281980&t=1)** - Are the lights on? The answer is pretty simple. It's either yes or no. When you ask yourself that question, there are only two possible answers. This is the basis of all computers. Two or binary. Binary is a system where there only are two possible states. Yes or no, on or off. Computers contain trillions of these binary switches and they all indicate states of on or off. There are a couple ways we can represent a binary state. One is with something called a Boolean value. Booleans are values that contain two options, true or false. So you can make a statement like, "I have more than three pencils." And the answer would either be true or false. The other way is using numbers. Numbers represent a lot of different things in the computing world but these numbers will represent the most basic elements of our computer. In binary, the number one represents on and zero represents off. Binary information can be stored and communicated by using states of on or off. Microchips have logic gates in them which use electricity to determine the on and off signals. Storage devices can change and save binary states to be able to access them later. And networks can communicate by sending signals with on and off states defined within them. A signal binary state is called a bit. It is the smallest amount of storage you can measure. Using this basic unit, we can build larger
>
> **[1:35](https://www.linkedin.com/learning/computer-science-principles-digital-information/yes-and-no-answers-with-binary?u=76281980&t=95)** and more complicated representations of information and create a way for us to take things that we recognize everyday and represent them using these tiny values called bits.

> [!info]- Semantic Content
>
> **Definitions:** is a  (1), is called (1)
> **CLI Commands:** make (1)
> **Speakers:** - are (1)

#### [Binary and bits](https://www.linkedin.com/learning/computer-science-principles-digital-information/binary-and-bits?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/binary-and-bits?u=76281980&t=1)** - We can represent the binary states of on and off as numbers. The binary number system is based on only two digits, one and zero. For a binary state of on, that's represented by a one. For a state of off, that's represented by a zero. But storing a single value doesn't make much sense on its own. You'd want to store multiple values in a row. To do that, you would create a string of them and since they're all numbers, you're just creating a larger number with multiple digits, or bits. A grouping of eight binary digits is called a byte, spelled with a Y. A byte is a common measure of data that we use every day. A kilobyte is 1,024 bytes. A megabyte is 1,024 kilobytes. A gigabyte is 1,024 megabytes. And a terabyte is 1,024 gigabytes. On a computer, you might have a drive that can store a terabyte of data. A terabyte can contain almost nine trillion bits. That's over nine trillion individual states of on or off. But what do we do with all these bits? Each of these bits holds an on or off state that represents a tiny part of a larger piece of information. Whether it is a single number, a piece of text called a string, a document, photo, song, movie, or a computer program. All these things we work with every day are translated into bits that are stored, transmitted, and translated by computers and networks.
>
> **[1:35](https://www.linkedin.com/learning/computer-science-principles-digital-information/binary-and-bits?u=76281980&t=95)** The process of taking information that we recognize today, like a string of text, and converting it to a binary number, is called encoding. You are taking something that we represent in a way humans can understand it and are finding a way to convert it using a specific process into a string of binary digits that can be transmitted, processed, and stored by a computer or network. Using that same process but in reverse, those individual binary digits can be converted back to the information that we work with every day. This is called decoding. It reconstitutes the files that are transmitted or accessed and presents them to us in a format that we can recognize. But in order for the encoding and decoding process to work, the bits that contain these values need to be stored, accessed, or transmitted. The way this is done is by developing a protocol, or a set of rules, for how bits are transmitted and defines the basis for how digital communications work.

> [!info]- Semantic Content
>
> **Definitions:** is called (3), is a  (2)
> **CLI Commands:** make (1)
> **Speakers:** - we (1)

#### [Communicating with bits](https://www.linkedin.com/learning/computer-science-principles-digital-information/communicating-with-bits?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/communicating-with-bits?u=76281980&t=1)** - We can transmit information and code it as bits in a number of ways. Since bits represent states of on or off, which we represent as ones and zeros, we can communicate those to other people. For instance let's take a single question, "Am I happy?" The answer could be yes or no represented as a bit using one or zero. We can send that value to someone else and they will then have that binary bit of data. But that's all they'll have. All they'll have is the one or the zero that we sent. Those numbers don't really mean anything. In addition to their actual value both sides need to know what the question or state the value represents. That is part of the encoding process. Both sides need to have a shared understanding of what the value means. When they both understand the question being answered then they are able to successfully communicate using that bit. But that's sending a single bit of information. Take for example this communication. If the sender and receiver need to communicate multiple questions using bits they need to have a shared understanding of what all the values mean. They could be sending a sequence of four numbers, which could mean "Am I hungry?", "Am I thirsty?", "Am I bored?", and "Am I tired?". The answers would be yes or no, or one and zero. Now that both understand the sequence the message is encoded, meaning that the answers are converted
>
> **[1:33](https://www.linkedin.com/learning/computer-science-principles-digital-information/communicating-with-bits?u=76281980&t=93)** into binary bits and then sent. On the receiving end the bits are received and are translated back into the answers to the questions and multiple values have been communicated. Now this is communicating the answer one time. If we continually answered the question we would need to establish the size of the message that's being sent. This is called the bit size. With the encoding information we know that the bit size is four so we can repeat this message over and over, and the receiver will be able to understand and see if that state changes. For instance if the sender gets tired that bit would change and the receiver would be able to know that. Another thing that needs to be agreed upon is the speed that the bits get sent. If the sender sends things too fast for the receiver to get them then the receiver will have no idea what was being sent since they are over whelmed. You also don't wanna send information too slow because that means that you aren't able to send as much information over a specific period of time. This is called the bitrate. It defines the number of bits that are transmitted each second. In our example above we can define a bitrate of one, meaning that a single bit is sent each second. If both sides agree to it they can adjust that to a speed of two. The important thing is that both sides need to agree on the rate of the message. But you at some point want to communicate both ways.
>
> **[3:08](https://www.linkedin.com/learning/computer-science-principles-digital-information/communicating-with-bits?u=76281980&t=188)** This is when the bit size and bitrate both are necessary. Here's how. The sender will send their encoded four bit message to the receiver. They send it at a one bit per second rate, or 1 bps. They both understand that the encoded message is four bits long and answers four specific questions. When the receiving end receives the message they can then send the same encoded message back the other way. The message is sent one way then back the other. And this process can repeat as many times as you want. Using this method you are sending the same sized message back and forth. But what if you wanted to continually send messages one way and then notify the receiver when you're finished? Well you can do that too and you can do it all with bits. Let's take this message. The sender is continuing to answer all the questions from the original four bit message. But they add another bit at the end that encodes the question "Am I finished?". If the answer's no, or zero, then the sender can continue to send the message and the receiver knows to continue listening. If the answer is yes, or one, then the receiver can start sending their messages. It all comes down to the encoding and the shared understanding of the bit size of the information.

> [!info]- Semantic Content
>
> **Definitions:** is called (2), means that (1)
> **Analogies:** for instance (2), for example (1)
> **Speakers:** - we (1)

#### [Digital communication](https://www.linkedin.com/learning/computer-science-principles-digital-information/digital-communication?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/digital-communication?u=76281980&t=1)** - Transmitting digital information in the form of states of on or off or ones and zeros can be done in a lot of different ways. There are three that you'll encounter whenever you connect to the internet or to any type of network, radio, electrical, and optical. Let's start with radio. Most homes and offices use [Wi-Fi](../../Glossary/Standard/Wi-Fi.md) to connect to networks and to the internet. Wi-Fi networks are based on radio waves that transmit binary states based on alternating the radio waves that send information. By encoding information into binary data, it is then translated into these varying radio waves and can be transmitted, received, and converted back to binary data, and decoded into its original format. Wi-Fi and radio communications are great for short distances. But as you know, if you take your laptop or device far away from a hotspot, your signal gets weaker and weaker until, at some point, it isn't strong enough to reliably send information. Radio can also be noisy. When you have one hotspot, transmissions don't encounter much interference, but if you have multiple hotspots, you can create a lot of radio noise that can create interference and break down the reliability of the network. There are certain bands up and down the various radio frequencies that are reserved for different types of transmissions like satellite information, FM and AM radio, or for other types of communication. Hotspots use unique channels to reduce interference and noise.
>
> **[1:35](https://www.linkedin.com/learning/computer-science-principles-digital-information/digital-communication?u=76281980&t=95)** But there are still limitations. Because of these, radio is generally used as a way to connect individual devices to a network. But other formats like electricity can support larger and more complex communication. With electricity, you can send electric pulses over wires that represent binary states. If you've ever used an Ethernet cable, that's based on electric transmission of data. Data that's encoded into binary states and transmitted is then sent using these electric pulses. Electric and wire communications are the foundation of much of digital communication, especially within a home or [office](../../Skills/Web%20Development/Microsoft%20Office.md). For instance, while you might use Wi-Fi that uses radio waves to transmit data, the hotspots you connect to are wired in a complex network of transmission lines that use electricity. Electricity is used for a large amount of communications. But electricity does have some limitations with speed and reliability, especially along great distances. That's where optical comes in. Optical or light communications uses pulses of light sent along a cable of glass or plastic. The speed of light, when sent through glass, can be about 200,000 kilometers per second or about 124,000 miles per second. That's pretty fast. But glass has other limitations, mostly cost. Optical cables are much more expensive than cables based on electricity,
>
> **[3:07](https://www.linkedin.com/learning/computer-science-principles-digital-information/digital-communication?u=76281980&t=187)** so they are generally used for the long haul communications across continents and oceans. But together, radio, electrical, and optical power digital communication across the globe and even outside of it. Using special frequencies, we're able to send and receive digital information with satellites and probes that we send to other planets in our solar system. But the further they go out, the longer it takes to get the information, which is why it can take months or even years to get all of the information recorded by an exploration probe visiting someplace in our solar system like Pluto, and sending that information back to Earth. But let's stop for a second and think about something. With something like light, how would you encode on and off? Well, you do that like a light switch. But what about when you have multiple zeros or offs in a row to send? This is when bit rate becomes really important. If I know that I have a bit rate to my communications like one bit per second, I know that for each second, if there is no light, that is a single zero. If there's no light for two seconds, that would be two zeros. Now, computers can send and receive information much faster than one bit per second, and we represent that by measuring the bandwidth of the transmission, which is the theoretical maximum that a communication system can support. Bandwidth is represented as a specific bit rate. For example, if you're using a computer with a USB 3 port,
>
> **[4:42](https://www.linkedin.com/learning/computer-science-principles-digital-information/digital-communication?u=76281980&t=282)** it has a bandwidth of five gigabits per second. It's important to remember that it's gigabits, not gigabytes. Older Wi-Fi networks like the 802.11b standard can transmit at 11 megabits per second. New ones like the 802.11ac can transit at 1.3 gigabits per second or 1300 megabits per second. The names 802.11b, g, n, and ac are names used to find the types of wireless network. Wi-Fi networks can form to a standard, so devices of different types can communicate together. But you need to have matching support on both ends. An older laptop that can understand 802.11g networks won't understand anything from an 802.11ac network. Luckily, most Wi-Fi networks can transmit across multiple standards, providing backwards compatibility for older devices. The last thing to consider with digital communications is the time it takes to get a message from one place on the globe to another. This is called latency. Latency is usually measured in milliseconds or one thousandth of a second, which is really fast. If you're communicating in two directions, latency can be an issue, since the longer it takes for one side to communicate to the other, that is doubled if the other side needs to send information back in response. The lower the latency, the faster two-way communications can take place. So, whether it's with light, electricity, or radio waves,
>
> **[6:18](https://www.linkedin.com/learning/computer-science-principles-digital-information/digital-communication?u=76281980&t=378)** all of the information we communicate and transmit is encoded as binary data and can reach anyone on the planet or maybe even another planet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Wi-Fi](../../Glossary/Standard/Wi-Fi.md) (7), [Office](../../Skills/Web%20Development/Microsoft%20Office.md) (1)
> **Definitions:** is a  (1), is called (1)
> **Analogies:** for instance (1), for example (1)
> **CLI Commands:** find (1)
> **Env Vars:** usb (1)
> **Versions:** 1.3 (1)
> **Prerequisites:** you need to have (1)
> **Speakers:** - transmitting (1)


### 3. Number Systems

[↑ Back to Table of Contents](#table-of-contents)

#### [Abstraction of numbers](https://www.linkedin.com/learning/computer-science-principles-digital-information/abstraction-of-numbers?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/abstraction-of-numbers?u=76281980&t=1)** - When we think about numbers, we think of, well, numbers, anything that has a digit that could be zero through nine. So, for example, we have a number like seven, two, three. This number seven, two, three represents a value or a count of something. It could be $723, 723 yards of yarn, or 723 gallons of milk. The number tells us how much of something there is. What if I showed you these three numbers? What if I told you that each of these numbers actually represented different amounts of something? It's totally possible through the use of different number systems. Let's throw away numbers as we know them for a moment and look at a pile of stuff. In this case, I have five paper clips. Now we can represent this with a five. But if I said I have this many paper clips, does that mean the same thing? Yes, it does, if you understand Roman numerals. Roman numerals are another way to measure how much of something we have. It follows a different set of rules, using symbols like I, V, X, L, C, and M. Roman numerals are based on basic counting. Starting at one, I add symbols, and then at a certain point I use the next largest symbol, and either add or subtract from that value, with the understanding that there can only be three consecutive symbols of the same type. Confusing? Yeah, kind of, but for centuries Roman numerals had been used either as the basic form for all representations of value back in the Roman days,
>
> **[1:36](https://www.linkedin.com/learning/computer-science-principles-digital-information/abstraction-of-numbers?u=76281980&t=96)** to counting annual sporting events or movie sequels today. But this shows that there can be more than one way to represent the same value. We ordinarily represent numbers using the decimal number system. Decimal uses a base 10 for the number system, which is why there are ten digits that we use for numbers, zero, one, two, three, four, five six, seven, eight, and nine. The other key part of a number system is the fact that you can have multiple digits. So for example, we can take number five, and we can represent that as a single digit. But for the number 15, we need two digits. The digit on the right represents ones. The next digit to the left represents tens. We can represent this like an old-style odometer, where all the possible digits can be shown in the column. When you get to the highest digit, you need to add one more. You push the value to the next column, and start over from zero. There is some cool math that goes with these columns. Remember when I said that the decimal number system is based on ten? Well, you can represent that first column as taking the single digit and multiplying it by 10 to the power of zero, which is one. As you move to the left, you can take the exponent and increase it by one for as long as you need to. So the next colum is 10 to the power of one, which is ten. Multiply by the digit in the column. So if we take a more complicated example,
>
> **[3:11](https://www.linkedin.com/learning/computer-science-principles-digital-information/abstraction-of-numbers?u=76281980&t=191)** like our earlier seven, two, three, you can calculate what each column represents, and when you add all these up, you come back to seven, two, three. What if I took the number of possible digits, and cut off the last two? In this case, it would only have eight digits, representing a new number system based on eight, or the octal number system. I now need to change the calculatons for the column, and instead of using 10, I need to use eight. So now if we use the same format to calculate each column, the octal number of seven, two, three actually is four, six, seven in decimal. I can also add possible digits. For example, I can create 16 possible digits. After nine, I can use letters like A, B, C, D, E, and F to represent the additional digits. This number system is based on 16 and is called the hexadecimal number system. So seven, two, three in hexadecimal, when we update our formulas for the columns of the digits, actually represents what we would recognize as one, eight, two, seven in decimal. You'll often see hexadecimal when you do coding, especially in a [Web Design](../../Skills/Web%20Development/Web%20Design.md). Colors represented by a series of three or six hexadecimal numbers, with the first group representing red, the second group as green, and the last as blue. On screen you're controlling the amount of red, green, and blue light in each pixel. So these numbers represent these values,
>
> **[4:44](https://www.linkedin.com/learning/computer-science-principles-digital-information/abstraction-of-numbers?u=76281980&t=284)** allowing you to increase or decrease each one, to give you millions of different color choices. So if you think of the rules of the number systems, you have a few things that are the same. You have the base number, which describes the maximum number of possible digits, and then you have multiple columns, that are incremented exponentially the further you go to the left to make larger values. This also works the other way, to make smaller numbers, too. With those rules, you can apply them to any base number, including two, which is the basis of the binary number system, and serves as the foundational way computers store, communicate, and process information.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Web Design](../../Skills/Web%20Development/Web%20Design.md) (1)
> **CLI Commands:** make (2), yarn (1)
> **Analogies:** for example (3)
> **UI Navigation:** go to (1)
> **Definitions:** is called (1)
> **Speakers:** - when (1)

#### [Binary numbers](https://www.linkedin.com/learning/computer-science-principles-digital-information/binary-numbers?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/computer-science-principles-digital-information/binary-numbers?u=76281980&t=0)** - [Voiceover] Binary states are the basis of how computers store, process and share information using states of on or off. Using the binary number system we can represent these states using a base two system with two digits, zero and one. Using the rules of number systems we can create a system for what a binary digit looks like. We have a maximum of two possible digits, zero and one. We then, also, have multiple columns that exponentially increase in value from right to left based on two, the base number of the system. If we count up from zero, we can see how binary begins to work. First, I start with zero, then I add one, making it one. If I add again, I've maxed out the possible number of digits in the first column, so I then carry that over to the next column and return back to zero in the first. We continue to add one, adding digits to the number and eventually get one that is several digits consisting of multiple ones and zeros. Using the formula, we can apply it to each column. We can then take each column and multiply the digit by the base number raised to the power of the column. Let's walk through that column by column. We have the number one zero zero one one. Starting from the right, we take the column which is two to the zero power, which is one and multiply it by the digit, which makes one.
>
> **[1:35](https://www.linkedin.com/learning/computer-science-principles-digital-information/binary-numbers?u=76281980&t=95)** The next column is two to the first power which is two. Multiply it by one, which is two. Next, we have two to the second power which is four, times zero is zero. Next, is two to the third power, which is eight times zero is zero and last, we have two to the forth power which is sixteen, times one is sixteen. Then, we add all of those together. Sixteen plus zero, plus zero, plus two plus one totaling nineteen. We can also do this in the other direction. Let's take the number twenty-three. We can use the formulas for the binary digit columns to covert the decimal number to binary. We would first need to find the largest power of two that is less than twenty-three, which is sixteen. You would then put a one in that column and subtract sixteen from twenty-three, leaving seven. The largest power of two in seven is four so we will put a one in that column and subtract from seven leaving three. The next largest power in three is two so we put a one in that column, and subtract from three leaving one, which is equal
>
> **[3:10](https://www.linkedin.com/learning/computer-science-principles-digital-information/binary-numbers?u=76281980&t=190)** to the next largest power, which is one. So using this algorithm, a computer can take a value that we would represent as a decimal number and can convert it into a format that can be natively stored and transmitted using ones and zeros. This conversion process is the basis for all encoding and decoding of digital information we work with every day.

> [!info]- Semantic Content
>
> **CLI Commands:** find (1)
> **Speakers:** - [voiceover] (1)

#### [Bit size and values](https://www.linkedin.com/learning/computer-science-principles-digital-information/bit-size-and-values?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/bit-size-and-values?u=76281980&t=1)** - With binary numbers, we can store values that we would ordinarily represent in decimal. In a format that the computer can store, send or receive. But as we think about values, the more digits that are in the number, the larger the value can be. So, let's take this binary number, one, zero. This is a two bit digit. Meaning that it contains two digits. Each one being a bit, a one or a zero. This two bit number can store four different values and has a maximum value of three. As we add additional digits, we increase the maximum value we can store in that binary number. Have you heard the term eight bit? Eight bit, 16 bit, 32 bit, 64 bit and higher, these are all representations of the number of digits that are available to store in a binary number. If we look at a eight bit number, we have eight columns, or eight possible digits. If we do the math for each column, we can store a maximum value of 255. If we add zero, which is a value of nothing, we can store a total of 256 values, from zero to 255. And what is two to the eighth power? It's 256. But 256 is not a very high number. So if we need to store a larger number, we need more bits. If we add more to make a 16 bit number, we can store up to a value of 65,535. Where 65,536 values including zero.
>
> **[1:40](https://www.linkedin.com/learning/computer-science-principles-digital-information/bit-size-and-values?u=76281980&t=100)** Need more? Let's double it to 32 bit. Now we can store 4,294,967,296 values.
>
> **[1:52](https://www.linkedin.com/learning/computer-science-principles-digital-information/bit-size-and-values?u=76281980&t=112)** 64 bit can store over 18 quintillion values. And the number gets larger and larger the more bits we add. Using these bits, a computer program can store values in memory. A programmer needs to balance the storage requirements of their applications to the amount that is available for the program. To help manage that, developers have different sizes and types of containers called variables that they can use to store information. Each variable type has a different bit size requirement. Meaning that the variable has a limited size that the programmer can store values in to. For example, a programmer might use a variable type that requires a single byte. That byte contains eight bits. So we can store values from zero to 255. It can only contain those values. And it can only contain whole numbers, meaning it can't carry a decimal. But 255 is not much so there are larger and larger types that programmers can use to store values. Each larger type reserves a different number of bits in the computer's memory. A larger container that uses 32 bits can store a bigger number. In this case a number as high as four billion. But what about negative numbers? When we write a negative number like negative five, we need to put a minus sign before the number. This sign needs to be captured as data for the computer to understand. So to store that sign, a bit is reserved for whether the number is positive or negative.
>
> **[3:29](https://www.linkedin.com/learning/computer-science-principles-digital-information/bit-size-and-values?u=76281980&t=209)** This creates a signed number. But in a 32 bit value, since we lose one bit for the sign, we can only use 31 bits to store the number. So the largest value, we can store a smaller. As a result, with 31 bits, we can only store a value of just over two billion. But with the bit used for the positive or negative sign, we had the same range as a number without a sign. A programmer can easily store one or few of these values without worrying about numbers. What about something like a spreadsheet? Let's assume a single cell can store a value using 64 bits. That's a number that can hold a lot of information and we can easily store positive, negative and even decimal numbers for us to do calculations with. 64 bits is equal to 8 bytes. So that seems harmless enough, but a spreadsheet can contain tons of data in it. In fact, [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) spreadsheets can contain over a million rows and more than sixteen thousand columns. That's over 17 billion cells of data. With each one requiring eight bytes, that's 137,438,953,472 bytes or 128 gigabytes of storage. Yikes, luckily programmers and computers have ways to compress and reduce the amount of memory that files and programs like spreadsheets have to take. But you can see how you can quickly consume a lot of memory.
>
> **[5:04](https://www.linkedin.com/learning/computer-science-principles-digital-information/bit-size-and-values?u=76281980&t=304)** So while it might seem like a computer can handle all the data you throw at it, it's not quite that simple. When a developer has to limit themselves to the available memory on a phone, which could be only one or two gigabytes, with a law that already used by the operating system, a lot of care needs to be taken in how to use the memory that is available and to avoid slowing down the system by taking our too much space.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Excel](../../Skills/Data%20Science/Microsoft%20Excel.md) (1)
> **Definitions:** is a  (2)
> **CLI Commands:** make (1)
> **Analogies:** for example (1)
> **Speakers:** - with (1)

#### [Overflow](https://www.linkedin.com/learning/computer-science-principles-digital-information/overflow?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/overflow?u=76281980&t=1)** - When the computer sets aside a specific amount of memory to store a value, it does so based on the number of bytes that are required. As more and more values need to be stored, more reservations are made in memory. So what happens when we run out of room to store value? We have a situation called overflow. Let's an 8-bit value. In this number we have eight bits to store a value. We keep flipping the bits to add more and more to the value that can be stored. But then we hit a situation where we have to add a ninth bit to the value. But since the amount of space reserved won't fit that, we get an overflow. Some overflows happen and you get an error. Like when you take a calculator and you try to get a number larger than the digits that can be displayed on the screen. But sometimes there is no error and what you get is something weird. What can happen is that the computer just throws away any digits beyond eight. So if I get a number like 255 and I add one to it, instead of getting 256, I get zero. Because the last bit is just, well, thrown away. So it seems like simple math like 186 plus 92 can yield the impossible answer of 22, not 278. Back in the 1990's, computers and programmers had a similar issue when for the entire century, years entered into computers using two digits. So 1985 was entered as eight five. 1999 as nine nine.
>
> **[1:34](https://www.linkedin.com/learning/computer-science-principles-digital-information/overflow?u=76281980&t=94)** The 19 part was just assumed. So what happened when 2000 hit? Only the last two digits were stored, so it would be zero zero which a computer would translate as 1900. This problem called the Y2K Bug or Year 2000 Bug, was fixed by having programs change to store years with the full four digits or more instead of just the last two. So we should be just fine until we hit the year 9999. But how are dates stored in the computer anyway? You guessed it using binary. In fact, a common way to store dates is to count the number of seconds since a specific date. For many systems and programming languages, dates are stored as the number of seconds after mindnight, January 1st, 1970. This is stored in a signed 32-bit binary number. It is signed because computers needed to store dates before 1970. So it used negative numbers to store it. The first digit in a 32-bit number stores the sign of the number. Zero for positive, one for negative. So for years, 32-bit dates have worked out perfectly fine. Each second another bit flips adding one to the number of seconds that have passed since, well, B.J. Thomas topped the music charts with Raindrops Keep Falling on My Head and Marcus Welby, M.D. was the most watched TV show in America. But on January 19th, 2038 at 3:14 UTC, or coordinated universal time,
>
> **[3:06](https://www.linkedin.com/learning/computer-science-principles-digital-information/overflow?u=76281980&t=186)** the last bit will need to flip. But since that is used to store the sign of the value, the day will all of a sudden become December 13th, 1901 8:45:52 p.m. And that's quite a time machine. The same thing happens with signed numbers. If we take a 32-bit sign number like 23,390 and add say 30,000 to it, we get negative 20,622, yikes! So while binary is the universal way computers store values, there are some limitations that need to be considered in how we store values of different sizes.

> [!info]- Semantic Content
>
> **Ports:** :14 (1), :45 (1), :52 (1)
> **Env Vars:** y2k (1), utc (1)
> **Speakers:** - when (1)


### 4. Encoding and Sending Text

[↑ Back to Table of Contents](#table-of-contents)

#### [ASCII and Unicode](https://www.linkedin.com/learning/computer-science-principles-digital-information/ascii-and-unicode?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/ascii-and-unicode?u=76281980&t=1)** - Using binary, we can represent values of different types in a format that is native to a computer. We can do the same with text. You just have to be a little more creative about how we do it. Maybe you've used a decoder ring. Using a decoder ring, you can take a message that contains letters, and using it find the corresponding number or symbol that is used for that letter. You can take a phrase like this one and for each unique letter, you have a symbol that represents it. Using this, you can convert each letter to the new code, and this is called encoding. You are taking the original text and are converting it to a unique code. On the other side, if you get a message that uses these symbols, I can take each symbol and using that same decoder ring I can match the symbol to the letter and decode the message back into the original format. Both the encoding and decoding process need to be identical and agreed upon at both ends. If one end has a different decoder ring than the other, we can't communicate. This agreed upon method is called a protocol and it is used at both ends of the communication. Now, instead of symbols, we can use numbers to represent our protocol. These numbers match uniquely to each character we want to communicate with but that's just the simple alphabet. We can represent that as uppercase characters and lowercase characters. Then, there's punctuation, common international characters Greek, special symbols, and block building symbols to draw boxed and lines on the screen
>
> **[1:36](https://www.linkedin.com/learning/computer-science-principles-digital-information/ascii-and-unicode?u=76281980&t=96)** plus there are some non-printed characters like a space, line return, backspace, and others. You now have a set of unique characters each with a corresponding number but remember, computers need to store numbers in binary, so each of these numbers are converted to a binary, and in this case, we have 256 characters which are stored in a single byte, or with eight bits. This single byte encoding system is called ASCII or American Standard Code for Information Interchange and was first developed in the early 1960s. Over time, the system expanded to include more characters, but at a certain point there were too many symbols or glyphs in the world to represent, that ASCII wasn't gonna cut it anymore. A new standard called Unicode uses multiple bytes to represent thousands and thousands of symbols from languages all around the world and even ancient symbols in languages from lost civilizations, and even some from science fiction. The more common characters require fewer bits to store them which saves space and time when storing and sending them. The less common characters require a little more. The web is standardized on the UTF8 format or eight bit Unicode transformation format. It is backwards compatible with ASCII and each character is represented using a prefix U and then is followed by a four digit hexadecimal number so the letter capital D is U zero zero four four. Four hexadecimal numbers require two bytes to store them
>
> **[3:10](https://www.linkedin.com/learning/computer-science-principles-digital-information/ascii-and-unicode?u=76281980&t=190)** or sixteen bits, so using just two bytes over 65,000 symbols can be encoded and decoded. This is called plain zero of Unicode. For more characters, additional bits are added creating new planes. Currently, there are three that are mainly used. Plane zero, plane one, and plane two. There are others that aren't used or can be customized going all the way up to plane sixteen. All in all, the entire breadth of Unicode can store 1,114,112 symbols called code points and that's a lot of letters. The Unicode is key in taking the way that you can I communicate every day using letters, symbols, and glyphs and representing them in a digital format using binary bits and as a standard protocol every computer can read and understand it.

> [!info]- Semantic Content
>
> **Env Vars:** ascii (3), utf8 (1)
> **Definitions:** is called (4)
> **CLI Commands:** find (1)
> **Speakers:** - using (1)

#### [Encoding formatted text](https://www.linkedin.com/learning/computer-science-principles-digital-information/encoding-formatted-text?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/computer-science-principles-digital-information/encoding-formatted-text?u=76281980&t=0)** - [Voiceover] While text contains the words we want to say, we use emphasis, color, size, and other [Typography](../../Skills/Data%20Science/Typography.md) elements to add energy and additional meaning to the words. This can use features like bold, italics, underlines, strikethroughs, various colors, and other ways to format text. But when you are encoding text in binary, there's no clear way to say you want this text to be bold and this text to be underlined. To do this, we need to let the computer know as it is encoding and decoding the data to start bolding letters starting at this point and to stop at this point. We can do that by using a unique set of characters that the program can read and decode, understanding that the special characters mark the start and the end of a specific format type. Thirty years ago, this was done by typing a specific letter when holding the control button. On a Mac, it was done using the old open Apple or closed Apple buttons. This would create a two-character combination like this. This two-character sequence denoted the start and the end of bold. Different combinations would be italic and underlined. When you use these, you can format text quite easily and add more style to your text. Today, we have languages like [HTML](../../Skills/Web%20Development/HTML.md) that are used to send and store information. Instead of two-character sequence, HTML uses tags, which are unique combinations of letters that people can use to mark up their text.
>
> **[1:35](https://www.linkedin.com/learning/computer-science-principles-digital-information/encoding-formatted-text?u=76281980&t=95)** This is why HTML is called a markup language. You are denoting specific areas and are telling the program that will read the document to treat certain elements differently than others. So instead of a two-character sequence, you would have a tag that is surrounded by pointed brackets with a specific [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) or phrase within it to say what type it is. Then you would define the end of the region using a closing tag, which adds a forward slash in the code. Using these special combinations of characters, you can format or define multiple types of text, including emphasis, color, numbered lists, regions of document and tons more. Markup languages like HTML give your document structure, so the application that reads it can understand what different parts of the documents are and how they are related to each other. This gives your document more context and applications like web browsers can display it and work with it more intelligently. But, it all comes down to ones and zeroes. All the characters in the tags are represented as UTF-8 characters, which have corresponding numbers, which are translated to binary to be stored, transmitted, and processed by a computer.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (4), [Typography](../../Skills/Data%20Science/Typography.md) (1), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1)
> **Env Vars:** html (4), utf (1)
> **Definitions:** is called (1)
> **Speakers:** - [voiceover] (1)


### 5. Working with Large Amounts of Data

[↑ Back to Table of Contents](#table-of-contents)

#### [File sizes and bytes](https://www.linkedin.com/learning/computer-science-principles-digital-information/file-sizes-and-bytes?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/file-sizes-and-bytes?u=76281980&t=1)** - The more and more information you need to store, the more bits you need to store it. Data has a unit of measure just like distance. You measure distance using inches, feet, yards, and miles. And in metric you use meters, centimeters, and kilometers. The prefixes that are used in metric like kilo are also used to help measure the size of data. Let's start with storage and size first. We know that the smallest amount of storage is a single bit. A single one or a zero off or on. We group these in sets of eight bits, which is called a byte but what's smaller than a byte? Well a nibble of course. A nibble is half of a byte, or four bits. The byte is the base form of measurement for data size. The same as meters when we measure distance. From this base size we can use prefixes to show magnitude of size. Measurement and data size is done by multiples of 1,000. But not in the 1,000 that you're used to. Instead of 1,000, the number 1,024 is used. Why? Because 1,000 is decimal or uses a base ten number system. Since we're talking about binary we need to use numbers that are more aligned with a base two number system. So although kilo means 1,000 in distance, weight, wavelength, and other units of measure. When we talk about data size it means 1,024. You may hear of a term called kibibytes. This is the technically accurate way to represent 1,024.
>
> **[1:37](https://www.linkedin.com/learning/computer-science-principles-digital-information/file-sizes-and-bytes?u=76281980&t=97)** But for the most part, kilo is used to represent the same thing. So one kilobyte is equal to 1,024 bytes. That is the same as about two to three paragraphs of text. When you abbreviate kilobyte, you use either capital K, capital B, or lowercase, capital B. The capital B is important because we're talking about a byte not a bit. A lowercase B is used to represent a bit. In a bit you'll see how that can be very different. The next size up is a megabyte. A megabyte is 1,024 kilobytes. You can store the contents of about four books with a couple hundred pages each in a single megabyte. Next is a gigabyte, a gigabyte is 1,024 megabytes. With a gigabyte I can now store over 4,000 books. Then there's a terabyte, a terabyte is 1,024 gigabytes. Over four and a half million books can be stored in a single terabyte. Even larger is a petabyte, which is 1,024 terabytes. That is 1,125,899,906,842,624 bytes!
>
> **[3:03](https://www.linkedin.com/learning/computer-science-principles-digital-information/file-sizes-and-bytes?u=76281980&t=183)** That is a lot of bytes. It is so many bytes that over 4.6 billion books can be stored all in a single petabyte. You can get ever large with sizes such as exabyte, zetabyte, and yottabyte. But don't expect your next computer to store that much on it As the need for more storage increased, new ways to store more information needed to be invented. Over time, starting with punched cards through magnetic media, optical, solid state drives, and now [Cloud Storage](../../Skills/Cloud%20Computing/Cloud%20Storage.md). The ability to store data gets larger and larger. With that, we now need to have a way to transmit and send that information. This is called the bandwidth. A common Ethernet connection can send one gigabit per second, but notice how that's spelled. It's bit, not byte. So you aren't sending one gigabyte per second, you're sending one gigabit per second. Or 128 megabytes per second. The same prefixes for size are applied to bandwidth. So you have kilobits per second, megabits per second and so on. Each one is 1,024 times larger than the other. But remember, that they're measured using bits not bytes.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Storage](../../Skills/Cloud%20Computing/Cloud%20Storage.md) (1)
> **Definitions:** is a  (5), is called (2)
> **Analogies:** just like (1), such as (1)
> **Versions:** 4.6 (1)
> **Speakers:** - the (1)

#### [Text compression](https://www.linkedin.com/learning/computer-science-principles-digital-information/text-compression?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/computer-science-principles-digital-information/text-compression?u=76281980&t=0)** - With larger and larger amounts of content, we need to have ways to store it and transmit it. The larger it gets the more storage it takes to manage it, and more bandwidth is needed to reduce the amount of time it takes to transmit it. You can make the storage and transmission method larger, or you can make the data smaller. Compression is exactly that. It allows data to occupy a smaller amount of space, but at the same time, preserve the original data through compression protocols that encode and decode the compressed file. When we write text we write the words that are part of the message. These words convey the meaning of the sentence. The computer though doesn't necessarily care about the meaning of a sentence, but instead focuses on the encoding of each character as a piece of data. So if you look at this text, it has exactly 1,934 characters, including spaces. We can look for common combinations of characters and swap them out with a unique character. Since there are thousands of Unicode characters available, we can swap them with any of these. In this case, I could look for common phrases or combinations of characters, Then replace them with other Unicode characters. I can do this over multiple passes to further reduce the number of characters with more and more representations of common patterns. What we have build is a dictionary of common words, and we have defined the replacements. This is the algorithm of the compression and we can use this as the key for
>
> **[1:35](https://www.linkedin.com/learning/computer-science-principles-digital-information/text-compression?u=76281980&t=95)** compressing and decompressing the text using these various phrases. With very long documents, the storage requirements of the dictionary will be far lower than the storage requirements for the dozens, hundreds, or even thousands of times those character combinations can appear in a document. So what might be a small savings with a small piece of text could be a huge savings for larger sets. The key is to extract from the words and the meaning of the text, and look at the characters only and think about how each one of them is stored. Using a computer program, you can search all the characters of the piece of text and find how many times unique combinations are repeated in a document, and then replace the ones with the largest number of instances. But you can keep going, you can perform multiple passes to analyze, compress, reanalyze, compress, and so on.

> [!info]- Semantic Content
>
> **CLI Commands:** make (2), find (1)
> **Definitions:** is a  (1)
> **Best Practices:** the key is (1)
> **Speakers:** - with (1)

#### [Encoding images](https://www.linkedin.com/learning/computer-science-principles-digital-information/encoding-images?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/computer-science-principles-digital-information/encoding-images?u=76281980&t=0)** - Documents with words contain individual characters. And each of those characters is encoded into a digital format, and is stored or transmitted using binary numbers. The same happens with images. But instead of characters, it is based on pixels. When you have an image, it is broken up into individual pixels. Each pixel defines the color that needs to be shown on the screen to render that pixel correctly. Images that are based on pixels are called bitmaps. Let's take this image for instance. It is divided into multiple rows and columns of pixels. Each pixel needs to store the value of three colors, red, green and blue, in that order. On a screen, each pixel actually has three emitters, one for each color, red, green and blue. When you store the values of each color, you are telling that unique pixel how bright to make each unique color inside. This is called RGB, and it is how most screens work and display graphics. Each of these pixels needs to store these three color values. One simple way to do that is to store the value of each color, red, green and blue, as a two-digit hexadecimal number. A two-digit hexadecimal number can be stored in a single byte, so for three colors, you would need three bytes per pixel. Each pixel then stores the unique combinations of red, green and blue as a number, which is then encoded to binary.
>
> **[1:36](https://www.linkedin.com/learning/computer-science-principles-digital-information/encoding-images?u=76281980&t=96)** So, for a picture that is HD resolution, which is 1920 by 1080, that is 2,073,600 pixels of data to store. And using the example we talked about before, it would require 6,220,800 bytes, or about 5.9 megabytes to store that image. Now think about 4K. That is four times the size of HD. So now we have 3,840 by 2,160, or around 8.2 million pixels. Requiring 24 million bytes, or 23 megabytes to store that image. With real image files there is some additional information that is stored in them, like the software that was used to make them, the owner of the file, and other information stored inside of it. So actual images will be a little bit larger than this example. Now that is a single image. Think about video. Let's say you have a movie that is showing 30 frames per second. That means you are showing 30 individual images each second the video is playing. An HD video that is a minute long would be 1,800 individual images that are shown in that minute. Using our RGB example above, that would require 11 billion bytes, or 10.42 gigabytes. For just one minute. 4K video, you're looking at over 44 billion bytes, or 41 gigabytes and that doesn't even include the audio. Now this is just a working example of how to encode images. When you work with image files, there are
>
> **[3:10](https://www.linkedin.com/learning/computer-science-principles-digital-information/encoding-images?u=76281980&t=190)** many different ways that an image can be encoded. There are formats like TIF that can store image data and can be encoded and decoded using that image format. There is one other way to store image data. And that is with vectors. Instead of storing individual pixels vectors store pictures using points. Let's take this as an example. Here we have two images side by side. On the left we store the image data using pixels, so each unique pixel has to have unique color data that needs to be stored. On the right, the image is stored as a vector. So instead of pixels, the points on the boxes are encoded based on a coordinate system. The result is a much smaller file since it only contains point information for the boxes. The other advantage is that if you make the image bigger, it can scale easily and redraw the lines proportionally based on how you've re-sized the image. With a bitmap you don't have that information, so the image gets distorted or pixelated, as it is called sometimes. There is a limitation though. The more complex you make your vector, the more data it requires. And you can't really represent photographs in vector form. Web browsers and apps can work with both formats. For example, a web browser can work with bitmap formats like JPEG, PNG of GIF. It can also work with vector formats like SVG. Both of these are ways that a browser can decode image files and render them for you to see.

> [!info]- Semantic Content
>
> **Env Vars:** rgb (2), tif (1), jpeg (1), png (1), gif (1)
> **Definitions:** is a  (4), is called (2)
> **CLI Commands:** make (4)
> **Versions:** 5.9 (1), 8.2 (1), 10.42 (1)
> **Analogies:** for instance (1), picture (1), for example (1)
> **Cross-References:** we talked about (1)
> **Speakers:** - documents (1)

#### [Image compression and file formats](https://www.linkedin.com/learning/computer-science-principles-digital-information/image-compression-and-file-formats?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/image-compression-and-file-formats?u=76281980&t=1)** - Images and photographs can take up a lot of space depending on the size and amount of color accuracy that needs to be captured in the image. In theory, there are an infinite number of colors that you can create through variations of red, green, and blue light. But at a certain point, people can't tell the subtle differences between colors. It is like when you go to the home improvement store to buy paint. You look at the thousands of color swatches that line the wall. You might take two colors and put them side by side and say, "these are different"? Take these colors for example. These are actually two different colors. The color on the left is slightly redder and greener than the color on the right. But you probably couldn't tell the difference, right? That's one trick that is used to reduce the size of photographs and images. Reduce the number of color variations. One popular way to do that is to look at the GIF format. You can pronounce it gif or jif and there's actually quite a debate online as to which is right, but GIF is based on a total number of 256 colors. The image can use either a standard 256 color palette or it can select 256 colors from the 24-bit RGB color space. Here's how it works. Here we have a photograph as it was originally processed. There are lots of color variation in it and the image can be compressed using the GIF image format. The first option is to use the standard GIF palette of colors, and define the closest color for each pixel
>
> **[1:35](https://www.linkedin.com/learning/computer-science-principles-digital-information/image-compression-and-file-formats?u=76281980&t=95)** in the original file and save it using that color. The result is an image that has the detail of the original, but has far fewer variations in color. The other way to encode using a GIF format is to find the 256 most used colors in the image and to build the palette using those. Then convert each pixel to the closest color. The result is much more accurate, but till has lower color variation. With the colors converted, the file is then compressed using a lossless format called LZW. Lossless compression means that it can reduce the file size further without degrading the visual quality of it. So when it is decoded from the compression, it is exactly as it was coded. Another format used for images in JPEG. Unlike GIF though, JPEG has a variable amount of compression you can apply to it that lets you trade off size for details. JPEG compression is lossy though, meaning that as it compresses to reduce the file size, it can not be uncompressed into the exact original format. It'll be lossy or lose details when it is opened and displayed again. Using the JPEG format you can define the amount of loss in detail when the image is compressed. Ranging from little to no loss of detail or significant amounts. Another format you'll encounter is ping. PNG or portable network graphics. This format is an improved version of the GIF format
>
> **[3:09](https://www.linkedin.com/learning/computer-science-principles-digital-information/image-compression-and-file-formats?u=76281980&t=189)** where pixels can contain 24-bit RGB color values or 32-bit values that also includes transparency, allowing images or content that appears behind it to show through the image. All these formats we have are specific to representing images on screens. There are other formats that are used for print, photography and more. For instance in print, color is stored by the amount of various types of inks that are used in the printing process. Unlike with light, pigment uses different colors to build the rainbow of colors that can be created. With CMYK or cyan, magenta, yellow and black as the primary colors. For photography, camera sensors capture light information that isn't processed into specific colors. As a result these formats, sometimes called RAW formats, contain data not pixels and need to be processed using software to create the color for each pixel. The RAW file stores the radiometric characteristics of the picture. These can be things such as light intensity, color and dynamic ranges within the subject captured by the image sensor. Image files can vary in type, context, and format. Pixel based images can rely on compression formats that can alter the balance between size and color or size and detail. For screens though, it all comes down to how each format is encoded to let the pixel know how much light to display
>
> **[4:43](https://www.linkedin.com/learning/computer-science-principles-digital-information/image-compression-and-file-formats?u=76281980&t=283)** in red, green, and blue.

> [!info]- Semantic Content
>
> **Env Vars:** gif (7), jpeg (4), rgb (2), raw (2), lzw (1)
> **Analogies:** for example (1), for instance (1), picture (1), such as (1)
> **Definitions:** is an  (2), means that (1)
> **CLI Commands:** find (1)
> **UI Navigation:** go to (1)
> **Speakers:** - images (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Summary](https://www.linkedin.com/learning/computer-science-principles-digital-information/summary?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/computer-science-principles-digital-information/summary?u=76281980&t=1)** - The basis for everything we do with computers is taking what we work with in the physical world, like images, text, numbers, symbols, and more, and abstract it into a format that computers can process, store, and transmit. Using binary bits, states of on or off, information can be encoded and decoded using standardized protocols. This allows information to be saved and retrieved or sent and received. But there are some limitations like working within bit sizes, preventing overflows, and conforming to encoding protocols like ASCII or Unicode. But with binary, it is possible to take anything we can represent in the real world and abstract it into a native format for computers. Understanding how this process works is key to understanding how information is transmitted over the internet, how to program and build applications that use computer resources, such as memory, storage and equipment, and save and work with data to perform calculations and analysis. Yes or no, on or off, one or zero. It really all comes down to that and you can build anything on top of that using computer science.

> [!info]- Semantic Content
>
> **Env Vars:** ascii (1)
> **Analogies:** such as (1)
> **Speakers:** - the (1)


## Skills Covered

- Computer Science

## Path Context

### In [Cybersecurity Fundamentals](../../Paths/Cloud%20Computing/Learning%20Paths/Cybersecurity%20Fundamentals.md)
**1 of 12** | [Computer Science Principles- The Internet](Computer%20Science%20Principles-%20The%20Internet.md) →

### In [Networking and Administration Fundamentals](../../Paths/Cloud%20Computing/Learning%20Paths/Networking%20and%20Administration%20Fundamentals.md)
**1 of 10** | [Computer Science Principles- The Internet](Computer%20Science%20Principles-%20The%20Internet.md) →

### In [Software Development Fundamentals](../../Paths/Software%20Development/Learning%20Paths/Software%20Development%20Fundamentals.md)
**1 of 10** | [Computer Science Principles- The Internet](Computer%20Science%20Principles-%20The%20Internet.md) →

## Appears In

- [Cybersecurity Fundamentals](../../Paths/Cloud%20Computing/Learning%20Paths/Cybersecurity%20Fundamentals.md)
- [Networking and Administration Fundamentals](../../Paths/Cloud%20Computing/Learning%20Paths/Networking%20and%20Administration%20Fundamentals.md)
- [Software Development Fundamentals](../../Paths/Software%20Development/Learning%20Paths/Software%20Development%20Fundamentals.md)

## Related Courses

_Courses sharing skills:_

- [Computer Science Principles- Programming](../Software%20Development/Computer%20Science%20Principles-%20Programming.md) — Computer Science
- [Computer Science Principles- The Internet](Computer%20Science%20Principles-%20The%20Internet.md) — Computer Science

---

[↑ Back to top](#)