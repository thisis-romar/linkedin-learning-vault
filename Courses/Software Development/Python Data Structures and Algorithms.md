---
type: course
cssclasses:
  - lle-course
  - lle-level-intermediate
slug: python-data-structures-and-algorithms
url: "https://www.linkedin.com/learning/python-data-structures-and-algorithms"
duration_minutes: 139
duration: 2h 19m
level: Intermediate
updated: 12/21/2023
learners: 229277
skills:
  - Data Structures
  - Python (Programming Language)
  - Algorithms
exercise_files: true
thumbnail: "https://media.licdn.com/dms/image/v2/D560DAQHAyPtS4ZsHfA/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1703185888414?e=2147483647&amp;v=beta&amp;t=WHBvb3WEBoRNl6tLPhqnpUKrZFPgR1f4qkJmHmwvg-s"
linkedin_topic: Software Development
learning_paths:
  - '[Advance Your Skills in Python](../../Paths/Software%20Development/Learning%20Paths/Advance%20Your%20Skills%20in%20Python.md)'
  - '[Master Python for Data Science](../../Paths/Database%20Management/Learning%20Paths/Master%20Python%20for%20Data%20Science.md)'
prev_courses:
  - '[Python- Design Patterns](Python-%20Design%20Patterns.md)'
  - '[Advanced Python- Working with Databases](Advanced%20Python-%20Working%20with%20Databases.md)'
next_courses:
  - '[Python Automation and Testing](Python%20Automation%20and%20Testing.md)'
  - '[Python Data Structures- Linked Lists](Python%20Data%20Structures-%20Linked%20Lists.md)'
path_nav: '[{"path":"Advance Your Skills in Python","position":3,"total":7,"prev":"Python- Design Patterns","next":"Python Automation and Testing"},{"path":"Master Python for Data Science","position":4,"total":8,"prev":"Advanced Python- Working with Databases","next":"Python Data Structures- Linked Lists"}]'
path_count: 2
tags:
  - course
  - topic/software-development
  - topic/database-management
  - skill/data-structures
  - skill/python-programming-language
  - skill/algorithms
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Software%20Development/Python%20Data%20Structures%20and%20Algorithms.md)

![Python Data Structures and Algorithms](https://media.licdn.com/dms/image/v2/D560DAQHAyPtS4ZsHfA/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1703185888414?e=2147483647&amp;v=beta&amp;t=WHBvb3WEBoRNl6tLPhqnpUKrZFPgR1f4qkJmHmwvg-s)

# Python Data Structures and Algorithms

> Software developers know that efficient underlying architecture is essential to the technologies we use every day. Knowledge of data structures and the algorithms which they support helps developers choose the most suitable solution for a given context, making them better programmers who stand out to their company, clients, or prospective employers. In this course, leveraging the Python programmin

> [LinkedIn Learning](https://www.linkedin.com/learning/python-data-structures-and-algorithms) | 2h 19m | Intermediate | 229K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (2 videos)
  - [Python data structures and algorithms in action](#python-data-structures-and-algorithms-in-action)
  - [What you should know](#what-you-should-know)
- [**1. Pathfinding Algorithms in a Maze Game**](#1-pathfinding-algorithms-in-a-maze-game) (2 videos)
  - [Understand the example application](#understand-the-example-application)
  - [Navigate the GUI](#navigate-the-gui)
- [**2. The Stack Data Structure**](#2-the-stack-data-structure) (3 videos)
  - [Understand the stack data structure](#understand-the-stack-data-structure)
  - [Build a stack class in Python](#build-a-stack-class-in-python)
  - [Solution: Reverse a string using a stack](#solution-reverse-a-string-using-a-stack)
- [**3. The 2D List Data Structure**](#3-the-2d-list-data-structure) (5 videos)
  - [Understand the 2D list data structure](#understand-the-2d-list-data-structure)
  - [Represent a maze as a 2D list](#represent-a-maze-as-a-2d-list)
  - [Read a maze from a text file](#read-a-maze-from-a-text-file)
  - [Challenge: Read and display a maze from a text file](#challenge-read-and-display-a-maze-from-a-text-file)
  - [Solution: Read and display a maze from a text file](#solution-read-and-display-a-maze-from-a-text-file)
- [**4. Depth-First Search Algorithm**](#4-depth-first-search-algorithm) (6 videos)
  - [Understand the depth-first search algorithm](#understand-the-depth-first-search-algorithm)
  - [Visualize depth-first search on a grid](#visualize-depth-first-search-on-a-grid)
  - [Use the Grid Tracer app](#use-the-grid-tracer-app)
  - [Code a depth-first search in Python](#code-a-depth-first-search-in-python)
  - [Challenge: Trace the path of a depth-first search](#challenge-trace-the-path-of-a-depth-first-search)
  - [Solution: Trace the path of a depth-first search](#solution-trace-the-path-of-a-depth-first-search)
- [**5. The Queue Data Structure**](#5-the-queue-data-structure) (3 videos)
  - [Understand the queue data structure](#understand-the-queue-data-structure)
  - [Build a queue class in Python](#build-a-queue-class-in-python)
  - [Solution: Practice queue methods](#solution-practice-queue-methods)
- [**6. The Breadth-First Search Algorithm**](#6-the-breadth-first-search-algorithm) (5 videos)
  - [Understand the breadth-first search algorithm](#understand-the-breadth-first-search-algorithm)
  - [Visualize breadth-first search in a grid](#visualize-breadth-first-search-in-a-grid)
  - [Code a breadth-first search in Python](#code-a-breadth-first-search-in-python)
  - [Challenge: Trace the path of a breadth-first search](#challenge-trace-the-path-of-a-breadth-first-search)
  - [Solution: Trace the path of a breadth-first search](#solution-trace-the-path-of-a-breadth-first-search)
- [**7. The Priority Queue Data Structure**](#7-the-priority-queue-data-structure) (3 videos)
  - [Understand the priority queue data structure](#understand-the-priority-queue-data-structure)
  - [Use the heap module to implement a priority queue](#use-the-heap-module-to-implement-a-priority-queue)
  - [Solution: Heapq methods practice](#solution-heapq-methods-practice)
- [**8. The A* Search Algorithm**](#8-the-a-search-algorithm) (5 videos)
  - [Understand the A* search algorithm](#understand-the-a-search-algorithm)
  - [Visualize the A* algorithm](#visualize-the-a-algorithm)
  - [Code the A* algorithm in Python](#code-the-a-algorithm-in-python)
  - [Challenge: Trace the path of an A* search](#challenge-trace-the-path-of-an-a-search)
  - [Solution: Trace the path of an A* search](#solution-trace-the-path-of-an-a-search)
- [**Conclusion**](#conclusion) (2 videos)
  - [Pathfinding algorithms in the course maze GUI](#pathfinding-algorithms-in-the-course-maze-gui)
  - [Parting comments and what comes next](#parting-comments-and-what-comes-next)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Python data structures and algorithms in action](https://www.linkedin.com/learning/python-data-structures-and-algorithms/python-data-structures-and-algorithms-in-action?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/python-data-structures-and-algorithms-in-action?u=76281980&t=0)** - [Instructor] Imagine if your sat-nav took a whole day to calculate your route, or a search engine took an hour to find a page of results for your search query. Efficient [Algorithms](../../Skills/Software%20Development/Algorithms.md) and the [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) which they depend on, are an intrinsic part of the modern world. Without them, most of the technology we take for granted would simply not be possible. Data structures and algorithms provide an excellent mental framework for thinking about software problems, along with a powerful set of tools, which can be applied in many seemingly diverse areas. Knowledge of data structures and algorithms is required to work at many major tech companies, such as [Google](../../Glossary/Service/Google.md), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md), Amazon, and [Facebook](../../Glossary/Service/Facebook.md) et cetera, and for good reason. These companies understand how this knowledge can provide solutions to problems that can be several orders of magnitude, more efficient and therefore more cost effective than naive solutions. Hi there, I'm Robin Andrews. I'm a computer science teacher from the UK and I run an education business called Compucademy. I invite you to join me on my course on [LinkedIn](../../Skills/Web%20Development/LinkedIn.md) learning, where we will learn about some of the most important data structures and algorithms, in a fun and accessible way using the [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) programming language.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (4), [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) (4), [Google](../../Glossary/Service/Google.md) (1), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Facebook](../../Glossary/Service/Facebook.md) (1)
> **CLI Commands:** find (1), python (1)
> **Analogies:** imagine (1), such as (1)
> **Prerequisites:** required to (1)
> **Speakers:** - [instructor] (1)

#### [What you should know](https://www.linkedin.com/learning/python-data-structures-and-algorithms/what-you-should-know?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/what-you-should-know?u=76281980&t=0)** - [Instructor] In order to get the most out of this course, there's some prior knowledge you're going to need to have of [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md). So this isn't a beginner's course. You're going to need to know how to run Python scripts. You're going to need to be familiar with an IDE of some sort, even if it's just IDLE, which comes with Python by default, or something like PyCharm, or even Visual Studio. You're going to need to know the basics like print statements, variables, for loops, while loops, functions, and maybe even some [object-oriented programming](../../Skills/Software%20Development/Object-Oriented%20Programming%20(OOP).md). Although that last item isn't essential, as we will cover everything we need related to object-oriented programming as it comes up.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (3), [Object-oriented programming](../../Skills/Software%20Development/Object-Oriented%20Programming%20(OOP).md) (2)
> **CLI Commands:** python (3)
> **Env Vars:** ide (1), idle (1)
> **Tools:** pycharm (1), visual studio (1)
> **Speakers:** - [instructor] (1)


### 1. Pathfinding Algorithms in a Maze Game

[↑ Back to Table of Contents](#table-of-contents)

#### [Understand the example application](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-example-application?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-example-application?u=76281980&t=0)** - In this video, we're going to take a look at the GUI, that's graphical user interface, we've provided for this course. The aim of the GUI is to give you a high-level conceptual understanding of pathfinding [Algorithms](../../Skills/Software%20Development/Algorithms.md), which use the [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) you're going to learn about. There are two modes for the GUI, game and explore. In game mode, you can simply play a fun maze game, a bit like Pac-Man, and get a sense of how your virtual opponent uses three different pathfinding algorithms to beat you in finding a piece of treasure. In explore mode, you can see the path taken from an individual position to a goal position using those same algorithms in several different mazes we've provided for you as text files. So the first thing I'm going to do is to create a PyCharm project. Now, it's by no means obligatory to use PyCharm, It just happens to be my preferred IDE for this kind of project. You can use whatever IDE you prefer. So I'm going to create a project, because in PyCharm, you can't work without a project, so I'm going to create a new project. And I'm going to navigate using this little folder icon. And I'm going to go to my desktop. And I'm going to select exercise files as the top level folder in my project, so that would then be the root of my project. And then I get some options for which interpreter. I'm going to use my already-installed [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) 3.8. And create the project. And it says here, do I want to create it from sources,
>
> **[1:33](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-example-application?u=76281980&t=93)** because there's already files there, so it's not an empty project, so I select yes. Okay, and then I'm just going to do a couple of things to set up. I prefer to have slightly less space taken up by my project directory over there, so I'm going to shrink the size of that area on the left. And then I'm going to click on the arrow where it says exercise files, and that will open up the top level folder. And you can see we've got, at the moment, just two other folders, which we'll be adding to as we progress. But the one we want to open is GUI code. And let's look at the game first. So that's maze_gui_game.py, I'll double click on that. And you can see it opens up in the main window here. Now the keyboard shortcut I use to run the file that I'm in is control shift F10. That may vary on your system. And you can also do it by using the run menu at the top. Okay, so this is the maze GUI. It's basically a bit like Pac-Man, but it's not actually Pac-Man, because Pac-Man uses different algorithms to this. So you can see few things on the screen. Let me just talk you through them. So we've got some buttons at the top, so we can reset. We can decide whether we want the path to be shown or not, and I'll demonstrate that in a moment. And then we have a choice of three algorithms, depth-first search, breadth-first search, and A star. So probably just easier if I just show you how it works. So I press S, and the opponents start looking for the treasure, you can see that yellow treasure at the top. And I'm also looking for the treasure,
>
> **[3:05](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-example-application?u=76281980&t=185)** and I'm racing my opponent to it, who is currently using depth-first search, which is not great for him in this context. Okay, let's try a different algorithm. Breadth-first search. Press S to start, and just notice the pattern of exploration that my opponent is using. It's different from what he was doing, or he/she/it it was doing for depth-first search. And again, let's look at another one, which is A star. Now, this is the most effective one, where the opponent goes straight for the goal, and it's quite hard to beat. If the opponent is closer than you, then he's likely to get there before you. Start again. Okay, so that's how the game works. and I set it so that... I think that first to three is how I've set it. You can change that in the configuration. So let me talk about configuration now. So that's the basic idea. You've got this maze game, and you're trying to beat your opponent to find the treasure. And, then looking at the code. Very important file here is config, okay? So first of all, we can change our maze. So at the moment, I'm using Pac-Man maze, let's looking at a different one. Let's look at, for example... I've got one called wide maze. We'll use that one. And then there's just a few other constants here that are used throughout the GUI. So we can change the speed, for example. That's the number of milliseconds between frames. Target score.
>
> **[4:39](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-example-application?u=76281980&t=279)** Okay, so I set it to three, the first to three will win. And then just a few other things, most of which you don't want to touch. Sound, we've got some sound in there, some retro sound effects, which you can play if you install the playsound module, which... Let me just show you where that is in the code. In my imports. Okay, so import playsound. Now this does not come with Python as standard, so you would have to, if you want the sounds, you would have to import that module using pip by doing pip install playsound. So if you run it again, now, you'll see the maze will have changed. So we've got a different maze, but everything else is the same. So we can press S to start. And I'm going to, I'm the green one, green block up there, and I'm trying to find the yellow coin, or the yellow treasure. And of course, because my opponent was closer, they got there first. Breadth-first search. As well as playing the game, you also want to be trying to think about the pattern of the particular search that your opponent is using. So breadth-first search is a little bit like flood fill. It's like moving out from a central point to all of the other squares within a certain distance from the initial square, according to what's possible with the various obstacles, and we're going to go into a lot more detail about how that works. A star is the most direct, like I said before. So if we started with A star... So using A star, that's going to be the most effective opponent, the most likely to beat you.
>
> **[6:14](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-example-application?u=76281980&t=374)** So spend a bit of time playing with this, have some fun, but also, you know, use it as a way to get a very kind of high-level conceptual understanding of the algorithms. And later on, we'll give you a much more kind of nuts and bolts description of how they work.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (6), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (2), [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) (1)
> **Env Vars:** gui (6), ide (2), f10 (1)
> **CLI Commands:** python (2), find (2), pip (2)
> **Tools:** pycharm (3)
> **UI Navigation:** click on (2), go to (1)
> **Analogies:** for example (2), it's like (1)
> **Prerequisites:** install (2), set up (1)
> **Exercise Files:** exercise files (2)

#### [Navigate the GUI](https://www.linkedin.com/learning/python-data-structures-and-algorithms/navigate-the-gui?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/navigate-the-gui?u=76281980&t=0)** - [Instructor] In the last video, we looked at the game mode of the GUI. In this video, we're going to look at the explore mode. So I'm going to close off maze_gui_game.py and instead open up maze_gui_explore.py. And I'm also going to go into configure and select a different maze. So the way you do that is you comment out the one that you don't want, and then the one that you do want, you can select, and let's do diagonal 23 by 23. I'm using the keyboard shortcut there, control forward slash. You could, in principle, just do it by deleting the pound sign but that's a little bit more once you know the keyboard shortcut. So we've now selected a different maze file. Now if I was to do control F 10 from this file, it would actually treat this as the entry point for the project, and we're trying to run this file, which wouldn't do much. So if you're going to do control F 10, you want to do it from your main file, so control F 10. Now the way this works is I can click to place my treasure in my maze. Okay so, once I've clicked, I then press S, and the opponent will use whichever algorithm is selected to try and find that treasure. So this is using DFS. Okay, and the treasure is found. So let's reset and do that again, and I just want to show you what path does as well because I haven't mentioned that yet.
>
> **[1:31](https://www.linkedin.com/learning/python-data-structures-and-algorithms/navigate-the-gui?u=76281980&t=91)** So we can press S to start, and then if I press path, then the path is not displayed. So there's no trail left, but I can turn it back on, and that's how that works. So depth first search is not getting there particularly quickly. (chuckles) Just missed it. Okay, and you'll understand better why it's taking the particular path that it's taking once we've looked at how the algorithm works in detail. Now let's do the same with breadth first search. So I've placed my treasure, and then press S, and you get a very different type of search band.
>
> **[2:30](https://www.linkedin.com/learning/python-data-structures-and-algorithms/navigate-the-gui?u=76281980&t=150)** And finally, let's look at A star. So if we put the treasure position to last time but we use A star, you'll see that A star got there in a much more efficient way. So how you find this GUI both fun to use and a useful aid in learning about the [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) and [Algorithms](../../Skills/Software%20Development/Algorithms.md) taught in this course. If any point, you're having trouble the kind of high level, conceptual understanding of these algorithms, those three, depth first search, breadth first search, and A star, then, by all means come back and play around with the GUI just to kind of develop that more intuitive high level understanding if you're getting bogged down in the details.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (2), [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) (1)
> **Env Vars:** gui (3), dfs (1)
> **File Paths:** maze_gui_game.py (1), maze_gui_explore.py (1)
> **CLI Commands:** find (2)
> **Code Identifiers:** maze_gui_game (1), maze_gui_explore (1)
> **Cross-References:** in the last (1)
> **Prerequisites:** configure (1)
> **Speakers:** - [instructor] (1)


### 2. The Stack Data Structure

[↑ Back to Table of Contents](#table-of-contents)

#### [Understand the stack data structure](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-stack-data-structure?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-stack-data-structure?u=76281980&t=0)** - [Instructor] Stacks are a very important data structure in programming and computer science. Think of a stack of plates. The top plate is the only easy access point, whether you want to add a new plate or remove an existing one. A stack is a data structure in which all insertions and deletions are made at one end called the top of the stack. The stack is a LIFO data structure that's last in first out, and it's well worth remembering this acronym. So the last element to be added is the first element to be removed. And we have some common stack operations, which are push, which is adding an item to the top of the stack. Pop, which is removing an item. Peak is when we want to see what's on the top of the stack where we don't want to remove it. And also it's very useful to have a method for checking if the stack is empty. So on this slide, we have a visual representation. It's worth noting that sometimes even though we call it the top of the stack, depending on the implementation, it may turn out to be the left-hand side or the right-hand side. So the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) top doesn't necessarily mean vertically out the top. And finally, we have some applications of the stack. Now this is just a small selection, just to give you a flavor. So inside of computers, we use reverse Polish notation for evaluating arithmetic expressions. Stacks are used for syntax parsing. And in a CPU, there's a thing called a cold stack, which holds frames containing all of our local variables for each function code that we make. And that becomes particularly relevant with recursion, which we're not going to go into much in this course,
>
> **[1:32](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-stack-data-structure?u=76281980&t=92)** but it's good to be aware of it, that's one common use of a stack inside of a computer. Also things like undo and redo operations in a word processor. And when you get into low-level and assembly programming, you're going to be making a lot of use of a stack if you go down that road as well. So this just gives you a flavor of some of the applications. Okay, so that's the concept of a stack. It's actually a very, very simple concept with a lot of surprisingly powerful applications. In the next video, we'll have a look at how to implement it in [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md).

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (2), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1)
> **CLI Commands:** make (1), python (1)
> **Env Vars:** lifo (1), cpu (1)
> **Definitions:** is a  (2)
> **Cross-References:** in the next (1)
> **Warnings:** be aware (1)
> **Speakers:** - [instructor] (1)

#### [Build a stack class in Python](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-stack-class-in-python?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-stack-class-in-python?u=76281980&t=0)** - [Instructor] In this video, we're going to write a stack class in [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md). If you are unfamiliar with Python classes, then don't worry, I will explain everything you need to know as we go along. We are using a class to represent a stack for learning purposes because the abstraction is helpful for gaining a deep understanding of how the data structure works, including using the appropriate terminology, such as push and pop. In practical situations, you might just use a list. There is another reason to use a class though. If your code needed a stack and you provide a list, there's nothing to stop another programmer from coding insert, remove, and other list functions that will affect the order of your stack. This fundamentally ruins the point of defining a stack, as it no longer functions the way it should. The existing list methods make it very easy to use a list as a stack. Remember, the last element added is the first element retrieved, Last In, First Out or LIFO. To add an item to the top of the stack, we use append(). To retrieve an item from the top of the stack, we use pop(), without an explicit index. The top of the stack is at the right hand end, that is to say that both addition and removals will happen from the right. Let's see what that looks like in Python. In our project, I'm going to open 02_02, and I'm going to open stack.py 'cause that's the file that we're working in. And you'll see there's just a tiny bit of boiler plate code that we've provided. Now, pass is there on line nine because if you don't put pass
>
> **[1:33](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-stack-class-in-python?u=76281980&t=93)** inside of an empty class definition or function definition, then you get an error when you run the code. Whereas now with pass, I can run the code and there won't be an error. However, it doesn't do much, so let's start coding. So, like I say, if you haven't used classes before, don't worry, I'm going to tell you everything you need to know. So, we're going to start off of a function called underscore underscore init. And, PyCharm automatically fills in self as an argument for that. Now init is what we call the constructor So, just to give you a tiny bit of context for that, we're going to be creating objects called stacks, or in this case, just one object called a stack. And that object is going to be based on the template, which is the stack class. So when we code this init method, this is the code that gets to run when we create the object from the template. And that will all make more sense as we go along. So inside the constructor, we're going to create self.items and set this equal to an empty list, okay? So self.items means, the items property of the object that we're creating. So self is always referring to, this specific instance of the class that we're talking about at the moment. And again, if that isn't quite clear, it will become clear as we go along. So that's all we need to do in our constructor, now we're going to have a method called is empty for checking. If our stack easy empty, def is, is_ empty, and again, PyCharm nicely fills that in for me, and here, I'm going to return,
>
> **[3:10](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-stack-class-in-python?u=76281980&t=190)** whether or not the length of self.items. So I'm going to return whether or not the length of self.items is equal to zero, because in that case, it would be empty. Now that isn't actually the most pythonic way of doing this, there is another way which would be to return not self.items which works because an empty list actually evaluates as false. So if that's confusing, then there's no need to use that version. I'm just giving you the most pythonic version if you're interested. So I'm actually going to use that second version, but leave the first one there as a comment so you can choose whichever one you prefer, then onto push, so def push. Now I should mention that inside of a class definition functions are actually referred to as methods there's no difference, but a method is a function inside of a class, so this is actually the push method, So push, and it gives me self by default, and then item, because there's an item that I'm going to push onto my stack. So what I do, is self.items.append. Now, this is the standard list method append. So we push the item onto ourselves.items and then pop Def pop self, we return self.items.pop.
>
> **[4:36](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-stack-class-in-python?u=76281980&t=276)** Again, this is the standard list pop operation, okay. So basically we're just taking a list and all of the methods that you're probably familiar with we've lists and we wrapping them in our own abstraction in our own stack class so that we can use the terminology we want and we can control how we interface with the list. And now we have Def peak. And what this does is it returns the last item in our list. It returns self.items at index zero one. Now Python and some other languages. You can access the end of a list by using negative indices. So the item at index negative one is the last item in the list, then quite useful to have size so we can find out the size of our stack. And here we're going to return Len of self.items
>
> **[5:40](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-stack-class-in-python?u=76281980&t=340)** fairly straight forward. And then finally we have double underscore str. Now what this does, it's very useful. Enables us to use the print statement to inspect our stack, to see what's inside our stack. So we can return str of self.items.
>
> **[6:03](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-stack-class-in-python?u=76281980&t=363)** And you're going to see how old these messages work in a moment. So that's the basic class definition. Now I'm going to do, if name, double underscore name is equal to now this little code snippet is quite famous in Python. You may or may not have seen it before, or know what it does, but I'm just going to quickly talk you through it. So the idea is if we wanted to import this stack class into another file, then it would be a problem. If we had code that was defined here, because that would also run in our imported file. okay. And that would ruin what we wanted to happen properly. So what we can do is we can say, if this is the main file that is being run, then execute the following code that I'm about to write from line 33 onwards. If not, then you can just use the class and not worry about this code being run. So that's how that works. So let's go ahead and create a stack. So S equals K so the convention for class definitions is we use a capital letter. So lowercase S is my object, my instance of the stack class. And it's coding stack with a capital S with two parentheses. That means called the constructor. Okay, so this is going to create self.items for this particular stack that we're creating S, okay, now let's print S and see what we get. Okay, so you can see down in the terminal, we have an empty list, which is what we would expect, because all we've done with our stack
>
> **[7:36](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-stack-class-in-python?u=76281980&t=456)** is create self.items, which is set to an empty list. Let me just show you what happens if we don't have this string methods, if I just comment that out. So how you understand better what it does. So now you can see my terminal, when I run out, I get this double underscore main.stack object. So using print gives me some information about my objects, but not much that's very useful to me as a programmer. So that's why we use this double underscore string method so that we can choose the kind of information we want to see about our object when we use the print statement. So let's do print, let's see if it's empty. So we print s.is and it should be empty. That's what we'd expect, we haven't put anything in it. And you can see in the terminal that it is true, that it's empty. So that's all looking good so far. Now let's do S.push and we need to push an actual item. Okay, it wouldn't make much sense to push something onto the stack that wasn't anything. So let me push an item onto the stack, and then we can print it. So print and see if that went on correctly. And you can see down in the terminal that we now have a list containing just the three. So we have a stack with one item on it. Let's push a couple more items. So we'll do s.push.seven and s.push
>
> **[9:10](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-stack-class-in-python?u=76281980&t=550)** And you can in theory push any data type you want onto your stack. Anything that our list will hold this object will also hold, but I'm just using integers. So I've pushed those, so now when I print my stack, There should be three items on it. Okay so hopefully this is all making sense now onto pop. So if we do print S.pop and we run it.
>
> **[9:39](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-stack-class-in-python?u=76281980&t=579)** You can see that we get five, so what is done? Pop does two things, it returns the value. Okay, so it returns, whatever item is at the right hand side at the end of our list. And as well as returning it also removes it. So now, if we were to print, You'd see that that five had actually been removed, okay. So they're in the terminal, there was a five at the end of our stack or our list. And then we returned that five and it also got removed. And then let's just check the last two methods, make sure they're working. So it will print s.peak. So just have a think about what you think that should return at this point. So remember it returns the last item of the stack. So the stack currently has three and seven on it. So because we're using the right hand end of our list as our stack, it should return seven. Let's check that by the way, I'm using control S every time I make a change to save my fault before using control shift F 10 to run, it could just use control F 10 as well, but I'm just in the habit, because if you use control shift F 10, then it will run this specific file rather than the last file that you chose to run. But don't worry too much about that. Getting used to keyboard shortcuts for your particular idea is a great idea, but it's very specific to your use case and then print S.size finally. And we should see that it's of length. What have I done that?
>
> **[11:11](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-stack-class-in-python?u=76281980&t=671)** so I didn't code it so it's printed the method because I didn't put the parentheses to actually code that method. Okay, so there it is. Let's just recap what we did. And before I do that, I'm just going to show you a really useful feature that I'm going to make a lot of use of. So at the end of writing code, it's possible that I've not used exactly the right number of lines between functions, or I've not got spaces after my commerce and little details like that, that all help you to write good clean code. So what you can do in PyCharm, you can get up to code and reformat code. And actually it looks like there was nothing that needed changing, but sometimes there is, it's always worth doing that. So let's talk through what we did. We wrote the constructor. So that's the method that gets called when we create an instance of our class. And all that does is it creates self.items, which is the list that's going to contain our items. Then we had a method to check with our stack was empty. We had a method to push items onto the top of our stack. Remember the top in this case, being the right hand, end of our list, we had a pop method to remove items, and then we could check what was on the top of our stack without actually removing it. We could find the size. And also we had a way of printing out what our stack looked like at any given stage by defining this double underscore string method. And we talked about why we would use this if double underscore name equals main and that's so that we can actually use the class definition itself in other files, without worrying about this code,
>
> **[12:45](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-stack-class-in-python?u=76281980&t=765)** getting run out of context. So now you've implemented a stack class in Python. In the next video, we will give you a challenge where you can use this class to solve an algorithmic problem, which the use of a stack provides an elegant solution for.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (6)
> **CLI Commands:** python (6), make (6), find (2)
> **Tools:** terminal (5), pycharm (3)
> **Cross-References:** we talked about (1), in the next (1)
> **Exercise Files:** template (2)
> **Definitions:** is a  (2)
> **File Paths:** stack.py (1)
> **Env Vars:** lifo (1)

#### [Solution: Reverse a string using a stack](https://www.linkedin.com/learning/python-data-structures-and-algorithms/solution-reverse-a-string-using-a-stack-19861494?u=76281980)


### 3. The 2D List Data Structure

[↑ Back to Table of Contents](#table-of-contents)

#### [Understand the 2D list data structure](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-2d-list-data-structure?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-2d-list-data-structure?u=76281980&t=0)** - [Instructor] 2D Lists are an important data structure with many applications. Some of the more common ones are listed on the slide. So, for example, any situation where we have a grid such as screen pixels or, in our case in this project the representation of game boards and mazes and such like. Also, mathematical programming, where if we want to represent matrices and basically whenever you have any kind of tabular data, so the kind of data you would store in a table like in a spreadsheet. There's other places where 2D lists are very useful. And there's a few others listed. A 2D list can be thought of as a list of lists. As with 1D lists, in [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md), the elements can be of mixed type, although this is fairly uncommon. So take a look at this visual representation. We have a list definition in code here: my_list is equal to a list containing a list, another list, and another list. And beneath that, we have a visualization or a visual representation of how that would be stored inside of Python, so take a look at this. You can see that in the global frame, that means accessible to our whole program, we have my_list defined, which is pointing to a list which has three items. So that's indices one, two, and three. Now index zero, that first list, is pointing to another list, which contains the integers one, two, and three. Index one of that first list is pointing to another list, which contains A, B, and C. And index two of that first list is pointing to a third list that contains the Boolean values true, false, and true.
>
> **[1:35](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-2d-list-data-structure?u=76281980&t=95)** In this course, the main use we will make of 2D lists is to represent mazes, but the skills you will learn in this context will be transferrable to many other projects.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (2)
> **CLI Commands:** python (2), make (1)
> **Code Identifiers:** my_list (2)
> **Analogies:** for example (1), such as (1)
> **Speakers:** - [instructor] (1)

#### [Represent a maze as a 2D list](https://www.linkedin.com/learning/python-data-structures-and-algorithms/represent-a-maze-as-a-2d-list?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/represent-a-maze-as-a-2d-list?u=76281980&t=0)** - [Instructor] Many of the [Algorithms](../../Skills/Software%20Development/Algorithms.md) associated with pathfinding work with graphs. By graphs, I mean the sort associated with graph theory and mathematics, rather than in the sense of graphs and charts that you may be more familiar with. We will see in this video that a maze stored in a 2D list can represent a special type of graph where each cell in the list corresponds to a node and adjacent cells are connected by edges. So this is a very quick crash course in graphs, if you haven't come across them before. So basically we have nodes and edges. And in this image on the slide, you can see we're using letters to represent the nodes. And they're connected by edges, which are the green lines. Now there are different types of graph you can get, directed and undirected. So a directed graph is one where the direction between the nodes matters and undirected is where it doesn't matter. Also, you can have weighted graphs where each of the edges can have a different weight. Now, in our particular situation, we're going to use undirected graphs that are unweighted, so they're fairly simple compared to other types of graphs out there. Now, this gives you an idea of how we're going to represent this graph in a 2D list. So we have, each of the cells is going to be a node and the nodes are going to be connected by edges. Again, in the next slide, you can see we have the same situation, except here, there's also the possibility of having an obstacle. So some of these cells are going to be inaccessible and because of that, on this slide, they're drawn in a different color and also there's no edges connecting the other nodes to the obstacle nodes. Now it is very important that you familiarize yourself
>
> **[1:34](https://www.linkedin.com/learning/python-data-structures-and-algorithms/represent-a-maze-as-a-2d-list?u=76281980&t=94)** with IDA index notation for 2D lists. So let's talk about how that works. So differently to what you might be familiar with x,y coordinates, you can see on the slide here on the left, we have Cartesian Coordinates where the horizontal is the x and the vertical is the y. And we increase to the right for the x and we increase upwards for the y coordinate. Whereas in Matrix Coordinates, grid coordinates, it's a slightly different system. So first of all, we have the vertical coordinate first, and that's because we're basically talking in terms of rows, okay, so the i coordinate is the row number. And you'll notice that it also, as it increases, it goes down rather than up because row one is further down our grid than row zero. And then for the j, that's pretty much like the old x-coordinate, so that increases left to right. So for example, you can see on the right hand side of this slide that we have a dot at coordinates i=4, j=2. That means row four, column two. So for a bit more practice on that, we have here a grid representation of a maze where the x's are the cells that we can't access, or the obstacles, S would be the start position, and G would be the goal position. So you can see the S is at position (1,1) which means row one, column one, whereas G is at position (7,5), which means row seven, column five. Okay, so again, just to emphasize, this is different to x, y coordinates. Now, in terms of representing these lists inside of [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md), obviously from a human perspective,
>
> **[3:06](https://www.linkedin.com/learning/python-data-structures-and-algorithms/represent-a-maze-as-a-2d-list?u=76281980&t=186)** it makes sense to talk in terms of rows, but internally that distinction isn't made. So you can see the second representation here. It's the same grid. That same maze is represented in a horizontal list of lists. And then the third example there is just the output you would get if you went through the rows and printed one row at a time. So just to reiterate, the first representation there is how you might type it into Python and how you might think about it in terms of rows. The second one is more like how it's represented inside of the computer. And the third one is just each of the individual rows printed out. And then finally, we have here a screenshot of a tiny maze represented inside of a text file. In this case, it's inside Notepad++. So we have the line numbers, then we have the tiny dots representing spaces, and the asterisks are representing obstacles that are in the maze. Now you know how to represent and store a maze in a 2D list. If at any point you get confused about 2D list indices, come back and watch this video again to remind yourself how they work. It's a bit like orienting a map. Once you have the direction fixed, finding your way becomes relatively simple.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (2), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1)
> **CLI Commands:** node (2), python (2)
> **Env Vars:** ida (1)
> **Cross-References:** in the next (1)
> **Definitions:** is a  (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Read a maze from a text file](https://www.linkedin.com/learning/python-data-structures-and-algorithms/read-a-maze-from-a-text-file?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/read-a-maze-from-a-text-file?u=76281980&t=0)** - The mazes used in this course are all stored as text files with spaces representing empty cells and a symbol such as an asterisk representing an obstacle or wall. Now, if we go to our course files and we look in the folder called mazes, we've got several mazes here that you can experiment with. So let's take one for an example, there's one called modest maze dot text. So you can see, we have some asterisks and then spaces are representing empty cells. Sometimes it's quite helpful to actually go into settings at this point in pie charm and go to editor, general appearance and then show white spaces. And then you can see these tiny little dots representing the spaces. It gives you a clearer idea of how it's constructed. There's also some end of line characters that are not shown and in our code, we'll strip those. And I'll talk about those in a moment. So let's just change that setting back. So that's what our mazes look like. Here's a few different ones. There's one that we're going to use for a challenge later on, here's another one. And there's also versions of these in the QE as well. So you can use them in your game and there's a big maze called wide maze. So that's the mazes. Lets close some of those off. So now what I want to to do is I want to go to a file called a read a maze dot P Y.
>
> **[1:34](https://www.linkedin.com/learning/python-data-structures-and-algorithms/read-a-maze-from-a-text-file?u=76281980&t=94)** And we provide this for you. It's basically just a helper function that we're going to use to read mazes into our program so that we can work with them. But I just want to spend a few minutes talking about how it works. So it's a function called read_maze, takes a file name as an argument, which needs to be valid. So we, first of all, we use tre except to handle an error if there's a problem with the file. So we try and do something. And if that doesn't work, then we graciously exit, printing a message there. Okay, so what we try and do is we try and open the file name and strip the end of line characters for each line. So this is actually called a list comprehension. You can see we've got a list within a list, and this is just a way that we can do kind of two steps at once in [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md). So we're creating a list and each item in that list is going to be a list containing character for character in line dot strip. So that means each line is being stripped of its new line character, which is kind of invisible at the end. And we don't want it in our maze, so we strip it. So then what we do is we need to test for rectangularness okay? Because if the maze isn't rectangular, then our program isn't going to be able to handle it. And the way we do that on line 15 is we assign a value to number of columns in the top row. And then we go through our maze and we check on subsequent lines whether each row has the same number of columns. And if not, then we print a message saying
>
> **[3:07](https://www.linkedin.com/learning/python-data-structures-and-algorithms/read-a-maze-from-a-text-file?u=76281980&t=187)** the maze is not rectangular and we exit. Okay, so that's how our read maze helper function works. I'm going to show you in action now. So like we did before, I'm going to do, if name is equal to main, and the reason we do this is I might want to use my read maze function as a helper function in a different file. Okay, and I wouldn't then want to run this code that I'm about to write, and that's why we have this if name block. So then I'm going to create a maze and it's going to be equal to read maze. And then I need to specify a path. So it's in mazes. This is relative to where I am now. And you can see that over in the project directory over here. So mazes forward slash, modest maze we're going to use and pie charm is very nicely suggesting that for me. So I just press tab to accept that. So I've now got that read in, but I want to do something with it. So what I'm going to do is just output it row by row to make sure that it worked properly. So for row in maze, print row, save it and then run it. And you can see down in the terminal that we have each row that maze printed out. And there were no errors. So that's behaving as we would like. So I'm just going to do what I did previously and select code and reformat code, because you'll notice there was an underlining there
>
> **[4:41](https://www.linkedin.com/learning/python-data-structures-and-algorithms/read-a-maze-from-a-text-file?u=76281980&t=281)** because I didn't have the correct number of spaces between my code blocks. So that sorts out little details like that for me. And that's pretty much it. So in the next video, we're going to give you a challenge just to make sure that you're able to correctly read a maze.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1)
> **UI Navigation:** go to (3), open the (1)
> **CLI Commands:** make (2), python (1)
> **Code Identifiers:** read_maze (1)
> **Cross-References:** in the next (1)
> **Tools:** terminal (1)
> **Analogies:** such as (1)
> **Speakers:** - the (1)

#### [Challenge: Read and display a maze from a text file](https://www.linkedin.com/learning/python-data-structures-and-algorithms/challenge-read-and-display-a-maze-from-a-text-file?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/challenge-read-and-display-a-maze-from-a-text-file?u=76281980&t=0)** - [Instructor] So just a quick challenge for you to practice reading a maze from a text file. So read the file named challenge_maze.txt provided in the folder called mazes into bison using the provided read file function, and then print the maze to the screen with each row in a new line. So the results should look like the image below, and you're going to be doing this in your IDE. So you can just add code to what we've got already and see how you get on. It's going to look very much like what we've already got.

> [!info]- Semantic Content
>
> **File Paths:** challenge_maze.txt (1)
> **Code Identifiers:** challenge_maze (1)
> **Env Vars:** ide (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)

#### [Solution: Read and display a maze from a text file](https://www.linkedin.com/learning/python-data-structures-and-algorithms/solution-read-and-display-a-maze-from-a-text-file?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/solution-read-and-display-a-maze-from-a-text-file?u=76281980&t=0)** - [Instuctor] So, the solution is fairly straight forward for this, we're going to create a maze again, and it's going to be equal to read_maze, and this time we're going to use a different maze. Mazes, forward slash challenge_maze and pie charm suggest the correct answer, and then exactly the same. So, for row in maze, print row. Okay, now just one thing I'm going to do just to separate them, I'm going to do print I'm going to do backslash in that Princeton new line, and then just a bunch of subtraction signs, just to give me a bit of a divide on my output and then a new line again. So, let's see what that looks like. So, you can see we've got the first one printed as before, but then we've got a divider and we've got the challenge_maze printed row by row as required. Okay, so that's how you read a maze from a text file into [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) using the helper function that we provided called read_maze.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1)
> **Code Identifiers:** read_maze (2), challenge_maze (2)
> **CLI Commands:** python (1)
> **Speakers:** - [instuctor] (1)
> **Non-Speech:** (upbeat music) (1)


### 4. Depth-First Search Algorithm

[↑ Back to Table of Contents](#table-of-contents)

#### [Understand the depth-first search algorithm](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-depth-first-search-algorithm?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-depth-first-search-algorithm?u=76281980&t=0)** - [Instructor] Depth-first search is a very important algorithm with many applications in the real world. Let's first look at how depth-first search works in our maze GUI, then we will discuss some of its applications. So if we go to our GUI code in our project and we select maze_gui_explore, and I'm also going to open config so that I can choose whichever maze that I want. I think this is quite a good one to start with, a diagonal maze, so we'll stay with that for now. So then if I run my GUI, Ctrl + Shift + F10 for me, and we're in explore mode of our GUI, as we looked at earlier on. So I'm going to stick with DFS now, so that's the DFS button in red in the middle, and I can choose where I want to place my treasure. So if I place it near the bottom there, and then I press S, and off it goes looking for the treasure. And in this case, it finds it quite quickly. Now, DFS can be described as an aggressive algorithm, in the sense that it will continue down a particular path until either it finds its goal or reaches a dead end, at which point it backtracks to the last viable position and tries a different path from there. DFS is better in situations where the goal is to discover a path to a given destination as soon as possible. However, it does not guarantee finding the shortest path. Let's look at some more examples. Reset. Now, you'll see later on,
>
> **[1:32](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-depth-first-search-algorithm?u=76281980&t=92)** when we look at the implementation, why it's taking this rather strange looking path where it's missing out every second line. Okay, let's look in a different maze. So if I go back to config, comment out the maze we were working with, and let's go to the Pac-Man maze again. So I save that, and then if, at this point, I do Shift + F10, it will still run the old file. But then if I want to run it from the file that I'm in, I do Ctrl + Shift + F10. So that's just a little detail about keyboard shortcuts in PyCharm. So DFS in the Pac-Man maze. So I'll place the treasure and I'll press S, and you can see that once the opponent leaves that central box, it then quite aggressively pursues available paths until it no longer can, at which point it will backtrack.
>
> **[2:33](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-depth-first-search-algorithm?u=76281980&t=153)** So that's happened a few times now, where it's had no success, and then it's gone back to the previous viable place until it goes ahead and finds the treasure. Okay, so that's just an overview of how it's going to work in our maze, the depth-first search. Now let's have a look at some of the applications for depth-first search. Now there are lots of applications and this is just a small selection. So, generally speaking, if you want to do some optimization for a particular aspect of a situation, whether it's cost or speed or safety or some other variable, very useful for pathfinding, very useful for scheduling and there's others as well. So data serialization and also simulations of games, and often a [Simulation](../../Skills/Hardware/Simulation.md) can be in some ways quite serious in the sense that you're simulating a real life situation. So it seems game-like in its approach, but actually it's got more serious applications. So that's just some of the applications of depth-first search.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Simulation](../../Skills/Hardware/Simulation.md) (1)
> **Env Vars:** dfs (5), gui (4), f10 (3)
> **UI Navigation:** go to (2)
> **Code Identifiers:** maze_gui_explore (1)
> **Cross-References:** go back to (1)
> **Tools:** pycharm (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Visualize depth-first search on a grid](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-depth-first-search-on-a-grid?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-depth-first-search-on-a-grid?u=76281980&t=0)** - [Instructor] Here is the depth-first search algorithm, we will soon be coding in [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) written basically in English or pseudocode, so at the top of the slide, we have the two [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) we will use in the algorithm. So we have a stack containing just a start position and we have a dictionary containing the predecessors of discovered cells. If you're not familiar with dictionaries, you can just think of them as collections of key value pairs, much like an actual dictionary contains words as keys and definitions as values or a phone book contains the names as keys and phone numbers as values. So here, we have start position is the key and the value for that key is none, because there's no predecessor to the initial position. Next we have the actual algorithm. Step one is we pop the stack. That means we take the top item of the stack, which in our implementation is actually the right hand end of our list, but think of it as a top. And we ask ourselves, is this the goal? And if it is then we're done because we found our destination. Otherwise, we push the undiscovered neighbors onto the stack and add them to the predecessors and we keep repeating this until there are no more items left on the stack. Now we're going to explore the depth-first search algorithm in detail, using an app, which we will provide for you so you can use it to practice tracing the [Algorithms](../../Skills/Software%20Development/Algorithms.md) in this course for yourself. So the way this works is we can select a color and then we can color the cells, whatever color we've just selected. That's the basic operation of it and the way we're going to use it, is we're going to use blue for cells
>
> **[1:33](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-depth-first-search-on-a-grid?u=76281980&t=93)** which have been pushed onto the stack and we're going to use green for our destination and we're going to use red for visited cells and you'll see those in a moment. So we're going to trace the algorithm, assuming that our starting point is A, and we want to try and find I using depth-first search. So we have the algorithm here. We saw this on the slide, previously. First thing we do is we pop the stack, so that means A comes off of the stack. We color A, red, we ask ourselves, is that the goal? Well A is not I, so it's not the goal, so we have to continue. So we now push undiscovered neighbors and update predecessors. So we push undiscovered neighbors, that's B and D. B and D go into the stack and we update our predecessors, so both of those came from A. Now the order in which I pushed those is important and we're being consistent here, we're going clockwise starting from up. So we're going up, right, down, left in the sequence that we push the neighboring cells onto our stack. And then we repeat this until this stack is empty. Well it's not empty, so we can now continue. So we pop D, mark D, red. Ask ourselves, is it the goal? No, it isn't, so now we push undiscovered neighbors, so we push E and we pushed G, So that's E pushed on and G pushed on and we update the predecessors for E. This came from D and G,this also came from D,
>
> **[3:09](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-depth-first-search-on-a-grid?u=76281980&t=189)** and then we continue. The stack is not empty, So we pop our stack, so now G comes off, you mark G in red, we ask ourselves, is this the goal? No, it isn't, so we push our undiscovered neighbors. That's just H remaining at this point, so H goes onto our stack, and we update H noting that it came from G and then the stack is not empty, so we continue, so we pop H, so our current cell is H. We mark it in red, we ask ourselves, is this the goal? No, it isn't, so we continue and we push undiscovered neighbors, that's just I at this stage, So now I can update the predecessor for I noting, that it came from H and i'll repeat until my stack is empty. Now, I gets popped, so my current cell is I, I mark it in red and I asked myself, is this the goal? And in fact, in this case, it is so we are done. Now about the predecessors, the reason we collected these as we went along is we can now retrace our path if we want to, so looking at I, the predecessor was H. Let's do the part in green, say starting at I working backwards, we have, I came from H, H came from G, G came from D
>
> **[4:43](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-depth-first-search-on-a-grid?u=76281980&t=283)** and D came from A, so that's how we use the predecessors to work out what our path was once we finished, and notice also, there's actually two cells left on the stack, that we didn't need to use because we'd actually reached our goal. Now it's important that you gain some experience, tracing the steps of the depth-first search algorithm for yourself. This can be done using the provided App, or even on a whiteboard or using pen and paper. The point is, for you to be able to understand the steps of the algorithm. You may be surprised at how quickly the algorithm starts to make sense, once you try doings a few times using different starting goal positions to gain more experience.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1), [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) (1), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1)
> **CLI Commands:** python (1), find (1), make (1)
> **Analogies:** think of it as (1)
> **Speakers:** - [instructor] (1)

#### [Use the Grid Tracer app](https://www.linkedin.com/learning/python-data-structures-and-algorithms/use-the-grid-tracer-app?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/use-the-grid-tracer-app?u=76281980&t=0)** - [Instructor] So I'm just going to quickly talk you through that grid tracer app, in case you want to use it yourself. So you'll find it in the GUI Code under grid tracer, and if you just click on index.[HTML](../../Skills/Web%20Development/HTML.md) then if you hover over here in PyCharm, you'll get the option to open it using whatever browser you like. But just before we do that, let's just look at the other files. We got script, that's the js, and we got some styling as well, you don't need to touch that really. Script, the only time you might want to touch that is a couple of things, one is you might want to change the size of the grid. So it's always going to be square, the way I set it up, but you might want more than three cells by three. So let's change that to four for example. And then I've just got some different options down here for display. So later on in the course, there's going to be a situation where I want to start my grid from K rather than A, and there's a reason for that I'll go into then. But if you want letters from A than these two lines should be uncommented. That's lines 24 and 25. However, if you want to actually have grid coordinates, you can recomment those. And you can uncomment line 27. So let's look at that version now. So I've uncommented, line 27, I've set the grid size on line three to four. So now when I open my app by going into index.html and clicking Chrome, then you'll see that it opens up in Chrome. However, you might want to make it larger than this. So the way I do that is I do Ctrl plus on my keyboard a few times until it's the size I want it. And then you can see you've got basically just the same app,
>
> **[1:35](https://www.linkedin.com/learning/python-data-structures-and-algorithms/use-the-grid-tracer-app?u=76281980&t=95)** but instead of having letters for the sales, we've got coordinates, which is quite useful if you still need to practice those. And also, if you want to trace the way the algorithm is working in one of our implementations where we're actually using coordinates, but basically same principle so we can color squares. And like I said, in the previous video, I've got a convention that anything that's been put onto the stack or later on the queue and the priority queue. I'm going to first of all, color in blue. And then when it's discovered, I'm going to color it red. And I'm using the goal as being green, but that's a purely arbitrary choice. But I guess it's good to be consistent, if you want to go with that. And also, we can use black for obstacles. So we might want to create a bit of a maze like effect. So we can do something like this. So they'll see we did ends and they'll have to be a bit more backtracking. First, basically how you use it. And I do encourage you to use this app. Because the more experience you can get tracing these [Algorithms](../../Skills/Software%20Development/Algorithms.md), the easier it becomes to understand how the code works, and just to be able to understand the big picture of what we're trying to do here.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [HTML](../../Skills/Web%20Development/HTML.md) (2), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1)
> **File Paths:** index.html (2)
> **CLI Commands:** find (1), make (1)
> **Analogies:** for example (1), picture (1)
> **Env Vars:** gui (1)
> **Cross-References:** previous video (1)
> **Tools:** pycharm (1)
> **UI Navigation:** click on (1)

#### [Code a depth-first search in Python](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-depth-first-search-in-python?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-depth-first-search-in-python?u=76281980&t=0)** - [Instructor] We are now going to code out a version of depth-first search in [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md). Our implementation makes use of some helper functions and values that we've provided in a separate file and which we will import into our DFS file. Let's briefly look at helper functions dot py. So, this is chapter 04_04. So we'll go into that folder and have a look at helpers.py. So what have we got here? We got offsets. These are just quick ways of referencing relative positions within our maze. So, if you think in terms of the row and column coordinates, going right means going zero up and down, but one to the right. And going left means going zero up or down, but going negative one to the right, which is the same as going one to the left. And then going up means decreasing the row number, but leaving the column number constant. And going down means increasing the row number, but leaving the column number constant. And then we have exactly the same read_maze function, which we looked at earlier on in the context of reading a 2d maze into our list. And then just two more functions. So one is, is_legal_pos. This is checking whether a given position is actually on the maze that we have, and also whether it's not a obstacle symbol. And finally, we have a function called get_path, starting on line 40. And what this does is it takes you through the predecessors. So you give it a start position, and a goal position,
>
> **[1:33](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-depth-first-search-in-python?u=76281980&t=93)** and a list of predecessors, and it will work backwards, working out what the predecessor of each node is until you get the path and then it reverses that and returns it. And you'll see that in action later. So that's our helper functions. Now, let's open up dfs.py. And I like to move the main file that I'm working on at any given point to the right hand side of my various tabs. It just means that I can go to it quickly without having to search through what's up there. That's by no means essential. That's just part of my workflow. So then, what we've given you here is some template code. So, we've given you a header describing what the file does. We've got our imports and they're hidden at the moment, but let's quickly look at them. So from helpers, we're importing all those functions that we need by name. And then we also have from stack import Stack. So stack is the stack that we actually wrote together earlier on. And by doing it like this, by doing from stack import Stack, that means we can actually just use the name stack rather than stack.Stack. And that will make sense later on. And the minute, is grayed out because we're not using it. And then we also have some tests. Now, I've used some assert statements here, which you may or may not be familiar with. Assert statements are just a very, very useful way of testing your code. If an assert statement is correct, then nothing at all will happen. However, if it's not correct, you'll get an assertion error. So on line 22, for example, when I assert that the result is this, I'm saying, this is the path here, 0, 0, 1, 0, 2, 0, 2, 1, 2, 2. If it turns out that that's not the path
>
> **[3:05](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-depth-first-search-in-python?u=76281980&t=185)** that gets returned by my function, I'll get an assertion error. But if my function does return this result, then absolutely nothing will happen. So, this is a very, very basic way of getting into testing and [Test-Driven Development](../../Skills/Software%20Development/Test-Driven%20Development.md). Don't worry about it too much. If it confuses you at all, you can replace this with print statements. You can literally say print result and then check that the output is the same as what you think it should be. So, yeah, we've got some tests there, and we'll see how those work in a moment. So, let's start writing our code. So, line 13 is pass, which isn't going to do much, but it prevents the code from producing an error when I run it. So we're now going to actually start coding depth-first search. We have a stack and it's equal to a Stack, with a capital S. And then onto our stack, we push our start position. Now, I should emphasize here that, as I said in line five in the comment, that these positions are all in the form of tuples, containing a row number and a column number. So they're row column tuples. Now, tuples, if you don't know them, it's just a list that can't be changed. It is immutable list, in this case, with two items. And it's just the way that we're storing all of our coordinates referencing maze cells throughout this whole project. So, we push start onto our stack. And then also predecessors is a dictionary containing just one item, which is start whose predecessor is None. So, that's the initial configuration.
>
> **[4:38](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-depth-first-search-in-python?u=76281980&t=278)** And then we have this algorithm. So, while not stack.is_empty. So while the stack isn't empty, that's what that means, then we're going to go through this routine. We're going to do current_cell is equal to stack.pop. And so that means getting the top item off of our stack. And then if the current_cell is equal to our goal, then we're done. Okay, so at that point, we can, notice it's red there, because I've done a single equals. It's a very common mistake to make, watch out for it, 'cause I'm doing comparisons on double equals. So, if that is the goal, then I return at that point. And what I return is get_path. So that's the path generated by this function when it's past predecessors, and the same start and goal_pos that I passed in on line 12 to my function. So that's the case where we find the goal and that's fine. However, if we don't find the goal, then for each direction, so for direction in, right, So, we've got these directions, up, right, down, and left.
>
> **[6:05](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-depth-first-search-in-python?u=76281980&t=365)** Now, you could change this, or whatever, but let's keep it like this for now. And just to remind you that these are coming from our helpers file. Okay, so that's our offsets. So, for direction in that list, we will do row_offsets.
>
> **[6:27](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-depth-first-search-in-python?u=76281980&t=387)** So row_offset and col_offset will be equal to offsets, and we're going to take the direction. So the offset for the given direction from that list of offsets that we just imported from our helper file. Okay, so this is going to unpack both of those values into row_offset and col_offset. Then, neighbour, that's my English spelling of that [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md). It's a hard habit to break. Neighbour is equal to current_cell zero. So that's the first of those, because remember, the cell is in the form of an i, j tuple, and we just want the i for this first one. So that's current_cell zero plus row_offset and then current_cell one, so that's the j, plus col_offset. And we'll talk about why this works in a moment. And then we say if is_legal_pos, within our maze. So that function takes the maze and the neighbour or the cell. So if that is a legal position and also it's not already in the predecessors. Okay, so remember in the algorithm, we say, we push undiscovered neighbours. So if it's in predecessors,
>
> **[8:01](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-depth-first-search-in-python?u=76281980&t=481)** that means it has been discovered. So we have to say, if it's not in predecessors, then at that point, and neighbour, and neighbour not in predecessors, then at that point, we will push. So we do stack.push. Then, we push on neighbour onto the stack and we'll also update our predecessors. So for that neighbour, we will set it equal to the current_cell. Okay, so, try and link what I'm doing here to what we did previously when we stepped through the algorithm in the grid tracer, it's a direct mapping between the two processes. If at that point, we haven't found our goal, then we go to this level and we return None. And looks like there's a spelling here, n-e-i, just add h. Okay, so, I'm just going to tidy up my code before I do anything else. So, Code, Reformat Code, so this will say any little errors with commas and things. And then let's run it and see what happens. Okay, so no errors. This is a good thing. And we get some output. And the reason we get that output is because in my second test, I have this for row in maze print row. That was just to give a visual idea of what the maze was looking like. Then the maze that's being worked with here is inside the mazes folder, mini_maze_dfs.txt.
>
> **[9:36](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-depth-first-search-in-python?u=76281980&t=576)** And it looks just like this then in the terminal. The first one is just an empty maze that we create by using a list comprehension. So that's the one that we did in the grid tracer app, just a three by three empty grid. And the last one is a position which is not on the maze, just checking that it does in fact return None, as it should. Okay, now you can add lots and lots more tests like this, and you should do actually, and you should try out some of the different mazes that we have in our mazes folder. Let's just go over what the algorithm is doing again. So we have a stack, starts off empty. We push onto it the start position. We have predecessors, which is a dictionary containing just the predecessor of that start position, which is None, because the initial position cannot have a predecessor. Then, we go into our main algorithm, which says, while the stack isn't empty, we get the current cell by popping. We check if it's the goal. If it is, then we will go and get the path then we return that path. And we're done. Otherwise, for every single direction in this list, we check the offsets, which we've imported from our helper file, and we assign the i, j values from that so that we can then check the neighbour. Okay, the whole point of this section is to be finding out the coordinates of the neighboring cells in all of those four directions. And then we say for each of those four directions, if it's a legal position and it isn't in the predecessors list,
>
> **[11:09](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-depth-first-search-in-python?u=76281980&t=669)** that means we haven't discovered it yet. So, we're going to push it onto our stack. And then finally, we pushed the neighbour onto the stack and update the predecessors. And we're done. Now, you have seen how to code depth-first search for a 2d maze in Python. I encourage you to try this algorithm out on several different mazes and do your best to understand exactly why the path returned is what it is. It may be helpful to add print statements at strategic places in the code, so you can see exactly what is happening at any given stage. Also, bear in mind that it can take some time to fully understand how this and the other [Algorithms](../../Skills/Software%20Development/Algorithms.md) from this course work. If you find yourself confused, I encourage you to be patient with yourself, rewatch the video on tracing DFS, try tracing the algorithm manually a few times for different mazes, and also try taking a break and coming back with fresh eyes. When I was learning this material myself, there were definitely times when I had to use some of these strategies. Of course, if you find that you understand easily, then that is great too.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (2), [Test-Driven Development](../../Skills/Software%20Development/Test-Driven%20Development.md) (1), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1)
> **Code Identifiers:** current_cell (6), row_offset (3), col_offset (3), is_legal_pos (2), get_path (2)
> **CLI Commands:** find (4), python (2), make (2), node (1)
> **Definitions:** is a  (6), means that (1)
> **File Paths:** helpers.py (1), dfs.py (1), mini_maze_dfs.txt (1)
> **Env Vars:** dfs (2)
> **UI Navigation:** go to (2)
> **Analogies:** for example (1), just like (1)

#### [Challenge: Trace the path of a depth-first search](https://www.linkedin.com/learning/python-data-structures-and-algorithms/challenge-trace-the-path-of-a-depth-first-search?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/challenge-trace-the-path-of-a-depth-first-search?u=76281980&t=0)** - [Instructor] In this challenge, we ask you to trace the path of the DFS algorithm from the start position to the goal position, as shown on the screen. So the start position is in blue and the goal position is in green. A whiteboard is a great tool for doing this, as you can easily erase and update your working as you follow the algorithm. Pencil and paper also works fine, too, or you can use the grid tracer app that we looked at previously. In order to ensure you get the same results as me, make sure you push items onto the stack in a clockwise direction, starting from up, or north. We're not considering diagonals in this course. this challenge should take approximately 10 to 15 minutes to complete.

> [!info]- Semantic Content
>
> **CLI Commands:** make (1)
> **Env Vars:** dfs (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)

#### [Solution: Trace the path of a depth-first search](https://www.linkedin.com/learning/python-data-structures-and-algorithms/solution-trace-the-path-of-a-depth-first-search?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/solution-trace-the-path-of-a-depth-first-search?u=76281980&t=0)** - [Instructor] And here's the solution to the DFS challenge. So you can see the path is (0,0), (1,0), (2,0), (3,0), (3,1), (3,2), (3,3). If you struggled a bit with this challenge then don't worry, it does take a while to learn this material. I say go back and practice on smaller mazes. Practice on three by three mazes. Watch the video again on tracing DFS inside of a maze on the grid tracer app video, and then come back and try this one again. But if you did succeed, then well done.

> [!info]- Semantic Content
>
> **Env Vars:** dfs (2)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 5. The Queue Data Structure

[↑ Back to Table of Contents](#table-of-contents)

#### [Understand the queue data structure](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-queue-data-structure?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-queue-data-structure?u=76281980&t=0)** - [Instructor] The next data structure we're going to look at is the queue. Now, a queue in computing is very similar to a queue in real life and that you have an arrival order which you wish to maintain. There are many applications of the queue data structure. So for example inside of the CPU, whenever you have data transferred asynchronously between two processes we need some way of maintaining the order the original order. Several graph traversal [Algorithms](../../Skills/Software%20Development/Algorithms.md), including the ones we're looking at in this course, and many other applications, often when a resource to be shared among multiple consumers is when a queue becomes relevant. So a queue is a data structure in which all additions are made at one end called the rear or tail of the queue. And all deletions are made from the other end called the head or front of the queue. Which end actually serves as the head and which is the tail is an implementation detail. In this course, we will consider the left to be the head of our queues and the right to be the tail. Queue is first-in, first-out data structure. So in contrast to the first-in, last-out that we had previously with the stack, this is first-in, first-out, so FIFO first-in, first-out. So you can see on the slide and other representation so the front of the queue is the next person to be served, if you compare this to a shopping queue or a queue at an ice cream stand or something like that, so the front of the queue was the first person to arrive, and it's going to be the next person to be served, and the rear of the queue is where the last person joined. Sometimes the front and the rear are called
>
> **[1:33](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-queue-data-structure?u=76281980&t=93)** the head and the tail okay, so just be aware that, that can vary but they have the same meanings it's front is head and tail is rear. And there's a couple of signature operations, so one is enqueue, which is where you put an item into the queue and the other is dequeue which is where you remove an item from the front of the queue. And finally we just have a slightly more logical representation bit more like what it might look like in our program. So on the left hand side is the front of the queue, from which we dequeue or remove items, and on the right hand side we have the back of the queue which is where we enqueue new items or add new items to our queue. If you make a point of memorizing the FIFO acronym first-in, first-out and associating it with the image shown here, it would help you to keep your bearings as we move forward.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1)
> **Env Vars:** fifo (2), cpu (1)
> **Definitions:** is a  (1), is an  (1)
> **Analogies:** for example (1), compare this to (1)
> **CLI Commands:** make (1)
> **Warnings:** be aware (1)
> **Speakers:** - [instructor] (1)

#### [Build a queue class in Python](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-queue-class-in-python?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-queue-class-in-python?u=76281980&t=0)** - We are now going to implement a queue class in [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md). This is chapter five two so I'm going to open that folder. You would want to work on the start version of that folder. and then I'm going to open up q_ll.py. Now the reason we've called it that rather than just q.py, is because there's an existing module in Python called queue, and quite a common and hard to debug error that you might come across is if you name your own module. The same as something that already exists, then you would actually override that module and all the methods you expect to find won't work. Okay so one way to avoid that is to, just rename it to something a little bit different from the existing module. So here q_llq intel learning. So that's the folder were in so let's make a start. Now it is possible to use a list for a queue just as we did for our stack. However lists are not very efficient for this purpose. While appends and pops from the end of the list are fast doing inserts or pops from the beginning of a list is slow, because all the other elements have to be shifted by one. So what I'm going to do to avoid this problem is I'm going to use an existing data structure within Python called call the deque, now a deque stands for a double-ended queue, and it's a data structure that's optimized for insertions and deletions at either end, basically like a list with that optimization that if you want to insert or delete from either end it'll be fast. Which obviously doesn't matter if you have a very short list but if you have a massive list then it really
>
> **[1:35](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-queue-class-in-python?u=76281980&t=95)** does make a difference in terms of performance. So that's why I'm introducing this new data structure. So instead of a list we're going to use a deque, that's the only conceptual difference really in a deque is like a list but it's optimized. So let's go, inside of our queue class we have the Constructor as usual, because it's the class So def double underscore init. And then python fills in self and here were going to do self.items is equal to a deque okay. So this is the Constructor for the deque so it's an object within an object, but then so would a list be. So when you create a list that is actually an object as well, it's just not obvious that that's the case because we're so used to it working with lists. So on line 12 we are creating self.items and setting it equal to an an empty deque or an empty double ended queue. Then very similar to the stack def is empty return not self.items and again if that's confusing, the reason that works is because an empty deque returns false, but if that's confusing for you, you can return len of self.items whether or not that is equal to zero. So that's an alternative way of doing that, but I'm going to go with the first one. Then enqueue, so this is another very good reason
>
> **[3:08](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-queue-class-in-python?u=76281980&t=188)** for wrapping this method in a class is we can actually choose how we want to refer to our methods and enqueue is the traditional naming convention for working with a queue so we can enforce that, by having that particular method. So en queue self and it takes item 'cause that's what we're going to add. So we do self.items.append fairly straightforward. That's being added to the right hand side of our deque, and then we have de-queue and then return. So we don't just pop the item we also return it. Okay so here this is a method of the deque class where we do pop left. If this was just a list were we do pop zero, and that would pop the item that was at the zeroth index which would be on the left but this pop life method is from the deque class. Behaves exactly the same way just faster and then couple more methods so we have def size and then we return len of self.items and it's still useful to have peek so we can see what sort of runs. So def peek so that here we return self.items and in this case it's the one on at the left hand side so that's zero.
>
> **[4:40](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-queue-class-in-python?u=76281980&t=280)** So this is different to a stack, with a stack we want on the right hand end. But here in our queue we want the front, which is the left hand side of our data structure. Now we also need a string representation so we do def double underscore str sometimes it's called dunder, which is why I kind of said both at the same time there def dunder string, self return str of self.items.
>
> **[5:08](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-queue-class-in-python?u=76281980&t=308)** Okay and that's our class definition. So then we can start testing it by doing if name is equal to double underscore main then we can start doing stuff and again the reason for doing this, is if we ever wanted to import this class into a different file we could do so without with this code after my if double underscore main on line 33 being run, that keeps it modular. So then so then let's create a queue so q is equal to queue with a capital Q and we'll just print that just to see that everything's working as it should be and there is this, idea that we should have a certain amount of spaces in different situations the reason this is underlined in yellow is I don't have the right number of spaces. But rather than think about that too much. In Python, I just go to code reformat my code and it does it for me, it's a very useful feature. Let's run that see what happens, okay so it's working and you can see down in the terminal here that was getting displayed when we printed a queue now is this empty deque, object. And just again to remind you how this plunder struck method works, if I come into that now and do the same thing and then you can see you get this main queue object, which doesn't give us much information. So that's why we add these extra methods to return a human-readable representation of our objects, okay so that's that. Continuing we have print queue.is empty,
>
> **[6:46](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-queue-class-in-python?u=76281980&t=406)** okay that's just to check if that method works, and it is empty which makes sense 'cause we haven't enqueued anything. So now let's add some items to our queue so we're going to do some enqueueing so we do queue.enqueue and I'm going to do a letter this time A, and if I do control D a couple of times that duplicates the line very useful shortcut. So enqueue two more letters and just have a think about what the state of the queue is now at this point. So if I were to print(q) think about if we start with an empty list or an empty deque, I might as well just call it a list 'cause the concept is the same. And then we enqueue that means we add from the right hand side so that means A would have been up front and then D gets added and then F added. So if I run it you can see that the order is A, D, F okay. Now let's do some dequeueing so if I do print (q.dequeue()). Now the reason I can do this is because dequeue returns it does two things it removes the item from the queue and also it returns it. That means when I print, the result of that function call all gets an output, I'll do that twice. Okay so the first time I dequeued I got A and then I got D. And then if I were to print my q on a new line print q, now what would you expect to see at this point. You would expect to see just an F left on the queue
>
> **[8:21](https://www.linkedin.com/learning/python-data-structures-and-algorithms/build-a-queue-class-in-python?u=76281980&t=501)** because we had three items we removed two of 'em and then let's just test the other methods that we wrote so print q.size, notice it's a method rather than just a property that's why I made that brackets. And we'll print q.peek that'll show us what's at the head of our to queue, also a method and then finally print our q again just to see what we got left after all of that. Okay so q.size was one 'cause there's one item left. That item there at the front of the queue is F as we expected and again finally I printed the q and it's still what it was, because neither of those last two methods actually modified the queue that we have. So now you have a queue class which you can use in your own programs whenever you need preserve the F.I.F.O, First In First Out, order of your data. Next up we will see how powerful the simple structure can be in the context of the prep first search algorithm.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (5)
> **CLI Commands:** python (5), make (2), find (1)
> **File Paths:** q_ll.py (1), q.py (1)
> **Code Identifiers:** q_ll (1), q_llq (1)
> **Definitions:** stands for (1), is a  (1)
> **Tools:** terminal (1)
> **UI Navigation:** go to (1)
> **Analogies:** similar to (1)

#### [Solution: Practice queue methods](https://www.linkedin.com/learning/python-data-structures-and-algorithms/solution-practice-queue-methods-19863377?u=76281980)


### 6. The Breadth-First Search Algorithm

[↑ Back to Table of Contents](#table-of-contents)

#### [Understand the breadth-first search algorithm](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-breadth-first-search-algorithm?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-breadth-first-search-algorithm?u=76281980&t=0)** - [Instructor] Breadth-first search is another very important algorithm with many real world applications. Its implementation is based on the queue data structure, which we've just studied. Let's look now at how breadth-first search works in our maze GUI. So if you go to your project and you open up maze_gui_explore.py and also config. So in config, we're going to uncomment this MAZE_FILE equals gui_mazes/walled_garden_20x20.txt, and there's a reason why we're using that specific one. And then go to your maze_gui_explore.py file and run it. You can either use the Run menu, but I use Ctrl + Shift + F10. And this is what we have, made that full screen. So the reason I've chosen this maze is because the opponent is in the middle, and you'll see that with breadth-first search, having it in the middle makes the pattern of how it behaves a bit more clear. So if I select a cell to place my treasure in, like so, and I press S, that's DFS, okay, just to remind us. But that's not what we're looking at here. So let's select BFS and see how it's different. So you can see BFS behaves quite differently. And it's a bit like having the center of a circle as the starting point, and then moving out to different radii or distances from that central point as the algorithm progresses. Let's see that again. So we'll put the treasure somewhere else, maybe a bit nearer this time,
>
> **[1:34](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-breadth-first-search-algorithm?u=76281980&t=94)** and then press S to start. So it moves that from the starting position, equidistant from that starting position, until it reaches its goal. So BFS will always give the shortest path if no edge weights are used. And in this application, there's no edge weights other than one. Every single cell is connected by an edge of weight one, so weights are not relevant in this application. So, if no edge weights are used, they will always give the shortest path. And this is because it first finds all the vertices that are one edge away from the starting point, then all the vertices that are two edges away, and so on. When you find the specified [Vertex](../../Skills/Software%20Development/Vertex.md), that's the goal vertex, you know the path you've traced so far is the shortest path to the node. If there were a shorter path, then BFS would have already found it. Breadth-first search has many applications, some of which are listed on the slide below. So it's used in GPS systems. It's using flight reservation systems. It's used in peer-to-peer networks. A lot of use can be made in social networking for analyzing and finding connections. It's using web crawlers. It's used a lot in [artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md), in [Electronics](../../Skills/Software%20Development/Electronics.md) and communication engineering, and scientific modeling. So it has broad application; it's a very, very useful algorithm to know about and to understand. In some contexts, the behavior of BFS is described as flood fill as it behaves much like water spreading out over a surface. So that's another way that you can think about this in an unweighted graph.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Vertex](../../Skills/Software%20Development/Vertex.md) (2), [Artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) (1), [Electronics](../../Skills/Software%20Development/Electronics.md) (1)
> **Env Vars:** bfs (5), gui (1), maze_file (1), f10 (1), dfs (1)
> **File Paths:** maze_gui_explore.py (2), gui_mazes/walled_garden_20x20.txt (1)
> **Code Identifiers:** maze_gui_explore (2), gui_mazes (1)
> **CLI Commands:** find (1), node (1)
> **UI Navigation:** go to (2)
> **Speakers:** - [instructor] (1)

#### [Visualize breadth-first search in a grid](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-breadth-first-search-in-a-grid?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-breadth-first-search-in-a-grid?u=76281980&t=0)** - [Instructor] We are now going to trace the path, of Breadth-first Search for a small sample maze. So the initial configuration is very similar to what we had for Depth-first Search. We have our initial cell marked in blue, and our destination cell marked in green and then down in these text boxes we have our data structure, which in this case is a queue containing just the initial cell. And we also have a list of predecessors currently only containing A which has none as its predecessor because it's the initial cell. So let's begin our algorithm. First of all I dequeue so that means A comes off my queue. And I'm going to mark A in red now to show that it's actually been visited. Then I ask myself is this the goal? Well, it's not the goal. So I have to go into my loop which tells me I have to enqueue undiscovered neighbors, so that means D, that's the only one I can actually access from here. That goes onto my queue. And also I'm going to update the predecessors so D now has predecessor of A because that is where we came from on our grid. Then we may have to repeat until the queue is empty which it isn't yet So we then dequeue again, because there's just one item. It has to be D. We ask ourselves is that the goal? No, it isn't. So we have to get into our loop, which tells us we have to enqueue our undiscovered neighbors but first I'm just going to mark D in red to show that it's actually been visited. And then I'm going to enqueue the undiscovered neighbors so that means E and G go onto my queue.
>
> **[1:36](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-breadth-first-search-in-a-grid?u=76281980&t=96)** And I update the predecessors for E and for G. And just noticed that the predecessor is always going to be the current cell. That's how you determine what to do for your predecessor there. Then repeat until the queue is empty Well, it's not empty. So I have to take another item off of my queue but I have to be careful to make sure that I take the correct one. Now remember, we're using FIFO, first in first out. Which means E went in first so it has to be the first one that comes out. And in our implementation that means take it always from the left-hand side. So we're always dequeuing from the left-hand side. So E comes off. I mark it in red to show that it's been visited. I ask myself, is it the goal? No, it isn't. So I have to enqueue my undiscovered neighbors. That means enqueuing F and H. So, F goes onto my queue, H goes onto my queue and also update the predecessors. So F comes from E and H also comes from E and then repeat until the queue is empty. So now G comes off. It gets marked in red. I ask myself is it the goal? Is not the goal. However there's no undiscovered neighbors, so I can go straight back to the top and now I can dequeue F. Mark it in red,
>
> **[3:10](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-breadth-first-search-in-a-grid?u=76281980&t=190)** ask myself if it's the goal. And no, it isn't. So I'm going to enqueue undiscovered neighbors so I'm going to enqueue C, and I update the predecessors, C came from F, and I came from F. And I repeat until the queue is empty is not empty. So next off the queue is going to be H. I mark that in red, ask myself if it's the goal No, it isn't. And because there's no undiscovered neighbors, I can go straight back to the top of my algorithm, so I can now dequeue C. Mark that in red, ask myself is this the goal? No, it isn't. So we have to continue. So if there were any undiscovered neighbors, I'd be enqueuing them but there aren't so I can just get back to the top of my algorithm, I can, dequeue this time I'm going to be dequeuing I. So I mark it in red. I ask myself, is this the goal? And infact it is. So we are now done. Let's just consider briefly how these predecessors are helpful. So because we've kept track of where every new cell came from, we can actually go back through those predecessors to find our path. In the right hand text box here, I've actually written out the predecessors and showing you how the path can be derived. So we know that I came from F, which we know from our predecessors in this middle box. We know that F came from E, E came from D
>
> **[4:44](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-breadth-first-search-in-a-grid?u=76281980&t=284)** and D came from A. So if you want to actually determine the path, we just take the reverse order of those that came from A working backwards, ending up at I You can see the path in fact here is A, D, E, F, I that's A,D,E,F,I and I've marked that in green to show the path that this algorithm produced for this particular maze.

> [!info]- Semantic Content
>
> **CLI Commands:** make (1), find (1)
> **Env Vars:** fifo (1)
> **Definitions:** is a  (1)
> **Warnings:** be careful (1)
> **Speakers:** - [instructor] (1)

#### [Code a breadth-first search in Python](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-breadth-first-search-in-python?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-breadth-first-search-in-python?u=76281980&t=0)** - Now the time has come to code Breadth first search in [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md). So this is chapter O six O three. And if you open up BFS.PY you'll see there's some template code. Now this is very, very similar to what we had with DFS. So we mentioned in the comments that we're using row column tuples on line five, we have the same imports, almost the same, except instead of the stack, we have queue being imported from queue_ll. And just a point of interest, notice that when we're importing from a module, we don't put .PY at the end of our file. So this is the queue_ll.PY file without the .PY being mentioned, that's how the inputs work. Then we have the same test, exactly the same as we had in DFS at the bottom. The only difference being that we're testing on a different maze. So if you were to go into mazes, you'd see that the maze here is slightly different. Mini maze BFS. I've said it to be the same maze that we looked at in the previous video when we were using the [Grit](../../Skills/Software%20Development/Grit.md) Tracer App. So mini maze BFS is this one with just one black square on the top row. (mouse clicking) So everything else is the same. We have a blank function definition that we're going to complete. We have our imports and we have our tests. And you might be surprised at how similar this is actually to DFS. So let's make a start. We create a queue instead of a stack. Was queue then we own queue our start position. So queue.enqueue
>
> **[1:38](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-breadth-first-search-in-python?u=76281980&t=98)** Okay, and that start is the argument that's being passed in on line 12. We're using to add to our key. And then predecessors, (keyboard clicking) is equal to a dictionary containing the key value pair start none to begin with. Then the main algorithm. So the deal is while the queue is not empty. So while not queue.is empty,
>
> **[2:14](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-breadth-first-search-in-python?u=76281980&t=134)** these are all methods that we coded previously. So while not queue.is empty, although I don't want that underscore at the beginning, then I perform the following sequence of operations. I get a current cell. Current cell is equal to queue.dequeue. and you get used to the spelling after a while. It's very strange bit of spelling for queue and dequeue. And then we've got a current cell. So if that current cell is equal to our goal,
>
> **[2:48](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-breadth-first-search-in-python?u=76281980&t=168)** then we're done. So we return the path produced by this function code to our helper function when it's code with our predecessors and I'll start and I'll goal. However, if we don't find it, then we need to check the other directions. So for direction (keyboard clicking) in up right down and left. Let me get our offset. So row offset and column offsets are equal to the offsets. That's from the help of fall, for our particular direction. (keyboard clicking) And then we get our neighbor. So our neighbor is equal to current cell zero,
>
> **[3:58](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-breadth-first-search-in-python?u=76281980&t=238)** that's the row position plus row offset and our current cell, a one, that's our column, plus our column offset col, col offset. Okay, so we've got a neighbor and then we say, if is legal pos within our particular maze that we're considering this particular neighbor, if that's the case. And also if we haven't added it yet. So if it's undiscovered and neighbor not in predecessors.
>
> **[4:44](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-breadth-first-search-in-python?u=76281980&t=284)** Then we on cue (keyboard clicking) the neighbor and we also update our predecessors. So predecessors for this neighbor are equal to our current cell. And again, try and match what we're doing here to what we did in the Grid Tracer App, because they are directly comparable. And if none of that succeeds, then we return none. That means we haven't been able to find a path using this algorithm on that particular maze. And then let's just tidy stuff up with code reformat code and see what happens when we run it. Okay. So there's no errors. That's a very good sign. I've commented out lines 40 and 41. So the first major we're testing is just a blank maze, created using this comprehension as exactly in the DFS video. And then here, let's just uncomment those and run it again. So control forward slash, control S to save control shift F 10 Okay, and this time we get a printout of our maze, just to kind of show us what's going on in the background. And the result there we've correctly asserted that it's going to be 0 0 1 0 1 1 1 2 2 2. And so we didn't get any assertion errors. And for tests three, we asserted that the path was going to be none because there was no viable path to a cell that was on our maze. So that's all working as expected.
>
> **[6:18](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-a-breadth-first-search-in-python?u=76281980&t=378)** So there it is. The algorithm is surprisingly similar to Depth first search. And like I say, the only difference being we're using a different data structure in the background, but the same basic procedure, this section from line 17 to line 27 is almost identical to in the Depth first search. And there you have a Python implementation of Breadth first search.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (2), [Grit](../../Skills/Software%20Development/Grit.md) (1)
> **Env Vars:** dfs (4), bfs (3)
> **CLI Commands:** python (2), find (2), make (1)
> **Non-Speech:** (keyboard clicking) (4), (mouse clicking) (1)
> **File Paths:** bfs.py (1), queue_ll.py (1)
> **Code Identifiers:** queue_ll (2)
> **Cross-References:** we mentioned (1), previous video (1)
> **Analogies:** similar to (2)

#### [Challenge: Trace the path of a breadth-first search](https://www.linkedin.com/learning/python-data-structures-and-algorithms/challenge-trace-the-path-of-a-breadth-first-search?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/challenge-trace-the-path-of-a-breadth-first-search?u=76281980&t=0)** - [Instructor] In this challenge, your task is to calculate the path taken by the breadth-first search algorithm we have studied in the maze shown on the slide. You should do this either on paper or a whiteboard or using the JS app we have provided. Our starting point is (0,0) and the destination is (3,3). Your answer should be in the form of a sequence of ITA coordinates. This challenge should take approximately 8 to 10 minutes to complete.

> [!info]- Semantic Content
>
> **Env Vars:** ita (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)

#### [Solution: Trace the path of a breadth-first search](https://www.linkedin.com/learning/python-data-structures-and-algorithms/solution-trace-the-path-of-a-breadth-first-search?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/solution-trace-the-path-of-a-breadth-first-search?u=76281980&t=0)** - [Instructor] Here's a solution to the BFS challenge then. So this is the path the algorithm produces for the given maze, assuming you used exactly the same implementation that we have been using so far. And that includes the order on which we own QR elements. So we go up, right, down, left. So the path you should have got is (0,0), (0,1), (1,1) (1,2), (2,2), (3,2), (3,3), as shown on the slide. If you got a different answer, then go back and see what you did differently and see if when you apply the algorithm correctly, you get the same result as I did.

> [!info]- Semantic Content
>
> **Env Vars:** bfs (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 7. The Priority Queue Data Structure

[↑ Back to Table of Contents](#table-of-contents)

#### [Understand the priority queue data structure](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-priority-queue-data-structure?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-priority-queue-data-structure?u=76281980&t=0)** - [Instructor] A priority queue is useful in any situation where there are resources needed to be allocated according to some rule or rules of precedence. A classic example is allocation of healthcare resources in a hospital, where the severity of patient's medical needs determines their level of priority. The slide shows some applications of priority queues. This should give you an idea of how useful the data structure is. So they're used a lot in [artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md), including the A* algorithm, which we're going to be studying shortly. Priority queues are used in optimization [Algorithms](../../Skills/Software%20Development/Algorithms.md). They're used a lot in operating systems with process scheduling. Used, for example, also in bandwidth management, [Statistical Analysis](../../Skills/Data%20Science/Statistical%20Analysis.md), and spam filtering. So those are just some examples of how useful this data structure is. Now the main operations for a priority queue are get. And that is to retrieve an item with the highest priority, so that's similar to DQ in a queue. Except it's not just to do with the position in the queue, it's to do with the priority associated with the item. Put is equivalent to on queue in a normal queue, whereby you put something into the queue. And is empty, again, it's just very useful when we're iterating through the priority queue to work out if there's anything left. So in short, a priority queue is a collection in which items can be added at any time. But the only item that can be removed is the one with the highest priority.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) (1), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1), [Statistical Analysis](../../Skills/Data%20Science/Statistical%20Analysis.md) (1)
> **Analogies:** for example (1), similar to (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Use the heap module to implement a priority queue](https://www.linkedin.com/learning/python-data-structures-and-algorithms/use-the-heap-module-to-implement-a-priority-queue?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/use-the-heap-module-to-implement-a-priority-queue?u=76281980&t=0)** - [Narrator] Let's start building out our priority queue class. So we start with the constructor. Double underscore in itself. And this time our list of elements is going to be called self.elements. With previous [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) we used self.items, but here I'm using self.elements. And you'll see why in a moment. Okay, so then we have a method called is empty. Take self. And then we're going to return, not self.elements. Okay, same logic as before. So an empty list returns false. So returning not, it will be true if it's empty. And again you can use the LEN version, but I'll let you refer to previous videos if you want to use that version. So if the length is zero, it's also empty. You can use that logic as well. So now we're going to do put so def, put, and we have self. But then there's actually two arguments here. So we have self and we have item and we have priority. So this is why I've used elements instead of item, because it's not just items in our list, it's actually items and their associated priority. So here we're going to do a heapq. Now this is from this heapq module, okay, so I'm referring to that module, .heappush. Self.elements. So it's pushing it onto that list.
>
> **[1:36](https://www.linkedin.com/learning/python-data-structures-and-algorithms/use-the-heap-module-to-implement-a-priority-queue?u=76281980&t=96)** A tuple containing the priority and the item. So what does heapq.heappush do? Well basically it's going to push this element onto our priority queue and it's going to do so in such a way that it preserves the required ordering of our priority queue so that we would always be able to access the minimum value based on that priority that we've passed in. Then we're going to have a get method. And this is going to return heapq.heappop. And we're heappop self.elements. And it's going to be at index one. And we'll see why that is the case in a moment. Finally, we got def dunder str. And this as usual is to give us human readable representation of what's going on inside our objects. So we're going to return str of self.elements. Should have just taken [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md)'s suggestion there. There we go. Okay. So let's have a look at how this works. So if dunder name is equal to dunder main, then we can start playing with our priority here that we've just built. So pg is equal to priority queue with capitals. So we now have an instant and we can start off just by
>
> **[3:12](https://www.linkedin.com/learning/python-data-structures-and-algorithms/use-the-heap-module-to-implement-a-priority-queue?u=76281980&t=192)** printing where the pq is empty. Actually just sprint pq first, make sure that's working. Yep. So you can see it's just an empty list to begin with. And check that it's empty. Print pq.is. Ah, okay. And what's happened here is I haven't actually made it into a function call cause I haven't added the parentheses. So it's telling me that it's a bound method of the priority queue. However what I wanted to do there is to make it into a function call. Okay, and you can see here it's true, down in the terminal. That pq is empty at this stage. Okay so now it gets interesting. So let's just make a comment here. Item comma priority. So what are we going to be putting onto our priority queue? We're going to be putting two things. We're going to be putting a value and a priority associated with that value. So I want to pq.put. Let's have eat, with a priority of two. And then I'm going to do control D just to make it easier to type or to save typing. And encoding obviously has a priority of one, and sleep has a priority of three. Okay, so look what's going on here. We have an item. So that's the activity, eat, code, or asleep. And then depending on our prioritization of those, we assign a value. So I've done coding being most important, eating second most important,
>
> **[4:46](https://www.linkedin.com/learning/python-data-structures-and-algorithms/use-the-heap-module-to-implement-a-priority-queue?u=76281980&t=286)** and sleeping third most important. Obviously that's not real life priorities, it's just for the purposes of demonstration. Now, if we were to print the priority queue at this stage,
>
> **[5:01](https://www.linkedin.com/learning/python-data-structures-and-algorithms/use-the-heap-module-to-implement-a-priority-queue?u=76281980&t=301)** what do we get? So down in the terminal here, this line that I've highlighted, you can see that even though we put them in, in the order, eat, code, sleep, the way they've been displayed is code, eat, sleep. Now the only thing we can guarantee about this output is that the one with the highest priority will be at the left hand side, okay. At the front of the queue. The [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) we can't guarantee where they're going to be. So in a longer list that would become relevant, but you can always guarantee that that first one is going to be the highest priority value which is what we want. So that's how that works. Then let's have a look at how get works. So print, pq.get. And let's do that a few times, three times. And you'll see that when we run that, each time, the way that we set out this is why on line 21, why I put that index after the self.elements, because there's two items in that elements tuple. And when I'm using get, I'm not really interested in the priority, that's being handled internally by the priority queue. I'm just interested in the value. So that means index with one of the tuple. That's the second item in the tuple. And finally, let's see what our protocol looks like. Here, once we've done all that. Okay, you can see it's back to being an empty list. So I just want to clarify something here. When we use put in terms of the interface
>
> **[6:34](https://www.linkedin.com/learning/python-data-structures-and-algorithms/use-the-heap-module-to-implement-a-priority-queue?u=76281980&t=394)** that we've created then the value goes before the priority. But in terms of the way it's handled internally, you can see here that we have on line 18, the tuple is priority and then item. Okay. So just be aware of that. And the reason we did that is because the way heapq works is it goes in order through the tuple. So it looks at the first element first. But in terms of the interface it makes more sense to think about the item that we're passing in because we're not really worried about the implementation details. In fact, that is one of the key points about an abstract data type is that the inner workings of it are not really our business. All we need to do is to use the interface provided. In this case that's the methods for putting and getting. And also checking whether the priority queue is empty. Now we have a class we can use to create priority queues. I encourage you to experiment with the class and get comfortable with how it works before moving on to learn how this data structure is used in the A* algorithm.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) (1), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **CLI Commands:** make (4), python (1)
> **Tools:** terminal (2)
> **Env Vars:** len (1)
> **Warnings:** be aware (1)
> **Speakers:** - [narrator] (1)

#### [Solution: Heapq methods practice](https://www.linkedin.com/learning/python-data-structures-and-algorithms/solution-heapq-methods-practice-19862403?u=76281980)


### 8. The A* Search Algorithm

[↑ Back to Table of Contents](#table-of-contents)

#### [Understand the A* search algorithm](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-a-search-algorithm?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-a-search-algorithm?u=76281980&t=0)** - Now we come to what, in some ways, is the culmination of everything we have studied so far, the A-star algorithm. The A-star search algorithm is a powerful, and widely used, algorithm for calculating shortest paths. Here are some applications. So A-star search is used very often in traffic navigational systems, including GPS. It's used a lot in social network analysis, [natural language processing](../../Skills/Artificial%20Intelligence%20(AI)/Natural%20Language%20Processing%20(NLP).md), machine learning. It's used for finding solutions to puzzles, and also real world situations, which can be modeled as puzzles. It's used, for example, in algorithmic training, also in robotics, and it has many applications in video games. And beyond this list, there are also many other applications. It's a very widespread and powerful algorithm. What distinguishes the A-star algorithm from the previous pathfinding [Algorithms](../../Skills/Software%20Development/Algorithms.md) we have studied is the use of a heuristic to determine the likely best choice for each step of the algorithm. A heuristic is often informally defined as a rule of thumb. In the case of the A-star algorithm, the rule of thumb is to choose the next position to visit based on its distance from the goal. In our implementation, this distance will be calculated using something called the Manhattan distance, or taxi cab distance, which means the distance between two points on a 2-D grid when the path between those two points has to follow the grid layout. It's based on the idea that a taxi will have to stay on the road and will not be able to drive through buildings. Taxi cab distance between two points is measured along the axes at right angles. And you can see on the slide here, we have an example of how you would calculate
>
> **[1:33](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-a-search-algorithm?u=76281980&t=93)** the Manhattan distance. So to get from the point on the bottom left to the point on the top, right, you can see you have to travel a certain number of blocks in a horizontal direction, and a certain number of blocks in a vertical direction. And actually, it doesn't really matter what path you take the Manhattan distance will remain the same. Another heuristic that is sometimes used in the A-star algorithm is the Euclidean distance, calculated using Pythagoras' theorem. In the A-Star algorithm, every discovered cell is assigned the following values. We have a G value, which is the best distance from the start to the current cell. We have the H value, which is the heuristic distance from the current cell to the destination. And we have the F value, which is the sum of the G value and H age value, representing the probable optimal value, i.e. that's the minimum distance based on the heuristic used. In our implementation, we calculate H values as needed without storing them. G values and predecessors are stored in a dictionary, while the priority queue contains cell coordinates along with their associated F values. That is because F value is the one of primary importance, and the other two are used just in calculating that F value. There are other ways this can be implemented, for example, creating objects representing the cells or nodes with properties containing the various values. One thing that can help you in understanding how the A-star search algorithm works, is just to be clear about the language which is being used. So, for example, we have visited versus discovered, and we have something called an open set,
>
> **[3:07](https://www.linkedin.com/learning/python-data-structures-and-algorithms/understand-the-a-search-algorithm?u=76281980&t=187)** which contains the discovered nodes. And that means, in our implementation, the ones that have been put into the priority queue already. So they are discovered, but they're not necessarily visited. There's another piece of terminology called the closed set, which in our implementation is the nodes which have been visited. That means we have values stored for them in our G values dictionary and our predecessors dictionary. This can all be a bit abstract. For now, just make a point of remembering these key values, the G, H, and F values and what they represent. This will make the next stage a lot easier. Let's have a quick look at how the A-star search algorithm behaves in our GUI. So if I select A-star and I place my treasure, maybe up here in the top left, and I press S, you can see that A-star is actually very good at going directly for the treasure. This is in contrast to, for example, BFS. If I put the treasure in the same place and I do BFS and press S, you'll see it takes a lot longer. And let's just do one more example with A-star. Press A-star before setting your treasure. So I'll put it down there in the left hand side, press S, and you can see here kind of appearingly intelligently gives up on its first trajectory, 'cause it realizes, if that's the right [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md), calculates, that that's not a good direction to go. And then it tries a different path and gets there very efficiently. So that's the A-star search algorithm in action in a maze.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Natural language processing](../../Skills/Artificial%20Intelligence%20(AI)/Natural%20Language%20Processing%20(NLP).md) (1), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (1), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1)
> **Env Vars:** bfs (2), gps (1), gui (1)
> **Analogies:** for example (4)
> **CLI Commands:** make (2)
> **Definitions:** is a  (1), defined as (1)
> **Best Practices:** rule of thumb (2)
> **Speakers:** - now (1)

#### [Visualize the A* algorithm](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-the-a-algorithm?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-the-a-algorithm?u=76281980&t=0)** - [Instructor] We're now going to trace the behavior of the A* search algorithm in a similar way to what we did with depth-first search and breadth-first search. So, the setup is basically the same. We're going to use blue cells for items that have been put onto the queue. And we're going to start here at K and we're going to try and get to S. I've changed the letters that we used in the grid in order to avoid confusion using F, G, and H values. If F, G, and H were also grid names, they would get very confusing. Now, in this left-hand text area, we have the algorithm that we're going to use, and we also have the state of the priority queue. And at the minute, I've just given an example entry. So in the priority queue, you can see that it contains two pools, and each two pool contains a cell and an F value for that cell. So that's generic at the moment. It's not set specifically to that K cell, so let's set it to the K cell. So that's going to contain K now, and K's F value is basically the sum of its G value and its H value. So let's think about what that might be. So the G value is the distance from the starting cell. So the distance from K to K is zero. So we can safely say, as we've shown here, that the G value for K is at zero. Now the H value is going to be the heuristic distance, or if you think about it, in order to get from K to S using taxicab or Manhattan distance, whichever path we take, we're going to have to go down two and across two.
>
> **[1:33](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-the-a-algorithm?u=76281980&t=93)** So that's one, two, three, four. Okay, so the H distance is going to be four, and the F distance is always going to be the sum of the G and the H. So it's actually going to be four at this stage. Now, technically it doesn't really matter what value we put there because there's only one item in the queue and that's, therefore, going to be the first item to be removed, but it's good to be systematic about these things. So then we're ready to trace our algorithm. So what do we do? Well, we get the highest priority item from the priority queue, which I've abbreviated as PQ, so that means K in this instance. Okay, and I'm just going to make a note of that and remove it from my priority queue, and also mark it as red in my grid. Then I ask myself, is it the goal? Well, it isn't the goal, so I have to continue with the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of the algorithm. So then I put undiscovered neighbors, so undiscovered neighbors in this case is just N, so I'm going to put N on there, and we'll calculate the F value in a moment. What else can we say about N? Well, we can say that its G value is going to be one, because it's one cell away from K. And we can also say that its predecessor is going to be K because we visited it from K. Now let's think about what the F value is going to be. It's going to be the G value plus the H value. The G value is one and the H value is the heuristic distance, so that's going to be one, two, three. So we're going to put four in there altogether and that's the sum of the G and the H values.
>
> **[3:07](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-the-a-algorithm?u=76281980&t=187)** And then we repeat until the queue is empty. So we get the highest priority item. No choice here; it has to be N. So put N there. this is where we store our current cell on this line PQ. Min,F-Value: N there that I've highlighted. That's our current cell. It's not the goal, so we're not done. So we have to unqueue unvisited neighbors, so using the same sequence that we've used throughout the course, we're going up, right, down, left. So we're going to unqueue O, and we're going to unqueue Q. And when I say unqueue, I should really be saying "put in the context of priority queue," but it's basically the same operation. Now in this instance, see, order doesn't matter too much because the order in which the items are put onto the queue does not reflect the order in which they come off, but I'm going to be consistent anyway. So, O goes on, and it has a value that we haven't calculated yet for F and also Q goes on, and it has a value that we have not yet calculated. A couple of other things we have to do first. We have to update the G values. So for O, the G value is going to be two 'cause you can count from K one, two. And that's going to be the same for Q. Be two. And then the predecessors so O, is going to have the predecessor of N, 'cause that's where it came from. Same for Q. Now we've just got to think about the F values. So for O, we have a G value of two as we've written,
>
> **[4:44](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-the-a-algorithm?u=76281980&t=284)** and we have an F value of two as we can calculate by checking the Manhattan distance. So that's going to be four. And then for Q, we have a G value of two, and we also have a Manhattan distance of two. So that's also going to be four. And I also just want to mark in red for the current cell, which I should have done at the beginning when I got it off the queue. Now in this instance, on our queue, we have two items with the same priority. So we're going to use the rule that we'll just take the first one that was put onto the queue; in this instance, when there's a tie. So now our next current cell is going to be O. It comes off of the priority queue. I mark it in red while I remember, okay. So whenever we take it off, we mark it in red, and then we ask ourselves, "Is it the goal?" It's not the goal, so we have to put undiscovered neighbors. So undiscovered neighbors here are P and R, so let's put those on. You have P, and we don't know what the F value is yet. And we have R. And we also don't know what the F value is yet. So I've left that blank; I fill that in in a moment. Now we can update the G values. Four P. It's always going to be one more than the previous, because there's no weights or anything like that in this implementation. So it's going to be three. And you can check that from K to P, one, two, three, okay? And then, also for R,
>
> **[6:17](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-the-a-algorithm?u=76281980&t=377)** it's going to be three as well. From K, one, two, three, one more than where we were previously. And then in our predecessors, let's update those. So P came from O and R also came from O, came from our current cell. Now we can calculate the F values. So for P, we have a G value of three, and we have a H value of one. So it's going to be four, so we're getting a lot of fours here. And then R, where we have a G value of three and an H value of one, so that's also going to be four. Okay, so repeat until the queue is empty. Now there's no cell with a higher priority than another. So we'll just go in order. So the next one to come off is going to be Q. So Q, mark it in red, remove it from our queue; now, is it the goal? No, it isn't, so we have to do some unqueing of undiscovered neighbors; however, in this instance, there are no undiscovered neighbors. There's nothing in white that needs to be added to the queue. So we can just continue. Repeat until the queue is empty, so now P is going to come off. P comes off the priority queue. I mark it in red. It's not the goal. So I have to put the undiscovered neighbors. So I have to put M and we don't know the F value yet, so I'll leave that blank for now. And I also have to put S.
>
> **[7:52](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-the-a-algorithm?u=76281980&t=472)** And I don't know the F value of that yet either. So I'll leave that blank. So a couple of things to update. There's the G value. For M, the G value is going to be four. You can check that by going from K one, two, three, four. And for S, the G value is going to be four as well. And again, you can check that from K one, two, three, four. Okay, so at the minute, it's not clear, which is going to be the better choice, and it might be obvious looking at it as a human being that S is the best choice, but the algorithm doesn't know that. Just very quickly, let me not forget to update the predecessors. So M came from P as did S. So even though they haven't been visited, they've been discovered, and we can say at this stage where they were discovered from, what their predecessor was when they were discovered. So this is where it gets interesting. So M, if we look at M, we've got a G value of four, and we have an H value, which you can calculate just by looking, is two, so altogether, the F value for M is six. Now we'll do the same for S, so S, the G value is four, and the H value is zero. Okay, because it is the destination. There's no distance to get from S to S, so we can actually say, then, that the priority value for S is four. So it's at this point, you can see in the priority queue
>
> **[9:27](https://www.linkedin.com/learning/python-data-structures-and-algorithms/visualize-the-a-algorithm?u=76281980&t=567)** that we've got some useful information for the algorithm to determine what to do next. However, we can't do that straight away, because we still have this rule that if we have a tie within our queue, within the priorities of the cells within our queue, then we take the one that was put in first. So we still have to visit R, okay. So we'll take R off of our queue. We'll ask ourselves if it's the goal. Well, it isn't. There's nothing else to add, although I do need to mark it in red now, 'cause it's come off of our queue. And so I repeat until the queue is empty. Now is when that strategic choice actually finally gets made. I've got M, which has an F value of six, and I have S, which has an F value of four. Therefore, I choose the one with the lowest value, the lowest F value, which is the highest priority. So that comes off of my queue. I mark it in red; I ask myself, "Is it the goal?" Yes, it is, and so we are done. Because this was only a very small maze, there was only one case where we prioritized one cell over another. That was when we chose to go straight to S rather than checking M even though M was discovered first. In a larger maze, these choices add up to make the A* algorithm genuinely much more efficient than breadth-first search.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **CLI Commands:** make (2)
> **Prerequisites:** setup (1)
> **Speakers:** - [instructor] (1)

#### [Code the A* algorithm in Python](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-the-a-algorithm-in-python?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-the-a-algorithm-in-python?u=76281980&t=0)** - [Instructor] We're now going to code a [python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) implementation of the a_star algorithm. The basic approach should now be quite familiar from the implementations of depth first search and breadth first search. So this is chapter 803. If we go to a_star.py, there's a little bit of template here, so we've got a comment telling us that the priority queue contains f-values and (i,j) tuples that's row column tuples. We have some imports on line nine, including the priority_queue class that we just wrote. And then on line 13 we have a heuristic, which basically just calculates the Manhattan distance by calculating a difference of the x-coordinates and adding it to the difference of the y-coordinates. And we use the absolute value there in case we end up with a negative value, and we are only interested in the positive value. The tests going from 926 onwards are exactly the same as we had for BFS. In fact, even the maze that we're using line 35 for example, is using the same maze. So let's start coding our algorithm. The initial setup is we have a Priority Queue. I'm going to call pq and it's equal to a Priority Queue. PyCharm has kindly suggested that that's what I want there. And then we put onto our queue, our start position, and we give it a priority of zero. And I just want to spend a minute talking about this line 24, because in the previous video,
>
> **[1:32](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-the-a-algorithm-in-python?u=76281980&t=92)** I said that the f-value for the initial cell should be equivalent to its h-value because the g-value is zero, which means the distance from the start to the start is zero. But the f-value wants to be the sum of the distance from the start to the current cell, plus the heuristic distance. So technically line 24 should have the heuristic distance. However, it would be extra work to calculate that, and it's not actually needed because there's only going to be one item on the queue at this point, therefore it's automatically going to have the highest priority. So for the implementation, zero is fine here. Then we have our predecessors, and that's equal to a dictionary, which has a start and none as it's only key value pair. And then we have g_values, which is equal to a dictionary containing start, which has a g_value of zero. So that's the initial setup. And then the main part of the algorithm, very similar to what we've done so far. We have a while loop. While not pq. is empty, then we get our current cell, which is equal to pq.get and we say if our current cell, is equal to our goal, then we're done. So at that point we return. And we want to return the path.
>
> **[3:04](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-the-a-algorithm-in-python?u=76281980&t=184)** So return and get path for the predecessors and the start and the goal. Now start and goal they're on line 31 are the same arguments as were passed in on line 22. However, if we've not found the destination, then we have to go through the direction. So for direction in, and then we have a list of directions so that's up, right, down and left. For each of those directions, we get an offset. So row_offset, and col_offset are equal to offset. Now offsets is in our helper file, offsets for this direction. Then we find our neighbor, so that is n-e-i-g-h-b-o-u-r, in England anyway, is equal to current_cell zero. So that's the i position of the row plus the row offset. So that's the first coordinate there is the, i of the current plus the offset. And then the second coordinator is going to be current_cell one, that's the j coordinate plus the col_offset. And so that's the coordinates of the neighboring cell. Then if is legal pos,
>
> **[4:38](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-the-a-algorithm-in-python?u=76281980&t=278)** so if it's a legal position within the current maze, for that neighbour, and also if the neighbour is not in the g_values. Now what that means is it's undiscovered. Okay. So try and relate this back to the grid tracer app that we've looked at. So you only put onto the queue sales, which have not yet been put onto the queue. Otherwise it would be very inefficient. So if it's not in the g_values, that means it's undiscovered. So at that point, we can say the new_cost, is equal to the g_values, the current_cell, or the g_value of the current_cell plus one. Now the reason we can be sure that it's plus one is because in our particular representation of these mazes, we have cells connected by edges and the weight of each edge is just a one. So we're not dealing with a weighted graph here. So we can guarantee that the new_cost is just going to be one more than the previous cost. Then g_values, for this neighbour. Now remember we're going to do this for all of the neighbours that are applicable in all four directions. So g_values for this particular neighbour is equal to the new_cost. So putting it in g_values and in predecessors are both equivalent to saying we've discovered this. So we'll put it into predecessors in a minute as well. But let's do the f_value. Now the f_value is equal to the new_cost plus the heuristic.
>
> **[6:11](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-the-a-algorithm-in-python?u=76281980&t=371)** This is where the magic happens, ready? The heuristic of goal and neighbour. And then we can do pq. put. So we then add it onto our queue. Finally, now that we've got our f_values, we put the neighbor and the f_value here. And then we also have to update our predecessors. I've used a hyphen instead of an underscore there. Have to update our predecessors. So the predecessor for that neighbor, is equal to the current_cell. And then finally, if none of that worked, so we haven't managed to find a destination, then at that point we return none. And I'm just going to get rid of a couple of plain lines and also make sure there's nothing else that's badly formatted. And we're good to go. So let's test it. Even though it looks like absolutely nothing happened, remember that's how assertions work. So on line 50, I asserted that the result of running that algorithm within this empty maze, is going to be this path here, that is, 0,0, 0,1, 0,2, 1,2, 2,2 I then asserted that within this maze on line 53, the path would be 0,0, 1,0, 1,1, 1,2, 2,2 and it didn't throw an error, so the algorithm came up with that correct result. And likewise for the test three, starting on line 61, this goal was unreachable
>
> **[7:45](https://www.linkedin.com/learning/python-data-structures-and-algorithms/code-the-a-algorithm-in-python?u=76281980&t=465)** because it was off outside of the dimensions of our maze, so it returned none as expected. So there we have it. The a_star algorithm implemented in Python for a amaze represented inside a TD list.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (2)
> **Code Identifiers:** g_values (7), current_cell (5), new_cost (4), a_star (3), f_value (3)
> **CLI Commands:** python (2), find (2), make (1)
> **Analogies:** for example (1), similar to (1)
> **Prerequisites:** setup (2)
> **File Paths:** a_star.py (1)
> **Env Vars:** bfs (1)
> **Cross-References:** previous video (1)

#### [Challenge: Trace the path of an A* search](https://www.linkedin.com/learning/python-data-structures-and-algorithms/challenge-trace-the-path-of-an-a-search?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/challenge-trace-the-path-of-an-a-search?u=76281980&t=0)** - Here's the challenge to practice your skill with the A* search algorithm. So using the A* search algorithm, which we have discussed, what is the path from zero, zero to three, three, as shown on this grid? So I recommend you use a pen and paper or a whiteboard or the grid tracer app. And with the grid tracer app, you can set the size to four in the JS file, and you can uncomment the lines that give you coordinates, that you want to work with exactly in the same diagram as this. Irregardless of which method you use, your task is to find the path from zero, zero to three, three, using the algorithm. And in order to do that you going to have to keep track of those various values so, your G values F values H values. This challenge should take approximately 12 to 15 minutes to complete.

> [!info]- Semantic Content
>
> **CLI Commands:** find (1)
> **Speakers:** - here (1)
> **Non-Speech:** (upbeat music) (1)

#### [Solution: Trace the path of an A* search](https://www.linkedin.com/learning/python-data-structures-and-algorithms/solution-trace-the-path-of-an-a-search?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/solution-trace-the-path-of-an-a-search?u=76281980&t=0)** - [Instructor] And here's a solution for the A-star challenge. So the path produced is zero zero zero one one one one two two two three two three three. Now note, this is the same path as for BFS. And I may have given away that information a little bit too early and you might have known that already and just looked to your previous answer. But the idea of this challenge is of course to work through the algorithm so I hope you did do that. This the same because both BFS and A-star guarantee a shortest path and that's with certain conditions on the heuristic that's used. But generally speaking, it's going to be the shortest path for both. The difference is that A-star gets there with far fewer steps. It's a much better or more efficient algorithm. Now, as an additional exercise, if you'd like you can check this result by going into your project, going into mazes. You'll see, we have the challenge maze there. That's exactly the same maze as on the challenge slide. And you can use that maze in your A-star. So you can open up your A-star. And then you can write some code. You can make a function call passing in that challenge maze. So it's going to be very similar to, for example, line 53. And you can just print the result of the function code if you'd like or you can do an assert statement. But basically you've got the ability now to use all of this code that you've written. And we've given you mazes so you can really just do some of your own exploration with it, make sure you understand how it's working, maybe on a bigger maze if you'd like. Choice is yours how you work with this project now. Anyway, the main point being this was the path and that's the end of that challenge.

> [!info]- Semantic Content
>
> **CLI Commands:** make (2)
> **Env Vars:** bfs (2)
> **Analogies:** similar to (1), for example (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Pathfinding algorithms in the course maze GUI](https://www.linkedin.com/learning/python-data-structures-and-algorithms/pathfinding-algorithms-in-the-course-maze-gui?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/pathfinding-algorithms-in-the-course-maze-gui?u=76281980&t=0)** - [Instructor] In this video, we're just going to take a quick look at the code that generates the GUI that you've been working with on this course. So if we go into GUI Code and let's look at search dot PY. So this is an imported file that the GUI uses, and it contains the same [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) that we've been working with. So it has a priority queue. Then it has the [Algorithms](../../Skills/Software%20Development/Algorithms.md). Now these algorithms are very similar to what we've done in the videos specific to each algorithm with one difference. And the main difference is that I wanted to create the full path. So rather than just coming up with the final path and then the opponent executing that kind of best result, I wanted you to see the path being generated. So I've created this variable called full path. And if the code is found that I've written in all the twists and turns in my return valley, rather than just the final path 'cause I didn't think that was as interesting. And that's true for all of them. So in BFS, I've returned to full path, which are built just by adding the current cell to the full path, which starts off as an empty list. Same in A-star as well. So that's the main thing in there. But just a couple of other things about the code, just in case you're interested in how it was generated. So basically it's using [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) turtle graphics. So then let's look at the game version. Now, Python turtle graphics is an amazing tool, whatever level of learning you're out of your Python from total beginner to really quite advanced mathematical simulations and modeling and that kind of stuff, Python turtle is very, very powerful and very interesting to work with 'cause you get this instant visual feedback
>
> **[1:35](https://www.linkedin.com/learning/python-data-structures-and-algorithms/pathfinding-algorithms-in-the-course-maze-gui?u=76281980&t=95)** from your code. So I've used that as a module here. There's a couple of things about it that are slightly beyond what turtle graphics can do. I'll see if I can find an example. So these buttons. Here we go. The buttons location of the controls. Some people don't know that Python turtle graphics is built on the [Tkinter](../../Skills/Software%20Development/Tkinter.md) module, Tkinter algorithm. Tkinter, different people pronounce it differently. So it's built on top of Tkinter, which is a much more powerful library than turtle graphics. So in a sense, turtle graphics is a subset of Tkinter. But from turtle graphics, you can access to Tkinter methods. So my general approach, when I'm doing these kind of GUI is I work within turtle graphics. And if that's all I need then great. But if not, then I bring in some functionality rather than going straight in for Tkinter 'cause usually is more than I need, often more than I need. What I've done is with my turtle graphics, I've used for example, TK-buttons, okay? And a few other features of TK. And so TK-button which was imported at the top as import Tkiniter as TK is. In order to be able to access those methods, I did have to create a canvas object and that's this line 43. I probably says the most crucial bit of this. If you're interested in working with Python turtle graphics and Tkinter in some combination. So line 43 is created a canvas object using turtle methods. Screen dot get canvas is a turtle method. But then I can use that canvas, which is a Tkinter object to do to Tkinter related stuff on like for example, putting my buttons on it
>
> **[3:12](https://www.linkedin.com/learning/python-data-structures-and-algorithms/pathfinding-algorithms-in-the-course-maze-gui?u=76281980&t=192)** as we saw in Create controls on line 136. So really that's not the focus of this course at all, but if you're interested in GUI development, quite in turtle graphics and to Tkinter, then there's a lot of ingredients here that you can mix and match in your own projects.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Tkinter](../../Skills/Software%20Development/Tkinter.md) (11), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (6), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (2), [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) (1)
> **CLI Commands:** python (6), find (1)
> **Env Vars:** gui (5), bfs (1)
> **Definitions:** is a  (4), is an  (2)
> **Cross-References:** coming up (1), as we saw (1)
> **Analogies:** for example (2)
> **Speakers:** - [instructor] (1)

#### [Parting comments and what comes next](https://www.linkedin.com/learning/python-data-structures-and-algorithms/parting-comments-and-what-comes-next?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/python-data-structures-and-algorithms/parting-comments-and-what-comes-next?u=76281980&t=0)** - [Robin] We've come to the end of this course on [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) and [Algorithms](../../Skills/Software%20Development/Algorithms.md) in [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md). We've covered a lot of material. I hope you have found it is interesting to follow as I did to make it. I want to make a few parting comments. There are many different flavors of the algorithms we have covered, and it's easy to get overwhelmed if you look at lots of different articles and videos on the internet to supplement your learning. I suggest sticking with the versions in this course until you are very confident with how they work. Once you have this foundation, it will be easier to keep your bearings when you come across alternative versions. And you'll also be able to recognize the ways in which apparently different implementations are in fact very similar in essence. I also want to remind you that we've used a special case of a graph in this course, that is a graph represented as a 2D list of a row, column coordinates. Many of the versions you will see of the algorithms we have covered will refer to more general graphs. Having studied the algorithms in the way we have here will put you in an excellent position to understand more general cases of pathfinding within a graph. What comes next depends on your goals. You may wish to take an academic approach and look in more detail at graphs and graph algorithms, for example. You may also wish to look into algorithmic efficiency in terms of both time and memory, a topic we have only mentioned in passing in this course. You may also be inspired to use some of the ideas from the provided GUI code, combined with your own new understanding of algorithms and data structures in your own games and more serious projects. Whatever you do next, I wish you all the best. Thank you for taking this course.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Algorithms](../../Skills/Software%20Development/Algorithms.md) (6), [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) (2), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1)
> **CLI Commands:** make (2), python (1)
> **Env Vars:** gui (1)
> **Definitions:** is a  (1)
> **Analogies:** for example (1)
> **Speakers:** - [robin] (1)


## Instructor

- [Robin Andrews](../../Instructors/Software%20Development/Robin%20Andrews.md)

## Resources

- Exercise files available

## Skills Covered

- Data Structures
- Python (Programming Language)
- Algorithms

## Path Context

### In [Advance Your Skills in Python](../../Paths/Software%20Development/Learning%20Paths/Advance%20Your%20Skills%20in%20Python.md)
← [Python- Design Patterns](Python-%20Design%20Patterns.md) | **3 of 7** | [Python Automation and Testing](Python%20Automation%20and%20Testing.md) →

### In [Master Python for Data Science](../../Paths/Database%20Management/Learning%20Paths/Master%20Python%20for%20Data%20Science.md)
← [Advanced Python- Working with Databases](Advanced%20Python-%20Working%20with%20Databases.md) | **4 of 8** | [Python Data Structures- Linked Lists](Python%20Data%20Structures-%20Linked%20Lists.md) →

## Appears In

- [Advance Your Skills in Python](../../Paths/Software%20Development/Learning%20Paths/Advance%20Your%20Skills%20in%20Python.md)
- [Master Python for Data Science](../../Paths/Database%20Management/Learning%20Paths/Master%20Python%20for%20Data%20Science.md)

## Related Courses

_Courses sharing skills:_

- [Python Data Structures- Trees](../Database%20Management/Python%20Data%20Structures-%20Trees.md) — Python (Programming Language), Data Structures
- [Python Data Structures- Linked Lists](Python%20Data%20Structures-%20Linked%20Lists.md) — Python (Programming Language), Data Structures
- [Python Data Structures- Stacks, Deques, and Queues](Python%20Data%20Structures-%20Stacks%2C%20Deques%2C%20and%20Queues.md) — Python (Programming Language), Data Structures
- [Practice It- Python Data Structures](Practice%20It-%20Python%20Data%20Structures.md) — Python (Programming Language), Data Structures
- [Learning ArcGIS Python Scripting](../Data%20Science/Learning%20ArcGIS%20Python%20Scripting.md) — Python (Programming Language)

---

[↑ Back to top](#)