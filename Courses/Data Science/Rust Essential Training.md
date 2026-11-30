---
type: course
cssclasses:
  - lle-course
  - lle-level-beginner
slug: rust-essential-training
url: "https://www.linkedin.com/learning/rust-essential-training"
duration_minutes: 407
duration: 6h 47m
level: Beginner
updated: 12/2/2021
learners: 3413
skills:
  - Rust (Programming Language)
exercise_files: true
thumbnail: "https://media.licdn.com/dms/image/v2/C4E0DAQECO8VWMKSUmw/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1616531924739?e=2147483647&amp;v=beta&amp;t=IxzZ4UaL-vkduGDogkqwnNjFGAsInXlDtxfB510lWz0"
linkedin_topic: Data Science
learning_paths:
  - '[Develop Your Rust Skills for Data Engineering](../../Paths/Data%20Science/Learning%20Paths/Develop%20Your%20Rust%20Skills%20for%20Data%20Engineering.md)'
prev_courses:
  - '[Hands-On Introduction- Data Engineering](Hands-On%20Introduction-%20Data%20Engineering.md)'
next_courses:
  - '[Rust for Data Engineering](Rust%20for%20Data%20Engineering.md)'
path_nav: '[{"path":"Develop Your Rust Skills for Data Engineering","position":3,"total":6,"prev":"Hands-On Introduction- Data Engineering","next":"Rust for Data Engineering"}]'
path_count: 1
tags:
  - course
  - topic/data-science
  - topic/software-development
  - skill/rust-programming-language
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Data%20Science/Rust%20Essential%20Training.md)

![Rust Essential Training](https://media.licdn.com/dms/image/v2/C4E0DAQECO8VWMKSUmw/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1616531924739?e=2147483647&amp;v=beta&amp;t=IxzZ4UaL-vkduGDogkqwnNjFGAsInXlDtxfB510lWz0)

# Rust Essential Training

> If you know even a little bit about programming languages, you know there are a plethora of options to choose from. If your priority is a language focused on reliability, speed, memory, safety, and parallelism, then Rust may be the one for you. In this course, instructor Barron Stone covers the key components of Rust, starting with basic programming concepts including variables, data types, functi

> [LinkedIn Learning](https://www.linkedin.com/learning/rust-essential-training) | 6h 47m | Beginner | 3K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (4 videos)
  - [Learn Rust programming](#learn-rust-programming)
  - [What you should know](#what-you-should-know)
  - [What is Rust?](#what-is-rust)
  - [Rust versions](#rust-versions)
- [**1. Write Your First Program**](#1-write-your-first-program) (5 videos)
  - [Installing Rust on Windows](#installing-rust-on-windows)
  - [Installing Rust on Linux and macOS](#installing-rust-on-linux-and-macos)
  - [Anatomy of a Rust program](#anatomy-of-a-rust-program)
  - [Adding comments](#adding-comments)
  - [Building programs using Cargo](#building-programs-using-cargo)
- [**2. Primitive Data Types**](#2-primitive-data-types) (11 videos)
  - [Declaring variables](#declaring-variables)
  - [Integer data types](#integer-data-types)
  - [Floating-point data types](#floating-point-data-types)
  - [Arithmetic operations](#arithmetic-operations)
  - [Formatting print statements](#formatting-print-statements)
  - [Bitwise operations](#bitwise-operations)
  - [Boolean data type and operations](#boolean-data-type-and-operations)
  - [Comparison operations](#comparison-operations)
  - [Char data types](#char-data-types)
  - [Challenge: Find the average](#challenge-find-the-average)
  - [Solution: Find the average](#solution-find-the-average)
- [**3. Compound Data Types**](#3-compound-data-types) (3 videos)
  - [Arrays](#arrays)
  - [Multidimensional arrays](#multidimensional-arrays)
  - [Tuples](#tuples)
- [**4. Functions**](#4-functions) (5 videos)
  - [Function parameters](#function-parameters)
  - [Statements vs. expressions](#statements-vs-expressions)
  - [Function return values](#function-return-values)
  - [Challenge: Convert temperature](#challenge-convert-temperature)
  - [Solution: Convert temperature](#solution-convert-temperature)
- [**5. Program Flow Control**](#5-program-flow-control) (9 videos)
  - [Conditional execution](#conditional-execution)
  - [Multiple conditions](#multiple-conditions)
  - [Conditional assignment](#conditional-assignment)
  - [Loops](#loops)
  - [While loops](#while-loops)
  - [For loops](#for-loops)
  - [Nested loops](#nested-loops)
  - [Challenge: Max, min, mean](#challenge-max-min-mean)
  - [Solution: Max, min, mean](#solution-max-min-mean)
- [**6. Ownership**](#6-ownership) (7 videos)
  - [Variable scope](#variable-scope)
  - [Shadowing variables](#shadowing-variables)
  - [Stack and heap memory](#stack-and-heap-memory)
  - [String data type](#string-data-type)
  - [Ownership](#ownership)
  - [Moving, cloning, and copying data](#moving-cloning-and-copying-data)
  - [Transferring ownership](#transferring-ownership)
- [**7. References**](#7-references) (7 videos)
  - [Borrowing references](#borrowing-references)
  - [Mutable references](#mutable-references)
  - [Dangling references](#dangling-references)
  - [Slices](#slices)
  - [Slices as function parameters](#slices-as-function-parameters)
  - [Challenge: Trim spaces](#challenge-trim-spaces)
  - [Solution: Trim spaces](#solution-trim-spaces)
- [**8. Modules**](#8-modules) (6 videos)
  - [Rust Standard Library and prelude](#rust-standard-library-and-prelude)
  - [Standard input](#standard-input)
  - [Parse strings](#parse-strings)
  - [Crates](#crates)
  - [Challenge: Higher or lower](#challenge-higher-or-lower)
  - [Solution: Higher or lower](#solution-higher-or-lower)
- [**9. Input and Output**](#9-input-and-output) (5 videos)
  - [Command-line arguments](#command-line-arguments)
  - [Reading from files](#reading-from-files)
  - [Writing to files](#writing-to-files)
  - [Challenge: Check the roster](#challenge-check-the-roster)
  - [Solution: Check the roster](#solution-check-the-roster)
- [**10. Structs**](#10-structs) (7 videos)
  - [Defining structs](#defining-structs)
  - [Struct update syntax](#struct-update-syntax)
  - [Struct methods](#struct-methods)
  - [Associated functions](#associated-functions)
  - [Tuple structs](#tuple-structs)
  - [Challenge: Represent shapes](#challenge-represent-shapes)
  - [Solution: Represent shapes](#solution-represent-shapes)
- [**11. Generic Types**](#11-generic-types) (6 videos)
  - [Generic struct definitions](#generic-struct-definitions)
  - [Generic method definitions](#generic-method-definitions)
  - [Generic function definitions](#generic-function-definitions)
  - [Box data type](#box-data-type)
  - [Challenge: Sum boxes](#challenge-sum-boxes)
  - [Solution: Sum boxes](#solution-sum-boxes)
- [**12. Traits**](#12-traits) (8 videos)
  - [Implement traits](#implement-traits)
  - [Default trait implementation](#default-trait-implementation)
  - [Derive traits](#derive-traits)
  - [Trait bounds](#trait-bounds)
  - [Multiple trait bounds](#multiple-trait-bounds)
  - [Return types with implemented traits](#return-types-with-implemented-traits)
  - [Challenge: Implement the display trait](#challenge-implement-the-display-trait)
  - [Solution: Implement the display trait](#solution-implement-the-display-trait)
- [**13. Lifetimes**](#13-lifetimes) (6 videos)
  - [The borrow checker](#the-borrow-checker)
  - [Lifetime annotation syntax](#lifetime-annotation-syntax)
  - [Multiple lifetime annotations](#multiple-lifetime-annotations)
  - [Lifetime elision rules](#lifetime-elision-rules)
  - [Struct lifetime annotations](#struct-lifetime-annotations)
  - [Static lifetime](#static-lifetime)
- [**14. Enums**](#14-enums) (9 videos)
  - [Define enums](#define-enums)
  - [Match operator](#match-operator)
  - [Match with default placeholder](#match-with-default-placeholder)
  - [Enum methods](#enum-methods)
  - [Option<T> enum](#optiont-enum)
  - [Matching Option<T>](#matching-optiont)
  - [If-let syntax](#if-let-syntax)
  - [Challenge: Represent a location](#challenge-represent-a-location)
  - [Solution: Represent a location](#solution-represent-a-location)
- [**15. Error Handling**](#15-error-handling) (6 videos)
  - [Unrecoverable errors](#unrecoverable-errors)
  - [Result<T, E> enum](#resultt-e-enum)
  - [Matching Result<T, E> to recover from errors](#matching-resultt-e-to-recover-from-errors)
  - [Propagating errors](#propagating-errors)
  - [Challenge: Handle errors](#challenge-handle-errors)
  - [Solution: Handle errors](#solution-handle-errors)
- [**16. Collections**](#16-collections) (4 videos)
  - [Vectors](#vectors)
  - [HashMaps](#hashmaps)
  - [Challenge: Count words](#challenge-count-words)
  - [Solution: Count words](#solution-count-words)
- [**Conclusion**](#conclusion) (1 videos)
  - [Where to go next](#where-to-go-next)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Learn Rust programming](https://www.linkedin.com/learning/rust-essential-training/learn-rust-programming?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/learn-rust-programming?u=76281980&t=0)** - [Instructor] What do you look for in a programming language? There are a ton of languages out there to choose from, all optimized for different types of applications. If performance and reliability are at the top of your list of priorities, then [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) is a great language to learn. It enables you to write efficient programs that run blazingly fast, and it's structured to be memory-safe and prevent common bugs, so you can be confident in your code. Those features, along with great tools, documentation and a welcoming community have made Rust a language that developers love. It's perfect for low-level systems programming but Rust is also being used to write everything from web apps and network services to embedded programs. I'm Barron Stone, and I'm here to get you up and running with Rust. We've got a lot to cover, so let's get to it.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (4)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [What you should know](https://www.linkedin.com/learning/rust-essential-training/what-you-should-know?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/what-you-should-know?u=76281980&t=0)** - [Narrator] This course is intended for beginners. So you do not need to have any prior experience with [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md). We'll be starting from the very beginning. It will be helpful to have some amount of experience programming with other languages. But even that's not a strict requirement. If you're a seasoned programmer, you'll probably find yourself in familiar territory during the first half of this course as we cover common concepts like variables, functions, conditional expressions, and loops. To see how they're implemented in Rust. In the second half of the course, we'll get in to some of the more unique concepts that make Rust different from other languages. Like ownership and the borrow checker. Now, Rust does have a reputation as being a difficult language to learn. And I'll admit it's not the easiest language. But is not necessarily hard. It really comes down to having the right mindset. Learning the languages syntax is just a small part of the journey. The bigger piece is learning to think properly in terms of Rust. Because of it's differences compared to other languages. To help build that understanding, I've included several challenge problems throughout this course. And I encourage you to attempt them for practice along the way.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (5)
> **CLI Commands:** find (1), make (1)
> **Speakers:** - [narrator] (1)

#### [What is Rust?](https://www.linkedin.com/learning/rust-essential-training/what-is-rust?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/what-is-rust?u=76281980&t=0)** - [Presenter] Before we dive headfirst into writing [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) code, let's take a step back to understand what makes Rust special and why developers would want to use it. Rust is a relatively young language making its first appearance in 2010 as a Mozilla research project. It's an open source systems programming language whose syntax looks similar to C plus plus. Rust builds on decades of experience and lessons learned from programmers using C plus plus and other related languages to create a modern programming language that's designed for performance and reliability or safety especially for [Concurrent Programming](../../Skills/Software%20Development/Concurrent%20Programming.md). Like C plus plus, Rust is a compiled language meaning it uses a program called a compiler to take the source code you write and turn it into machine code that can run natively on the system. That means Rust programs can be incredibly fast and efficient with performance similar to C plus plus, and in some cases even better. Rust is also a statically and strongly typed language. Statically typed means the data type for every variable must be known at compile time and cannot be dynamically changed later and strongly typed means there are restrictions on converting between data types which are designed to help prevent writing incorrect programs. Those are all things Rust has in common with C plus plus the main way Rust differs is how it manages memory. In C plus plus, invalid memory access is a notoriously common source of bugs.
>
> **[1:33](https://www.linkedin.com/learning/rust-essential-training/what-is-rust?u=76281980&t=93)** Rust solves that problem by using an ownership model that allows the compiler to check all memory accesses to guarantee that they're valid that makes Rust program's memory safe by default. It's not possible to accidentally corrupt your data in memory. Also, since those checks are performed at compile time, it doesn't impact runtime performance like other types of dynamic [Memory Management](../../Skills/Web%20Development/Memory%20Management.md) such as garbage collection. The one downside to Rust's ownership model is that it's different than what most programmers are used to and therefore requires a different way of thinking which we'll cover in this course. With Rust promising such great performance and reliability, you might be wondering if it's going to replace C plus plus and maybe someday but it's not going to happen overnight. Applications today are built on decades worth of C plus plus code and libraries so Rust has a long way to catch up to replace all that legacy code. That said, major tech companies are actively supporting Rust development as sponsors and they're choosing Rust for some of their newer projects because its guarantee of memory safety is a huge advantage. Rust adoption is increasing and the language has been steadily climbing in popularity. In addition to the guiding principles of performance and reliability, Rust is also focused on enabling productivity by having a robust compiler that provides useful messages and hints, support for common development tools and great documentation. You can find a lot of that documentation like going to the learn page on [Rustlearn.org](https://Rustlearn.org).
>
> **[3:08](https://www.linkedin.com/learning/rust-essential-training/what-is-rust?u=76281980&t=188)** At the top of this page, you'll find three fantastic resources for learning Rust intended for different styles of learners. If you prefer books, you can read the Rust Programming Language also known simply as The Book which is a go-to resource for getting started with Rust. If you prefer to learn by looking at example code then Rust by example has you covered. As you go through this course if you find yourself struggling with certain concepts, I recommend using these resources as alternative explanations and examples. Further down the page, you'll find the core Rust documentation which will certainly come in handy as you work your way through this course and below that are several other guides on specific application domains as well as more advanced concepts and Rust. If those resources don't answer your questions, you can also ask around on the Rust community forum or the active Rust sub reddit. There's a great community behind Rust and it keeps on growing.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (27), [Concurrent Programming](../../Skills/Software%20Development/Concurrent%20Programming.md) (1), [Memory Management](../../Skills/Web%20Development/Memory%20Management.md) (1)
> **Definitions:** is a  (5)
> **CLI Commands:** find (4)
> **Analogies:** similar to (2), such as (1)
> **URLs:** [rustlearn.org](https://rustlearn.org) (1)
> **Exercise Files:** source code (1)
> **Prerequisites:** getting started (1)
> **Speakers:** - [presenter] (1)

#### [Rust versions](https://www.linkedin.com/learning/rust-essential-training/rust-versions?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/rust-versions?u=76281980&t=0)** - Before we install [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) and start using it, I want to make a quick comment about the versions of Rust you'll see used in this course. Rust is an actively developed language and a new version is usually released every six weeks or so. You can learn about the main features in each version, by going to the blog on [rust-lang.org](https://rust-lang.org) and reading the announcement posts there. Fortunately each new version of Rust aims to be backwards compatible with previous versions. New versions may introduce features and enhancements to make the programming experience better, but there shouldn't be any significant issues using a newer version of the Rust compiler to follow along with the examples here. So for the majority of this course, you'll see me using Rust version 1.48. And when new features are released, that impact parts of this course, I'll update the corresponding video to explicitly let you know what's changed, and which version of Rust introduced the update.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (8)
> **CLI Commands:** make (2)
> **URLs:** [rust-lang.org](https://rust-lang.org) (1)
> **Versions:** version 1 (1)
> **Definitions:** is an  (1)
> **Prerequisites:** install (1)
> **Speakers:** - before (1)


### 1. Write Your First Program

[↑ Back to Table of Contents](#table-of-contents)

#### [Installing Rust on Windows](https://www.linkedin.com/learning/rust-essential-training/installing-rust-on-windows?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/installing-rust-on-windows?u=76281980&t=0)** - [Instructor] The recommended way to install [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) is through a command line tool named Rustup, which is used to manage Rust versions and its associated tools. To get Rustup for [Windows](../../Glossary/Service/Windows.md), go to the install page on [rust-lang.org](https://rust-lang.org), download rustup-init.exe. I'll switch to my downloads to find that file and then run it. Using Rust on Windows requires the Visual Studio C++ build tools to be installed on your system before installing Rustup. If you see a warning message like this one, that means they're not installed. And since I'm getting that message here, there's another step I'll need to take before continuing to install Rustup. So I'll close this installer window, switch back to my web browser, and I'll search for Visual Studio download. I'll go to this first link for a downloads page, scroll down to the section that says "Tools for Visual Studio", and then at the bottom of that section, download the build tools for Visual Studio. I'll switch back to my downloads folder to run that installer, follow the instructions, and then select this option for C++ build tools.
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/installing-rust-on-windows?u=76281980&t=95)** I'll click install. And it'll take a little while for the installer to run.
>
> **[1:44](https://www.linkedin.com/learning/rust-essential-training/installing-rust-on-windows?u=76281980&t=104)** After the installer finishes, it'll prompt you to restart your system. After rebooting, I'll return to my downloads folder to run rustup-init.exe again. Notice that this time you do not see the warning about needing to install build tools. I'll press 1 and then Enter to proceed with the installation. And if everything is successful, you'll see this message that Rust was installed. And pressing Enter again will close the console. To verify that Rust was installed correctly, I'll open a new command prompt by pressing the Windows key and the R key, typing "CMD", and then pressing Enter. Now I'll type the command "rustc --version" and press Enter. "rustc" is the Rust compiler, and I can see here that version 1.48 is installed. If a newer version of Rust comes out later and I want to update my installation, I can simply use the command "rustup update", and that will make sure I have the latest version of the tool chain. When you install Rust, it includes documentation that can be accessed offline using the command "rustup doc". This will open up a browser window navigated to the documentation web pages stored locally on your computer. Of course, you can also access the most current version of those documents
>
> **[3:17](https://www.linkedin.com/learning/rust-essential-training/installing-rust-on-windows?u=76281980&t=197)** online on [rust-lang.org](https://rust-lang.org). To write code throughout this course, I'll be using the Visual Studio Code editor, but feel free to use any other code editor if you have a different preference. If you want to use VS Code to follow along with me, you can download the installer for a variety of operating systems here on code.[visualstudio.com](https://visualstudio.com). After installing VS Code, you can optionally install an extension to add support for features like autocomplete that can make writing code with Rust easier. To do that, go to the extension sidebar and search the marketplace for Rust. I'll select this first extension, named Rust, produced by the Rust Programming Language, and then I'll click the install button. That's all there is to it, and now we're good to go.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (14), [Windows](../../Glossary/Service/Windows.md) (3)
> **Tools:** visual studio (5), vs code (2), command line (1), command prompt (1)
> **Prerequisites:** install (8)
> **UI Navigation:** go to (3), switch to (1), scroll down (1)
> **CLI Commands:** make (2), find (1)
> **URLs:** [rust-lang.org](https://rust-lang.org) (2), [visualstudio.com](https://visualstudio.com) (1)
> **Exercise Files:** download the (2)
> **Warnings:** warning (2)

#### [Installing Rust on Linux and macOS](https://www.linkedin.com/learning/rust-essential-training/installing-rust-on-linux-and-macos?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/installing-rust-on-linux-and-macos?u=76281980&t=0)** - [Narrator] If you're using an operating system other than [Windows](../../Glossary/Service/Windows.md) such as [Linux](../../Skills/Network%20and%20System%20Administration/Linux.md) or macOS you can follow the link on the install page of [rust-lang.org](https://rust-lang.org) or other installation methods. Scroll down to the section on other ways to install rustup, select this shell command, copy it, switch over to a terminal, paste it, and then press Enter to run it. This will download and run a shell script which will then download and install the correct version of rustup for your system. I'll select option one to proceed with the installation. And everything worked correctly, so I get this message that [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) is installed, great. Now we also get this message that Cargo's bend directory needs to be included in our path environment variable. That should get done automatically the next time you log out and log back into the computer, but we can also configure it for the current shell using the command source $HOME/.cargo/env.
>
> **[1:16](https://www.linkedin.com/learning/rust-essential-training/installing-rust-on-linux-and-macos?u=76281980&t=76)** Now, if I type rustc -- version and press Enter I see that version 1.48 of the Rust compiler was installed. If a newer version of the Rust compiler comes out later and I want to update my installation I can simply use the command rustup update and that will make sure I have the latest version of the tool chain, finally, to access the documentation I can use the rustup doc command which will open up a browser window and navigate to the documentation pages that were installed locally on this computer.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (4), [Windows](../../Glossary/Service/Windows.md) (1), [Linux](../../Skills/Network%20and%20System%20Administration/Linux.md) (1)
> **Prerequisites:** install (3), configure (1)
> **CLI Commands:** cargo (2), make (1)
> **Documentation:** the documentation (2)
> **UI Navigation:** scroll down (1), navigate to (1)
> **Code Identifiers:** macos (1)
> **URLs:** [rust-lang.org](https://rust-lang.org) (1)
> **Env Vars:** home (1)

#### [Anatomy of a Rust program](https://www.linkedin.com/learning/rust-essential-training/anatomy-of-a-rust-program?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/anatomy-of-a-rust-program?u=76281980&t=0)** - [Instructor] When learning a new programming language it's traditional to start by writing a simple program that displays the message, Hello, World! on the console. We do that to verify that our tools are installed correctly so we can successfully compile and run a program. And it provides a simple entry point to begin learning about the basic structure and syntax of a [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) program. To begin, I'll create a new file in VS code, like going to File, New File, Then I'll go to File, Save As, and I'll name it main.rs. Rust files containing source code always end with the extension.rs, and although not absolutely required here, it's common to name the primary source file, main. The requirement for source file names is that they do not contain spaces. So, if I wanted to name this file, hello, world, I can name it, hello _world. But for now let's stick with the convention of main.rs and for simplicity, I'll save this to the Desktop. Now we can begin writing code. The first thing we'll do is type the keyword fn to define a new function. We'll name that function main followed by open enclosed parentheses and then enclosed curly braces, which will separate out onto different lines. Every Rust program needs to have a top level function named main, which is defined like this
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/anatomy-of-a-rust-program?u=76281980&t=95)** because it serves as the entry point into the program. When we compile and run our program it will start by executing whatever code we put within the curly braces of this main function. If we don't include a main function, our program won't know where to begin execution. We'll cover how to define and use other functions in more detail later in this course but for now notice that the parentheses after main are empty indicating the main function does not accept any inputs. Now, for the real meat of our program inside the main function we'll type four spaces println! which is sometimes called a bang open parentheses double quotes, Hello, world! And at the end of that a semi-colon this single line will print the text Hello, world! To the console. And there are a few things I want to point out about it. First notice that I used four spaces to indent the code within the main function, Rust is what's known as a free form language, which means how the code is spaced out and positioned on the page, doesn't really matter. We can write this code with the print statement indented or not using indentation to organize the code helps make it easier to read as a human programmer but to the Rust compiler, that spacing doesn't matter. We could even write this program on a single line. The compiler would parse this code to mean the same thing as before
>
> **[3:07](https://www.linkedin.com/learning/rust-essential-training/anatomy-of-a-rust-program?u=76281980&t=187)** though, as a human it's getting tough to read. When it comes to and indenting code programmers will occasionally get into heated arguments about whether it's better to use tabs or spaces. The conventions do vary among languages but when programming in Rust it's standard practice to indent lines with multiples of four spaces. So that's what we'll use here. The next thing to notice is that the message Hello, world! Is contained within double quotes which identifies it as a string literal. It's the sequence of characters we want to display that string is contained within a pair of parentheses to pass it as an input to print line. The values we pass as inputs are often called arguments. So in this case the Hello, world! String is an input argument for print line. The exclamation Mark indicates that print line is something called a macro which is an advanced topic beyond the scope of this course but in the way we're using it here you can think of it like a function. When the print line macro runs it will display our Hello, world! String on the console followed by an invisible new line character at the end. Finally, at the end of that line of code we use a semi-colon to indicate that this statement is complete so we can potentially start another one. You'll notice that most of the lines of code we write and Rust will end with a semi-colon but not always as we'll see later in this course whether or not you end a line with a semi-colon changes its behavior that covers everything
>
> **[4:39](https://www.linkedin.com/learning/rust-essential-training/anatomy-of-a-rust-program?u=76281980&t=279)** so I'll save our program and then to compile it I'll open a new terminal within VS code. They going to Terminal, New Terminal. This terminal is currently navigated to the Desktop as the working directory, and if I use the LS command to list the directory contents I see that main.rs is the only file here. So I'll call the Rust compiler with Rust C followed by main.rs as the source file to compile. And after the compiler finishes I'll use the LS command again. And now I see there are three files on my Desktop. There's the original .rs source file. There's a .PDB file which contains debugging information that was generated because I'm using [Windows](../../Glossary/Service/Windows.md) and main.exe which is the executable output file that was generated to run it, I'll type period backslash main.exe. And there you have it, our message, Hello, world! So that's Hello, world! We've successfully written our first Rust program learned a bit about how it structured and proven that our compiler works.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (10), [Windows](../../Glossary/Service/Windows.md) (1)
> **Tools:** terminal (4), vs code (2)
> **File Paths:** main.rs (4), extension.rs (1)
> **CLI Commands:** ls (2), make (1)
> **Cross-References:** later in (2)
> **Definitions:** is an  (2)
> **Env Vars:** pdb (1)
> **UI Navigation:** go to (1)

#### [Adding comments](https://www.linkedin.com/learning/rust-essential-training/adding-comments?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/adding-comments?u=76281980&t=0)** - [Instructor] When you're writing code, you're not just writing it for the compiler, You also need to be able to understand your code, as do other programmers that might inherit it later on. So it can be useful to include notes for yourself and those other programmers to explain things like what a particular section of code does. Or why you made certain design decisions. And you can do that by embedding comments in the source code. The syntax for comments in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) is similar to languages like [Java](../../Skills/Software%20Development/Java.md) and C++. To insert a single line comment, we write two forward slashes followed by our message. Let's label this program as my hello world program. The compiler will ignore everything to the right of the double slashes until the end of the line. Code editors with syntax coloring often use green by default to indicate comments as shown here. Though if you prefer something else, most code editors will allow you to configure the colors used for syntax highlighting. Since the compiler will ignore everything to the right of the double slashes, we can also leave single line comments at the end of lines of code. Let's leave a note that this line prints. If we want to leave comments that span multiple lines, we can type a forward slash, followed by an asterisk. When the compiler sees that pattern it will ignore everything that comes after it until it encounters a second special pattern indicating the end of the comment. Notice that the code editor has colored the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md)
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/adding-comments?u=76281980&t=94)** of the program after line three green, indicating it's a comment. Let's write a multiple line comment and then end it with an asterisk, followed by a forward slash. Notice that the editor changed the color of the print line macro, because it's no longer part of a comment. Now to show that the compiler will ignore all of these comments, I'll save the file, compile it by typing rustc main.rs under the terminal, and then run the executable. That gives us the normal hello world output because the comments didn't affect anything. I'd like to end with one final comment regarding comments. And that is not to over comment your code. I've seen programmers get carried away and feel like they need to leave comments explaining what every single line of code does, which is almost always unnecessary. For example, the comment on line six saying that "this line prints" doesn't tell me anything that's not already obvious, looking at that line of code. Which is obviously a print macro. Excessive comments like that don't help. They just clutter up the page and we don't need that. Try to limit comments to your thoughts and other information that's not readily apparent from just looking at the code.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1), [Java](../../Skills/Software%20Development/Java.md) (1), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **Analogies:** similar to (1), for example (1)
> **File Paths:** main.rs (1)
> **Tools:** terminal (1)
> **Exercise Files:** source code (1)
> **Warnings:** note that (1)
> **Prerequisites:** configure (1)
> **Speakers:** - [instructor] (1)

#### [Building programs using Cargo](https://www.linkedin.com/learning/rust-essential-training/building-programs-using-cargo-14410861?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/building-programs-using-cargo-14410861?u=76281980&t=0)** - [Instructor] [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) programmers don't usually invoke the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) compiler directly like we did in the previous hello world example by calling the Rustc command. Doing so worked fine in that case because hello world was a simple program with only one source file and no external dependencies. So we only needed to pass Rustc the one main file as input. But as your programs grow in complexity and span tens, or even hundreds of files with references to multiple external libraries, trying to build that with a Rustc command gets complicated. That's why most programmers build their projects using the Rust package manager named Cargo. Cargo exists to help you manage dependencies and build your programs in a repeatable manner. It does things like download and build the external libraries your program needs, and it handles calling Rustc with all the correct parameters for your program. The developers of Rust realized that having a good package manager was essential for modern programmers. So they made the decision to include Cargo as part of the standard Rust distribution. That means when you installed Rustup, you also got Cargo. You can check which version of Cargo you have installed from a terminal by typing cargo --version. I see here, I have version 1.48 installed. To create a new project with Cargo, use the command cargo new followed by a name for the project.
>
> **[1:32](https://www.linkedin.com/learning/rust-essential-training/building-programs-using-cargo-14410861?u=76281980&t=92)** I'll call this hello_world. Cargo will create a new directory named hello world and populate it with the project files. I'll open that up in VS code's file explorer, by going to file, open folder, navigating to the desktop where I created it, using select folder and then expanding it. Within the top level project directory, we can see that Cargo has generated two files. If you're using [Git](../../Skills/Software%20Development/Git.md) for [Version Control](../../Skills/Web%20Development/Version%20Control.md), Cargo will initialize a new git repository for your project, along with a .getignore file, which tells git which files or folders to ignore. We won't worry about that for this course. The other file is Cargo.toml, which is a configuration file for this project. T O M L stands for Tom's Obvious Minimal Language. It's a text-based format for configuration files that's designed to be minimalist and easy to read, hence the [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) obvious in its name. Looking at our Cargo.toml file, the first line is a section header for information to configure a package and it's followed by four lines of information, including the package name, version, author, and edition. To populate the author field, Cargo will look for information from git to detect the author name and email address. That fourth edition field refers to the edition of Rust you're using.
>
> **[3:05](https://www.linkedin.com/learning/rust-essential-training/building-programs-using-cargo-14410861?u=76281980&t=185)** The Rust language is under continuous development, releasing updates several times per year. The changes from one version to the next are generally small, but over time, all of those changes add up. So every two or three years or so, the Rust team produces a new Rust edition representing the state of Rust at that time with updated documentation and tools. The first edition of Rust arrived in May of 2015 with the release of Rust version 1.0. As the initial default edition, it focused on stability. In December of 2018, the release of Rust version 1.31 established the next edition 2018, which was themed around productivity. And most recently, in October of 2021, Rust version 1.56 gave us a new 2021 edition. Code written for older editions will always be compatible with newer edition compilers, but newer additions can include code features that don't exist in older versions of the compiler. Since I originally recorded this course in late 2020 using Rust version 1.48, the newest edition at that time was 2018. So that's what you'll see used throughout most of this course. This edition field in the Cargo.toml file lets us specify up to which edition we need feature compatibility for our program. The last line in this file is a section header for dependencies on external code libraries. Right now our default Cargo project
>
> **[4:39](https://www.linkedin.com/learning/rust-essential-training/building-programs-using-cargo-14410861?u=76281980&t=279)** doesn't have any dependencies, but later on in this course, we'll see how to modify Cargo.toml to include external libraries referred to as crates. In addition to the .gitignore and Cargo.toml files, this new project also contains a subdirectory named SRC, which is where Cargo expects you to put all of your source code files. If I expand that directory, we can see that it contains a single file named main.rs. And if I open it, it contains the code for hello world. This is the default code that Cargo uses to populate the main source code file when creating a new project, because it serves as a minimal amount of code that can be successfully compiled and run. So those are the basic parts of a new Cargo project. To build and run this project, we'll need to navigate into the project directory. I'll expand my terminal, type cd hello world, to change the working directory. And then I'll use the command Cargo run. That command will compile and build all parts of the program and then run it. And we can see the output from the default hello world code in the terminal. Notice that doing that also created a few additional things within our project directory. This Cargo.lock file is generated by Cargo. It contains exact information about the project dependencies, leave it alone and do not manually edit it. The target folder contains the files
>
> **[6:15](https://www.linkedin.com/learning/rust-essential-training/building-programs-using-cargo-14410861?u=76281980&t=375)** that were generated from building the program. By default, Cargo will build the program in debug mode, which includes additional information for debugging. So the result goes into this directory named debug. We can see that the debug directory contains the executable that was generated, along with a bunch of other debug information. After you're done developing and debugging your program, and you're ready to build a final version of it for release, you can do that with the command cargo build
>
> **[6:49](https://www.linkedin.com/learning/rust-essential-training/building-programs-using-cargo-14410861?u=76281980&t=409)** - -release. That builds the program with optimizations and the resulting output will go into the target release directory. We've only covered the basics of Cargo that we'll need for this course, but Cargo has a lot more advanced capabilities to help you manage your projects. If you want to dive deeper into Cargo, I recommend exploring the Cargo book, which is available online as part of the ecosystem of Rust documentation.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (15), [Git](../../Skills/Software%20Development/Git.md) (4), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1), [Version Control](../../Skills/Web%20Development/Version%20Control.md) (1), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1)
> **CLI Commands:** cargo (30), git (4), cd (1)
> **File Paths:** cargo.toml (5), main.rs (1), cargo.lock (1)
> **Versions:** version 1 (5)
> **Definitions:** is a  (3), stands for (1), refers to (1)
> **Tools:** terminal (3), vs code (1)
> **Exercise Files:** source code (2)
> **Code Identifiers:** hello_world (1)


### 2. Primitive Data Types

[↑ Back to Table of Contents](#table-of-contents)

#### [Declaring variables](https://www.linkedin.com/learning/rust-essential-training/declaring-variables?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/declaring-variables?u=76281980&t=0)** - [Narrator] "Hello, World!", was a good first program, but it doesn't do much. So it's time to explore some of the common programming mechanisms we'll need to build more useful [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) applications. Starting with variables. Variables, are used in virtually every program to store and manipulate data. The variable associates, a name in a code with a value held somewhere within the computer's memory. We can declare new variables in Rust using the keyword, let. The basic statement to create a new variable starts with let. I'll add via name for the variable. I'll name this one X for simplicity. After that an equal symbol, which serves as the assignment operator an initial value for the variable. And finally, a semi-colon to end the statement. The let keyword establishes X as a new variable name to use within this scope of our program and the assignment operator hakes what's on the right side of the equal symbol, the valued 10 and assigns it to the variable X on the left side. Now that we've declared X and assigned it a value let's use the print statement on line three to display its value. Or remove the text, "Hello, World!" and replace it with X is open, closed curly braces. And then after the string comma and X for a second input argument. The open and closed curly braces serve as a place holder in the string at the print line macro
>
> **[1:32](https://www.linkedin.com/learning/rust-essential-training/declaring-variables?u=76281980&t=92)** will populate with the value of our variable X which we specify as a second argument, following the string. If I save and then run this program using the cargo-run command you can see the output message that X is 10. We successfully stored the value 10 in a variable named X and then retrieved that value to using the print statement. Now let's try changing the value of X to something else. After printing it, we'll set X equal to 20 and then I'll copy and paste that print statement of view it's new value. If I save and run this code we encounter our first compiler error. Errors like this are never fun because it means something's broken in our code. But as a programmer, we need to get used to seeing them because compiler errors are part of programming life. Rather than getting upset I like to put a positive spin on the situation and be thankful that the compiler detected something was wrong that could potentially cause problems down the road. Fortunately, the Rust compiler does a great job of explaining why the code won't compile. And in many situations it will even suggest what to do to fix it. The error message in red, has these little red arrows pointing to the fourth line in our program, with the message that we cannot assign twice to an immutable variable. We started by assigning X, the value 10 on line two and then try to assign it
>
> **[3:04](https://www.linkedin.com/learning/rust-essential-training/declaring-variables?u=76281980&t=184)** a different value on line four. By default variables in Rust are immutable which means they can not be changed or mutated. Once you bind a value to a variable name, it's set. You cannot change it to a different value later. This may seem counterintuitive because the term variable kind of implies something that can change. And in many other common programming languages this default restriction doesn't exist. If you need to change the value of a variable in Rust, you have to explicitly declare that variable as being mutable, using the key [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) mut. This is one example of how Rust is designed with safety and reliability in mind. By requiring you to make it clear that yes, you intend that variable to be mutable. The compiler is able to protect against situations where one part of your code might declare a variable expecting it to stay constant. And then another part of code that you develop later on makes changes to that variable. That's a common source of software bugs that can be difficult to track down. And Rust does its part to prevent that by requiring variables to be explicitly labeled as mutable. So let's modify this program by declaring the variable X as mutable. I'll save that change, build and run again. And now it works, printing two messages one from when X was 10, and then the second after we changed it to a value of 20. For this example, I named the variable X for simplicity but Rust allows you to use much more
>
> **[4:39](https://www.linkedin.com/learning/rust-essential-training/declaring-variables?u=76281980&t=279)** than simple single letter variable names. Variable names in Rust, can be composed of a combination of letters, numeric digits, and underscore characters. However, the name cannot begin with a number only a letter or an underscore. Names in Rust are case sensitive so it does differentiate between upper and lower case letters. And finally, you cannot use the same name as reserved keywords, such as let or mut. If you try to name a variable let that will confuse the compiler and you'll get an error. Now, in addition to those rules which the Rust compiler will enforce, the Rust community has also established naming conventions as guidelines, for how to structure the names for different types of items within your program. For example, local variables should be named using what's known as, snake case. Using all lowercase letters with underscores to separate words as needed. The compiler does not enforce these naming conventions but I strongly encourage you to follow them to keep your code consistent with other Rust programs.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (13), [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1)
> **CLI Commands:** cargo (1), make (1)
> **Analogies:** such as (1), for example (1)
> **Definitions:** known as (1)
> **Speakers:** - [narrator] (1)

#### [Integer data types](https://www.linkedin.com/learning/rust-essential-training/integer-data-types?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/integer-data-types?u=76281980&t=0)** - [Instructor] Computers don't think the same way you and I do as humans. Down at their lowest level, computer store data using units of information called bits where a single bit can only have one of two possible values, one or zero. And they use sequences of these binary bits to represent the information we care about. So, how do we bridge the gap between the way we understand information as humans and the way a computer deals with information as ones and zeros. For example, if a computer uses this sequence of bits to represent something, what does it mean? If interpreted to be a number this particular sequence of bits could represent 82. But that same sequence of bits could also be interpreted in a different way as a character to represent the letter 'R'. This is why we associate each piece of data in our program with a specific Data Type, which tells the computer, what we as the programmer intent that data to mean. The data type tells the computer how that data should be stored and interpreted as bits, as well as how the computer should process that data, and which operations can be used on it. Going back to our example, if we say this sequence of bits represents a number stored in the computer's memory, then multiplying it by two is an operation that would make sense. 82 times 2 is 164. But if that sequence of bits was intended to represent the letter 'R' instead,
>
> **[1:32](https://www.linkedin.com/learning/rust-essential-training/integer-data-types?u=76281980&t=92)** then trying to multiply that letter by two, does not make sense. That's an invalid operation. [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) is what's known as a Statically Typed Language, which means every variable in your program must have a known data type for the program to compile. The [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) compiler uses that information to strictly enforce type roles to make sure you're always using data of different types in valid ways. A few other common statically typed programming languages include [Java](../../Skills/Software%20Development/Java.md), C, C++ and Go. So if you have experience using those languages this concept should be familiar. There were four basic data types and rust that can be used to represent individual scalar values. We'll look at the Integer data types in this video, which provide different ways to store numeric values, and we'll cover Floating point, Boolean and Character data types in later videos. When it comes to storing Integers, there are several different data types to choose from, characterized by the number of bits they use to store the value, And whether or not it's Signed or Unsigned. Unsigned integers can only represent positive values, Whereas signed integers can be either positive or negative. As an example, let's consider how we could use 8-Bits to represent an integer. A sequence of 8-bits can be in one of two to the eight or 256 possible combinations. So that's the number of unique values it can represent. As an unsigned 8-bit integer abbreviated as u8,
>
> **[3:08](https://www.linkedin.com/learning/rust-essential-training/integer-data-types?u=76281980&t=188)** that would allow us to represent any integer from zero to 255. If we want to also be able to represent negative values, then we would need to use a signed integer abbreviated as i8, which shifts down the range of possible values it can represent to between negative 128 and positive 127. Increasing the size of our integer to 16-Bits, increases the range of possible values to over 65,000 and growing the size even more to 32-Bits, allows us to represent over 4 billion integer values. Rust includes support for signed and unsigned integers With the bit length shown here , ranging from 8-bits to 128-bits from when you need to store really, really big numbers. By default, when you initialize a new integer in rust, it will be stored as assigned 32-bit integer or i32 unless you specifically tell the compiler to use a different type. So the variable X that we've declared here online two, will by default be stored as a signed integer. That means it can be positive or negative. If I compile and run that, it works. And we see that X is negative 10. Now, if we want rust to use a different data type for this variable, we can specify that by adding a colon after the variable name, followed by the datatype.
>
> **[4:41](https://www.linkedin.com/learning/rust-essential-training/integer-data-types?u=76281980&t=281)** Let's make this an unsigned 8-bit integer. If I run the program again, now we get a compiler error, saying that the unsigned values cannot be negated. This makes sense. Rust is preventing us from trying to store a negative value as an unsigned integer. So let's get rid of that negative sign, and let's change the value of X from 10 to a thousand. I'll save and run the program again. And now we get a different compiler error. This time the note says something about overflowing literals because we're trying to store 1000 in an unsigned 8-bit integer whose maximum possible value is 255. So, let's drop that value to 255, compile it one more time, and now it works. But, we're not done causing problems here quite yet. Let's see what happens if we use an operation to increase the value of X beyond it's valid range as a u8. To do that, we'll change X to be mutable, by adding the mute keyword, and then insert a line after initializing it to 255 to increase the value of X by one. When I use cargo to run this program, it successfully compiles and begins to run. But when the program reaches line three, it panics and aborts, giving us this error message
>
> **[6:15](https://www.linkedin.com/learning/rust-essential-training/integer-data-types?u=76281980&t=375)** that we attempted to add with an overflow because we tried to increase the value of X from 255 to 256, which goes beyond its valid 8-bit range. The reason why I'm showing you all these different errors, is to demonstrate the many ways rust is designed to protect you. Other languages like C++ allow you to perform some of these actions unchecked, which can lead to invalid data errors. Rust is designed to catch those problems with its compiler or at runtime as needed to prevent those bugs and make sure your program operates as expected.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (8), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1), [Java](../../Skills/Software%20Development/Java.md) (1)
> **CLI Commands:** make (5), cargo (1)
> **Definitions:** is an  (1), known as (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Floating-point data types](https://www.linkedin.com/learning/rust-essential-training/floating-point-data-types?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/floating-point-data-types?u=76281980&t=0)** - The integer data types are not intended to store fractional values. If you need to store a number with decimal places, you should use a floating-point type. [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) supports two floating point data types. A 32 bit version, and a 64 bit version. You may hear these referred to as single precision and double precision respectively. Floating-point values in rust are stored in several parts including a fractional value and an exponential value that's used to scale it. The largest possible 64 bit floating-point value is 1.7 times 10 to the power of 308. So that exponent allows us to represent a huge range up to some really, really big numbers. However, even though that number is huge in magnitude, the fractional component has a finite amount of precision. So we're limited in the number of significant digits or decimal places we can represent. As an example, let's consider how PI would be stored as a floating point value. PI is an irrational number. With an infinitely long sequence of decimal values. If we store PI as a 32 bit floating point value the fractional component reaches the limits of precision those 32 bits can represent. Using a larger 64 bit floating-point value gives us more precision and more decimal places. But again, eventually it reaches a limit. If you look closely at those two values, you may notice that at a certain point
>
> **[1:33](https://www.linkedin.com/learning/rust-essential-training/floating-point-data-types?u=76281980&t=93)** both of the floating-point numbers start to differ from our original PI value. That has to do with how the fractional values are represented in a computer using binary bits as they approached the limit of precision. 32 bit floating point numbers can only really represent six to nine significant decimal digits of precision. And 64 bit numbers can only do 15 to 17 significant digits. It can be important to keep that limitation on precision in mind when working with floating-point data, because the value that actually gets stored may not be exactly what you intended. And in certain applications that can potentially cause problems. The simplest way to initialize a floating-point variable in Rust is to give it a decimal value. In the code currently shown here, X will be initialized as a 32 bit signed integer because we've assigned it the integer value of 10. By simply including a decimal point on that value Rust will now store the value of X as a floating-point value. And by default, it uses a 64 bit float unless we specify otherwise. If I save and run this program, the output we get looks the same as if X was an integer. Because the default formatting for the print macro doesn't show the decimal places if there's zero. But under the hood, this value is being stored as a floating-point. To help visualize that, let's give it a more interesting fractional component.
>
> **[3:10](https://www.linkedin.com/learning/rust-essential-training/floating-point-data-types?u=76281980&t=190)** I'll save and run that. And now we see the decimal places included in the print macro's output. Notice that the value shown here is shorter with fewer decimal places than the value we use to initialize it in the code. We reached the limit of significant digits this 64 bit float value can represent. Now, just as with integers, we can tell Rust to use a specific type of floating-point value to store X. So rather than using the default 64 bits, let's use a 32 bit float instead. When I run the program with that modification, notice that now the output displays even fewer decimal places because the 32 bit floating-point value has fewer digits of precision than a 64 bit float. Having so many different ways to represent numbers with different types of integers and floating-point values can be a bit overwhelming at first. So, how do you know which data types you should use. As a rule of thumb, when you need to represent a number that has a fractional component or decimal places floating-point is your only option. And the default 64 bit floating-point data type is generally the way to go. It provides the most precision and range. And in modern computers processing 64 bit floats is about as fast as dealing with 32 bit float values. Using a smaller 32 bit float value might make sense in certain embedded applications where memory is limited. When it comes to integers,
>
> **[4:44](https://www.linkedin.com/learning/rust-essential-training/floating-point-data-types?u=76281980&t=284)** it's important to consider the maximum possible value a specific variable might have. Positive or negative. The default 32 bit signed integer provides a generous range for most general purpose use cases. Between around plus or minus 2 billion. But, if a variable could potentially need to represent a value outside those bounds, you'll need to use a different data type with a larger range. In other situations, if memory usage is a concern you might want to consider using one of the smaller integer data types to conserve and use less memory. Finally, if you're interfacing with other existing code like functions from external libraries, then the decision on data type might already be made up for you. If those functions expect you to provide inputs to them as certain types.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (5)
> **Definitions:** is an  (1), is a  (1)
> **CLI Commands:** make (1)
> **Versions:** 1.7 (1)
> **Best Practices:** rule of thumb (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - the (1)

#### [Arithmetic operations](https://www.linkedin.com/learning/rust-essential-training/arithmetic-operations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/arithmetic-operations?u=76281980&t=0)** - [Instructor] [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) provides the standard set of arithmetic operations you can expect from any programming language, including addition, subtraction, multiplication, division and the modulo operator. The code shown here demonstrates the addition operator which we've already used in a previous video. After initializing the variables "a" and "b" for the integer values 10 and three, line four uses the plus symbol to add those variables together and then the equals symbol which is the assignment operator, assigns the result to the variable "c." When I run this program, the print line macro on line five says that the value of c is 13. Now, changing the plus symbol on line four to a minus symbol will subtract b from a. When I run the program now, we see that 10 minus three is seven. If we want to multiply the variables a and b, we can use the asterisk symbol, which is the multiplication operator. Running that program results in c being 30. And to divide a over b, we'll use the forward slash operator. However, if we run this program, notice that the result is just three. But, 10 divided by three should be 3.333 repeating, of course. Because a and b are both integers, the result will also be an integer.
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/arithmetic-operations?u=76281980&t=94)** The division operator will divide those two values and then truncate or get rid of any remainder left over. If we want to capture that remainder that's left over from dividing two integer values, we can use the modulo operator, which is represented using the percent symbol. Running this program results in c being one, which is the remainder of 10 divided by three. Now, so far in these examples we've been using integers. But, if we're applying some of these operations to floating point values instead, the results can be slightly different. Let's change a and b to be stored using floating point by adding a decimal to their initialization. And after that, we'll use the division operator to divide them. Now that we're using floating point data, which can represent fractional values, when I run this program, we get an output of c being 3.333 repeating. One thing to notice is that it eventually reaches the end of the precision, or number of digits, that a 64 bit float can represent. Which is why the last digit is oddly rounded to five. So, we've seen how the output from division can differ depending on if we're dividing integers or floating point values, let's see what happens if we try to mix the two types. I'll delete the decimal from line two. So, a will be stored as an integer while b is still a float. When I try to run this program, it results
>
> **[3:09](https://www.linkedin.com/learning/rust-essential-training/arithmetic-operations?u=76281980&t=189)** in a compiler error. Which says that there's no implementation for dividing an integer by a float. The arithmetic operators in Rust do not allow you to mix data types like this because it leaves ambiguity. It's not clear which type should be used to represent the result of the division operation. To divide these two variables, we'll need to explicitly convert a into the same data type as b through a process called casting. The syntax for that tells Rust to process a as an f64. When we run that code, a will be casted into a 64 bit float. So, since a and b are both floats, the resulting c will also be a float, and we get the output with 3.33 repeating. One thing to keep in mind when casting variables is that, depending on the data types you're converting between, information can sometimes be lost. Casting from an integer to a float will usually be fine, because the float is just adding the ability to store decimal values. But, when you cast a float to an integer, since the integer cannot represent those decimal places, fractional parts of the number will get cut off. Rust uses truncation instead of rounding so 3.9 would be cast to three. Even casting between different types of integers can lead to strange behavior. For example, casting 300 as a u8 results in the value 44. That's because 300 is too big to store in a u8
>
> **[4:46](https://www.linkedin.com/learning/rust-essential-training/arithmetic-operations?u=76281980&t=286)** whose maximum value is 255. So, the extra rolls over to leave us with 44. Casting a negative integer value into an unsigned type will also produce strange results. It may not seem like it looking at these odd results, but Rust has well defined behavior when casting between integral types. So, as far as Rust is concerned, these are all valid behaviors and the compiler doesn't do anything to stop you. By requiring you to explicitly cast data types using the "as" keyword, Rust is putting trust in you as the programmer to know what you're doing. So, always consider the effect casting might have on your data. One last topic I want to cover regarding arithmetic operators is their order of precedence. When you build complex statements containing multiple operations, multiplication, division and modulo operations will be evaluated before addition and subtraction. To demonstrate that, I'll add one at the end of the statement on line four. And when I run this program, we get the output that c is 4.3. That's because the division operator executes first. 10 divided by three is 3.3. And then one gets added to that. If we want the addition to occur first, we can use parenthesis to control the order of evaluation. The expression inside of the parenthesis will be evaluated first on it's own, and then its result will be used to evaluate the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of the expression.
>
> **[6:22](https://www.linkedin.com/learning/rust-essential-training/arithmetic-operations?u=76281980&t=382)** So, when I run the program now, it will first add b plus one which gives us four, and then after that, it will divide a, which is 10 by four resulting in the final value of c being 2.5.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (7), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **Versions:** 3.333 (2), 3.33 (1), 3.9 (1), 4.3 (1), 3.3 (1)
> **Cross-References:** previous video (1)
> **Analogies:** for example (1)
> **Warnings:** keep in mind (1)
> **Prerequisites:** initialization (1)
> **Speakers:** - [instructor] (1)

#### [Formatting print statements](https://www.linkedin.com/learning/rust-essential-training/formatting-print-statements?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/formatting-print-statements?u=76281980&t=0)** - [Instructor] The print line macro is incredibly useful to display a string of information. And [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) has lots of formatting options to control how that information gets presented. So, let's look at some of those. The print line macro here on line five is currently using the default formatting. And when I run this program, we see that the floating point result of 10 divided by 3 is displayed as 3.333 repeating. Until the floating point reaches the limit of its precision. We can control the number of decimal places to show by including additional formatting information between the curly braces that get replaced by the value of c. This sequence of :.3 tells the print line macro to display the value with exactly three decimal places of precision. And when I run this program, we can see that's the result. But the string formatting options don't just end there. We can tell the formatter how many total character spaces we want the number to occupy by inserting a number between the colon and the decimal. Let's do 8. And when I run that, we can see that several blank spaces were inserted in front of the number to pad it out, so it took up a total of eight characters. If rather than padding the front of the number with spaces we would rather pad the front with zeros, we can do that by adding a 0 in front of the number of characters to occupy. Running the program with that change.
>
> **[1:36](https://www.linkedin.com/learning/rust-essential-training/formatting-print-statements?u=76281980&t=96)** And it's easy to see that the displayed value of c is taking up exactly eight characters. With leading zeros on the front. Now, what if we want to show the value for multiple variables at once? To do that, I'll extend the message to say a is. And then, a second set of curly braces. And then, I'll include another argument for the print line macro for the variable a. So, the value of c will be used to populate the first set of curly braces, and a will go into the second. Notice that I inserted a backslash followed by the letter n the middle of the message. Slash n is a special sequence, and when the string formatter encounters it, it will replace it with a new line character. When I run this code, we see c is 3.3, and a is 10 are printed on separate lines, and that c is formatted in our special way with leading zeros, whereas a is simply formatted using the default formatting. Now, one thing that's not noticeable here is that the print line macro automatically inserts a new line at the end of its message. If I copy and paste line five and run the program again, we see that two sets of messages are printed on separate lines. If you don't want your displayed message to automatically end with a new line character, you can use the simpler print macro instead.
>
> **[3:10](https://www.linkedin.com/learning/rust-essential-training/formatting-print-statements?u=76281980&t=190)** I'll run that. And we see that the part of the second message, saying c is 3.3 is on the same line as the end of the previous message that a is 10. Because there's no new line being added. That's hard to read. So, let's get rid of that second print statement. Our message here includes two variables, c and a, and two sets of curly braces for them to replace. But what if we want to display one of those variables in multiple places within this message? For that, we can use positional parameters. Each of the variables to print has an associated position or index. The first variable argument c, is at position 0. The next one, a, is at position 1, and so on. We can explicitly specify which variable to display in each of the curly braces by including their relative position at the beginning. c is at position 0. So, let's use 0. And a is at position 1, so we'll put one there. Using these positional parameters also allows us to reference the same variable in multiple sets of curly braces. So, let's extend our message, to say once again, c is, and then curly braces containing 0, and I'll run that program. And we can see that the value of c was used to populate both the first and the third set of curly braces. We've covered a lot in this video,
>
> **[4:46](https://www.linkedin.com/learning/rust-essential-training/formatting-print-statements?u=76281980&t=286)** but there are even more options you can use to format strings. To learn more about those, check out the Rust documentation page for the standard format module. I also want to mention a newer feature that was added to Rust with version 1.58, which I think is pretty handy. Now, when formatting a print statement, instead of listing out positional arguments after the string, you can simply capture them from the surrounding scope by including the variable name in curly braces within the print string. This blog post describing the updates in Rust version 1.58 shows how to use this new feature. Now, keep in mind, I originally recorded this course before this feature was available, so the majority of the videos in this course will use the traditional formatting as I demonstrated previously in this video.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (4)
> **Versions:** 3.3 (2), version 1 (2), 3.333 (1)
> **Definitions:** is a  (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [instructor] (1)

#### [Bitwise operations](https://www.linkedin.com/learning/rust-essential-training/bitwise-operations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/bitwise-operations?u=76281980&t=0)** - [Instructor] Remember that under the hood, a computer uses sequences of binary bits, or ones and zeros to represent information. We can define values in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) using a binary notation with the prefix 0b, followed by a sequence of ones and zeros, as shown here on line two. Written out like this, this kind of sequence can be visually hard to interpret. So Rust allows us to insert optional underscore characters to visually break it up into chunks so it's easier to read. Rust will store this value as an integer. And by default, it will use the signed 32-bit integer data type. However, this sequence is only eight bits long, so we could store the value in a smaller integer data type, such as a u8 if we needed to conserve memory. Let's do that by adding the suffix u8 to the end of the literal to specify its data type as an unsigned eight-bit integer. Now, since this is being stored as an integer, when we use the print line macro on line three to display its value, Rust will format it like any other integer. Rust doesn't care that we initially defined it using binary notation. If we want to display its value as a sequence of bits, we can include additional formatting in the curly braces. I'll copy and paste that print line statement and then add some formatting. The colon in the curly braces indicates
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/bitwise-operations?u=76281980&t=94)** we want to use special formatting. The lowercase b tells it to display the values as binary bits, or ones and zeros. Eight is the number of bits to display. And the zero in front of that tells it to show any leading zeros on the front of the number rather than hide them which is the default behavior. When I run this program, the first line of output shows that this particular sequence of bits corresponds to the integer value 245 when displayed using decimal notation. And then the second line shows it represented as binary bits. Now the programming operations we use to process data, like addition and subtraction, are applied to groupings of multiple bits, which are most commonly thought of in terms of bytes, or a byte is a group of eight related bits. However, there are certain programming situations where we may want to think about and manipulate data in terms of individual bits, rather than larger sets of bytes representing some data. This type of bitwise thinking is especially common in low-level and embedded programming. For example, digital input and output pins on a microcontroller are often organized into groups called a port. The port shown here has eight physical pins numbered zero through seven. The microcontroller has a data direction register which holds eight bits in memory, representing the direction of those eight digital IO pins. When a bit is set to one,
>
> **[3:06](https://www.linkedin.com/learning/rust-essential-training/bitwise-operations?u=76281980&t=186)** that tells the microcontroller to configure and use the corresponding pin as input to the device. And when it's set to zero, that means the pin will be used for output. As the programmer, we need a way to work with these bits on an individual basis to configure the microcontroller. To do that, we'll use bitwise operators, which apply logical operations on a pattern of bits at the individual bit level. Rust includes the common set of bitwise operators with NOT, AND, OR, XOR, and Shift. And we'll look how to use each of these starting with NOT. The NOT operation is applied to a single bit to invert its value. So if the input bit A is one, the output from the NOT operation will be zero and vice versa. If we apply it to a sequence of bits, the bitwise NOT operator will look at all the bits individually and produce an output sequence where all of the bits have been flipped. We can apply the bitwise NOT operator in Rust using an exclamation mark or bang symbol. This will invert the bits in value and store the result. I'll copy and paste the print statement to display the result after that. And since we're changing value, we'll also need to mark it as mutable. Now I can run the program. And we can see that the bits have been inverted between these last two lines.
>
> **[4:39](https://www.linkedin.com/learning/rust-essential-training/bitwise-operations?u=76281980&t=279)** The next operator is bitwise AND, which takes two input bits, A and B. And if both A and B are one, then the output of the AND operator will also be one. Otherwise, for any other combination of A and B containing a zero, the result of the AND operation will be zero. One common use for bitwise AND is to clear the value of a specific bit. Let's say we want to change the value of the bit at this position to be zero while maintaining the current value of the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of these bits. If we bitwise AND that sequence with another sequence containing all ones, except for the bit we want to change to zero, the existing value for all the bits we want to maintain will effectively pass through, while the bit we want to clear is set to zero in the output. In Rust, the bitwise AND operator is represented using a single ampersand. This code will apply the operation we just examined, applying the bitwise AND to clear the bit at position three. I'll paste the print statement again after that to view the result. Run the code and we can see that bit at position three gets set to zero in the final output. Another common use for bitwise AND is to check a specific value within a sequence to see whether it's one or zero. If we want to check the value at this position, we can bitwise AND to the sequence with a pattern of zeros and a one at the position to check. If the result of that operation is all zeros,
>
> **[6:15](https://www.linkedin.com/learning/rust-essential-training/bitwise-operations?u=76281980&t=375)** then we know the bit we wanted to check was also zero. Now, if we do the same thing to check a different bit in that sequence, whose value is one, we see that now the output contains a one. Interpreted as an integer, this would represent a non-zero number. In low-level programming, this type of operation is often used to check status registers which hold a collection of bits representing different things about the current state of the processor. For a code example, let's use bitwise AND to check and display the value of the bit at position six in our value. Notice that we're directly using the result of that operation in the print macro, and not assigning the result back to the variable because we just want to read that bit, not modify its value. When I run this code, we see that bit six is zero. A partner to the bitwise AND operation is bitwise OR, which also operates on two inputs, A and B. If either or both of the input bits are one, then the output will also be one. Otherwise, if both inputs are zero, the output of A or B will be zero. This operation can be used if we want to change a specific bit to set its value to one. For example, let's set this bit at position six to one. By applying the bitwise OR with a sequence of zeros, and one at the position we want to set,
>
> **[7:49](https://www.linkedin.com/learning/rust-essential-training/bitwise-operations?u=76281980&t=469)** the previous value for all the other bits will be maintained while the value of the bit we want to set will always be one in the output. Rust uses the vertical pipe symbol to represent the bitwise OR operator. So this code will set the value of bit six to one, and save the result back to the value variable. When I run it, we can see that bit change from zero to one in the output. Our next operator is bitwise XOR, which stands for exclusive or. I'd like to think of it like a more selective cousin of our bitwise OR. It also operates on two input bits. And the output of XOR will be one when the two input bits are different. And it will be zero if both of the inputs are the same. So you can use XOR to check if and where the values may differ between two bit patterns. The bitwise OR operator is represented using the carrot symbol or hat operator. To demonstrate let's, XOR the value with a sequence of alternating zeros and ones. When I run this program, the resulting value shows us which bits in the previous value differed from that alternating sequence. The final two operators will look at our bitwise shifts which can be used to shift a bit pattern left or right by a specific number of bits.
>
> **[9:24](https://www.linkedin.com/learning/rust-essential-training/bitwise-operations?u=76281980&t=564)** The shift operator will shift in zeros to backfill the spaces leftover from shifting bits around. We can apply the left shift operator to our value which is represented using two less than symbols, followed by the number of bits we want to shift the value by. Let's shift it left by four. I'll paste the print statement again. And then after that, let's use the right shift operator which is represented with two greater than symbols to shift the sequence right by two bits. And of course display the result. I'll run that. And looking at the last three lines of code, we can see that when we shifted the sequence left by four bits, the values that were shifted off the left side are lost and zeros were inserted on the right side of the sequence, to backfill those shifted bits. Then when we shifted our value right by two bits, on the last line, zeros are used to backfill the shifted bits on the left side, which means we effectively lost this one bit when it was shifted off the left side. So those are the six main bitwise operators in Rust. NOT, AND, OR, XOR, Left Shift, and Right Shift. Commonly used for low level programming when you need to manipulate bits on an individual basis

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (10), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **Env Vars:** xor (6)
> **Analogies:** for example (2), such as (1), think of it like (1)
> **Definitions:** is a  (1), stands for (1)
> **Prerequisites:** configure (2)
> **Speakers:** - [instructor] (1)

#### [Boolean data type and operations](https://www.linkedin.com/learning/rust-essential-training/boolean-data-type-and-operations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/boolean-data-type-and-operations?u=76281980&t=0)** - [Instructor] In addition to integer and floating point data types, [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) has another primitive data type called a Boolean which can have one of two possible values either true or false. We can use the same set of logical operators we saw in the previous video to evaluate Boolean values with NOT, AND, OR an XOR. The bit value of one corresponds to true and zero corresponds to false. In fact, if you cast the Boolean data type into an integer the resulting value will be a one or a zero. This example demonstrates those four logical operations applied to the Boolean variables a and b, which are initialized on lines two and three to the values true and false respectively. Lines four, through eight, then display the values of a and b as well as the results of applying the NOT and OR an XOR operations. The NOT operator is represented with an exclamation mark or bang. The AND operator is an ampersand or is a vertical pipe. An XOR is a caret or hat operator. When I run this program, we can see from the output that a is initialized to true and b is initialized to false, NOT a flips its value to false a AND b evaluates to false because B is false, a OR b is true because at least one of the values a is true and a XOR b is true because a and b are different.
>
> **[1:39](https://www.linkedin.com/learning/rust-essential-training/boolean-data-type-and-operations?u=76281980&t=99)** Notice that the result of applying these operators to Booleans are also Boolean values. These logical operations can be used to evaluate more than just individual variables as shown here, we can put more complex expressions on either side of the operators, as long as the expressions evaluate to either true or false. For example, let's declare a new variable c, assign it the result of a XOR b, or a AND B, and then display that result. This statement will individually evaluate the expressions on both sides of the OR operator, in the middle. So a XOR b should evaluate a true and a AND b on the right side should evaluate to false and then it will apply the OR operator on those two results. So true or false means c should end up with the final result of true. When I run this program, surely enough, we can see that's the case. When writing expressions using the AND and OR operators to evaluate two Booleans, we sometimes only need to look at one side of the operator, to know the result. For example, after looking at just the left side of this expression we already know it will evaluate to false because false ended with anything will always be false. Therefore there's no need to even look
>
> **[3:13](https://www.linkedin.com/learning/rust-essential-training/boolean-data-type-and-operations?u=76281980&t=193)** at what's on the right side of the AND operator. Similarly, if we see that one side of an OR operation is true there's no need to evaluate the other side because we already know the result will be true. We can take advantage of that efficiency in Rust, by using the short-circuiting logical AND and OR operators which are represented using double ampersands and double vertical pipes. If those operators can determine the result, after evaluating the left side, they won't even bother looking at the right side. So if we use the short circuiting OR operation in this expression on line 10, and then run the program it will evaluate the left side XOR B. And upon seeing that result is true, the OR can immediately evaluate the true without doing anything on the right side. The result is the same as before, c is true but the program executed a tiny bit more efficiently. We can more clearly see that the right side of the short circuit OR, is not being evaluated by replacing the expression a AND B with a panic macro. If the panic macro gets executed it will cause the program to immediately terminate with an error. But when I run this program, everything works fine because the right side of that OR does not need to be executed. Now, if I change that short circuiting OR to a short circuiting AND, now the program will need to evaluate both sides of the expression
>
> **[4:48](https://www.linkedin.com/learning/rust-essential-training/boolean-data-type-and-operations?u=76281980&t=288)** because we cannot determine the result of the AND operation from just the left side, which is true. When I run the program now, when it tries to evaluate the right side and reaches the panic macro, as intended, it crashes.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (2)
> **Env Vars:** xor (7)
> **Definitions:** is a  (2), is an  (1)
> **Analogies:** for example (2)
> **Cross-References:** previous video (1)
> **Speakers:** - [instructor] (1)

#### [Comparison operations](https://www.linkedin.com/learning/rust-essential-training/comparison-operations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/comparison-operations?u=76281980&t=0)** - [Teacher] Another set of operators that can be used to evaluate two values and return a Boolean result are the comparison operators shown here. Operating on integers a and b, declared on lines two and three. The equality comparison operator on line five is represented using two equals symbols. It compares the values on each side of the operator and if they're equivalent the expression evaluates to true. Otherwise, if they're different values it evaluates to false. The non equality comparison operator below that on line six, which is an exclamation mark and an equals sign, operates in a similar but opposite fashion. If variables a and b are equivalent it will evaluate to false, and if they're different it will evaluate to true. The greater than, and greater than or equals comparisons on lines seven and eight work the way you might expect. If the value of integer a is greater than b the expression will evaluate to true, and if not, it will evaluate to false, and the less than, and less than or equals comparisons below that on lines nine and ten work in a similar but opposite manner. If I run this program we can see the output that a is one, and b is two, followed by the Boolean results for those six comparison operations. It's common to think of comparison operations like greater than or less than when working with numbers, but these comparison operations can also be applied
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/comparison-operations?u=76281980&t=94)** to other data types that support these comparison traits. For example, let's change a to the Boolean value true, and b to false. When I run the code now, as we should expect, the equality comparison is false, because a and b have different values, and the non equality comparison evaluates to true. Below that, notice that the two greater than comparisons both evaluate to true, meaning [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) considers a greater than or equal to b, and the two less than comparisons are both false. These comparison results make sense if we think about the Boolean value of true corresponding to the integer value of one and the Boolean value false corresponding to zero, because one is greater than zero. However, we cannot use these comparison operations to compare values if they're stored in different data types. If I change a back to the integer value one, but leave b as a Boolean value, when I try to run this program it produces a long list of compiler errors. Scrolling up near the top of those errors we can see a message that the equality operator is not implemented to compare integer and Boolean data types. That's something to keep in mind when you're using comparisons. You can typically only use them on similar data types.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **CLI Commands:** make (1)
> **Definitions:** is an  (1)
> **Analogies:** for example (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [teacher] (1)

#### [Char data types](https://www.linkedin.com/learning/rust-essential-training/char-data-types?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/char-data-types?u=76281980&t=0)** - [Narrator] The Char data type can be used to represent a single character such as a single letter or perhaps a number. In [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md), the Char data type is a Unicode scalar value and all Char's take up exactly four bytes of memory. This is different than other languages like C and C++, which typically store character values using just a single bite. As we'll see, in a moment since Rust stores characters using four bites and Unicode we can represent much more than just simple letters and numbers. We create a Char literal in Rust by enclosing the character in single quotes as shown here. The code on line 2 creates a new Char representing the letter a and assigns it to the variable, named letter. And below that on line 3 we create another Char for the number one and assign it to the variable named number. It's important to realize that representing the character one here with the Char data type is very different than representing the value of one with a numeric data type, such as an integer. We cannot apply arithmetic operations like addition and subtraction to the character representation of one like we would with an integer or floating point value. Now, as I mentioned earlier Rust Char's are stored as Unicode, which opens up a wide range of characters beyond letters and numbers including this collection of miscellaneous symbols. Let's try to create a Char in our Rust program to represent this upward pointing finger, which corresponds to the hexadecimal character code 261D.
>
> **[1:37](https://www.linkedin.com/learning/rust-essential-training/char-data-types?u=76281980&t=97)** We can specify a Char using its Unicode value by using slash U and then putting the hexadecimal value, in curly braces, 261D. Now that we've declared three characters let's use a print macro to display them all to the console. Notice that I'm using the slash in sequence here to insert a new line between each of the characters. Now when I run this program, we can see the output with the letter a, the number one and the finger symbol. Something to keep in mind is that not all environments will be able to display some of the more exotic Unicode characters. The VS code editors built in terminal is able to display the pointing finger. But if I try to run that same program from the [Windows](../../Glossary/Service/Windows.md) command prompt we get the letter a and the one but the finger is replaced by a box with a question mark because the command prompt cannot display that character.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (5), [Windows](../../Glossary/Service/Windows.md) (1)
> **Tools:** command prompt (2), vs code (1), terminal (1)
> **Analogies:** such as (2)
> **Definitions:** is a  (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [narrator] (1)

#### [Challenge: Find the average](https://www.linkedin.com/learning/rust-essential-training/challenge-find-the-average?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/challenge-find-the-average?u=76281980&t=0)** - [Instructor] All right, folks. It's time for a challenge to practice working with different data types and numeric operations in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md). Your goal for this challenge will be to compute the arithmetic average, or mean, of three given numbers that can be calculated by adding the three numbers together and then dividing their sum by three. You should use this code from the exercise files as a starting point. It declares three variables A, B and C on lines two through four. Notice that the three variables have different data types. That's something you'll need to take into account for your solution. Your job is to replace the comment on line six with your code to calculate the arithmetic mean of A, B, and C. You should perform your calculation using 64 bit floating point values, and then assign that result to a variable named average. The assert equal macro on line eight will check to make sure the average you calculated is equal to the correct answer of 45.1, and if it is, the program will output the message test passed. Otherwise, you'll get an error. There were several ways to solve this challenge so take some time to come up with your own solution and then watch the next video to see how I solved it.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **CLI Commands:** make (1)
> **Versions:** 45.1 (1)
> **Cross-References:** next video (1)
> **Exercise Files:** exercise files (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)

#### [Solution: Find the average](https://www.linkedin.com/learning/rust-essential-training/solution-find-the-average?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/solution-find-the-average?u=76281980&t=0)** - To create my solution for the arithmetic average challenge, I'll begin by declaring a new variable, named average, and then calculating the value to assign average by writing out the basic equation to average together three variables A plus B plus C divided by 3. Notice that I've written 3 with a decimal place, so it will be stored as a floating-point value. I did that because I want the result of the division operation to be stored as a float in case the average has a fractional value. Next, I'll put parentheses around A, B, and C. That will enforce order of operations to make sure they get added together to form the numerator before dividing by 3. Now, let's try running the program. And we get an error. It failed to compile because we can't add together A and B which have different data types. A is an integer, and B is a float. So let's cast A to be handled as a 64 bit float like B. We'll say A as F64. I'll save that change. Try to run it again. And it fails once more. This time, because C is an F32, even though A, B and C are all floating-point values in that equation,
>
> **[1:32](https://www.linkedin.com/learning/rust-essential-training/solution-find-the-average?u=76281980&t=92)** they have different bit lengths and therefore aren't compatible. We cannot add an F64 with an F32. So, let's cast C to also be an F64. I'll run the program one more time, and now everything works. And we get the output message that the test passed. Now, it's important to acknowledge that this simple test passes because the average is exactly 45.1, which matches the assert equal macro on line 8. That's the result we get when performing the calculation with those three numbers cast as 64 bit floating-point values. However, if we were to cast those numbers as 32 bit floats, due to the differences in how those values are represented, using fewer bits, the result of that calculation is slightly different. 45.100002. It's close, but not exactly 45.1, and if the assert equal macros saw this number, it would panic and the test would fail. Since calculations with floating-point numbers can have accuracy problems like this, and produce results that differ slightly from what's expected, in general, it's not a good idea to check for exact equality when working with floats. I chose to use the assert equal macro in this example to keep the code simple and avoid external dependencies, but a safer alternative would've been to use a function that can determine if the floating-point result is approximately equal
>
> **[3:04](https://www.linkedin.com/learning/rust-essential-training/solution-find-the-average?u=76281980&t=184)** to the expected value. The external crate, named approx, provides several macros you can use to test for approximate equality, with different floating-point-based types. We'll see how to import and use external crates like this one later in the course.

> [!info]- Semantic Content
>
> **Env Vars:** f64 (3), f32 (2)
> **Versions:** 45.1 (2), 45.100002 (1)
> **Definitions:** is an  (2), is a  (1)
> **CLI Commands:** make (1)
> **Cross-References:** later in (1)
> **Speakers:** - to (1)
> **Non-Speech:** (upbeat music) (1)


### 3. Compound Data Types

[↑ Back to Table of Contents](#table-of-contents)

#### [Arrays](https://www.linkedin.com/learning/rust-essential-training/arrays?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/arrays?u=76281980&t=0)** - [Instructor] In addition to the primitive data types we've looked at so far which can each be used to represent a single scalar value, [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) also has a few compound data types which you can use to store multiple values. An array can be used to hold a collection of elements that all have the same data type. The elements are stored sequentially in a specific order. One after another, in a contiguous section of memory. In Rust, arrays have a fixed length which the compiler needs to know to determine how much memory will be needed to hold the array. You cannot dynamically resize an array in Rust. Conceptually, I like to use the analogy that an array is like a row of parked cars because all of the parking spots hold the same type of thing. A car, the spots are all indexed with sequential numbers so you can locate your car along the row. Notice that the number in the first spot here is zero. Rust, like many other programming languages uses zero indexing which means the first element has an index number of zero and the next one after that is one, then two and so on. Since array elements are stored in order, one common use for arrays is to hold time series data or a sequence of values indexed in time order that might represent something like the signal shown here. One way to declare a new array in Rust is to enclose a comma separated list of initial values inside of square brackets.
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/arrays?u=76281980&t=94)** So to declare an array containing the characters A, B, and C, I could type let letters equal A, B and C. Now, to access individual elements in an array to retrieve or modify their value, we use square brackets and the numeric index corresponding to that element. So if I want to retrieve the first letter from this array, I would type letters square brackets and then the index value zero. I'll add a print macro after that to look at the first letter that was retrieved. And when I run this program from the output, we can see that the array element at index zero was the letter A which was the first element in the array. If we want to modify values in an array, we'll first need to make sure that it's declared as mutable. Then we can use the equal symbol to assign a new value to a specific index location. This will change the first element to be the letter X before retrieving and printing it. And if I run this program again, now we see that the first letter is X. It's worth noting that we can only replace elements of this array with other characters, because all of the elements must be the same data type. And that data type must be known at compile time along with the length of the array.
>
> **[3:07](https://www.linkedin.com/learning/rust-essential-training/arrays?u=76281980&t=187)** The compiler can look at the values we use to initialize this array online too and tell that it contained three characters, but what if we don't have an initial set of values to use when declaring the array? Rust allows us to declare new variables without assigning an initial value as long as we specify the data type. For an array of numbers, that would look like this, let numbers i32, 5. This will create an array named numbers to hold signed 32 bit integers and it has a length of five elements. Those two pieces of information, the data type and number of elements enable the compiler to determine how much space in memory the program will need to hold the array even though we haven't assigned it any values yet. Now, let's see what happens if we try to access a value in that uninitialized array by indexing the last value which because of zero indexing, will be at index number four for this five element long array. When I try to run that program, the compiler throws an error because it detects that we're trying to access an uninitialized memory location in the array which has the potential to cause some nasty bugs. Although Rust lets you declare variables without an initial value, the compiler always checks to make sure you assign the variable a value before trying to read from it. For simplicity,
>
> **[4:38](https://www.linkedin.com/learning/rust-essential-training/arrays?u=76281980&t=278)** let's initialize this array to have all zeroes. Now, listing out five zeros like this isn't too much trouble, but if we wanted to initialize a much longer array with hundreds or thousands of elements this way, individually typing out all those zeros would be a tedious waste of time. A more efficient way to initialize an array with all the same value is to use a repeat expression. This will produce an array containing five copies of the value zero. When I run this program, we can see the displayed output for the last number is zero. Now, let's see what happens if we try to index beyond the length of the array by changing the index online nine from four to five. The numbers array is only five elements long. So it's valid index values are zero through four. When I try to run this program, it fails compilation because the compiler recognized that the index is out of bounds before the program could even run. That's fairly obvious to see in this situation using a fixed value for the index, but let's see what happens if we try to use a variable to index the array. I'll declare a new variable named index and assign its value to be the length of the numbers array which will be five by using the length function. We'll cover that in more detail in a later video then I'll change the index online ten to use that variable.
>
> **[6:15](https://www.linkedin.com/learning/rust-essential-training/arrays?u=76281980&t=375)** One thing I'd like to point out here is that the data type we're using index the array is not one of the normal integer types we covered in an earlier video. Instead, a raise in Rust must be indexed using a special data type called usize. The length of this usize data type will be determined by the compiler based on the number of bytes that are needed to address memory and to target architecture you're compiling the program for. For example, when compiling for a 32 bit target, a usize variable would compile to be four bytes long. Whereas compiling for a 64 bit target would make usize eight bytes long. Now, let's try running this program and see what happens. It successfully compiles this time. But during execution, when it reaches line tin and tries to index the numbers array, it panics with a runtime error that the index was out of bounds and the program exits. This may seem obnoxious but it's actually Rust playing it safe and protecting us because it's safer to knowingly exit the program here, than allow it to continue running after making an invalid memory access. Other low-level languages like C and C plus plus, do not prevent you from indexing array values that are out of bounds. And that's a common source of bugs that are painful to track down and can produce invalid results that you may not even realize are wrong.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (9)
> **CLI Commands:** make (3)
> **Cross-References:** we covered (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Multidimensional arrays](https://www.linkedin.com/learning/rust-essential-training/multidimensional-arrays?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/multidimensional-arrays?u=76281980&t=0)** - Arrays in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) can have more than one dimension. If we think of a basic one-dimensional array as being like a row of parked cars with each spot having a unique index number to identify it, then a two-dimensional array is like a parking lot where you'll need two index values to locate your car. You'll need to know which row you parked on, and then which spot along that row. Taking that analogy even further, a three-dimensional array is like a multi-story parking garage. To find your car, you'll need three index values. Which floor you parked on, which row on that floor, and then which spot along that row. It's hard to imagine a four-dimensional parking garage. So we'll stop the analogy there. We can initialize a two-dimensional array in Rust by nesting several one dimensional arrays within another array. This initializes two arrays with three elements each. The first one contains one, two, three, and the second one, four, five, six. Then those two arrays are the elements that make up the two-dimensional array represented by the outer brackets. Let's spread that code out on two different lines. This is functionally the same thing as having everything on one line, but I think it makes the code a little bit easier to read. Now to index a single element from this two-dimensional array, we'll need two indexes. The first points to one of the sub-arrays and the second index points to a specific value
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/multidimensional-arrays?u=76281980&t=95)** within that sub-array. Using the parking lot analogy, this line will retrieve the element at row zero, which is the top row and spot number one which will be the second spot on that row. It should retrieve two. Let's print out the value of that retrieved number. Then run the program. And sure enough, we get back two. If we changed those index values to something else, like one and two, this will get the value from array number one, spot number two. And when I run this program, we see that it's six. Now remember that the elements of an array must all have the exact same data type. The two elements in our numbers array are both arrays of three integer values. If we try to add an extra value to one of their sub-arrays, now they have different data types. The first sub-array is a three integer array, and the second one is a four integer array. If I try to run the program now, it fails to compile because of the mismatched types. So when working with multi-dimensional arrays in Rust, the inner dimensions must all be the same. I'll revert line back to what it originally was. Now that we've seen how to work
>
> **[3:08](https://www.linkedin.com/learning/rust-essential-training/multidimensional-arrays?u=76281980&t=188)** with a two-dimensional array of arrays, let's look at how we might create a three-dimensional array of arrays of arrays. We could explicitly list out all the values using nested brackets, similar to what we did on lines two and three, but that would get a bit cumbersome if we add more dimensions and longer arrays. So let's build up the data type for a new three-dimensional array named garage, starting with the inner most array which will have an integer data type and 100 elements. Then we'll use that inner array as the data type for the next level which is like a two-dimensional parking lot. And we'll give this lot 20 rows. Finally, that 2D array will serve as the data type for our three-dimensional garage, which will have five floors. So this defines the data type for a three-dimensional array with five by 20, by 100 integer elements. If we want to initialize all of those elements to the same value, we can replace the i32 data type with that value. Let's set them all to zero, and then assign that array to the garage variable. And that will give us a garage full of zeros.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (3)
> **Prerequisites:** you'll need (3)
> **CLI Commands:** find (1), make (1)
> **Definitions:** is a  (2)
> **Analogies:** imagine (1), similar to (1)
> **Speakers:** - arrays (1)

#### [Tuples](https://www.linkedin.com/learning/rust-essential-training/tuples?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/tuples?u=76281980&t=0)** - [Instructor] Tuples are another compound data type that can be used to group a collection of related items together. However, unlike an array whose elements must all be the same data type, a tuple can hold a mix of data types. Otherwise tuples and arrays have a lot in common. The elements have a relative order although when working with tuples that order is usually not the focus like it is when working with the arrays, the elements in a tuple are stored in a fixed length, contiguous section memory. And as with arrays the compiler needs to know the data types for each of the tuple elements so it can determine exactly how much memory the program needs to store the tuple. Going back to our car analogy, if a row of parked cars is like an array because every spot holds the same type of thing, a car, we can think of a tuple like the glove box in one of those cars. It might contain a flashlight and a tire pressure gauge, the owner's manual and well maybe even a pair of gloves. These are all different types of things but they're all related to each other as tools for operating and maintaining the automobile. So we grouped them together in a glove box. The syntax to declare a tuple in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) looks similar to the syntax to initialize a new array except instead of using square brackets, we enclose the list of values in parentheses. So let's declare a new tuple named stuff and give it an integer 10, a float value of 3.14
>
> **[1:36](https://www.linkedin.com/learning/rust-essential-training/tuples?u=76281980&t=96)** and the character x. All three of these items are grouped together as a single tuple named stuff. Accessing items in the tuple uses a slightly different syntax than indexing arrays. To retrieve the first item from the tuple, we can type stuff.0. Notice that tuples are also zero indexed like arrays. So if we wanted to access the second item in the tuple, that would be stuff.1, the third item would be stuff.2 and so on. I'll print that item we just retrieved, save and then run the program. And we can see that first item is indeed 10. Now the compiler will store each of the items in our tuple based on the default data type for the value we give it. So 10 will be stored as a signed 32 bit integer and 3.14 will be a 64 bit float. If we want those items to be stored using different integer and floating point data types, we can manually specify those types when declaring the tuple. Let's store 10 as a u8, 3.14 as a 32 bit float and finally x which makes sense as a char. That's the basics on how to initialize a new tuple. If we want to modify one of the values that process is similar to what we saw with arrays earlier
>
> **[3:11](https://www.linkedin.com/learning/rust-essential-training/tuples?u=76281980&t=191)** except using the tuples dot notation instead. To do that, first we'll need to make our stuff tuple mutable. Then let's say we want to increase the value of the first item by three. To do that, we could type stuff.zero plus equal three. This plus equal symbol is a shorthand that retrieves the value from the variable on its left. We'll add three to it and then store the result back in that variable. When I run the program now, we can see that now the value of the first item has been increased from 10 to 13. One more thing you'll commonly see done with tuples is something called de-structuring which allows us to break apart the items in a tuple and assign them to individual variables. I'll write a new let statement with a tuple a, b, c and assign that the value of stuff. This will assign the first item in the stuff tuple to the variable named a, the second item will be assigned to b and so on. Let's print out the value assigned to b. And when I run the program, we can see that the variable b was assigned the value 3.14 from the stuff tuple.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **Versions:** 3.14 (4)
> **Analogies:** similar to (2)
> **CLI Commands:** make (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)


### 4. Functions

[↑ Back to Table of Contents](#table-of-contents)

#### [Function parameters](https://www.linkedin.com/learning/rust-essential-training/function-parameters?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/function-parameters?u=76281980&t=0)** - [Instructor] Functions allow us to organize related sections of code into reusable modules that can be easily called again to execute from elsewhere. It's rare to encounter a program that doesn't use functions. In fact, every [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) program has at least one function. The main function, which serves as the entry point to begin execution. We can declare additional functions by using the fn keyword, followed by a unique function name which is typically written using lowercase letters and underscores. After that we have opening close parentheses and then a pair of opening close curly braces. Since I named this function say hello let's make it say hello with a print macro. Now that we've defined our new function, we can call it from within our main program, by using the function name followed by a pair of parentheses. Notice that we've defined the say hello function after the main function, which is where it gets called. Unlike some other languages which require functions to be declared before they're called, [rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) doesn't care where you define your functions. By save and run this program the main function runs which then calls the, say hello function to execute which in turn prints the hello message. If we want our program to say hello twice we can simply reuse that function by calling it again. There will often be times when you want to pass some information to a function for it to use
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/function-parameters?u=76281980&t=94)** and that can be done with parameters. A parameter is a special type of variable that's used to provide input data to a function. Is defined as part of the functions signature which is what those parentheses after the function name are used for. Let's define another function named say a number and we'll give it a parameter named number by putting that in parentheses, followed by a colon and then i32. Number is the name of the parameter which we can use within this function like a variable to access the value that's passed in. And with rest being a strictly typed language it requires us to specify the data type for any and all parameters. Within this function let's simply use a print macro to display that number. Now, let's call this new function but rather than just calling it from the main function like we did with say hello let's call say a number from within the say hello function. And we'll pass it the value 13 as an input. This concrete value that we're passing into the function is technically called an argument. Whereas the name that we use to access it within the function, in this case number is the parameter. That said, it's not uncommon to hear people use the terms argument and parameter interchangeably in conversation to mean one or the other.
>
> **[3:07](https://www.linkedin.com/learning/rust-essential-training/function-parameters?u=76281980&t=187)** Just keep in mind they technically mean different things. When I run this program the main function calls say hello twice. And each time it executes after printing hello it calls say a number which then prints 13. Now functions aren't limited to just having one parameter. Let's define one more function named say the sum which will take one parameter named A, which is a u8 along with a second parameter named B which will also be u8. We can list out as many parameters as we want like this separated by commas. We can also give parameters different data types but since we'll be adding these two together it makes sense for them to be the same here. Let's declare a new variable name sum and assign it the result of A plus B and then print that sum value. Up in the main function we'll declare two new variables named X and Y and assign them the values one and two and then pass them as input arguments to our say the sum function. When we run this program we see from the last line of output that the sum of one and two is three. Now there's something interesting going on with data types here.
>
> **[4:39](https://www.linkedin.com/learning/rust-essential-training/function-parameters?u=76281980&t=279)** We didn't specify the types of X and Y on lines four and five. And since the values one and two are integers by default we would expect rust to store them as i32s. However, the parameters for our say the sum function are both u8. So how is this function able to use X and Y. One potential explanation might be that rust is casting X and Y from i32 to i38 when they get past those arguments to say the sum. But that can't be what's going on here because rust will never cast one data type to another without you explicitly telling it to. If X or Y held a really big number using 32 bits then casting it down to a much smaller u8 could change its value. What's really happening, is that the compiler is smart enough to recognize that we're using X and Y as inputs to say the sum, which requires u8. So that's the data type it we'll use for them since we didn't specify anything else. We can see that's the case by calling say a number on X after our call to say the sum. Say a number expects an i32 as input. So when we run this program, we get a compiler error at the call to say a number because it found a u8 Instead. The compiler had already determined that X and Y should be u8 from the call to say the sum on the previous line.
>
> **[6:12](https://www.linkedin.com/learning/rust-essential-training/function-parameters?u=76281980&t=372)** A fix for that would be to cast X as an i32 lets say a number. This ability of the compiler to determine the data types for variables based on where they're used is a benefit we get from having to annotate the data types for all function parameters. It makes our life easier as a rust programmer not having to explicitly specify the data type for all of our variables.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (5), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (2)
> **Definitions:** is a  (3), defined as (1)
> **CLI Commands:** make (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [instructor] (1)

#### [Statements vs. expressions](https://www.linkedin.com/learning/rust-essential-training/statements-vs-expressions?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/statements-vs-expressions?u=76281980&t=0)** - [Instructor] I want to take a moment to talk about two terms you've heard me use throughout this course, statements and expressions, to explain what they are and how they're different from each other. A statement is an instruction that performs an action, but in the end it doesn't have an output. It doesn't return a value that can be used elsewhere. We write statements in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) as instructions that end with a semicolon. For example, x = 1 is a statement because it performs its action, assigning the value 1 to x, but we don't get anything back as output after it. Rust will not allow us to use that statement as the value to assign to another variable because that statement doesn't represent a value, it's just an action. An expression, on the other hand, does evaluate to produce a resulting value that can be used elsewhere. Expressions in Rust do not have a semicolon. In fact, if you add a semicolon to the end of an expression, that will turn it into a statement. So for example, 1 + 2 is an expression that will evaluate to the resulting value of 3. However, if we add a semicolon to the end of that, that turns it into a statement and that result doesn't go anywhere. Expressions commonly exist as parts of statement as in the example shown here. A + b is an expression that will be evaluated to produce some resulting value, which then gets used as part of the larger statement to assign the result of that expression
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/statements-vs-expressions?u=76281980&t=95)** to the variable named sum. This distinction between statements and expressions, knowing which instructions do and do not produce an output, will become important as we move on to writing functions that can return a value.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (3)
> **Definitions:** is an  (3), is a  (1)
> **Analogies:** for example (2)
> **Speakers:** - [instructor] (1)

#### [Function return values](https://www.linkedin.com/learning/rust-essential-training/function-return-values?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/function-return-values?u=76281980&t=0)** - [Instructor] We saw how to define functions with input parameters to parse data to a function. Now, let's look at how we can use return values to get resulting output data back from a function. To demonstrate that, let's define a new function to square a given input value. For this function to pass a result value back to wherever it was called from, we'll need to specify the data type for that returned value in the function signature. We do that after the input parameters, by typing dash, then a greater than symbol, which together look like an arrow, followed by the data type. This function will return in i32. Notice that we did not have to provide a name for the return value, like we did for the input parameter. For the body of this function, we'll compute the square by multiplying X by itself. I intentionally did not add a semi-colon to the end of line six, which leaves X times X as an expression. In [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md), when we make the last line of a function an expression, the result from that expression will get passed out as the return value from that function. Let's add a print macro at the beginning of this function so we can see that it's executing. Then we'll call our new square function to compute the square of 13 and then print the result. When I save and run this program,
>
> **[1:37](https://www.linkedin.com/learning/rust-essential-training/function-return-values?u=76281980&t=97)** we see the output that the function is squaring 13 and then that the result is 169, using an expression worked here because the value we wanted to return was produced by the very last line in the square function. But what if we want to return a value earlier? We'll learn about flow control mechanisms like loops and conditional logic later in this course, which can create situations, where we might want to return from a function sooner before the last line. As a simple way to demonstrate that, let's add a second print macro at the end of the square function, after our expression to calculate the result. If we try to run this program, it fails to compile. the compiler is confused because it's not sure how to parse this code. It doesn't make sense to have the expression X times X hanging out in the middle there. To fix this, we can tell the function to return the result of X times X at line eight by using the return keyword and adding a semi-colon to the end of that line, which makes it a statement. When I run the program now, the compiler warns us that any code following that line is unreachable so the final print macro will never actually execute but that's okay. The program is still able to compile and run. The output just doesn't include the end of function message. Now, we're not just limited to returning simple data types, like in i32. If we want a function to return multiple values,
>
> **[3:12](https://www.linkedin.com/learning/rust-essential-training/function-return-values?u=76281980&t=192)** we can accomplish that by packaging them together into a tuple. Let's say we want our function to return two values, the original value of X that was parsed as an input, along with the squared value of X. We can do that by using a tuple of two i32s. So, I'll change the output return type in the function signature accordingly. And then on line eight, I'll create a tuple with X as the first value and the result of X times X as the second. The statement on line three to print the result will not be able to print a tuple because the default formatter it uses doesn't handle that data type. But we can tell the print macro to use special debug formatting instead, which is capable of displaying a tuple by inserting a colon and a question mark into the curly braces. When I run this program, we see that the result is a tuple, containing 13 and 169. That could be structured into its individual parts or whatever is needed to process those multiple return values. For one final thought, I want to talk about what happens when you do not include a return value in a function definition. In a function like this, which does something that doesn't return a result, Rust will implicitly return what's called the unit data type. The unit data type is used when there is no other meaningful value
>
> **[4:44](https://www.linkedin.com/learning/rust-essential-training/function-return-values?u=76281980&t=284)** that could be returned and is represented with a pair of open and closed parentheses like an empty tuple. Similar to what we've seen when defining a function that does not have any input parameters. If you want, you can explicitly define functions with a return value using the unit data type but for convenience, you can leave that off and the Rust compiler will infer it for you.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (3)
> **CLI Commands:** make (2)
> **Cross-References:** later in (1)
> **Definitions:** is a  (1)
> **Analogies:** similar to (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Convert temperature](https://www.linkedin.com/learning/rust-essential-training/challenge-convert-temperature?u=76281980)

> [!transcript]- Transcript
>
> **[0:04](https://www.linkedin.com/learning/rust-essential-training/challenge-convert-temperature?u=76281980&t=4)** - - [Narrator] It's time for another programming challenge. This time, I need your help to convert temperatures from Celsius to Fahrenheit. You see, my wife is Canadian and I am from the US. She always tells me the temperature in Celsius but my brain works in Fahrenheit. I think a program to translate will help us communicate better. Your goal for this challenge is to write a [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) function named Celsius to Fahrenheit. It should have an input parameter to accept a temperature value in Celsius. And then return the corresponding temperature in Fahrenheit. The equation to convert from Celsius to Fahrenheit involves multiplying the temperature in Celsius by 1.8 and then adding 32 degrees to that. I've provided you this code in the exercise files to use as a starting point. It declares a Celsius temperature on line two and then uses the yet to be written Celsius to Fahrenheit function then convert that temperature to Fahrenheit on line three. After that, line five checks to see if the resulting Fahrenheit temperature is correct. Your job is to replace the comment on line nine with your own Celsius to Fahrenheit function. There are several ways to solve this challenge. So, take some time to come up with your own solution. And then watch the next video to see how I solved it.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **Versions:** 1.8 (1)
> **Cross-References:** next video (1)
> **Exercise Files:** exercise files (1)

#### [Solution: Convert temperature](https://www.linkedin.com/learning/rust-essential-training/solution-convert-temperature?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/solution-convert-temperature?u=76281980&t=0)** - [Instructor] To create my solution for the convert temperature challenge, I'll start by declaring a new function named Celsius to Fahrenheit. I need to give it an input parameter for the temperature in Celsius, and looking at line two, I see that the Celsius temp is declared as a floating point value, so I'll make the input parameter match that type. The return value should also be a floating point, so I'll add that to the function signature. Now, for the body of the function, I'll write an expression based on that equation to convert from Celsius to Fahrenheit. Temp times 1.8 plus 32. And that's it. To test out my solution, I'll use Cargo to build and run the program. Everything compiles fine, and when it runs, we get the message that the test passed. This challenge gave us practice writing a function in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) with an input parameter and returning a result value.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **CLI Commands:** make (1), cargo (1)
> **Versions:** 1.8 (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 5. Program Flow Control

[↑ Back to Table of Contents](#table-of-contents)

#### [Conditional execution](https://www.linkedin.com/learning/rust-essential-training/conditional-execution?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/conditional-execution?u=76281980&t=0)** - [Instructor] The simple programs we've written thus far have all executed their instructions sequentially in order from start to finish, but there may be times when we want to change the order in which those instructions get executed based on something that happens when the program runs. Perhaps we don't want to execute certain parts of the code, or maybe we want to repeat a set of instructions multiple times. [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) has several mechanisms we can use to control the flow of a program's execution in those ways. If expressions let us control which code gets executed depending on conditions the program can evaluate at runtime. It's like choosing which path to take when you reach a fork in the road. To demonstrate that, let's write an if expression to conditionally execute some code based on the value of x, which is declared here on line two. We start a new if expression with the keyword if followed by the condition, which is an expression that evaluates to a boolean value of true or false. This expression with the equality comparison operator will return true if x is equal to three and false otherwise. After that, we use curly braces to enclose the block of code we want to conditionally execute. And for now, let's print a message that x is three. When I save and run this code, this condition evaluates to true, because x is three, so it executes the block of code with the print statement.
>
> **[1:36](https://www.linkedin.com/learning/rust-essential-training/conditional-execution?u=76281980&t=96)** If we change the value of x to something else, let's make it four, and then run the program again. Now the conditional expression will evaluate to false, so the print statement does not get executed and we don't see any output from the program. Some programming languages, like C++, allow you to simply use a numeric variable as the condition for an if expression. In those languages, if x was anything other than zero, it would evaluate to true, and if x is zero, that corresponds to false. However, if I try to run this code in Rust, the compiler stops us, because the if expression expects a boolean value for the condition, not an integer. As usual, Rust is being super strict in regard to data types. If we replace that condition with a literal boolean value of true and run it again, now it successful complies and runs. This code will always print the message that x is three, which makes the if expression somewhat useless here, so I'll change it back. Now, conditional expressions involving numbers can do a lot more than simply check if a variable is a specific value. We can use other comparison operators to check whether it's greater than or less than a certain value, or perhaps if it's anything other than a specific value by using the not equals comparison operator.
>
> **[3:11](https://www.linkedin.com/learning/rust-essential-training/conditional-execution?u=76281980&t=191)** That will evaluate to true if x is not three, and we can spice this up a little more by adding a bit of math to it. This expression will compare the value of x plus one to determine whether or not it's equal to three. Conditional expressions can get quite elaborate in Rust, as long as the expression eventually evaluates down to a single boolean value.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (4)
> **Definitions:** is an  (1), is a  (1)
> **CLI Commands:** make (1)
> **Analogies:** it's like (1)
> **Speakers:** - [instructor] (1)

#### [Multiple conditions](https://www.linkedin.com/learning/rust-essential-training/multiple-conditions?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/multiple-conditions?u=76281980&t=0)** - [Instructor] If expressions can be used for more than just deciding whether or not to execute a single block of code. We can also use them to evaluate multiple conditions to decide which code gets executed among several possible options. For example, let's build an if expression based on these two variables, X and Y. If X is greater than Y, let's print a message saying that. This print statement will get executed if X greater than Y evaluates to true. But if the condition turns out to be false and we want to take a different path, we can do that by adding an else block at the end of the if expression. And for here, we'll print a message that X is not greater than Y. When I run this code, the condition X greater than Y evaluates to false, so it executes the else block instead, printing the message X is not greater than Y. Now, if we think about it, if X is not greater than Y, that could mean that X is less than Y or that X is equal to Y. Let's say we want to print a unique message in either of those cases. One way to accomplish that would be to use nested if expressions. Let's replace the code in our else block with another if expression to check if X is less than Y, and if so, print a corresponding message.
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/multiple-conditions?u=76281980&t=95)** And then, the else block for that will contain a print statement that X is equal to Y.
>
> **[1:49](https://www.linkedin.com/learning/rust-essential-training/multiple-conditions?u=76281980&t=109)** Notice that I've indented the nested if expressions on lines eight through 12, compared to the if/else block that's holding it. This is common practice to make the code more readable and visually differentiate the nested levels, but the [rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) compiler doesn't care. Again, the indentation is just to make it look nice for the programmer. When I run this program, the condition on line five will evaluate the false, so its corresponding else block will get executed. Then, the expression on line eight will evaluate to true, and therefore print the statement that X is less than Y. Now, there will be times when it makes sense to write nested if/else expressions with multiple levels, as we've done here, but in this particular case, we can write the same logical sequence in a slightly cleaner fashion by using an else/if block. To demonstrate that, I'll copy and paste the code we've already written, then in the copy, I'll modify the code to turn the else block on line 17 into an else/if expression. This will execute if the condition that X is less than Y is true, and if so, it'll print the corresponding message. I'll delete the last curly brace, which is now extra, and then clean up the indentation to make this more readable. When this section of code executes, it will first check the condition on line 15. If that's not true, it'll move down the sequence to check the condition on line 17,
>
> **[3:24](https://www.linkedin.com/learning/rust-essential-training/multiple-conditions?u=76281980&t=204)** and if that's also not true, it will execute the else block and print that X is equal to Y. So both of these expressions accomplish the same thing, just in slightly different ways. And when I run this program, we can see that they both evaluate to the same result, printing the message that X is less than Y.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **CLI Commands:** make (3)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Conditional assignment](https://www.linkedin.com/learning/rust-essential-training/conditional-assignment?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/conditional-assignment?u=76281980&t=0)** - [Instructor] When we build out complex if else structures with multiple possible paths of execution, it can create the potential for problems. Consider the example code shown here, which initializes the make X odd variable on line two with a value of true, and then declares a second variable X on line three, which is not initialized. That initialization is left to the if else structure on lines five through nine. If make X odd is true, then we assign it a value of one. Otherwise we'll assign it to two. At the end of the program, the print macro on line 11 displays the value of X. If I run this program, it works as we should expect. Since make X odd is set to true, we get an output message that X is one. Now, since make X odd is always true here, the else block on line seven will never get executed. So there's no harm in commenting that out, right? Let's try running that again. And now it fails to compile. The compiler tells us that the print statement on line 11, which uses the variable X, could potentially use a variable before it's been initialized to a value. In this specific example, we know that X will always be assigned the value one, because make X odd is always set to true. But if the condition for the if expression on line five was based on something more dynamic that was determined at runtime,
>
> **[1:33](https://www.linkedin.com/learning/rust-essential-training/conditional-assignment?u=76281980&t=93)** there is the potential that X would not get initialized before we use its value for the print statement. The [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) compiler is keeping us safe by checking every possible path of execution between declaring X on line three and using it on line 11 to make sure it will always get initialized to a value. It's protecting us from using uninitialized variables. Using an if else structure to simply set the value of a variable to one of two possible values based on a condition is a common enough operation that Rust provides a compact shorthand that will allow us to replace all the code on lines nine through three with a single line, so I'll comment those out. Now, in Rust, the if keyword technically creates an expression, which means it returns a resulting value. That means we can use an if expression as the right side of an assignment statement. So we can modify the let statement on line three to assign the value of X based on the value of the make X odd variable. If make X odd is true, we'll assign the value of one. Else, we'll assign two. When I run this program, we see the output that X is one. So this shorthand statement accomplished the same thing as the original program but in a more compact form, For fun, let's try modifying the else block in that statement to return a floating point value.
>
> **[3:07](https://www.linkedin.com/learning/rust-essential-training/conditional-assignment?u=76281980&t=187)** But we'll leave the first if block as an integer. When I try running this program, the compiler complains that if and else have incompatible types. This doesn't work because Rust needs to know the data type for every variable at compile time. According to this code, X could end up being an integer or it could be a float. So when you're using the result from an if expression as part of an assignment statement, or something else, make sure all of the if and else blocks return the same data type.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (4)
> **CLI Commands:** make (9)
> **Definitions:** is a  (1)
> **Prerequisites:** initialization (1)
> **Speakers:** - [instructor] (1)

#### [Loops](https://www.linkedin.com/learning/rust-essential-training/loops?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/loops?u=76281980&t=0)** - [Narrator] There will often be times when we need our program to repeat an action by executing a block of code multiple times. And we can accomplish that using Loops. [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) has three primary types of Loop expressions that are commonly used. Named loop, while and for. That first one, simply named loop indicates an infinite loop that will repeat a block of code over and over again forever until you explicitly tell it to stop. To demonstrate that let's write a program that repeatedly increments the count variable that's initialized to zero on line two. To create a new loop, we'll use the loop keyword followed by a pair of curly braces to hold the block of code to repeat. Within that, we'll increment the count variable by one, and then print a message to display the new count value. When I run this program, the loop repeats that block of code over and over incrementing the count variable. And it will continue to loop forever. So I'll need to manually stop it by pressing the keyboard shortcut Control+C That will terminate the running program. Now Loops wouldn't be very useful if the only way to stop the loop was to kill the entire program using Control+C. So Rust gives us the break keyword, which we can call within a loop, and that will immediately terminate the loop. So the program can continue executing the code
>
> **[1:32](https://www.linkedin.com/learning/rust-essential-training/loops?u=76281980&t=92)** after the loop. Let's stop this loop after the count reaches 10 by using an if expression to check for that condition. And then using a break statement when that's true to exit the loop. Finally, after the loop, let's add a print statement so we can see when execution reaches that point. Now, when I run this code, it Loops and increments the count variable until it reaches 10. And then the if expression executes hauling the break statement to exit the loop. And finally print the message after the loop. One additional feature of the loop construct in Rust is that it allows us to pass a value back out of the loop when it exits with the break statement. For example, let's say we want to return the count value when the loop exits. To do that, we can add the variable we want to return after the break keyword. And in fact, we can make this even more complex. Let's go ahead and multiply count by 10. Now we'll add a let statement to the front of the loop to assign that resulting value to a variable. The loop itself is an expression which returns a value. But adding let turn this into a statement. Which means it needs to end with a semi-colon. Finally at the end of the program, let's print that return result.
>
> **[3:05](https://www.linkedin.com/learning/rust-essential-training/loops?u=76281980&t=185)** Now when I run this program, the loop counts to 10 and then returns that count value times 10 which is 100. In this particular example, the loop will always return 100. So capturing that output doesn't really tell us anything useful. However, if the break condition was something more unpredictable, than we could use that to return values that provide information about why the loop exited. One common use for Loops is to repeatedly try an action that may not work every time. Like accessing a resource on the internet that may not always be available. We can use the Loops return value to pass back the result of that operation.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (3)
> **CLI Commands:** make (1)
> **Definitions:** is an  (1)
> **Analogies:** for example (1)
> **Speakers:** - [narrator] (1)

#### [While loops](https://www.linkedin.com/learning/rust-essential-training/while-loops?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/while-loops?u=76281980&t=0)** - The keyword while is used to create a while loop in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) that will continuously repeat a block of code while a specific condition is true. To demonstrate that let's create a while loop that repeatedly increments, the count variable declared on line 2, until it reaches the value 10. We'll start with the keyword while followed by a condition. We want this loop to continue repeating while count is less than 10, then we'll add curly braces to enclose the block of code we'll increment the count variable and then print it's value. This loop, we'll start by evaluating the conditional expression count less than 10. And if that's true, it will execute the block of code. Then it loops around to check that condition again. And if it's still true, it will execute once more and so on. When I run this program, we can see that the process repeats until the count is incremented to 10. It prints that value. And then the loop checks the condition one last time, that time count is no longer, less than 10. So execution continues past the loop and the program finishes. Something to keep in mind when using a while loop is that since it evaluates the condition before each iteration of the code block, it's possible that the loop might never execute the code at all. For example, if we change the initial count value to 20 And run the program again
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/while-loops?u=76281980&t=95)** we don't get any output messages because the while loop sees that the condition is immediately false at the beginning and never executes. Now, in the previous video, we looked at how a regular Rust loop can be used with an F expression and a break statement to exit when a certain condition is met. That might seem a lot like what we're doing here with a while loop. In fact, these two pieces of code would functionally accomplish the same thing to repeatedly do something as long as the count is below 10. Notice, there is a difference in the comparison operator when we use the F expression in a loop which exits when the count is greater than or equal to 10 or as the while loop checks for the count to be less than 10 before entering into another loop iteration. When we want to create an infinite loop that executes forever many programming languages, accomplish that by using a while loop whose condition is set to always be true. And in Rust, both of these examples would repeat indefinitely. However, under the hood, Rust does treat loop and while as two separate constructs with different capabilities. One key difference here is that the break statement in a loop can be used to return a value. The while loop can also use a break statement to exit prematurely but it does not have the same ability to return a value. One common use for loops is to iterate through the elements of an Array, either looking for something in particular or to perform some kind of processing on the data.
>
> **[3:10](https://www.linkedin.com/learning/rust-essential-training/while-loops?u=76281980&t=190)** To demonstrate that let's create a new Array with some letters and then reset the count value back to zero. Then we'll use the counter value within the loop to index a letter from the Array and print its value. We'll also move the line that increments the count to after the print statement. So the first letter that gets retrieved will be at index zero. When I run this code, it compiles and successfully prints all the letters in the Array, ABC. But after that, the counter gets incremented again beyond the bounds of the Array which causes the program to panic and crash. To stop that, we need to prevent the while loop from incrementing the counter beyond the length of the Array. One way to do that is to use the Array's length method by using the Array's length in this comparison we can make sure the counter doesn't go out of bounds. When I write in the code now, it works, the loop prints ABC. Then the counter gets incremented one more time which puts it beyond the length of the Array so the loop exits without crashing. Now using the Array length as part of the conditional expression worked in this case but this is just a simple example as your programs grow larger and more complex and go through changes from you
>
> **[4:42](https://www.linkedin.com/learning/rust-essential-training/while-loops?u=76281980&t=282)** and other developers using a while loop to index Array elements still has some potential for bugs like this in the future. And that leads us to our third type of loop. The for-loop.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (4)
> **Env Vars:** abc (2)
> **CLI Commands:** make (1)
> **Cross-References:** previous video (1)
> **Definitions:** is a  (1)
> **Analogies:** for example (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - the (1)

#### [For loops](https://www.linkedin.com/learning/rust-essential-training/for-loops-14412574?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/for-loops-14412574?u=76281980&t=0)** - [Instructor] In the previous video, we saw the potential danger of using a while loop encounter to index array elements. The better option would be to use a for loop, which is designed to repeatedly execute a block of code for each item in a collection, such as an array. To demonstrate that, let's use a for loop to iterate through the elements of the array of characters on line two that spells out hello. We'll execute our loop for each item in the message array. And after that, the block of code will simply print the item.
>
> **[0:44](https://www.linkedin.com/learning/rust-essential-training/for-loops-14412574?u=76281980&t=44)** When I save and run this code, we see the letters of our message array printed out one item at a time, spelling hello. Under the hood, before processing those array elements, this for loop is actually converting the message array into something called an iterator. An iterator implements the necessary logic to iterate over each item in a collection and determine when we've reached the end. The iterator has a method named next, which returns the next item in the sequence. Notice that we're not explicitly calling that next function in our code here, and that's because the for loop does that automatically. It calls next to get the next array element, assigns that to the item variable and executes the block of code. Then it repeats that process over and over until the iterator reaches the end. Now, it's important to point out that I've updated this particular video to use a newer version of [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) than the majority of this course and that's because Rust version 1.53 implemented the into iterator trait for arrays, which you can read about in this release announcement on the Rust blog. Understanding this update involves the Rust concepts of traits and references, which are both more advanced topics we'll cover later in this course, so that makes the change difficult to explain in detail now. In short, if you're using an earlier version of Rust
>
> **[2:18](https://www.linkedin.com/learning/rust-essential-training/for-loops-14412574?u=76281980&t=138)** than 1.53, the code shown here will fail to compile. Arrays could only be iterated over by reference, and that can be done by calling the iter method on the array. Keep in mind, since I used Rust version 1.48 to record most of the videos in this course, you'll see me use this iter method in those other videos when iterating over an array with a for loop. Now, moving on, there may be times when in addition to retrieving each item, we also want to know its index. And that can be done by using the enumerate method on the iterator. This creates an iterator, which returns a tuple with a pair of values, the current iteration count, along with the next value. That iteration count corresponds to the item's index within the sequence, so let's destructure the tuple to capture its components as individual variables, and then add it to the print statement to display along with the item.
>
> **[3:28](https://www.linkedin.com/learning/rust-essential-training/for-loops-14412574?u=76281980&t=208)** When I run this program, now we can see the index values for each letter. Zero is h, one is e and so on. Just as with the other two types of loops, if we need to exit a for loop early, we can use the break keyword, so let's add some logic to break out of this loop when we encounter the letter E. If item is equivalent to e, then break. Now, if I try to run this code, the compiler gives us an error. It says that &char equal to char is not implemented. This ampersand in front of the char data type indicates that instead of giving us the actual char value, the enumeration iterator is giving us a reference to a character element within the array. Again, we'll cover the concept of references in a lot more detail later in this course but for now, know that if we want to get the actual value for that character, we'll need to include an ampersand operator in front of item. With that in place, I can compile and run this code, and the loop exits after encountering the letter e. Now, one more way you'll commonly see for loops used is to iterate over a range of numbers. We can create a range by specifying the start value,
>
> **[5:09](https://www.linkedin.com/learning/rust-essential-training/for-loops-14412574?u=76281980&t=309)** dot, dot and then the end value. This range will be inclusive of the start value but exclusive of the end value. So the range shown here will include the values zero through four. Let's print those numbers.
>
> **[5:34](https://www.linkedin.com/learning/rust-essential-training/for-loops-14412574?u=76281980&t=334)** Run this code. And we can see that the for loop iterates over that range to print the numbers zero through four and then the loop completes. With three different types of loops to choose from, it can sometimes be a challenge to decide which one to use. When you simply need to repeat a block of code over and over potentially forever, then use loop. And if you need to return an output value when the loop exits, then using loop is your only option. If you need to continuously repeat a block of code, as long as some condition you can check for with an expression is true, that's perfect for a while loop. And finally, to iterate over the items in a collection, and execute some code for each one, use a for loop, or if you need to repeat a block of code for a specific number of times that you know before starting the loop, you can use a for loop to iterate over the range from zero to that value.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (6)
> **Versions:** version 1 (2), 1.53 (1)
> **Cross-References:** previous video (1), later in (1)
> **Analogies:** such as (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [instructor] (1)

#### [Nested loops](https://www.linkedin.com/learning/rust-essential-training/nested-loops?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/nested-loops?u=76281980&t=0)** - [Narrator] In [rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md), multiple loops can be nested inside of one another. And one common reason for doing that is to process the elements of a multi-dimensional array. Let's say we want to display the elements of this three by three array named matrix. Since this is a two dimensional array we can use a pair of nested four loops to iterate through it and individually access each of the elements. Each iteration of the outer loop, iterating over the matrix or return a one-dimensional sub-array which we'll call a row. Then we'll use an inner loop to iterate through each row and return each of the elements, which will be numbers. Finally, within that inner loop, we'll print each number. Notice that I'm using print rather than print line, which means this print statement will not add a new line at the end of the string. Also notice I'm using this special sequence backslash T which we haven't encountered yet. This will insert a tab character after the number. To print each row on a separate line, we'll use the print macro to insert a new line, immediately after the Interloop finishes. When I run this program, we can see the values from the matrix separated by tab spacing with each row on its own line reading the array values to print them was easy enough but what if we want to modify those values in the array? To do that, we'll first need to declare the array as being mutable. Then in the four loops, rather than using the inter method
>
> **[1:36](https://www.linkedin.com/learning/rust-essential-training/nested-loops?u=76281980&t=96)** to get an inter-rater to loop over, we'll need to use a related function, iter_mute which gives us an iterator that returns mutable references.
>
> **[1:49](https://www.linkedin.com/learning/rust-essential-training/nested-loops?u=76281980&t=109)** And then within the inner loop let's use the plus equals operator to add 10 to each number. When I run this program, the compiler gives us an error. The problem is that the mutable iterator is returning mutable references to each integer value and that's not compatible with the plus equal operator. Fortunately, the compiler gives us this handy help message suggesting we can dereference the numb variable by adding an asterisk in front of it. We haven't covered dereferencing and D referencing variables in depth yet. So for now, let's just follow the compilers advice. I'll run the program again with that change. And now the output shows all of the array values incremented by 10. This example, not only demonstrated how to work with multi-dimensional arrays, using nested for loops but also how to modify the values when iterating through an array.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **Code Identifiers:** iter_mute (1)
> **Definitions:** is a  (1)
> **Speakers:** - [narrator] (1)

#### [Challenge: Max, min, mean](https://www.linkedin.com/learning/rust-essential-training/challenge-max-min-mean?u=76281980)

> [!transcript]- Transcript
>
> **[0:05](https://www.linkedin.com/learning/rust-essential-training/challenge-max-min-mean?u=76281980&t=5)** - [Narrator] It's time for another challenge. To practice using loops and conditional expressions. I'll give you an array full of numbers. And your goal will be to determine the maximum value in that array. The minimum value in the array. And the mean or average of all the values. As a reminder you can calculate the mean by adding together all the values in the array. And then dividing by the number of elements in the array. In this code from the exercise files, I've declared the array of numbers for you to use on line two. As well as mutable variables on lines three through five to hold the max, min, and mean values. Notice that I have not initialized these three variables to any specific value. I've just defined their data types. Your job is to replace the comment on line seven with your code to calculate the max, min, and mean values for the array. And assign those results to their respective variables. After inserting the code for your solution, you should be able to compile and run this program. And if all three results are correct, you'll get an output message that the tests passed. Good luck.

> [!info]- Semantic Content
>
> **Exercise Files:** exercise files (1)
> **Speakers:** - [narrator] (1)

#### [Solution: Max, min, mean](https://www.linkedin.com/learning/rust-essential-training/solution-max-min-mean?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/solution-max-min-mean?u=76281980&t=0)** (electronic music) [Instructor] To determine the max and min values in the array, I decided to use a for loop to iterate through the array to check each number and see if it's greater than the max value we've encountered thus far, or less than the minimum value, and update those variables accordingly. I'll create that for loop with for num, in numbers.iter, and then, within the loop, I'll use an if expression to check if the current number is greater than max. If so, I'll update the max by assigning it that value. And then, if the current number was not greater than max, perhaps it was less than min, so I'll use an else/if clause to check for that condition. And if so, I'll assign the number to min. Now, for these two comparison operations to work, max and min both need to have an initial value to compare with the current number. So, before the loop begins, I'll initialize both of those variables to the first number in the array. That's it for the max and min values. Now, to calculate the mean. Since this for loop iterates through all the values in the array, I can also use it to sum them together. So, before the loop, I'll initialize the mean variable to zero. And then, within the loop, after the if/else structure define the max and min values,
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/solution-max-min-mean?u=76281980&t=94)** I'll use the plus equals operator to add the current number to the mean variable. Now, since the mean variable is a floating point value, but the numbers in the array are integers, I'll need to cast the number into a floating point value so I can add it to the mean. Finally, after the loop finishes, I'll divide the mean variable, which contains the sum of all the values, by the number of elements in the array. And I'll get that by using the length function. Again, since the length function returns an integer type, I'll need to cast it to be a floating point value so I can use it with the mean variable. That completes my solution, so I'll give it a test run with Cargo. It passes all of the assert equal statements, and we get the final message that the tests passed.

> [!info]- Semantic Content
>
> **CLI Commands:** cargo (1)
> **Definitions:** is a  (1)
> **Non-Speech:** (electronic music) (1)


### 6. Ownership

[↑ Back to Table of Contents](#table-of-contents)

#### [Variable scope](https://www.linkedin.com/learning/rust-essential-training/variable-scope?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/variable-scope?u=76281980&t=0)** - [Presenter] It's time to shift our focus from learning about basic programming constructs like functions and loops to discuss some of the key concepts you'll need to consider when programming in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md). Our first concept is scope which describes the region of a program or a specific variable is valid and can be used. You'll hear the term coming into scope to describe when the variable becomes valid and it will remain valid and available to use until it goes out of scope. In Rust, a variable binding is constrained to live within the block of code where it was created which is a section of code enclosed by a pair of curly braces. We created new blocks of code every time we write a function, a loop or a conditional expression and you can even use a pair of curly braces on their own to define a block of code with its own scope. Consider the scope of the planet variable initialized here. It lives between the curly braces of the main function so it can be used anywhere within the main functions code after being initialized online too. Now, let's create a new block of code within the main function by using an IF expression and for the sake of a simple example, we'll make the condition true so this block of code will always execute. Now, the scope of planet is constrained to this inner block starting on line three when it's initialized and comes into scope to line five when the block ends and it goes out of scope. The print statement to use planet
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/variable-scope?u=76281980&t=95)** is also within that same scope. So when I run this program, it's able to use that variable and print the message that planet is earth. Now, let's see what happens if we try to access planet after this block of code by copying and pasting that print macro. I'll save that change and run the program again. And now we get a compiler error for the second print statement on line six. It says that planet could not be found in this scope because it goes out of scope at the end of the IF expression and therefore doesn't exist anymore for us to use by line six. We can change the scope of the planet variable by changing where it gets declared up a few lines before the IF expression. Now planet is constrained to the scope of the main function which is bigger and includes the IF expression and if I run the program now it's able to execute both print macros because they both exist within the larger scope of the main function. As we'll learn later, this concept of scope plays a critical role in Rust programs because it determines when variables will be stored in memory and when they go away.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (3)
> **CLI Commands:** make (1)
> **Definitions:** is a  (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [presenter] (1)

#### [Shadowing variables](https://www.linkedin.com/learning/rust-essential-training/shadowing-variables-14412576?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/shadowing-variables-14412576?u=76281980&t=0)** - [Presenter] When we first learned about variables, we saw that unless you explicitly declare a variable to be mutable, by default [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) will make it immutable, meaning its value can not be changed. However, Rust will allow us to declare a new variable with the same name as an existing one. And when we do that, the new variable will shadow or mask the previous variable as long as that new variable is in scope. When we access that new variable name, we'll see the value from the second variable, which is shadowing the first one, which can make it seem as though we've replaced or modified the original variable. Consider this variable named planet on line two. To shadow it, we'll declare a new variable named planet later in the program using a second let statement. We'll make this planet Mars, and then we'll print the value of planet again after shadowing it. When I run this program, we see the first print macro on line three shows that the planet is Earth. And then after that, it gets shadowed. And the second macro on line five sees the planet as Mars. Keep in mind this is different than changing the value of a mutable variable because we're using let statements to actually create a new variable to shadow the first one. If we remove let from that second statement and try to run the program again, now it fails to compile because it's trying
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/shadowing-variables-14412576?u=76281980&t=94)** to modify the value of the original planet variable, which is immutable. Since we're declaring a new variable with the let keyword, we can use this opportunity to give the shadowing variable a different data type than the original. Let's change this string literal to the number four, since Mars is the fourth planet from the sun. In addition to changing the data type, we can also use shadowing to change whether or not a variable is mutable. I'll run that again, and now the planet has gone from Earth to four. Now, since all of this code is within the same scope of the main function, after the original planet variable is shadowed, we only see the new planet variable for the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of the program, but if these variables have different scopes, then the shadowing will only last as long as the shadowing variable is valid. To demonstrate that, let's use a pair of curly braces to define a separate code block around the second shadowing planet. And I'll also add one more print macro at the end of the program. When I run this program now, the first print macro on line four shows that the planet is Earth. Then the second print macro on line six shows it as four after being shadowed. However, when the code block ends on line seven, the shadowing planet will go out of scope and disappears,
>
> **[3:10](https://www.linkedin.com/learning/rust-essential-training/shadowing-variables-14412576?u=76281980&t=190)** but the original planet from line two is still valid so the final print macro shows the planet as Earth once again. When used correctly, shadowing can be useful for things like reusing common variable names for different purposes, and the ability to intentionally change the data type or mutability of a variable can also come in handy in certain situations. That said, if you're not careful and you unintentionally shadow an existing variable, that can lead to strange bugs in your program. So always pay attention and think about the potential effects of shadowing when declaring new variables with let.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (2), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **CLI Commands:** make (3)
> **Cross-References:** later in (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [presenter] (1)

#### [Stack and heap memory](https://www.linkedin.com/learning/rust-essential-training/stack-and-heap-memory?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/stack-and-heap-memory?u=76281980&t=0)** - [Instructor] So far, we've looked at how information can be stored using different data types, but we have not talked about where that data is held in memory, how it's organized and how your program accesses it. In some higher level programming languages like [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md), you don't need to worry about any of that because those details are all abstracted away from you as the programmer. But [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) is designed for lower levels systems programming, and which part of memory a variable lives in can affect how you use it. In Rust, the program memory that's used to hold working data is divided into two sections called the stack and the heap, which store and access data in different ways. Values in the stack are stored sequentially in the order they receive. Those values are added and removed in a last in, first out or LIFO manner, which means when we remove data from the stack, the value that was added most recently will be the first one to go. Conceptually, I like to think of the stack like a stack of boxes full of data. When our program does things like declare local variables and call functions that adds data to the stack and more boxes get piled on top. For example, consider the main function shown here. When main declares a new variable named x that adds a box to the stack, storing the integer value 13. After that main calls another function named function 1, which declares two more variables. y is a floating point value and z is a character. This process of adding more boxes
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/stack-and-heap-memory?u=76281980&t=95)** is called pushing data onto the stack. Functions 1, then calls function 2, which begins by declaring an array of numbers, which pushes another box onto the stack. In addition to the variable shown here, the stack will also hold other information the program needs related to things like calling functions. However, for simplicity, we'll only consider the variables for this example. Now after function 2 is done doing whatever it does it will return, and when that happens, the array declared locally will go out of scope, so it gets removed from the top of the stack, which is called popping data off the stack. Then when function 1 finishes executing, it will return, and the two variables it declared locally x and z will also be popped off the stack. As we can see the stack is automatically growing and shrinking as the program executes. One advantage of the stack is that data can be pushed and pop very quickly. When a value gets pushed onto the stack, there's only one possible place it can go, the top. So the program does not have to make complex decisions on where to put that data in memory. Additionally, data in the stack can be directly accessed very quickly. Now one limitation of the stack is that it's small maybe only a few megabytes, so we can't store a ton of data on the stack. Another key limitation is that all the values stored on the stack must have a known fixed size, which can be determined by the compiler.
>
> **[3:10](https://www.linkedin.com/learning/rust-essential-training/stack-and-heap-memory?u=76281980&t=190)** The boxes in the stack can be different sizes based on their data type, but that size is constant. We cannot dynamically resize a box in the stack to make it bigger because it's stuck in place between other boxes above and below it. This limitation of the stack is significant because we may not always know how much memory will be needed to hold each and every value in our program at compile time. And that's where the heap comes in. You can think of the heap like storing boxes of data in a giant warehouse. To add new data to the heap the program first searches for a large enough section of memory to hold it like looking for open shelf space in the warehouse, when it finds a viable spot, it marks that chunk of memory as being used, which is called allocating, and then you can store your box of data on that shelf. Now accessing data stored in the heap is a bit more complicated than the stack because the heap is less organized in the sense that a specific box could be anywhere in the warehouse. As part of the allocation process when Rust assigns us a chunk of memory, it gives us the location of that memory, so we can access it using a pointer, which is a data type that stores a memory address. Pointers have a fixed size which means the pointer itself can be stored on the stack. You can think of pointers like an inventory sheet which tells you where to find a specific box in the warehouse. Since we have to follow a pointer, accessing data on the heap is slower than the stack. Adding new data to the heap is also slower
>
> **[4:44](https://www.linkedin.com/learning/rust-essential-training/stack-and-heap-memory?u=76281980&t=284)** because we have to search for an available section of memory. The benefit of the heap is that we can dynamically add and remove data, which enables us to do things like resize [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) on the heap. Also compared to the stack the heap can provide a ton of usable memory space, so when we need to store really large data structures we'll need to put them on the heap.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (3), [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) (2), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1)
> **Definitions:** is a  (4), is called (3)
> **CLI Commands:** make (2), python (1), find (1)
> **Env Vars:** lifo (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [String data type](https://www.linkedin.com/learning/rust-essential-training/string-data-type?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/string-data-type?u=76281980&t=0)** - [Instructor] All of the data types we've used so far in this course from integers to tuples all have a fixed size that's known to the compiler, which means they'll be stored on the stack. Before we can continue forward to explore [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md)'s key concept of ownership, we'll need to learn about a new data type that gets stored on the heap, the string. Now, there are two ways to work with a string or sequence of characters in Rust. We've already seen one type of string written out and enclosed in double quotes. This is called a string literal because it's literally written in the code. The compiler will hard-code that sequence of characters into the executable file, and when the program runs, it gets loaded into memory. When the program needs to use the literal value, it will access it through a reference and we'll cover that in a bit more detail later in this course. String literals are certainly handy and we've used them in all of our print macros, but they have limitations. For one, they're immutable, meaning they cannot be changed. Additionally, the value of the literal must be known before the program gets compiled because it's written into the programs code. That means we cannot use a literal to store a string that's dynamically produced at runtime such as input from the user because we don't know what the user will enter. It could be a short message or something longer which would require more memory space to hold. We won't know how much memory we'll need to store what that input message is until the program runs.
>
> **[1:36](https://www.linkedin.com/learning/rust-essential-training/string-data-type?u=76281980&t=96)** For that, we'll need to use the String type which is different than a string literal. Data for the String type is stored in allocated memory on the heap. That enables the string to be mutable so it can be dynamically generated, resized, and changed as needed during program execution We can create a new string variable named message with an initial value by typing String with a capital S, ::from, and then passing it a string literal as an input argument. This :: is a path operator which we'll cover in a later video and it allows us to access the from function associated with the String type. Earth, here in double quotes, is a hard-coded string literal. And the String type's from function will take that literal and use it to initialize the new string. So the sequence of characters E-A-R-T-H will get stored on the heap. They're stored in order so we can think of each character having an index within the string. To access the strings stored on the heap, our program will hold a pointer to it on the stack. That includes the memory address of the first character in the string so we know where to find it, the length of the string so we know how many characters are in it, and the capacity so we know how much room is allocated for it on the heap. In this case, the capacity is the same as the length, but there could be situations where the string
>
> **[3:09](https://www.linkedin.com/learning/rust-essential-training/string-data-type?u=76281980&t=189)** has been allocated more space on the heap than it currently needs, which leaves it with room to grow. So the capacity should always be greater than or equal to the length. Because the string is stored on the heap instead of the stack, we can dynamically change it. In order to do that, we'll first need to make the string variable mutable. Then, we can use the push string method to append a second string to the end of our original message. We'll extend it to say that Earth is home. Doing that grows the message on our heap to include the appended string. If the program had to move the message from one part of the heap to another, to find a chunk of memory big enough to hold the extended message, it will update the pointer address on the stack accordingly. It will also update the length and capacity information to represent the new size of the string. To view those changes happening, let's add a print macro before the push string method,
>
> **[4:13](https://www.linkedin.com/learning/rust-essential-training/string-data-type?u=76281980&t=253)** and again after it. When I run this program, you can see that the message started as simply Earth, and then it was dynamically grown to say, Earth is home. There are a ton of methods that can be used to manipulate strings and Rust. We'll encounter a few more as we continue through this course, but I encourage you to explore the documentation page for the String type if you want to learn about all the ways you can manipulate strings. Because they're stored on the heaps, strings can be modified in a lot of different ways.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (3)
> **CLI Commands:** find (2), make (1)
> **Definitions:** is a  (2), is called (1)
> **Cross-References:** later in (1)
> **Documentation:** the documentation (1)
> **Analogies:** such as (1)
> **Speakers:** - [instructor] (1)

#### [Ownership](https://www.linkedin.com/learning/rust-essential-training/ownership?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/ownership?u=76281980&t=0)** - [Instructor] One of the advantages of using the heap to store data is that it's significantly bigger than the stack but it's not infinitely big. If we keep adding data to the heap without removing anything, we'll eventually run out of space and memory. So, we'll need to free up blocks of allocated memory, after they're no longer needed by the program. This task isn't unique to [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) and there are a few common approaches that other programming languages use for [Memory Management](../../Skills/Web%20Development/Memory%20Management.md). One traditional approach is to make the programmer responsible for explicitly allocating and de allocating memory in their code. For example, in C and C++, a programmer calls the memory allocation function named malloc, to request a block a memory of a certain size. And then when they're done using it, they can call the free function to release that memory so it can be used for something else. This approach gives the programmer a lot of control, which can enable a skilled programmer to write really efficient code. The downside is that it can easily produce bugs because it's hard to make sure every possible path of execution, from a function call to allocate memory eventually leads to a corresponding call to free it. Memory leaks occur when a program allocates memory but then fails to ever release it later. And invalid memory accesses can occur when a program tries to use memory after it's already been freed. Another common approach to memory management is garbage collection, where the program automatically runs a sub-routine
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/ownership?u=76281980&t=94)** that looks for unused memory and cleans it up. Lots of modern high level programming languages use garbage collection including [Java](../../Skills/Software%20Development/Java.md), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md), C#, Ruby and Go. The advantage is that it's easy. The programmer doesn't need to worry about memory management. The downside of garbage collection is that it can be inefficient compared to explicit management. And we can't always control when the garbage collector will run, which can cause a program to slow down or pause at critical moments. Rust takes a third somewhat unique approach to memory management based on a system of ownership, which puts variables in charge of freeing their own resources according to a set of rules that can be checked by the compiler. Every value or piece of data in a Rust program is associated with one and only one variable called its owner. And when that owning variable goes out of scope, it's value will be dropped and the memory freed accordingly. As we'll see later, there are ways to transfer ownership of a value from one variable to another but at any given time that value can only have one owner. These rules are simple to describe and they bring some big advantages. For one, the ownership approach protects against bugs like invalid access, which are common with explicit allocation and de allocation in other languages. So, it helps guarantee the code you write with Rust is safe. The other big advantage of ownership is that it's efficient because the Rust compiler is able to determine
>
> **[3:08](https://www.linkedin.com/learning/rust-essential-training/ownership?u=76281980&t=188)** when data will be dropped at compile time so we don't have the unwanted overhead of a garbage collector running in the background while our program executes. The downside of ownership is that while the concept is simple to describe, in practice, it can cause a lot of pain for programmers that are new to Rust and not used to programming with ownership. And it's part of the reason why Rust has gained a reputation as being a difficult language to learn. Programming with ownership isn't necessarily hard but it does require you to think differently than in other languages. Keep that in mind as you continue to learn Rust and embrace the ownership mindset.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (8), [Memory Management](../../Skills/Web%20Development/Memory%20Management.md) (4), [Java](../../Skills/Software%20Development/Java.md) (1), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1)
> **CLI Commands:** make (2), python (1), ruby (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Moving, cloning, and copying data](https://www.linkedin.com/learning/rust-essential-training/moving-cloning-and-copying-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/moving-cloning-and-copying-data?u=76281980&t=0)** - [Instructor] The key restriction that resources can only have one owner at any given time may sound simple but it can complicate things because different types of data work differently When we try to use them with multiple variables. Consider this string variable on line three named inner planet. I've named it inner planet because it's declared inside the scope of the curly braces between lines two to five. Inner planet will become valid starting on line three when it takes ownership of the newly initialized string which is allocated on the heap. Then at line five, when inner planet goes out of scope it will be dropped. And the heap memory used to store that string will be free. That means by the print macro on line six inner planet will be out of scope and no longer valid. If I try to run this code, sure enough it fails at line six because inner planet no longer exists. This example may seem familiar because it's similar to the earlier video on variable scope. Now, if we want to use that string that says mercury outside of the scope of inner planet, we can do so by assigning it to another variable. So let's create a second string variable in the outer scope named outer planet. Then within the scope block we'll assign inner planet to outer planet. And finally let's modify the print macro to use outer planet instead.
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/moving-cloning-and-copying-data?u=76281980&t=95)** Now, when I run this program We get the messages that inner planet is mercury. And then after that outer planet is mercury. This may seem like simple and expected behavior from the outside, but what's going on under the hood is important to understand. Remember that the string type stores data on the heap. So the letters dispel mercury lived on the heap and we assign that to a string variable on the stack named inner planet, which became its owner. When we later assign that value of inner planet to outer planet that copied the value from one string variable to another. That would mean we have two string variables on the stack that both point to the same chunk of memory on the heap. That situation is similar to a shallow copy and other programming languages. But according to the [rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) rules of ownership data can only have one owner at a time. So when we assigned inner planet to outer planet rust invalidates the inner planet variable, leaving outer planet as the only owner of that string. In rust terms transferring the ownership of heap data like this from one variable to another is called a move. To witness the impact of that move. Let's move the print macro on line five down another line. Now the program will try to use the inner planet variable after it has moved ownership of the string
>
> **[3:07](https://www.linkedin.com/learning/rust-essential-training/moving-cloning-and-copying-data?u=76281980&t=187)** to the outer planet. When I try to run this program, the compiler is able to detect that we're trying to use inner planet after the value has been moved and it raises an error. Now let's say we want to create a deep copy of our string meaning inner planet and outer planet will each be the owners of separate independent strings. By default rust will never automatically copy data on the heap like that because doing so uses additional resources. However, we can explicitly tell rust that that's what we want it to do by using the clone method to duplicate data. This tells rust to duplicate the string data on the heap and assign that second copy to the outer planet variable. So instead of ending up with two variables pointing to the same data on the heap which violates the rules of ownership we get two separate instances of mercury on the heap One for each variable. Since we've cloned it two independent copies of the string what we do to one will not affect the other. So if we use the clear method to remove all of the contents from the inner planet string, then run the program. We see that the print macro on line seven sees the inner planet string as being empty. And then the print macro from line nine sees the outer planet string as mercury. Now this entire example thus far has used the string data type, which is stored on the heap. Rust behaves differently when we're working
>
> **[4:42](https://www.linkedin.com/learning/rust-essential-training/moving-cloning-and-copying-data?u=76281980&t=282)** with data types that are held entirely on the stack, such as energizers. To demonstrate that let's change the data type of the outer planet variable from string to I32. Then at line four, instead of assigning outer planet a new string, we'll give it an integer value one because mercury is the first planet in our solar system. The clear method on line six doesn't apply when working with an integer. So let's change that to an integer operation of adding one to the inner planet. Now this program will successfully compile and run with the code shown here, but since we're working with integers now instead of strings we can get rid of the clone method. And when I run this program it successfully compiles and runs. We see that the value of inner planet gets incremented to two while the outer planet remains its original value of one. So why is it that we can now use the inner planet variable in the print macro on line seven after moving its data to the outer planet variable. That did not work before when we were using a string, the reason has to do with where the data lives. Now that we're using integers the data for our inner planet integer lives completely on the stack and does not reference anything on the heap. Our outer planet variable also has a known integer worth of space carved out for it on the stack. So when we assign the variable from inner planet
>
> **[6:17](https://www.linkedin.com/learning/rust-essential-training/moving-cloning-and-copying-data?u=76281980&t=377)** to outer planet, instead of being moved it's just as efficient to copy the value over leaving us with two separate values associated with the different variable. So there's no conflict of ownership. In general data types with a known size, which are therefore stored on the stack we'll implement the trait, which allows them to be copied rather than moved like a string, which lives on the heap. Copying data on the stack occurs implicitly. Whereas cloning data on the heap must be explicitly done using the clone method. These differences in behavior are some of the reasons why it's important to understand whether certain values in your program are being stored on the stack or on the heap.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (7)
> **Analogies:** similar to (1), such as (1)
> **Env Vars:** i32 (1)
> **Definitions:** is called (1)
> **Speakers:** - [instructor] (1)

#### [Transferring ownership](https://www.linkedin.com/learning/rust-essential-training/transferring-ownership?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/transferring-ownership?u=76281980&t=0)** - The distinction between stack and heap data and whether values are copied or moved also comes into play when passing variables as input arguments to functions. In the main function shown here, we declare an integer variable named rocket_fuel on line two. Pass it as an input argument to the process_fuel function and then print its value afterwards on line four. The process_fuel function accepts that input as a parameter named propellant and then simply prints a message with it. When I run this program, we see the print statement from the process_fuel function first, followed by the print statement on line four. Pretty straightforward. What's not obvious here, is how the value of rocket_fuel is being passed to the process_fuel function. Since rocket_fuel is an integer, which lives on the stack, when it gets passed as an input argument, it passes a copy of its value. The propellant variable takes ownership of that copy and the rocket_fuel variable in the main function retains ownership of the original value. We can see the impact of that by making the propellant parameter mutable and then incrementing its value before the print macro. When I run this code, we see that inside the process_fuel function, the print statement sees the incremented value of propellant as two, but then after the function completes, and the main function prints the value of rocket_fuel, it has the original value of one.
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/transferring-ownership?u=76281980&t=95)** The propellant copy was modified, not the original rocket_fuel. Now let's change rocket_fuel from being a stack-based integer to a heap-based string. Our rocket will use RP-1 as its fuel. We'll modify the process_fuel function to accept a string as input. It doesn't need to be mutable and incrementing its value doesn't make sense with a string. Let's try to run that. And it fails to compile. The compiler points to the print macro on line four, using the rocket_fuel variable after being moved. The problem here is occurring because the string is stored on the heap. When it gets passed as an input argument, [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) does not implicitly make a copy of the heap data. Instead, the propellant variable gets a pointer to that heap data. And in doing so, takes ownership of it. Remember every value can only have one variable that owns it at a time. So in this situation, we're transferring ownership of the RP-1 string on the heap from the rocket_fuel variable to the propellant variable. Now let's consider what happens after the process_fuel function prints its message and finishes. At that point, the propellant variable will go out of scope. And since it's the owner of the string data, that data will be dropped and the memory it occupied
>
> **[3:08](https://www.linkedin.com/learning/rust-essential-training/transferring-ownership?u=76281980&t=188)** on the heap will be freed up to use for other things. The compiler stopped us at line four because by that point the print statement is trying to use the rocket_fuel variable, which no longer owns the string. In fact, the data it had originally pointed to is now gone because it was dropped. These type of issues are a common source of frustration for new Rust programmers because if you're not used to thinking in terms of ownership, it's not always obvious when and where ownership is being transferred. But the ability of Rust to identify this problem at compile time and prevent us from trying to use data that no longer exists on line four is what makes Rust code safe and efficient. Now that we've encountered a problem, let's fix it. One possible solution here would be to use the clone method to explicitly make a second copy of the string by cloning rocket_fuel. We can save and run the program. And now it successfully compiles. That would leave rocket_fuel as the owner of the original string and propellant will be the owner of a separate cloned copy. Now, if process_fuel does something to modify the string, then any changes it makes to its copy will not be reflected back in the original rocket_fuel. Cloning may not always be the behavior we want. Let's get rid of the clone method. If we want to use the same string for this entire program, then the process_fuel function will need to pass ownership of the string back to the main function when it's done.
>
> **[4:43](https://www.linkedin.com/learning/rust-essential-training/transferring-ownership?u=76281980&t=283)** And we can do that with a return value. Let's modify process_fuel to return a string.
>
> **[4:55](https://www.linkedin.com/learning/rust-essential-training/transferring-ownership?u=76281980&t=295)** We'll add propellant on the last line as a return expression. And then in the main function, we'll shadow the rocket_fuel variable to assign it the return value and therefore take ownership of the string. When we run the program now, it successfully transfers ownership of the string to the process_fuel function to print the first message and then transfers ownership back to the main function to print the second message. Now the string we're passing as a return value doesn't have to be the same one that was passed as input. It could originate from within the function. Let's create a new variable named new_fuel. Initialize it with a new string. And that string will say LNG. And then we'll return that new_fuel instead of the propellant. When I run the program now, the second message shows that after the function, the rocket_fuel variable is now the owner of the LNG string. Since we're no longer passing back ownership of the original RP-1 string, when the process_fuel function completes, the RP-1 string will be dropped. If you're feeling a bit unclear on the rules of ownership and how ownership is transferred, I encourage you to play around with the examples, or write your own program to practice passing around ownership of different data types. To become an effective Rust programmer, you need to build an intuition around ownership and program with it in mind.
>
> **[6:28](https://www.linkedin.com/learning/rust-essential-training/transferring-ownership?u=76281980&t=388)** Otherwise you'll end up spending a lot of time fighting with the compiler.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (5)
> **Code Identifiers:** rocket_fuel (15), process_fuel (12), new_fuel (2)
> **CLI Commands:** make (3)
> **Env Vars:** lng (2)
> **Definitions:** is an  (1)
> **Speakers:** - the (1)


### 7. References

[↑ Back to Table of Contents](#table-of-contents)

#### [Borrowing references](https://www.linkedin.com/learning/rust-essential-training/borrowing-references?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/borrowing-references?u=76281980&t=0)** - [Instructor] We've seen how to transfer ownership of data to and from functions using input arguments and return values but in many cases we may not actually want or need to transfer ownership of data to use it in a function. To demonstrate why, let's modify the process fuel function on line seven so that in addition to printing a message it returns the length of the propellant string. We can get the strings length by using the length function on it. And now we have two values that need to be returned that length value as well as the original propellant string to pass back ownership of it. When we need to return multiple values from a function we can package them together into a tuple. So, let's modify the functions return type and then change the return value to be a tuple containing propellant and length.
>
> **[1:05](https://www.linkedin.com/learning/rust-essential-training/borrowing-references?u=76281980&t=65)** Next, in the main function let's destructure the tuple that gets returned into its separate parts and then modify the print statement on line four to also display the length. I can run this program and our function successfully processes the input string and returns ownership of it's done along with the strings length. So this approach works but it's cumbersome and it's not the best way to handle this situation in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md). The output from the process fuel function that we really care about is the length value. We're only passing back the string because we need to transfer back ownership of it. But if you think about it, ownership of that string is really just making a round trip here. It would be nice if we could leave ownership of that string data with the rocket fuel variable in the main function and simply use it in the process fuel function. This is where the concept of borrowing becomes incredibly useful. Rust allows us to borrow or access and use data without actually taking ownership of it. We do that by using the borrow operator which is represented with an ampersand symbol to create a reference to the variable we want to borrow. Let's modify our function to borrow a reference to the string instead of passing it by value. To do that, we'll change the input parameter data type from string to ampersand string
>
> **[2:39](https://www.linkedin.com/learning/rust-essential-training/borrowing-references?u=76281980&t=159)** which indicates this as a reference to a string. Now we're borrowing the string rather than taking ownership of it. So we don't need to pass it back. We only need to return the length value we care about. Up in the main function, on line three we're no longer getting back at tuple so we can assign the single return to the variable length. And then finally, rather than passing the string by value when we call the process fuel function on line three, we need to pass a reference to it by using the borrow operator. When I run this program the output looks the same as before but what's going on under the hood is very different. Now, instead of the propellant variable taking ownership of the string data, propellant will be a reference that points to the rocket fuel string to borrow it. With that reference, we can access the string data stored on the heap while the rocket fuel variable maintains ownership of it. That means when the propellant variable eventually goes out of scope, the heat data does not get dropped because it's been owned by the rocket fuel variable all along. Borrowing is incredibly common in Rust programs and when working with data types that are stored on the heap, it's much more common to see them pass by reference than by value. That said, when working with references it's still important to keep in mind which variable actually owns the data.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (3)
> **Warnings:** keep in mind (1)
> **Speakers:** - [instructor] (1)

#### [Mutable references](https://www.linkedin.com/learning/rust-essential-training/mutable-references?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/mutable-references?u=76281980&t=0)** - [Instructor] If we want to change the value of a borrowed variable, we have to explicitly tell [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) that that's what we intend to do by marking it as mutable. Let's say we want our process fuel function to modify its borrowed propellant string by extending the message to say that the fuel is highly flammable. This will be modifying the original string declared up on line two. So we'll definitely need to make that mutable. Now, when I run this program, the compiler gives us an error when we try modifying the string. The red text gives us the reason for the error that the data our propellant reference refers to is not borrowed as mutable and the blue text above that, suggest changing it to a mutable reference. Thanks, Rust compiler. Similar to how we have to explicitly declare variables as being mutable, we also have to let Rust know that we intend for references we're borrowing to be mutable. And we do that by adding the mute keyword after the borrow operator. Let's modify the parameter on line seven to be a mutable reference and then change the function call on line three to pass in a mutable reference to rocket fuel. I'll run the program again with those changes. And now the process fuel function is able to change the borrowed input string that simply says RP-1 into the longer message that RP-1 is highly flammable
>
> **[1:32](https://www.linkedin.com/learning/rust-essential-training/mutable-references?u=76281980&t=92)** which is 25 characters long. When working with mutable references, there's one significant restriction that you'll need to keep in mind, which is that once you create a mutable reference to a variable, you cannot create any other references to it within that scope. This restriction can be a source of frustration for new programmers but it exists for a reason because it enables Rust to prevent a nasty problem known as a data race which can occur when multiple references can access and potentially modify the same data. Data races become a concern when you start writing programs with multiple threads that execute concurrently which goes beyond the scope of this course. But by placing this restriction on references, Rust is able to prevent the database problem at compile time which is another part of what makes Rust such a safe programming language. So to summarize the rules for references, Rust will allow you to create a single mutable reference to a variable within a particular scope. If you're only working with regular immutable references, then you can create as many of those as you want pointing to the same variable. The restriction comes in when you try to create references in addition to the one allowed mutable reference. Even if those additional references are immutable, it creates the potential for problems and the Rust compiler will not allow it.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (8)
> **Definitions:** refers to (1), known as (1)
> **CLI Commands:** make (1)
> **Analogies:** similar to (1)
> **Warnings:** keep in mind (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)

#### [Dangling references](https://www.linkedin.com/learning/rust-essential-training/dangling-references?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/dangling-references?u=76281980&t=0)** - [Instructor] We've seen how to pass borrowed references as input arguments to a function. Now, let's look at what can happen when you try to return a reference. In this example shown here, the produce fuel function creates a new string to represent the new fuel it's producing. And then it returns a reference to that string. Notice that the return type in the function definition includes the borrow operator. And we're also using the borrow operator on line eight to get a reference to the new fuel variable. Let's try to run this program and it fails to compile. The red error message says something about lifetimes which is a topic we'll cover later in this course. But if we look at the help message, a couple of lines below that it says this functions return type contains a borrowed value, but there is no value for it to be borrowed from. Our problem is that the produce fuel function is creating what's known as a dangling reference. The string it creates on line seven gets assigned to the new fuel variable as its owner. However, new fuel goes out of scope at the end of this function. So the string data will be dropped and freed from memory. That means, by the time the print macro on line three tries to use a reference to access the string, the string no longer exists. In other languages that use pointers like C++ using an old stale pointer that references a memory location that's no longer valid
>
> **[1:31](https://www.linkedin.com/learning/rust-essential-training/dangling-references?u=76281980&t=91)** because it's been freed for other uses is a common source of nasty errors. But in [rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md), that will never happen. The compiler guarantees that we'll never use a dangling reference because it checks to make sure data will not go out of scope before a reference to it does. The solution to the situation shown here is to return the new fuel string itself rather than just a reference to it. So, I'll delete the borrow operators. This will pass ownership of the string to the rocket fuel variable, so the data will still be available for the print statement to use. When I run this program, now it's successfully compiles and we get the message that rocket fuel is RP-1. If you accidentally create a dangling reference, it's not an issue because the rust compiler will catch it. But you do need to understand what's going on, so you'll be able to fix the problem.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (2)
> **Definitions:** is a  (2), known as (1)
> **CLI Commands:** make (1)
> **Cross-References:** later in (1)
> **Speakers:** - [instructor] (1)

#### [Slices](https://www.linkedin.com/learning/rust-essential-training/slices?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/slices?u=76281980&t=0)** - [Narrator] When borrowing data types that hold a sequence of elements like an array or a string, if we only want to reference a subset of those elements rather than the entire collection, we can create what's called a slice which references a contiguous sequence of elements within a collection without taking ownership of them. One of the most commonly used types of slices is the string slice whose data type is written as ampersand lowercase STR. We've actually been using that string slice data type throughout this entire course every time we write a string literal. The data for the string literal is hard-coded into the executable binary and the program uses a string slice to access it. To demonstrate a string slice, let's create a reference to the string online too with a message, greetings from earth that slices out just the last [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md), earth. We'll declare a new variable named last word, and then use the borrow operator to reference the message string. If we stopped here, this would create a reference to the entire string. To create a slice, we'll add square brackets at the end, to describe the range of characters we want to reference similar to how we index an array. The E for earth is the 15th character of the string. So that'll be our start index. And since earth is five letters long, let's calculate the end index as 15 plus five. Then after that, we'll simply print the value of that last word slice. Now, we'll run this program
>
> **[1:40](https://www.linkedin.com/learning/rust-essential-training/slices?u=76281980&t=100)** and we see that the full message string says greetings from earth, but the last word slice is only earth. In this example, the message variable is still the owner of the entire string on the heap with a pointer to the beginning of that string along with information about its length and capacity. The slice we created has a pointer to the letter E at the beginning of earth to reference it without taking ownership. And it has the length of the slice which in this case is five letters. Now, let's see what happens if we extend the length of that slice to something bigger. Let's make it 50 characters long. This will definitely extend past the end of our message. Since the string is dynamically allocated on the heap at runtime, the compiler doesn't necessarily know how long a string will end up being. So when I try to run this program, it successfully compiles because the compiler can't check against the length to realize that our slices index will go out of bounds. But when the program runs after printing the greetings from earth message, it panics and crashes when it tries to index the string online five. If we want the range for our slice to go from a specific index to the end of the collection, we can simply remove that last index value. When I run the program now, now the range for the slice runs to the end of the message. So it includes the exclamation point after earth. One subtle but very important detail to keep in mind
>
> **[3:16](https://www.linkedin.com/learning/rust-essential-training/slices?u=76281980&t=196)** when creating strings slices is that its length is a number of bytes, not characters. However, since characters in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) are encoded using UTF-8, individual characters can sometimes span multiple bytes. It's essential that the range indices for your slice occur at a valid boundary between characters. If you try to index in the middle of a multi byte UTF-8 character, the program will panic. That wasn't it a concern in this example message greetings from earth, because those are basic letters that each take up one byte. You'll need to be careful if you include special characters or emojis which often span multiple bytes. Now, in addition to slicing strings, we can also create slices that reference other types of collections, such as an array. An example of that is shown here on lines eight through 10 which initialize an array representing the eight planets in our solar system. Sorry, Pluto. You're no longer a full size planet. The program then creates a slice to the first four planets in the array, which are known as the inner planets. Although it's not required here, I've explicitly included the data type of this array slice so you can see how it's written as a borrowed reference to an array of i32 values. When I run this program, the print macro online 10 displays the slice containing numbers one through four representing mercury, Venus, earth and Mars.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (4), [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **Env Vars:** utf (2), str (1)
> **Definitions:** is a  (1), known as (1)
> **Analogies:** similar to (1), such as (1)
> **Warnings:** keep in mind (1), be careful (1)
> **CLI Commands:** make (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [narrator] (1)

#### [Slices as function parameters](https://www.linkedin.com/learning/rust-essential-training/slices-as-function-parameters?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/slices-as-function-parameters?u=76281980&t=0)** - [Instructor] Being able to reference only part of a collection is incredibly useful and you'll commonly see slices used as function inputs and outputs, especially on functions that work with strings. For example, the get_first_word function shown here on line seven takes a borrowed reference to an entire string as input and then returns a slice containing just the first [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) of that input string all without taking ownership of the string. It does that by converting the input string reference into a slice of bytes representing its contents and then iterates through that slice of bytes one at a time, checking for the byte sequence that represents a space character with the if expression on line 11. If it finds a space, that means we've reached the end of a word and it returns a slice of the input string ranging from its beginning up to the index where we found the first space. If the for-loop searches the entire string without finding any spaces, that means it was all one word so line 16 returns a slice containing the entire input string. Note that we're iterating over individual bytes in the for-loop rather than characters, and we do that because the index for the string slice is in terms of bytes. If the first word contains a UTF-8 character that occupies multiple bytes, then trying to index based on the number of characters we've searched instead of bytes would cause problems. When I run this program to get the first word from the message string on line two, the get_first_word function returns a string slice
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/slices-as-function-parameters?u=76281980&t=94)** with the word Greetings. The string slice works great here because it includes both a pointer to the beginning of the first word, along with its length, packaged together into a single data type. In a world without slices, we would have to deal with that pointer and length information as individual values which is not only cumbersome, but also more prone to errors. Now, in this example, we're passing the entire message string as the input to the get_first_word function, but what would happen if we gave it a string slice instead? Let's modify the reference on line three to turn it into a slice starting at the second word of the message, from, which begins at index 10, and then continue that slice to the end of the string. When I try to run the program now, it fails to compile. The compiler says it expected a reference to a string because that's the input type of the get_first_word function, but instead, the compiler found a string slice. When dealing with strings, a borrowed reference to a string is not equivalent to a slice from the string. They're different data types. Remember that a borrowed string reference will point to an actual string on the stack, which in turn points to and owns the string data that lives on the heap. And the string also stores the length and capacity of that heap data. A slice on the other hand only stores a pointer to the heap data, along with length information.
>
> **[3:09](https://www.linkedin.com/learning/rust-essential-training/slices-as-function-parameters?u=76281980&t=189)** The slice doesn't need to keep track of capacity because the slice will never own anything on the heap. Since a string contains all of the necessary information to function as a slice, that is, it has a pointer to heap data and length, [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) will allow us to use a string reference in places that ask for a string slice. This convenience is known as Deref coercion. We'll use the string reference like a slice whose length is the entire string. However, that coercion does not work in the opposite direction. We can not use a string slice in place of a string reference because the slice is lacking some of the information that the reference can access. To fix our example program, we'll need to change the function definition on line seven to use a string slice as the input parameter instead of a string reference. Now we can run this program, passing that function the string slice on line three, and it successfully runs and shows us that the first word in that slice is from. If we change that argument from a slice back to a string reference and run the program again, the program will still compile and run by coercing the string reference into a slice. As a rule of thumb, when you're writing functions to work with strings without taking ownership, you should use the string slice data type for the input and output parameters because it has the flexibility to also work
>
> **[4:42](https://www.linkedin.com/learning/rust-essential-training/slices-as-function-parameters?u=76281980&t=282)** with string references.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (9), [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **Code Identifiers:** get_first_word (4)
> **Env Vars:** utf (1)
> **Definitions:** known as (1)
> **Analogies:** for example (1)
> **Best Practices:** rule of thumb (1)
> **Warnings:** note that (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Trim spaces](https://www.linkedin.com/learning/rust-essential-training/challenge-trim-spaces?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/challenge-trim-spaces?u=76281980&t=0)** - [Instructor] All right folks it's time for our next challenge. To practice working with borrowed references and slices. Your goal is to write a function that removes any leading and trailing spaces from the beginning and end of a string. Your function should be named trim spaces, it should accept one input argument. That's either a string reference or a string slice and it should return a string slice with any leading and trailing spaces removed. Now, strings in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) do include a built-in method named trim. Which removes leading and trailing white space. Using that would make this challenge trivial. So for the sake of practice I recommend writing your solution without it. The trim method removes multiple types of white space including new lines and tabs. But for this challenge let's just worry about removing the space character. After you've written your trim space function you can use this example program to try it out. It includes seven test strings with different combinations of leading and trailing spaces and even has one string with an emoji in it. This is the hardest challenge so far and you'll likely need to refer to the Rust documentation to solve it. There are lots of different ways to tackle this problem. So take some time to create your own solution and then watch the next video to see how I approached it. Good luck.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (2)
> **CLI Commands:** make (1)
> **Cross-References:** next video (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)

#### [Solution: Trim spaces](https://www.linkedin.com/learning/rust-essential-training/solution-trim-spaces?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/solution-trim-spaces?u=76281980&t=0)** - My solution to the challenge begins with the trim space function at line 25. The functions input type is a string slice which enables it to accept both string references and slices. And the output type is also a slice. Within the function I use the for loop online 28 to search through the input string starting at the beginning to locate the first non-space character. I'm using the care's method on the string S to get an iterator over the characters in the string and then using the enumerate method to get the iteration count along with the character value. The if expression online 29 checks to see if the character is anything other than space and if so I saved the current index to the start variable which I'll use to create the final slice. I don't need to search any further after that so I break out of the loop. I can iterate through the string and index it in terms of characters here instead of fights because the space character is only a single bite. That means the index value for the first non-space character will be the same as its bite index. The second for loop at line 37 performs a similar process to find the location of the last non-space character in the string but it does so by searching the string in reverse from back to the front. To do that I applied the rev or reverse method on the iterator to reverse its direction working backwards
>
> **[1:36](https://www.linkedin.com/learning/rust-essential-training/solution-trim-spaces?u=76281980&t=96)** through the string when the if expression discovers the first non-space character it calculates the index of that last space by subtracting the current search index from the total length of the string and bytes. Finally, online 44 my trim spaces function uses those start and end indices to create and return a string slice. To prove that this works I'll run the program and I see the output message indicating it passed all seven of my test cases in the main function. If you enjoyed this challenge and want some additional practice working with strings and slices try enhancing your trim spaces function to remove other types of white space as well such as new lines and tabs to make it more similar to the string types built in trim method. Another bonus challenge idea is to write a function to return a slice containing the second [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) from a given string. If you choose to tackle either of those challenges I recommend writing a handful of test cases first so you can test it when you're done.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1)
> **CLI Commands:** find (1), make (1)
> **Analogies:** such as (1), similar to (1)
> **Definitions:** is a  (1)
> **Speakers:** - my (1)
> **Non-Speech:** (upbeat music) (1)


### 8. Modules

[↑ Back to Table of Contents](#table-of-contents)

#### [Rust Standard Library and prelude](https://www.linkedin.com/learning/rust-essential-training/rust-standard-library-and-prelude?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/rust-standard-library-and-prelude?u=76281980&t=0)** - [Instructor] Like most programming languages, [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) has a standard library to provide a basic set of capabilities that most programs need. It includes core data types, like the string type we've been using, common functions, shared macros and lots of other things. Admittedly, the Rust standard library isn't as expansive as the standard libraries in some other languages like [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) but it provides a minimal set of battle-tested code that you can trust and serves as a foundation for writing portable Rust software in the broader Rust ecosystem. The documentation for the standard library is included when installing Rust and also available online from [rustlang.org](https://rustlang.org). The standard library is organized into a collection of modules, which you can see listed by clicking this link on the main documentation page. Clicking on any one of these module names will take you to it's documentation page. So, for example, if we want to write a multi threaded program, we'll probably need to use the thread module. The format and amount of information in these documentation pages differs between modules but they usually provide an overview of the module along with example code showing how to use it. Notice that this short example starts with the line, use std::thread. To use modules from the standard library or other libraries which we'll cover later, you need to explicitly bring them into your program with the use declaration, which brings the path
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/rust-standard-library-and-prelude?u=76281980&t=94)** for that module into the scope of your program. These use declarations are usually placed near the top of a program. For example, that thread module is part of the standard library but it's not part of the Rust language itself. If we tried to use that thread modules spawned function in our program without bringing it into scope, Rust wouldn't know where to find it because it doesn't know what thread refers to. After we bring the thread module into scope with a use declaration, now, Rust knows where to find it, spawn is part of the thread module and thread is part of the standard library, which is abbreviated STD. The standard library is available to all the code you write by default so you can easily bring in modules you need into scope using the use statement. Now, you may be wondering why we haven't seen any of these use statements so far, in this course. After all, we've been using the string module, which comes from the standard library. Having to manually import every single module you needed every time you use it would be annoyingly verbose. The creators of Rust realized this so they created the prelude, which is a list of things that rust automatically imports into every program. Importing more than you need is not good programming practice so the prelude does not import the entire standard library. It only imports a handful of the most modules that almost every [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) program needs and it's intentionally kept as small as possible. The standard library documentation includes this page,
>
> **[3:09](https://www.linkedin.com/learning/rust-essential-training/rust-standard-library-and-prelude?u=76281980&t=189)** which lists out the preludes contents. If you need a module that's not included in the prelude, you'll need to manually import it into your program with a use statement.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (10), [Python](../../Skills/Software%20Development/Python%20(Programming%20Language).md) (1), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **CLI Commands:** find (2), python (1)
> **Definitions:** refers to (1), is a  (1)
> **Analogies:** for example (2)
> **URLs:** [rustlang.org](https://rustlang.org) (1)
> **Env Vars:** std (1)
> **Documentation:** the documentation (1)
> **Prerequisites:** you'll need (1)

#### [Standard input](https://www.linkedin.com/learning/rust-essential-training/standard-input?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/standard-input?u=76281980&t=0)** - [Instructor] If we want the user to be able to interact with our program and provide input, one of the simplest ways to do that is through these standard input stream. Which allows the user to type a message into the command line that our program can then read and use. Functions for working with standard input are included in the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) standard libraries IO module. The IO module is not included in the prelude, so to use it we'll need to manually import it at the top of our program with a use statement. Now, after the user enters a message into the command line, when our program goes to read it from the standard input stream, we'll need a place to store it. The data will come as a string, so let's create a new string named buffer. This new buffer string is currently empty, but it's mutable. So we'll be able to update it when we receive the input message. We don't know how long the user's message will be but that's okay because the string type is stored on the heap, so it can dynamically resize to fit whatever input we get. Next, let's print a message to let our user know we want them to type something. Then from the IO module we'll use this standard in function to create a new handle to access the standard input stream. Then use the read line function on that to get a line of input. And finally, we'll pass a mutable reference to our buffer as an input argument to the readline function. When this function reads a line of input,
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/standard-input?u=76281980&t=94)** it will update the buffer with that string. So to see that, let's print out the contents of the buffer, then I'll run this program. We can see the message to enter a message and then the program waits. The readline function will block execution and wait until there's a line of input available for it to read. So let's type in a message, good times, I'll press enter. And after that, we can see that the buffer was filled with good times.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **Tools:** command line (2)
> **Speakers:** - [instructor] (1)

#### [Parse strings](https://www.linkedin.com/learning/rust-essential-training/parse-strings?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/parse-strings?u=76281980&t=0)** - [Instructor] The data we get from standard input is a string, but if we need to interpret and use that input information as a different data type, we'll need to parse it. For example, let's say we want the user to enter a number. If we want to work with that input as a numeric value, we'll need to convert the input string into the corresponding integer value it represents. To do that, let's declare a new variable to hold that value. And then we'll parse the string buffer to get it. The first thing we'll do is apply the trim method to remove any leading or trailing white spaces from the string. And this is necessary because the string we get from standard input will include a new line character at the end, so we need to get rid of that before we try to parse it. Next, we'll use the parse method on that trimmed string. Now, parse is a general method that can parse strings into a lot of different data types, and it's not clear here how we want the parse method to interpret this string. So, we need to explicitly tell it that we want it to parse the string into an integer. One way to do that is to use what's often called the turbofish operator, consisting of double colons followed by ankle brackets containing the data type. Adding this after the parse method tells [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) to parse this string into an i32. Another option would be to explicitly specify the data type of the number variable we're assigning the result to.
>
> **[1:36](https://www.linkedin.com/learning/rust-essential-training/parse-strings?u=76281980&t=96)** The compiler will see that and know that the parse function should produce an i32. Now, the thing we actually get back from that parse function will not actually be an i32, but something called a result enum. Anytime a program is working with data from an external source, especially coming from a user, it creates the potential for problems. We're asking the user to enter a number here, but what if they misbehave and type something else? The parse method would not know how to interpret that, which would cause an error. The result enum we get back from the parse method will either contain the i32 value we want, or it could contain an error. We'll cover the result enum in detail later in this course when we talk about error handling, but for this example, we'll simply use the unwrap function to extract the i32 value from it. Finally, to prove that our number variable actually contains an integer, let's print its value incremented by one. This plus one operation would not be possible if the number was still a string. Now, if I run this program, I can enter a number, and it successfully parses that input into an integer, which I could use for other purposes. Let's try that again. But this time, instead of entering the digits for 13, I'll type it out as thirteen. The parse method is not able to interpret that,
>
> **[3:10](https://www.linkedin.com/learning/rust-essential-training/parse-strings?u=76281980&t=190)** so it returns an error, and the program panics and terminates. As you can see, if the parse method doesn't get a properly formatted input, it will cause an error. And we'll look at better ways to deal with those errors later in this course.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **Cross-References:** later in (2)
> **Definitions:** is a  (2)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Crates](https://www.linkedin.com/learning/rust-essential-training/crates?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/crates?u=76281980&t=0)** - In [rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md), the term crate is used to describe a collection of Rust source code files. And crates come in one of two possible flavors. A binary crate contains the code you can compile to produce an executable program. Although I haven't been referring to them as crates. All of the programs we write in this course are technically binary crates with a main.rs source file. The other type of crates are called libraries. The library itself isn't really a program but it's a collection of code that's intended to be used in other programs. Creating your own library crates goes beyond the scope of this course, but we will look at how to bring existing third-party libraries into your program. [Crates.io](https://Crates.io) is the official registry for crates from the Rust community. If your program needs something that's not included in the standard library, there's a reasonable chance you'll be able to find it on [crates.io](https://crates.io). For example, as of the time of this recording. The Rust standard library does not include a random number generator. If our program needs to generate random numbers, we can do so using this crate named Rand. The webpage for this rand crate includes a brief description of what it does along with links to the documentation. Notice this section near the top that says rand equals 0.8.0. That's the latest version of the rand crate. And in order to use it in our program, we'll need to add that line to our cargo.tuml file.
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/crates?u=76281980&t=95)** I'll click this button to copy that line of text to my clipboard. And switch over to my code editor, which is open to the cargo.tuml file associated with my project. And then I'll paste that line of text under the dependencies header. The dependency section lists any external crates our project depends on. When we build our program, cargo will automatically download the correct version of those crates along with any other crates that they depend on and compile those accordingly with our program. I like using cargo cause it makes using external libraries really easy. Now that we've added the rand crate to our cargo.tuml file. I'll switch over to the main source file and then import it into our program with a use statement. This brings the rand library into the scope of our program. Now, let's generate a random number. We'll reference that library. And then use the double colon path operator to access it's random function. This random function needs to be told what type of number degenerate. So we'll use the turbo fish operator to tell it to generate a 64 bit float. And then of course, after that let's print the number it generated. When I go to run this program. Notice that it's taking a bit longer to build than before because this time cargo has to retrieve and compile the rand crate and its dependencies.
>
> **[3:09](https://www.linkedin.com/learning/rust-essential-training/crates?u=76281980&t=189)** But after a couple seconds, it finishes building. It runs, and we do get this random value. If I run that program again, is able to execute a lot faster because we've already downloaded and compiled those external libraries and we get a different random value than before. Now, if we needed to use that random function a lot of times in our program, it could get annoying having to use the full path every time. If random was the only function we needed from the rand library, then we could modify the use statement on line one to specifically import just it. And then we don't need the full path. With these changes, the code runs the same as before. Now, while this can be convenient if we're using that random function a lot, it does leave some ambiguity as to where the random function is coming from. Let's say somewhere else within our source code we define our own function named random. Which also returns a floating-point value. And for simplicity of this example, let's just return one. If I try to build the program now, we get a whole bunch of compiler errors. Scrolling up, we can see that the first error it identifies is that the name random is defined multiple times. It's not clear which random function we intend to use on line four. That won't work here. So let's delete that second random function we just defined.
>
> **[4:44](https://www.linkedin.com/learning/rust-essential-training/crates?u=76281980&t=284)** Now, the rand crate includes a lot more than just this one random function. In fact, it even has its own prelude that we can import to bring in some of its most common elements. To do that, let's modify the use statement to import rand. Prelude, asterisk. Used in this context, the asterisk symbol means wild card. And it will bring in all paths matching this prefix, which is everything in the rand prelude. That enables us to use other components from the rand library. Such as the thread RnG function, which gives us access to a thread local random number generator. We can then use that random number generator to generate a random number within a specific range by using the gen range function on it. To configure the range of values to generate I'll type 1..11. This range will be inclusive of the low value and exclusive of the high value. So we can expect the gen range function to give us back a random integer somewhere between one through 10. We've the number variable from earlier. So let's copy and paste the previous print statement. Now I'll run this program. And we can see the second print statement shows number as a random integer, which this time was four. If I run it again, now we get 10.
>
> **[6:16](https://www.linkedin.com/learning/rust-essential-training/crates?u=76281980&t=376)** If you want to learn more about everything the rand crate can do, I encourage you to read its documentation. I also encourage you to explore the registry at [crates.io](https://crates.io), to learn about the other existing libraries you can leverage in your own programs.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (4)
> **CLI Commands:** cargo (6), find (1)
> **URLs:** [crates.io](https://crates.io) (3)
> **Exercise Files:** source code (2)
> **Analogies:** for example (1), such as (1)
> **File Paths:** main.rs (1)
> **Versions:** 0.8.0 (1)
> **Documentation:** the documentation (1)

#### [Challenge: Higher or lower](https://www.linkedin.com/learning/rust-essential-training/challenge-higher-or-lower?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/challenge-higher-or-lower?u=76281980&t=0)** (upbeat electronic music)
>
> **[0:05](https://www.linkedin.com/learning/rust-essential-training/challenge-higher-or-lower?u=76281980&t=5)** - [Instructor] It's time for another challenge. This time to practice working with external crates and user IO. Your goal for this challenge is to write a program to play the classic guessing game higher or lower. The program starts by generating a random number between one and 100, which it keeps hidden. The user then tries to guess that secret number by entering guesses through the command line. Every time the user submits a guess, the program will print a message to let them know if the guess was too high, too low, or correct. That process of submitting a guess and receiving feedback should repeat as many times as necessary until the user guesses correctly. I'm not providing you with a starting point for this challenge in the exercise files. So you'll need to create a new project for your solution. This challenge will bring together a lot of what we've covered so far in this course. So take some time to create your own solution then watch the next video to see how I approached it. Good luck.

> [!info]- Semantic Content
>
> **Cross-References:** next video (1)
> **Tools:** command line (1)
> **Exercise Files:** exercise files (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat electronic music) (1)

#### [Solution: Higher or lower](https://www.linkedin.com/learning/rust-essential-training/solution-higher-or-lower?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/solution-higher-or-lower?u=76281980&t=0)** - [Instructor] My solution for the higher or lower guessing game challenge relied on the rand crate to generate the random number. So the first thing I did after creating a new project was update Cargo.toml to include the rand crate as a dependency. Then, in the main source file, I imported the rand crate's prelude with a use statement. I also imported the standard libraries IO module because I'll be using that for the player to enter their guesses through standard input. At the beginning of the main function, at line five, I use the rand library to generate a random number between 1 and 100. Then, after lines seven and eight print messages prompting the player to guess the number, the program enters a loop. I chose to use the loop construct here rather than a for-loop because I don't know how many times the player will need to guess to get the number right. If they're a bad guesser, they could be at it for a long time. Within the loop, I initialize a new string named guests and then use it with the read_line function on line 11 to get the player's guess from standard input. After that, I trim and parse the guess string to get an integer representation of it and I'm parsing it into an unsigned 32-bit integer because that's the data type of the secret number I got from the random number generator. Notice that I've used the expect function
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/solution-higher-or-lower?u=76281980&t=94)** at the end of lines 11 and 12. That's similar to the unwrap function we used in a previous video to extract the integer value from a returned result enum. But by using the expect function, if either of the read_line or parse functions returns an error, the program will panic with the message I give it. Now, after parsing a player's input guess as a u32 value, my program uses an if, else if structure to compare their guess with the secret number. If the guess was greater than the secret number, it prints a message that their guess was too high and encourages them to guess a lower number. Similarly, if their guess was too low, line 17 prints a message suggesting the player guess a higher number next time. In either case, the loop will execute again allowing the player to enter another guess. If the player managed to successfully guess the secret number, then the else clause at line 18 will execute, printing a message that they guessed it correctly, and then using a break statement to exit out of the loop and then the program finishes. That's how my solution works. Now, to try my luck, I'll open a terminal to that project directory, and then I'll run the game. After it finishes building, I can enter my first guess. Let's try 50. That's too low so I'll try something higher. 75. That's too high. Pick something in the middle there. And I can keep on guessing until I get it right. Ah, finally, got it.
>
> **[3:10](https://www.linkedin.com/learning/rust-essential-training/solution-higher-or-lower?u=76281980&t=190)** The secret number was 54. Mathematically, you should be able to guess a random number between 1 and 100 with at most seven guesses if you always guess the middle of the possible remaining range it could be in. That said, I sometimes find wildly guessing random numbers to be more entertaining than logically narrowing in on an answer. If you want more programming practice, try enhancing your solution to this challenge to keep track of the number of guesses and include that in the print message so the player knows how many guesses they've taken. Also, in its current form, the player is guaranteed to win because they can keep guessing forever. Modify your game so that the player loses if they guess incorrectly five times. And after that, give them the option to play again, guessing for a new random number.

> [!info]- Semantic Content
>
> **CLI Commands:** cargo (1), find (1)
> **Code Identifiers:** read_line (2)
> **File Paths:** cargo.toml (1)
> **Cross-References:** previous video (1)
> **Tools:** terminal (1)
> **Analogies:** similar to (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 9. Input and Output

[↑ Back to Table of Contents](#table-of-contents)

#### [Command-line arguments](https://www.linkedin.com/learning/rust-essential-training/command-line-arguments?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/command-line-arguments?u=76281980&t=0)** - [Instructor] Command-line arguments allow us to pass information to our program when it's invoked as arguments that get passed to the main function. Command-line arguments are often used to provide the path to external files of program will need to use, or as configuration flags which tell the program to behave a certain way or operate in a specific mode. Your program will need to make sense of any arguments it gets passed to act accordingly. To read the values of command-line arguments in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md), we use the args function which is included in the standard libraries environment module. Args will return an iterator with any command line arguments that were passed to the program when it was called. The first argument is traditionally the path to the executable itself. However, that's not guaranteed in every environment so your program should not rely on that being the case. The environment module is not included in the prelude, so we'll need to import it at the top of our program. Next, to access the input arguments, we'll call the args function from within main. This returns an iterator so let's use the enumerate function to get the indices along with each of those values and then use a for loop to iterate through those arguments and then print each argument with its index.
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/command-line-arguments?u=76281980&t=95)** Now to run this program, I'll type cargo run just like before but then I can pass additional arguments to the program after that. Let's pass moon 1969 and a flag. I'll press Enter to run that. And we can see there are four arguments. Our program is getting those arguments as strings exactly as they were passed in when invoking the program. Hyphens are often used as a prefix to indicate command line arguments that represent a configuration setting often called flags. As far as Rust is concerned, there isn't anything special about the hyphen in front of a flag. It treats all of the arguments the same and it's your program's responsibility to parse and interpret those arguments strings to use whatever information they represent. If we want to get a specific argument from the argsIterator, one way to do that is to use the nth method which returns the nth item from an iterator. Let's say we just want the argument at index number two. We'll call the nth method on the argsIterator with the input argument two. And then use the unwrap function to extract the result. After that, of course, let's print its value. If I run this program with the same three command-line arguments as before, we see that our arg2 is 1969.
>
> **[3:09](https://www.linkedin.com/learning/rust-essential-training/command-line-arguments?u=76281980&t=189)** Keep in mind this is a string. So if we wanted to use that number as an integer, we would need to parse it accordingly. Now, what happens if the user forgets to parse an argument here. Let's say they call this program with only the first moon argument. As you might expect that produces a runtime error. When our program requires a certain number of arguments to function, it's a good idea to check and make sure it was actually parsed enough arguments before trying to access them. A simple way to do that is with an if expression at the beginning of the main function. For this example, let's say we need to have at least two input arguments that we'll check if the environment args length is less than or equal to two.
>
> **[3:58](https://www.linkedin.com/learning/rust-essential-training/command-line-arguments?u=76281980&t=238)** And if we get less than the two required arguments let's print a message to let the user know that won't work and then call return from the main function which will exit the program. I'll run the program again with just the one moon argument. And now it checks to see that we don't have enough arguments. So it prints the message and exits the program before trying to use a non-existent second argument. A common structure for handling input arguments in Rust is to collect them into a vector and then evaluate them with matching as shown in this example from the Rust by example documentation. We'll cover vectors and matching later in this course. But until then, the simple techniques we looked at in this video will work well enough for us to continue on.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (4)
> **CLI Commands:** make (2), cargo (1)
> **Code Identifiers:** argsiterator (2)
> **Tools:** command line (2)
> **Cross-References:** later in (1)
> **Definitions:** is a  (1)
> **Analogies:** just like (1)
> **Warnings:** keep in mind (1)

#### [Reading from files](https://www.linkedin.com/learning/rust-essential-training/reading-from-files?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/reading-from-files?u=76281980&t=0)** - [Instructor] There's a good chance your program will need input from more than just the user in the command line. You'll often need to read data from files. Fortunately, the fs module from the [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) Standard Library for manipulating the file system provides a handful of functions to make doing that simple. The fs module is not part of the default Rust prelude. So, to use it in our program, we'll need to explicitly import it. That gives us access to some simplified functions for manipulating files. For this demonstration, let's look at how we can use it to read a file. I've included this file named planet.text in the project folder for this example. It lists the names of all eight planets in our solar system on separate lines. To read that file into our program, we'll declare a new variable to hold its contents. And then from the fs module, we'll use the read to string function. That function takes a single input argument of the path to the file you want to read. Since planet.text is in the project directory, we can simply give it the string planets.text. There's a lot that can go wrong when working with files. For example, the file we want to read might not exist. So, the read to string function returns the result enum type which can be used to implement error handling. We'll cover air handling in detail later. So, for now, we'll simply use the unwrap function
>
> **[1:33](https://www.linkedin.com/learning/rust-essential-training/reading-from-files?u=76281980&t=93)** to get its value. Finally, to show we've actually read something into this program, let's use a print statement to display its contents. Now, I can run this program and we see it print all eight planets from the text file. The function reads the entire contents of the file all at once into a single string but that string contains multiple lines that we may want to process individually. To do that, we can use the lines method on the string which gives us an iterator that will yield the lines of the string one by one. Of course, a common way to use an iterator is with a for loop. And we'll use that to print each line individually. Now, when I run this program, the for loop prints each line from the file, one at a time. Now, while many files contain text data that we can work with as a string, you may need to read other file types that contain text data such as an image or video. In that case, you'll need to read and work with the data as a sequence of bytes, rather than a string of characters. Fortunately, the fs module provides another simple read function to do just that. I'll copy and paste lines four and five from earlier and then modify the read to string function
>
> **[3:06](https://www.linkedin.com/learning/rust-essential-training/reading-from-files?u=76281980&t=186)** to just be read. This read function will return a vector of U8 values, representing the individual bytes in the file. We'll cover the vector data type later but for now you can think of it like an array that can be dynamically resized. The standard string formatter is not able to display vectors so we'll need to modify the print statement to use the debug formatter. Now, when I run this program, if I remember to save before I run it, we can see the final output looks like an array of numbers. These are the individual bytes from that file interpreted as unsigned integers. The read and read to string functions are great because they're simple to use but they're actually built on top of several other functions. As the documentation page for the read function points out, it's provided as a convenience function for using the file open and read to end functions with fewer imports. If you want to learn more about those lower level functions, you can read their respective documentation pages as well. One other thing I want to mention is that in this example, I used a string literal to store the path to the planets.text file. That worked here to keep things simple but if you'll be writing programs to work with more complex paths and need to work on multiple operating systems, I encourage you to explore
>
> **[4:38](https://www.linkedin.com/learning/rust-essential-training/reading-from-files?u=76281980&t=278)** the standard libraries path module which provides cross platform support for manipulating paths.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (2)
> **Analogies:** for example (1), such as (1)
> **CLI Commands:** make (1)
> **Documentation:** the documentation (1)
> **Tools:** command line (1)
> **Best Practices:** remember to (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)

#### [Writing to files](https://www.linkedin.com/learning/rust-essential-training/writing-to-files?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/writing-to-files?u=76281980&t=0)** - [Instructor] After your program has generated some useful data, you may want to to write it to a file to use it again later. For example, the program shown here builds a string containing part of president Kennedy's famous speech about going to the moon. Those historic words are worth saving, so let's write them to a file. The fs module contains a simple function for writing to file, so we'll start by importing that. Then, in the main function, we'll call the write function from the fs module. This function takes two input arguments: the first argument is a path to the file we want to write. Let's save this as speech.text. And then the second argument is the contents you want to write to the file. For that, we'll pass in the speech string. And that's all there is to it. When I run this program, it creates a new file named speech.text in the project directory and when I opened that up, we can see that it contains those four lines of the moon speech. This write function from the fs module is great because it's simple to use. But there are two important things you need to keep in mind when using it: one is that if the file path to write already exists, it will completely overwrite and replace the contents of that existing file. The other thing to consider is that the write function writes what you give it as the entire contents of the file all at once. So if you need to write data to the file
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/writing-to-files?u=76281980&t=94)** in multiple pieces, it doesn't work well. Just as with the fs modules read functions, the documentation page for it's write function points out that it exists for convenience as a simpler way to call the file create method and write all method with fewer imports. If you want to learn more about using those lower level methods individually for more control, you can follow the links to their respective documentation pages. Now let's say rather than replacing the contents of an existing file, we want to append some new data to the end of it. For example, let's say we want to reinstate Pluto as a planet by appending it to the list in planets.text that we used in a previous video. To do that, we'll declare a mutable variable to serve as a reference to the file. Then from the fs module, we'll access the OpenOptions structure, and then use its new method. This creates a blank set of options that we can use to configure how the file will be open. Since we want to append data to the end of an existing file, we'll call the append method, and pass it in input argument of true. Then call the open method and pass in the path of the file we want to open; planets.text. Finally, since this returns the error handling result enum type, we'll need to use unwrap to retrieve its value. This gives us a file handle that will append data
>
> **[3:07](https://www.linkedin.com/learning/rust-essential-training/writing-to-files?u=76281980&t=187)** to the end of the file when we write to it. Now, in order to write to that file, we'll need to import the ability to write the files which we can get from the standard libraries io module. This imports something called a trait for writing data, and we'll cover what traits are in a lot more detail later in this course. The statement on line two will explicitly import just that Write trait, but there are couple of other traits that are commonly needed for io heavy applications, such as the Read trait. So the io module provides a prelude to import all of those together, which you'll commonly see used rather than individual imports. Now that we've imported the ability to write data, let's use the write function to a pinned Pluto to the end of planets.text. We'll type file.write and then Pluto. And we'll want Pluto to be on its own line, so I'll add a new line character at the beginning of that string with \n. We're passing a string literal here, but this write function doesn't care what the data we want to write represents. It just thinks of data as a series of bytes, and it expects the argument it's given to be an array of UA values. So we'll need to mark this string literal to be interpreted as a collection of bite values by adding the lowercase b prefix in front of it. Now I can run this program. And in addition to the previous code overwriting
>
> **[4:40](https://www.linkedin.com/learning/rust-essential-training/writing-to-files?u=76281980&t=280)** the existing speech.text file, the new code on lines 13 and 14 will append Pluto to the end of planets.text. Checking that file, sure enough, we see that Pluto has been reinstated as one of the nine planets.

> [!info]- Semantic Content
>
> **Analogies:** for example (2), such as (1)
> **Cross-References:** previous video (1), later in (1)
> **Documentation:** the documentation (1)
> **Definitions:** is a  (1)
> **Warnings:** keep in mind (1)
> **Prerequisites:** configure (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Check the roster](https://www.linkedin.com/learning/rust-essential-training/challenge-check-the-roster?u=76281980)

> [!transcript]- Transcript
>
> **[0:05](https://www.linkedin.com/learning/rust-essential-training/challenge-check-the-roster?u=76281980&t=5)** - [Narrator] I think it's about time for another challenge. To practice File IO and using command line arguments. Your goal is to write a program to check a text file containing a list of names that determine if a specific person is on the roster. Then display a message to indicate whether or not their name was found on the list. Your program should except two input command line arguments. The path to a text file containing the list of names. And the name you want to search for. Calling your program from the command line would look something like this. To check if the name Stone is contained within roster.txt. Or if you run it with Cargo, passing those two input arguments will look like this. To test your program I've included this file moonwalkers.txt which lists the 12 astronauts that have walked on the moon as of 2020. I look forward to this list getting longer in the future. Take some time to develop your solution. Then watch the next video to see how I approach this challenge. Good luck.

> [!info]- Semantic Content
>
> **Tools:** command line (3)
> **File Paths:** roster.txt (1), moonwalkers.txt (1)
> **CLI Commands:** cargo (1)
> **Cross-References:** next video (1)
> **Speakers:** - [narrator] (1)

#### [Solution: Check the roster](https://www.linkedin.com/learning/rust-essential-training/solution-check-the-roster?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/solution-check-the-roster?u=76281980&t=0)** - [Presenter] My solution to the check the roster challenge starts by importing two modules from the standard library at the top. The environment module to access the command line arguments and the file system or FS module to read the input text file. Down in the main function on line five, I checked to make sure that the user passed enough arguments when they called the program. If they did not, then I print a message to politely let them know that this program requires two arguments and then return out of the main function on line seven to exit the program. If they did provide two input arguments then lines nine and 10 get those values which should represent the file path and the name to search for. The four loop online 12 uses the read to string function to read the entire contents of the file and then uses the lines method to iterate over the lines individually. Within the loop, I check each line to see if it matches the name I'm searching for and if so, I print a message that they did walk on the moon and then return to exit the program. If after looping through the entire file, the program still hasn't found a match, the print statement on line 19 displays a message that that person did not walk on the moon yet that's all there is to it. Now to test this, I'll use cargo to build and run the program has any moonwalkers.text as the first argument.
>
> **[1:36](https://www.linkedin.com/learning/rust-essential-training/solution-check-the-roster?u=76281980&t=96)** And then let's check to see if Cernan is on the list. Sure enough we see that Gene Cernan did walk on the moon because he was the commander of Apollo 17. Now let's try again with a different name. Instead of Cernan, let's search for Stone. And sadly, I haven't walked on the moon yet but maybe that'll change someday. If you enjoyed this challenge and want some additional practice with file IO, try enhancing your solution to a pin the name you're searching for at the end of the text file if it was not found. You could also enhance your solution to display the position at which the name is found to indicate whether it was the first name, second name, third name and so on.

> [!info]- Semantic Content
>
> **CLI Commands:** make (1), cargo (1)
> **Tools:** command line (1)
> **Speakers:** - [presenter] (1)
> **Non-Speech:** (upbeat music) (1)


### 10. Structs

[↑ Back to Table of Contents](#table-of-contents)

#### [Defining structs](https://www.linkedin.com/learning/rust-essential-training/defining-structs?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/defining-structs?u=76281980&t=0)** - Tuples are useful when we need to concisely package a couple of related values together. But, the fact that their values are stored and accessed based on their relative order, means if there are a lot of elements and their order isn't obvious. It can be tedious keeping track of which item is first, second, third, and so on. When you need to access them. That's where a struct can be useful. A struct or structure is like a tuple, in that it allows you to package together related values of different data types. But unlike a tuple, you assign a name to each value to indicate what it means and you use that name to access it. That means you don't have to worry about the order in which those elements are stored. To define a new custom struct data type we'll use the keyword struct followed by the name of the struct. Let's define a struct to represent a space shuttle. It's common to capitalize the name for a custom struct data type as shown here. Next, inside the curly braces we'll define the elements of our shuttle struct called fields by giving each field a name and its associated data type. Let's give it a field for the name of the shuttle, which will be stored as a string. We'll give it a field for the crew size, which would make sense to represent as a U8. And finally, we'll give it some amount of propellant. Which will store as a 64 bit float. That definition tells [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) what goes into a shuttle struct
>
> **[1:36](https://www.linkedin.com/learning/rust-essential-training/defining-structs?u=76281980&t=96)** so we can create and use shuttles in our program. But that definition itself doesn't have any real data. For that we'll need to create a new instance of a shuttle struct by giving it actual concrete values for each of the fields. Within the main function, let's declare a new variable named vehicle. Then we'll instantiate a shuttle and give it values for each field. Let's make the name a string that says Endeavor. It's crew size will be seven. And for the propellant, we'll load it up with 835,958 gallons.
>
> **[2:26](https://www.linkedin.com/learning/rust-essential-training/defining-structs?u=76281980&t=146)** Accessing field data from the struct is similar to accessing tuples, but instead of using a number we use the field name. So, if we want to print the value of the name field, we would type vehicle.name. I'll run this program. And we see the output that this vehicle is named Endeavor. Now, if we want to modify the values in a struct we'll of course need to declare it as mutable. That mutability does not apply to the struct definition on line one that just defines a new data type. We'll need to declare our specific instance of the shuttle as mutable by inserting the mute keyword on line eight when we instantiate a vehicle. Now that it's mutable, we can assign a new value to the name field. Let's rename the shuttle from Endeavor to Atlantis. And instead of just printing the shuttle's name let's print the entire vehicle struct. Since this is a custom data type, the default formatter won't know how to display it. So we'll need to use debug formatting. Let's save and run that. And it gives us a compiler error. It says that the shuttle cannot be formatted using debug along with a help note that suggests adding hashtag derived debug, or manually implementing the debug formatting.
>
> **[4:01](https://www.linkedin.com/learning/rust-essential-training/defining-structs?u=76281980&t=241)** This gets into a concept called traits, which we'll cover later in this course. So for now, let's just follow the compiler's advice and add that line before the shuttle definition. I'll save and run the program again. And now we can see the value for each of the shuttle fields displayed in the output. Now that we've seen how to use a struct. Let's talk about where that data is stored in memory. Unless you explicitly put it on the heap, struct data will be stored on the stack. And that makes sense if our struct contains stack only data types like numbers. The compiler knows how much space is needed for each number and therefore how much space the entire struct will need on the stack. If the struct also contains heat based data types like a string, then the string pointer and associated information will live on the stack with the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of the struct while the contents of the string lives on the heap. In fact, under the hood the string data type itself is actually a type of struct. In the scenario shown here, the struct owns the string which in turn owns the data on the heap. So when the struct goes out of scope the strings heap data will also be dropped. Things get tricky when you want to store a reference data type within a struct such as a string slice. In this case, Rust requires us to annotate the lifetime of the struct to ensure the data it references will be valid for as long as the struct is alive.
>
> **[5:35](https://www.linkedin.com/learning/rust-essential-training/defining-structs?u=76281980&t=335)** And we'll cover how to do that later in this course.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (2), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **CLI Commands:** make (2)
> **Cross-References:** later in (2)
> **Analogies:** similar to (1), such as (1)
> **Definitions:** is a  (1)
> **Warnings:** note that (1)
> **Speakers:** - tuples (1)

#### [Struct update syntax](https://www.linkedin.com/learning/rust-essential-training/struct-update-syntax?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/struct-update-syntax?u=76281980&t=0)** - [Teacher] We only define a struct once, which is done here on line two at the top of the program. Once we've done that we can use that definition to instantiate as many separate instances of the struct as we need. Let's expand our fleet of spacecraft by creating a second shuttle named vehicle two, and we'll make its name Discovery.
>
> **[0:27](https://www.linkedin.com/learning/rust-essential-training/struct-update-syntax?u=76281980&t=27)** Now, instead of explicitly defining the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) of the fields let's say we want our second vehicle to be initialized using the same values as the first vehicle. For that we can use struct update syntax, which allows us to copy values from an existing instance. It's written as .. and then the name of the existing instance to copy values from. This tells [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) that any fields that are not explicitly set should have the same value as the first vehicle. To see that let's copy and paste the print statement to look at the first vehicle, and modify it to print the second vehicle, and we'll also delete this extra print statement on line 20. Now I'll save and run that program, and we can see two vehicles with different names but the other fields have the same values. Keep in mind these two structs are separate instances. If we make changes to the first vehicle after the second vehicle has been instantiated using those values those changes will not be reflected in the second vehicle. For example, instead of changing the vehicle's name on line 20 let's change its crew size from seven to six. When I run the program now we see that the first vehicle ends with a crew size of six, but the second vehicle
>
> **[2:01](https://www.linkedin.com/learning/rust-essential-training/struct-update-syntax?u=76281980&t=121)** still has a crew size of seven, because at the time it was initialized that was the first vehicles crew size. Now, instead of giving our second vehicle a unique name let's see what happens if we try to use all the fields from the first existing vehicle. I'll save and run that, and it gives us a compiler error about moving values. Since name is stored as a string and that string can only have one owner, when we instantiate vehicle two to use values from the first shuttle it takes ownership of that string. Therefore, when we try to print the first vehicle it no longer owns the string because it was moved. That problem doesn't affect the other two struct values because they're both numbers which are stored on the stack, and therefore copied by default when instantiating the second vehicle. One potential solution could be to use a slice here instead of a full string, but that introduces another complication with lifetimes, which we'll cover later. The benefit of storing that data as a string is that it will stay valid as long as the struct that owns it remains in scope. So, another solution to this situation is to clone the first vehicle to populate the value of the second vehicle. The shuttle data type doesn't natively have the ability or trait to clone data so we'll need to derive that at the struct definition as well. Now when I run this program the second shuttle
>
> **[3:36](https://www.linkedin.com/learning/rust-essential-training/struct-update-syntax?u=76281980&t=216)** will get its own separate string, stored on the heap, to hold its name, and everything works.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1), [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **CLI Commands:** make (2)
> **Analogies:** for example (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [teacher] (1)

#### [Struct methods](https://www.linkedin.com/learning/rust-essential-training/struct-methods?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/struct-methods?u=76281980&t=0)** - [Teacher] In addition to just storing data [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) also allows us to define subroutines called methods for our structs which are similar to functions that can manipulate and use the data stored within a struct. Like functions, methods contain code that runs when you call them, they can have input parameters, as well as an output return value, and methods and functions are even both declared in Rust using the same fn keyword. The key difference between them is that methods are defined within the context of a struct and their first input parameter is always a reference to the struct itself which gives us access to the data in the specific struct instance the method is being called on. To define methods within the context of the shuttle struct we'll put them within an implementation block, which is defined using the keyword impl followed by the name of the struct type. Now, within the implementation block let's define a method named get_name to get a shuttles name and return it as a string slice. The first parameter will be a reference named self and then the return type will be a slice. Within the method we can access the name field from the shuttle instance this method was called on with self.name and since we want to return a slice instead of the entire string we'll add a borrow operator to the front of that. Now, to use our new method, down in the main function we'll declare a new variable, named vehicle_name, to hold that slice,
>
> **[1:40](https://www.linkedin.com/learning/rust-essential-training/struct-methods?u=76281980&t=100)** and then assign it the return value from vehicle.get_name. The syntax calls the get_name method on the shuttle instance named vehicle. Let's print the result of that, save, and run the program, and we can see the vehicle is named Endeavor. If we called get_name on another shuttle instance with a different name we would get a different result. Now, in addition to retrieving data from a struct we can also define methods to modify the values of a struct. Let's define another method to add fuel to the shuttle. Since it will be modifying the value of the shuttle's propellant field we'll need to declare the self parameter as a mutable reference. We'll also pass in a second parameter for the number of gallons to add as a float. Then, within the function, we'll use the addition with assignment operator to add that many gallons to the propellant field. Down in the main method let's print this starting propellant value,
>
> **[3:03](https://www.linkedin.com/learning/rust-essential-training/struct-methods?u=76281980&t=183)** then call the add fuel method to load it with 1,000 more gallons, and then copy and paste that print statement to view the propellant levels again afterwards. I'll run the program, and we can see that the propellant level is initially zero, and then after adding fuel it's up to 1,000 gallons. Now, both of these examples are super simple and you might be wondering why we would ever create a method to add fuel rather than simply modifying the structs propellant field directly. By encapsulating that modification within a method we can add additional logic to make sure the propellant level never unintentionally gets set to an invalid value. We can make sure that the shuttle never gets filled with more propellant than it can actually hold. Of course, I've kept the example code here simple on purpose. The code in methods can be as long and complex as any other function.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (2)
> **Code Identifiers:** get_name (4), vehicle_name (1)
> **CLI Commands:** make (2)
> **Analogies:** similar to (1)
> **Speakers:** - [teacher] (1)

#### [Associated functions](https://www.linkedin.com/learning/rust-essential-training/associated-functions?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/associated-functions?u=76281980&t=0)** - [Instructor] In addition to using implementation blocks to define methods, we can also use them to define functions that are associated with a struct data type. They look similar to methods, but the key difference between a method and an associated function is that the function does not have a self input parameter. So you cannot use an associated function to reference the data from within a specific instance of a struct. Instead, associated functions can provide sub-routines that are related to the struct data type in general. You'll commonly see associated functions used as a constructor to build a new instance of a struct, perhaps with some default values. So let's define an associated function for our shuttle struct to build a new shuttle. We'll name the new function new and give it one input parameter for the name, which we'll pass in as a string slice. And the return value from this function will be a new instance of a shuttle. Within the function, we'll instantiate a new shuttle, then use the name input parameter to initialize a new string for its name, assign the crew size to a default value of seven and assign the propellant a default value of zero. Now down in the main function, instead of instantiating all those fields to create a new shuttle, I can simply call our new associated function.
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/associated-functions?u=76281980&t=95)** Since this function is associated with the shuttle data type as a whole and not a specific instance of a shuttle, we'll call it by referencing the shuttle type. Then using the double colon path operator, we'll access the new function and we'll pass it in input string literal that says endeavor. I'll run this code. And it works similar to the previous video, but now we've got a handy constructor function to use to create new shuttles. That makes instantiating a second shuttle as easy as copying line 26, changing the variable name to vehicle2 and then changing the input string to whatever we want this new shuttle to be named. Let's call it Discovery. Both of these shuttles will be initialized with the same default crew size and propellant values, but they'll each have their own unique name.

> [!info]- Semantic Content
>
> **Analogies:** similar to (2)
> **Cross-References:** previous video (1)
> **Speakers:** - [instructor] (1)

#### [Tuple structs](https://www.linkedin.com/learning/rust-essential-training/tuple-structs?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/tuple-structs?u=76281980&t=0)** - [Instructor] We've learned about tuples and we've learned about structs. Now, let's talk about tuple structs, which exist somewhere between those two data types. Tuple structs are defined to look similar to tuples in that they don't have names associated with their fields, just the data type of the fields. But, they have the advantage of being distinguishable as a unique data type, like structs. This can be convenient when you want to give a whole tuple a name to differentiate it from other tuples, but naming every field, like in a regular struct, would be overkill and verbose. An example of this would be a tuple that represents a color. Computers commonly represent colors as a sequence of three values representing the amount of red, green and blue that make up the overall color. It's standard for those values to be listed in that order, so it would be redundant to name each field. We can define a tuple struct to represent a color by starting with the struct keyword, the type name, which will be color, and then a tuple with the data type for each value. We'll use three U8s here. And I'll add a comment at the end of this line to make it clear for anyone reading this code later that this color represents a red, green, blue value. That defines a new tuple struct data type for colors, so down in the main function, let's declare a new variable named red, and assign it the color tuple 255, zero, zero,
>
> **[1:33](https://www.linkedin.com/learning/rust-essential-training/tuple-structs?u=76281980&t=93)** which represents a color that's all red with no green or blue components. Now, since these fields are not named like in a regular struct, we access them in the same way as any other tuple, using their relative index order. Let's print the value of the first element in our red tuple. And we'll do that with red.zero. If I run this program, we see that the first red value is 255. Now let's define another tuple struct. This one will represent a point in three-dimensional space. So it has three values representing X, Y, and Z coordinates. We'll make those all U8s as well. At the surface, color and point look the same because they both contain three U8 values. But, those values mean very different things. By defining them as structs, we're defining unique data types that we can use as variables, input parameters, return values, and so on. For example, let's define a function to get the Y value from a point. We'll name it get Y, and we'll take a point as input, return a U8 value, and we'll get that by accessing the corresponding Y value, which is at index one. Now, down in our main function, let's try calling this on our red tuple struct, and then printing the results.
>
> **[3:13](https://www.linkedin.com/learning/rust-essential-training/tuple-structs?u=76281980&t=193)** When I go to run this program, it fails to compile because the get Y function expects a point tuple struct, but we passed it a color. Again, they're different data types. So let's initialize a new point named coord ahead of that function call. Change the argument for get Y from red to coord. And then run the program again. Now it works because Russ can distinguish between the color and point tuple struct types.

> [!info]- Semantic Content
>
> **CLI Commands:** make (3)
> **Analogies:** similar to (1), for example (1)
> **UI Navigation:** go to (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Represent shapes](https://www.linkedin.com/learning/rust-essential-training/challenge-represent-shapes?u=76281980)

> [!transcript]- Transcript
>
> **[0:05](https://www.linkedin.com/learning/rust-essential-training/challenge-represent-shapes?u=76281980&t=5)** - [Narrator] It's time for a challenge to practice using structs. Your goal for this challenge is to define a struct named Rectangle to represent, well, a rectangle. It should store two fields for the width and height of the rectangle. Both stored as 64 bit floating point values. In addition to those fields, your struct also needs to implement a couple of methods and a function. The first method named, get area, should return a 64 bit float representing the rectangles area. Which can be calculated by multiplying its width by its height. The other method named, Scale, should take a 64 bit float value as input. And then scale both dimensions of the rectangle by that value individually multiplying the width and height by the scaler. Finally, your rectangle struct should have an associated function named, New, to create a new rectangle. It should accept two input arguments for width and height and then return a new rectangle with those dimensions. I've included this simple test routine in the exercise files, which creates a new rectangle. Checks it's area, scales it by 0.5, and then checks the area again after being scaled. You can use this as a reference to see how each of the methods and functions will be called. And when you're done creating your solution you can run the program to see if it passed the test. Good luck.

> [!info]- Semantic Content
>
> **Versions:** 0.5 (1)
> **Exercise Files:** exercise files (1)
> **Speakers:** - [narrator] (1)

#### [Solution: Represent shapes](https://www.linkedin.com/learning/rust-essential-training/solution-represent-shapes?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/solution-represent-shapes?u=76281980&t=0)** - [Instructor] My solution for the challenge to represent a shape starts by defining a new struct named Rectangle with two fields, width and height, both stored as 64-bit floating point values. It's pretty straightforward. The more interesting part of this solution is in the implementation block starting on line six which contains my methods and associated function. Since get_area on line seven is a method, it takes the reference to the struct itself. It then uses that self-reference to access the values from the width and height fields, and calculate the area of the rectangle, which it then returns as an f64. The next method on line 11 named scale will need to modify the width and height values, and therefore, takes a mutable reference to the struct as its first input argument, along with the scalar value to multiply them by. Lines 12 and 13 then use the arithmetic multiplication and assignment operator to individually multiply the width and height variables by the scalar, and assign them the respective results. Below that, on line 16 is the associated function named new. You can tell it's an associated function and not a method because it does not have a parameter named self, just two inputs for the width and height. It uses those two inputs to build a new Rectangle struct on line 17 which it then returns.
>
> **[1:33](https://www.linkedin.com/learning/rust-essential-training/solution-represent-shapes?u=76281980&t=93)** And that's all there is to my solution. The test code in the main function will create a new Rectangle with dimensions 1.2 and 3.4, which should have an area of 4.08. It then uses the scale function to shorten both dimensions in half, which reduces the area to a quarter of the original size which is 1.02. To prove my solution works, I'll run the program and we can see that all the tests pass. If you want some additional practice working with structs, you can take this challenge further by defining structs to represent other common shapes such as a circle or a triangle. Think of the fields that would be needed to represent each of those shapes and consider additional methods and associated functions that might be useful.

> [!info]- Semantic Content
>
> **Versions:** 1.2 (1), 3.4 (1), 4.08 (1), 1.02 (1)
> **Code Identifiers:** get_area (1)
> **Definitions:** is a  (1)
> **Analogies:** such as (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 11. Generic Types

[↑ Back to Table of Contents](#table-of-contents)

#### [Generic struct definitions](https://www.linkedin.com/learning/rust-essential-training/generic-struct-definitions?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/generic-struct-definitions?u=76281980&t=0)** - [Instructor] In my solution to the previous challenge, I defined a struct to represent a rectangle which stores its width and height as 64 bit float values. The code shown here is a simplified version of that solution. Now, what if instead of using floating point values, we want to represent this rectangle using a different data type? Let's try modifying the instantiation values on lines nine and 10 from floats to integers. When I try to run the program, we get a compiler error and this makes sense. [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) is a strictly typed language and we defined the rectangle struct using 64 bit floats but we tried to instantiate it with 32 bit integers. Those are different types so the compiler's going to complain. If from now on, we only plan to define rectangles using integer values, then the straightforward solution would be to change the struct definition. But what if we wanted the flexibility to define structs using either integers or floating point values? One solution in that case would be to define two different versions of a rectangle struct with different names, one that uses F64s and another for I32s. That will work but it makes our job a bit more tedious because we have to make sure we're using the right type of rectangle struct. Also, it doesn't scale well. What if we want to be able to instantiate rectangles using other data types, like U8s, U16s, U32s and F32s?
>
> **[1:39](https://www.linkedin.com/learning/rust-essential-training/generic-struct-definitions?u=76281980&t=99)** That becomes a lot of unique struct types to keep track of and maintain. The better solution here is to use generic types which serve as abstract stand-ins for concrete data types or other properties. They can be used with structs, functions, methods, and other elements in Rust to help eliminate duplicate code. Using generics, we can define a single rectangle struct which is flexible to store its values as any data type. The syntax for generics uses ankle brackets to enclose a variable name to define the generic type. You can name that variable anything you want, but it's conventional to use single capital letters starting with T. To use generic types when defining a struct, add angle brackets with the generic variable name as a suffix to the name of the struct. Then, within the struct definition, you can use that variable name anywhere you would specify a data type. So let's change width and height to both be stored as the generic type T. When I run this program now, it works. And we get the output message that the rectangle has a width of one and a height of three. The compiler recognizes that we're using integers to initialize the struct on lines nine and 10, so the generic T is replaced with I32, and it creates the struct accordingly. If we explicitly make those values a different type of integer, for example, U8s, and run it again,
>
> **[3:17](https://www.linkedin.com/learning/rust-essential-training/generic-struct-definitions?u=76281980&t=197)** it still works, and now the values are being stored as U8s. Now, let's see what happens if we try to initialize the rectangle with two different data types by changing the height from a U8 to a U16. When I go to run this program, it produces a compiler error that says it expected a U8 but found a U16 instead. The compiler sees the U8 value on line nine first so it substitutes the generic type T and the struct definition with U8. Therefore, it expects the height variable to match and be a U8 as well. If we want to use multiple generic types, we'll need to add another variable to the struct definition. Since we used T for the first type, let's make the second type named U, which is just the next letter alphabetically. And then we'll change the type of height from T to U. When I run the program now, everything works. If you need even more distinct generic data types, you can continue adding more variables separated by commas when defining the struct name and then use them as the types for struct fields. Now, if you're wondering if using generics will impact the performance of your code at runtime, there's good news. Generics are a zero-cost abstraction. One of the core principles of Rust is to provide abstractions
>
> **[4:49](https://www.linkedin.com/learning/rust-essential-training/generic-struct-definitions?u=76281980&t=289)** that make writing and maintaining code easier but do not create additional overhead that would slow down the program execution. In the case of generics, the compiler uses a process called monomorphization, in which it replaces the generic placeholders with the concrete data types that are needed. So if your code defines a rectangle struct using generics and then creates an instance of that struct with a U8 and a U16, the compiler will include and use a struct defined with those data types. If elsewhere in your code, you also instantiate a rectangle using two floating point values, the compiler will use a second copy of that struct definition with F64s. So in the end, everything you define using generic types, it's translated into concrete types at compile time.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (3)
> **CLI Commands:** make (4)
> **Env Vars:** u16 (3), i32 (1)
> **Definitions:** is a  (2)
> **UI Navigation:** go to (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Generic method definitions](https://www.linkedin.com/learning/rust-essential-training/generic-method-definitions?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/generic-method-definitions?u=76281980&t=0)** - [Instructor] In addition to using generics to represent the data types of fields within a struct, we can also use generics when implementing methods for a struct. When defining the implementation block for our rectangle struct, which has two generic variables T and U, we'll need to include those two generic variables after the implement keyword. And we'll also need to include them after the name rectangle as well. Including T and U after the implement keyword hell's the [rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) compiler that will be implementing methods and functions for a rectangle with two generic types. And we'll see why that matters shortly. Next, let's define a method to get the rectangles width. The return type for that method will be whatever data type T is and we will return a reference to the width value. We have to return a reference here rather than the width variable itself. Because at this point, we don't know what data type T will be replaced with. If T ends up being a numeric data type that lives on the stack, then returning the width field directly, would simply return a copy of its value. But, if the rectangle gets initialized with T being a heat based data type, then returning the variable could transfer ownership of it. We don't know what we're dealing with yet, so we use a reference which can be safely returned in either situation. Down in the main function, let's add a print statement to get and display the rectangles width.
>
> **[1:40](https://www.linkedin.com/learning/rust-essential-training/generic-method-definitions?u=76281980&t=100)** I'll run this code, and we can see that the width is one. In addition to implementing methods for this generic rectangle, we can define methods that only apply to a specific type of rectangle. To do that, we'll create another implementation block. But this time, we do not put the generic variables after the implement keyword. Then, after the name rectangle, we'll specify the two concrete types we want to use. Let's make those both u8s. By not including generic variables after the implement keyword, we're telling the compiler that this implementation block is for a specific concrete type of rectangle. In this case, methods defined in this block will only be available for rectangles with u8, for both the width and the height. Within this block, let's define a method to get the rectangles perimeter which will return as a u8, and we can calculate its perimeter as two times the width plus two times the height. Finally, down in the main function, we'll add another print statement to get Inprint perimeter.
>
> **[3:09](https://www.linkedin.com/learning/rust-essential-training/generic-method-definitions?u=76281980&t=189)** Now, let's try building this program which currently instantiates a rectangle with a u8 and a u16. As you might expect, we get an error. It says that the get perimeter method was not found for a rectangle with a u8 and a u16. Now, if we change the rectangle on line 20 to be instantiated with both u8s and then run the program again, now the perimeter method is available to the rectangle and we see that the perimeter is eight.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **CLI Commands:** make (1)
> **Speakers:** - [instructor] (1)

#### [Generic function definitions](https://www.linkedin.com/learning/rust-essential-training/generic-function-definitions?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/generic-function-definitions?u=76281980&t=0)** - [Presenter] We've seen generic data types used to define methods. So it shouldn't be a big surprise to learn that generics can also be used when defining functions. To demonstrate that let's implement a function that returns the biggest of two given input values. This function will have one generic type named T and then two input parameters named a and b which are both of that same type T. And then the return type will also be T. This syntax is similar to what we saw earlier when implementing methods first track using generics. Within this function, we'll use an if else expression to return a or b depending on which one is greater. If a is greater than b return a else return b. Then down in the main function, we'll create a print statement. And we'll call our get biggest function to compare two values. For simplicity, let's compare one and two. Now, if I try to run this program, we get a compiler error. It says that the binary operation greater than cannot be applied to type T. Below that, the help message suggests restricting the tight parameter T by adding code that references the standard library, compare module partialOrd.
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/generic-function-definitions?u=76281980&t=94)** PartialOrd describes a data types ability to compare two values and determine if one is greater than the other which enables them to be sorted into order. The problem here is that we're using a generic data type which could be anything. And the type it ends up being may not have the ability to be compared. For example, consider the rectangle struct we used in previous videos. If we wanted to compare these two rectangles to determine if the left rectangle is greater than the right one, what do we compare? Which one has the largest area, biggest perimeter, which one is wider, which one has the greatest height? To use the greater than operator to compare two rectangles, our rectangles struct would need to define how it should be compared with other rectangles. That gets into the topic of Traits and [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) which we'll cover in the next chapter. For now to resolve the problem in our code, let's follow the advice of the compilers help message. After defining the generic type T we'll add a colon and then PartialOrd. This sets bounds or limits on the possible data types T can be. Now, this function will only accept data types such as numeric values that can be compared because they implement the PartialOrd trait. As a note, this PartialOrd trait is included in the rust prelude which is why we did need to describe it's full path as shown in the help message. Now I'll run the program again and this time it successfully compiles
>
> **[3:09](https://www.linkedin.com/learning/rust-essential-training/generic-function-definitions?u=76281980&t=189)** and we get an output message that two is the biggest number. We can change those two integer arguments to be floating point values, run it again and it still works, thanks to generics.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (2)
> **Analogies:** for example (1), such as (1)
> **Code Identifiers:** partialord (1)
> **Cross-References:** in the next (1)
> **Speakers:** - [presenter] (1)

#### [Box data type](https://www.linkedin.com/learning/rust-essential-training/box-data-type?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/box-data-type?u=76281980&t=0)** - [Instructor] The [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) Standard Library includes several data types that use generics as part of their type definition. And the first example of this we'll look at is the Box Data Type. Box allows you to store data of some generic type T on the heap. Even if T is a data type that would normally be stored on the stack. The box consists of a pointer on the stack which points to a chunk of memory on the heap. That's been allocated large enough to hold whatever generic type T is. Boxes are considered a Smart Pointer, because they provide some additional functionality beyond what a regular reference can do. Beyond just simply pointing to a memory location. For example, unlike a borrowed reference, a box has ownership of the data it points to. And when the box goes out of scope it will automatically drop and deallocate the memory it was using on the heap. Rust has several other types of smart pointers with even more features. But box is the most straightforward. To demonstrate, let's use a box to store an instance of this struct representing a space shuttle. As a struct, the shuttle would primarily live on the stack with the exception of the name string which gets stored on the heap. The example shown here, instantiates a new shuttle variable named vehicle on lines 10 through 14. Then the print statement online 15 uses the size of val function from the standard libraries memory module, which returns the size of the pointed two value in terms of bytes.
>
> **[1:32](https://www.linkedin.com/learning/rust-essential-training/box-data-type?u=76281980&t=92)** So we can see how much space the vehicle struct is occupying on the stack. When I run this program, the output shows that the three fields that make up a shuttle struct. The name, crew size, and propellant, occupy a total of 40 bytes on the stack. Now, let's move that struct to store it on the heap. Instead, by putting it in a box. We'll declare a new variable named boxed_vehicle. And its data type will be a box followed by the shuttle type name in angle brackets. This tells Rust that the thing this box is pointing to is a shuttle. That way the compiler knows how to interpret the data on the other end of the pointer and how much space it will occupy on the heap. Next we'll use the boxes new function to create a new box and then we'll pass it the existing vehicle instance of the shuttle as input. When we use the new box function, our program will allocate the necessary amount of memory on the heap to hold a shuttle, and then place the existing instance into it. Note that this is not a copy operation. So the vehicle variable loses ownership of the struct and will no longer be valid. Instead, the box to vehicle variable becomes the new owner of the struct through the box pointer, which lives on the stack. To view the effects of that, I'll copy and paste the statement after boxing the vehicle. Then modify it to show us the size
>
> **[3:08](https://www.linkedin.com/learning/rust-essential-training/box-data-type?u=76281980&t=188)** of the box to vehicle on the stack. Then I'll copy and paste that message again, and I'll modify it to show us the size of the data structure stored on the heap. Now the size of val function we're using here gives us the size and bytes of whatever the given reference points to. Passing in a reference to the boxed vehicle variable will give us the size of the boxes pointer, which lives on the stack. But what if we want to follow that pointer to the data on the heap that it references and get the size of that. For that, we'll need to use the dereference operator, which is represented using the asterisk or star symbol. When applied to a pointer, the dereference operator gives us the location or thing that the pointer points to. If you have a background programming in C or C++, This should be familiar territory. The dereference the box vehicle variable on line 19. We'll insert the star operator immediately in front of the variable name. Now the ampersand operator will give us a reference to the data on the heap, rather than the pointer on the stack. When I run this program. We now see that the box vehicle only takes eight bytes on the stack for the pointer, and then 40 bytes on the heap for the struct data. If we want to move that box data back from the heap to the stack, we can do so by dereferencing it.
>
> **[4:45](https://www.linkedin.com/learning/rust-essential-training/box-data-type?u=76281980&t=285)** Let's declare another variable named unboxed_vehicle. Its data type will be a regular shuttle struct. And then we'll use the dereference operator to assign the struct that the boxed vehicle points to. This will place the struct back on the stack and pass ownership to the unboxed vehicle variable. Let's copy and paste the print statement for the box size on the stack and then modify it to show the unboxed size. I'll run that program. And now we can see that in the end, there were 40 bytes of unboxed vehicle living on this stack. Now that we've seen how to use the box data type, you might be wondering, what would you actually use it for. One use case is to store a data type who size cannot be known at compile time. However, you need to use the value in a context that requires a known size. An example of this could be a recursive data type. Such as a struct, which includes another struct of the same type as one of its fields. You may not know how many recursive layers deep the nested struct will go compile time. And therefore do not know the total size of the overall structure. Another reason you might use a box is to transfer ownership of data that would normally live on the stack rather than copying it. This can be useful in working with large [Data Structures](../../Skills/Software%20Development/Data%20Structures.md) because copying large amounts of data around on the stack can take a long time and you
>
> **[6:18](https://www.linkedin.com/learning/rust-essential-training/box-data-type?u=76281980&t=378)** can potentially improve performance by moving it to the heap where ownership can be more easily transferred.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (3)
> **Code Identifiers:** boxed_vehicle (1), unboxed_vehicle (1)
> **Definitions:** is a  (2)
> **Analogies:** for example (1), such as (1)
> **CLI Commands:** make (1)
> **Warnings:** note that (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Sum boxes](https://www.linkedin.com/learning/rust-essential-training/challenge-sum-boxes?u=76281980)

> [!transcript]- Transcript
>
> **[0:05](https://www.linkedin.com/learning/rust-essential-training/challenge-sum-boxes?u=76281980&t=5)** - [Narrator] It's time for yet another challenge. This time to practice writing functions using generic types, boxes and the dereference operator. Your goal is to write a function that adds together two numbers stored within boxes. Your function should be named, sum_boxes. It should accept two input arguments. Which are both boxes containing the same generic data type, T. Which will be some type of integer or float. And your sum_boxes function should add together the numeric values contained within those two input boxes. And then return a new box containing the resulting sum. You can see two examples of how this function will be called by looking at the test code provided in the exercise files. Which initializes several boxes containing numbers. Passes them to the sum_boxes function. And then checks the results to make sure they're as expected. Even though adding two numbers together is a simple task, the requirement to use generic box types, complicates this challenge. Take some time to come up with an answer. And then watch the next video to see how I approach the problem. Good luck.

> [!info]- Semantic Content
>
> **Code Identifiers:** sum_boxes (3)
> **CLI Commands:** make (1)
> **Cross-References:** next video (1)
> **Exercise Files:** exercise files (1)
> **Definitions:** is a  (1)
> **Speakers:** - [narrator] (1)

#### [Solution: Sum boxes](https://www.linkedin.com/learning/rust-essential-training/solution-sum-boxes?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/solution-sum-boxes?u=76281980&t=0)** - [Instructor] The my solution to the sum boxes challenge, I started by building a function definition based on the requirements of the challenge. Those requirements said that the function should be named sum boxes, that it would be using a single generic type T, so I'll need to define that after the function name in ankle brackets. And then that the function should accept two input parameters. I'll simply name the first parameter A, and it will be the type box T. And the second parameter will be named B. And it's also a box T. Finally, the return value from this function should also be a box T. Now, I don't want to add the two input boxes themselves together, I want to add the values stored within those boxes. To access those values, I'll need to use the dereference operator on A and B to follow both box pointers to the values they're storing underneath. This expression will add those two stored values together which gives me a numeric result. But this function is supposed to return another box. So I'll use the result from that expression as the input argument to create a new box which will be what gets returned. That seems like it should do it. So I'll try running the program. And, oh oh, I get a compiler error. This error is similar to another error
>
> **[1:33](https://www.linkedin.com/learning/rust-essential-training/solution-sum-boxes?u=76281980&t=93)** we saw in a previous video working with generics. Since we'll be covering traits in the next chapter, I won't go into detail about this error here. For now, I'll simply follow the compiler's help message which suggests adding these additional details to the generic type definition. I'll copy that from the terminal, and then paste that part into the function definition, save and try running the program again. And now it works and passes all the tests. The function accepts two boxes as inputs, extracts their values to add them together, and then packages the result into a new box to return. If you enjoyed this challenge, try modifying your function to perform other operations with the boxed data. For example, try comparing two values to see if they're equal or if one is greater than the other. As you try different operations, you'll sometimes need to modify the function definition as well.

> [!info]- Semantic Content
>
> **Cross-References:** previous video (1), in the next (1)
> **Analogies:** similar to (1), for example (1)
> **Tools:** terminal (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 12. Traits

[↑ Back to Table of Contents](#table-of-contents)

#### [Implement traits](https://www.linkedin.com/learning/rust-essential-training/implement-traits?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/implement-traits?u=76281980&t=0)** - [Instructor] [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) provides an abstract way to define the capabilities or functionality of specific data types using traits, which are collections of methods representing a set of behaviors necessary to accomplish some task. When a data type implements a trait, that means it implements those specific methods so they'll be available to use with it. We've already encountered traits in regards to generics which impose bounds to specify that a generic type can be any data type as long as it implements specific traits, and therefore has the necessary methods to use it. If you have experience in other programming languages like C++ or [Java](../../Skills/Software%20Development/Java.md), you'll recognize traits as being very similar to a feature in those languages called interfaces, although there are some differences. In addition to a handful of common traits that come standard with Rust, you can also define your own custom traits to specify certain capabilities. To demonstrate that, let's implement a new trait for the two struct types shown here on lines one and six for a satellite or a space station. Down in the main function, this program instantiates a Satellite to represent the Hubble Space Telescope and a SpaceStation to represent the ISS. Then, it attempts to print those structs. However, as we've seen in earlier videos, the print macro does not have the ability to format and display a struct. So let's implement a trait to get a nicely formatted description of the struct.
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/implement-traits?u=76281980&t=94)** Our two structs hold different data and represent different things so their descriptions should be unique to reflect that. To define a new trait, we'll use the keyword trait followed by the name of the trait. Let's call this trait Description. Within that code block, we'll list the method signatures for all the methods that a type implementing the description trait will need to have. You can define multiple methods for a trait, but for this example, we'll keep it simple with a single method named describe. And that describe method will return a string describing the data. You can think of this trait as a contract that says any data type that implements the description trait will have a method named describe that returns a string. Now that we've defined the trait, we can implement it for our Satellite data type using an implementation block. We'll say implement Description for Satellite. Next, within that implementation block, we'll define the Satellite's describe method, and then within that method, we'll use the format macro to build a string that says the satellite's name and its velocity.
>
> **[2:56](https://www.linkedin.com/learning/rust-essential-training/implement-traits?u=76281980&t=176)** Now, to implement the description trait for the SpaceStation struct, I'll copy and paste that block of code, change Satellite to SpaceStation, and then change the formatted string to reflect a SpaceStation. We'll say that this station is flying however many miles high with some number of crew members on board.
>
> **[3:26](https://www.linkedin.com/learning/rust-essential-training/implement-traits?u=76281980&t=206)** With the description traits implemented, now we have the describe method available to use with both our struct types. So I'll modify the code on lines 38 and 39 to call describe and pass the returned string to the print macro. Now I'll run this program and we see that the Hubble Telescope is flying at 4.72 miles per second and the International Space Station is flying 754 miles high with six crew members aboard. This example demonstrated how to define and implement traits, but you might be wondering why we couldn't have just implemented describe methods for our two structs. Defining the description trait seemed like an extra unnecessary step here. That's true in this simple scenario. We could've accomplished the same thing without creating a new trait, but as we'll explore later, the value of using traits to abstractly define the behaviors of data types is that they allow us to do things like set bounds on the data types that can be used when working with generics.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (2), [Java](../../Skills/Software%20Development/Java.md) (1)
> **Env Vars:** iss (1)
> **Versions:** 4.72 (1)
> **Analogies:** similar to (1)
> **Speakers:** - [instructor] (1)

#### [Default trait implementation](https://www.linkedin.com/learning/rust-essential-training/default-trait-implementation?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/default-trait-implementation?u=76281980&t=0)** - [Instructor] In certain situations, it may be useful to have a default implementation for one or more of the methods in a trait. That could be especially useful if you have a trait with a large number of methods and you don't want to have to implement every single one of them for every single data type with that trait. You can provide a default implementation as part of the trait definition. We'll do that here for our describe method on line 13 by replacing the semicolon at the end of the method signature with curly braces. Then within that code block, we'll create a new string, and we'll give it a generic description that this is an object flying through space. Now, both of our structs are currently implementing their own unique versions of the describe method, which will override or replace the default version we just defined. So they're individually implemented versions of describe or what will actually get used. But now that we have a default describe method, we don't have to individually implement it for each struct. So let's delete the describe method for the satellite. That leaves us with an empty implementation block. We're still saying that satellite implements the description trait, but now it will use the default describe method. When I run this program, we now see that Hubble uses the default description that it's an object flying through space, whereas the ISS still displays its customized description.

> [!info]- Semantic Content
>
> **Env Vars:** iss (1)
> **Definitions:** is an  (1)
> **Speakers:** - [instructor] (1)

#### [Derive traits](https://www.linkedin.com/learning/rust-essential-training/derive-traits?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/derive-traits?u=76281980&t=0)** - [Instructor] When you define a new custom data type with a struct, by default, the new struck does not implement any traits. It's your job as the programmer to explicitly give it the traits it needs. Consider the example shown here which instantiates two satellites to represent the Hubble space telescope and a GPS satellite and then compares them on line 15 to determine if Hubble and GPS are equal. If I try to run this program, we get a compiler error. It says that the equality operator cannot be applied to the satellite type. And it has a note suggesting that an implementation of the partial equality trait might be missing. We've encountered similar errors earlier in this course. Our custom satellite struct doesn't automatically implement the partial equality trait which provides the ability to compare satellites to each other to see if they're equal. We could implement this trait for our satellite struct. Like we would any other trait by defining the required methods for it. Or, we can take another easier route and simply derive that functionality. The [rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) compiler is able to provide a basic implementation for a handful of common traits via the derived attribute. When you derive traits, the compiler will generate default code for the required methods. If you need something more complex or specialized you'll need to implement the methods yourself. The list of derivable traits
>
> **[1:33](https://www.linkedin.com/learning/rust-essential-training/derive-traits?u=76281980&t=93)** includes the comparison traits for equality and order clone, copy hash default to create an empty instance of a data type and debug which we've used in several previous examples to provide a formatted debug string to view the contents of a struct. To derive traits for our satellite struct on the line immediately before the struct definition, we'll type a pound symbol square brackets derive parentheses and then the name of the trait, PartialEquality. The default implementation of this trait when derived for a struct, will compare two instances of the struct and determine them to be equal only if all of the fields are equal. When I run this program, the print macro displays the result of comparing Hubble and GPS for equality, which is false. And that makes sense because they're holding different data. Now, let's try a different way to compare two satellites. We'll copy the print macro on line 16, and then replace the equality comparison with the greater than operator. The ability to compare two values in this way comes from a different trait. So we'll need to derive that as well. You can derive multiple traits by listing them out, separated by commas. The second trait we'll need for the greater than comparison is PartialOrd.
>
> **[3:08](https://www.linkedin.com/learning/rust-essential-training/derive-traits?u=76281980&t=188)** When I run the program now, we see that it assesses Hubble to be greater than GPS. But that raises the question, what's it comparing? Their names? Velocities both? When derived on structs, PartialOrd will compare the values in each field in order according to the struct definition, until it determines one to be greater than the other. So, this program starts by comparing the names of the two satellites and it determines that the characters in the Hubble string have a greater value than GPS and therefore determines that Hubble is greater. It never even considered their velocities. Although that might make more sense to compare. If you want to compare satellites in some way, other than this derive fashion, keep in mind that you can always implement your own version of the traits.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **Env Vars:** gps (5)
> **CLI Commands:** make (1)
> **Cross-References:** earlier in (1)
> **Warnings:** keep in mind (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)

#### [Trait bounds](https://www.linkedin.com/learning/rust-essential-training/trait-bounds?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/trait-bounds?u=76281980&t=0)** - [Instructor] Although we've encountered them briefly in several earlier examples, I want to take a moment to more formally address the concept of trait bounds. When working with generics, you'll often need to use traits to serve as bounds to stipulate the functionality a type implements. Bounding restricts a generic to only data types that conform to those bounds so you can write functions that accept many different data types while also guaranteeing that the types it accepts will have the necessary behaviors for your function to use it. Consider the print_type function shown here on line three, which accepts an input item of some generic type T and then prints a message with its data type by using the any module's type_name function, which returns the name of a given type as a string slice. Since we're passing the input item as a parameter to the print line macro on line four, for this function to work, that given item has to be able to be displayed as output, which means it has to implement the Display trait. The compiler can recognize that need and will prevent the program from compiling until we explicitly set a bound to restrict the generic type T to data types that implement Display. The Display trait is part of the [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) Standard Library's format module, so to reference it, I'll need to import that module, and then, after defining the generic type T in the function definition, we'll add a colon, and then the name of the trait it's required to have. fmt::Display.
>
> **[1:36](https://www.linkedin.com/learning/rust-essential-training/trait-bounds?u=76281980&t=96)** In this program's main function, we call the print type function on the value 13, expressed using three different data types. An integer, a float, and a string slice. All three of those types implement the Display trait and can therefore be used with the print_type method. When I run this program, we see three output messages indicating those three types passed as inputs. Now, let's try passing the print_type function an input type that does not implement the Display trait. Let's try passing an array containing the value 13. When I try to run this program, the compiler produces an error. It detects that the array does not meet the bound requirements so it gives us an error message along with some helpful suggestions. Although the array type does not implement the Display trait, which is intended to provide user-facing output, it does implement the related Debug trait which is intended to provide programmer-facing output in a debug context. So, let's modify our bounds to require the Debug trait instead. And then modify the print_ statement to use debug formatting to display the item. Now, when I run the program the print_type function is able to accept all of those types as input arguments and we get four output messages describing each type.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **Code Identifiers:** print_type (4), type_name (1)
> **Prerequisites:** required to (1)
> **Speakers:** - [instructor] (1)

#### [Multiple trait bounds](https://www.linkedin.com/learning/rust-essential-training/multiple-trait-bounds-14414549?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/multiple-trait-bounds-14414549?u=76281980&t=0)** - [Instructor] There may be times when you need to impose multiple trait bounds on a generic type. For example, consider the compare and print function shown here, which accepts two input parameters a and b, which could potentially be different data types. It then compares a and b and prints a message to indicate whether or not they're equal. Although this is a simple task, there are several traits that a and b need to implement for it to work. First of all, since the print statements display the values of a and b, they will both need to implement the display trait. So let's import the format module at the top of the program. Then add bounds for the generic type T to implement display.
>
> **[0:52](https://www.linkedin.com/learning/rust-essential-training/multiple-trait-bounds-14414549?u=76281980&t=52)** As well as the generic type U. Next, since we'll be comparing a and b for equality, they'll need to implement the partial equality trait. To specify multiple traits, we list them out separated by plus operators. So T needs to implement display plus partial equality.
>
> **[1:19](https://www.linkedin.com/learning/rust-essential-training/multiple-trait-bounds-14414549?u=76281980&t=79)** And U needs to implement display plus partial equality. Note that the partial equality trait is included in the standard library's prelude, which is why we did not need to import the comparison module to reference it like we needed to import the format module for the display trait. Now, there are a couple more traits that we'll need for this function, and they're not super obvious. The equality operator compares two values of the same data type but this function allows a and b to be two different data types, T and U. That's why line four uses the from method to convert the value of input b into data type T so that it matches type a and they can be compared. For that method to work, the data type U has to be something that's able to be converted into type T. So we'll need to set one more bound on data type T to make sure it has the from trait to convert from type U. Now, when we call the from method on line four, that consumes the variable b. Effectively moving it to a new variable of type T to use for the equality comparison. That means when we try to use b in the print statements on lines five or seven, b will be unavailable because it's been moved. The solution is to require that the data type for b implements the copy trait. Fortunately, that's the end of the trait bounds we'll need
>
> **[2:53](https://www.linkedin.com/learning/rust-essential-training/multiple-trait-bounds-14414549?u=76281980&t=173)** for this function. As you can see, the function signature has grown quite long. If we had many more input variables and trait bounds, it could quickly grow to an unreasonable size. To make this function signature more readable, [REST](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) provides an alternate syntax using a where clause. To demonstrate how that looks, let's comment out line three so we still have it for reference. Then copy and paste that function signature.
>
> **[3:30](https://www.linkedin.com/learning/rust-essential-training/multiple-trait-bounds-14414549?u=76281980&t=210)** And remove all of the trait bounds we just added.
>
> **[3:41](https://www.linkedin.com/learning/rust-essential-training/multiple-trait-bounds-14414549?u=76281980&t=221)** Next, on the following line but before the opening curly brace, we'll type the keyword where. Then I'll copy and paste all of the bounds we placed on T and U.
>
> **[4:03](https://www.linkedin.com/learning/rust-essential-training/multiple-trait-bounds-14414549?u=76281980&t=243)** And finally, I'll split those onto two lines after the comma. This accomplishes the same thing as the commented out line three but it's much easier to read. To test this function, the main function calls compare and print twice on float and integer values. When I save and run this program, we see from the output that one is equal to one, but 1.1 is not equal to 1. Now, let's try changing the data type for one of those inputs from an integer representation of one to a string slice representing one. When I try to run the program now, it fails to compile. The trait bound, that generic type U, can be converted to type T does not apply here because a string slice cannot be converted into a float value using the from method. By establishing all those bounds, we've ensured this generic function will only accept compatible data types.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **CLI Commands:** make (2)
> **Env Vars:** rest (1)
> **Versions:** 1.1 (1)
> **Definitions:** is a  (1)
> **Analogies:** for example (1)
> **Warnings:** note that (1)
> **Speakers:** - [instructor] (1)

#### [Return types with implemented traits](https://www.linkedin.com/learning/rust-essential-training/return-types-with-implemented-traits?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/return-types-with-implemented-traits?u=76281980&t=0)** - [Instructor] We've used traits to set bounds on the generic data types that can be passed as arguments into a function. Now, let's look at how we can use traits in the other direction to set bounds on the type of data that can be returned by a function. Let's define a function that can return any data type as long as it implements the display trait. Since we'll be referencing the display trait for this program, we'll first need to import the format module at the top of the code. Then we'll define a new function named get displayable. It doesn't have any input parameters, but it will have a return value. We'll specify a return type that can be anything as long as it implements display. And we do that by typing impl display. This type of syntax for a parameter using the implementation keyword can be used in some situations as an alternative to the trait bound syntax we saw in the previous videos. For simplicity, let's have this function return an integer value 13, which can definitely be displayed. And then down in the main function, let's add a print macro to display the result of calling the get displayable function. If I run this program, it works. And we see from the print statement that the output was 13. If we changed that return value from an integer to another type that also implements the display trait
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/return-types-with-implemented-traits?u=76281980&t=95)** like a string slice and then run the program again, it still works. The code calling the get displayable function doesn't need to note the exact type it's getting back, it just knows it will be something that implements the display trait and that's all it needs to use it. As you might expect, if we change the return value to a data type that does not implement the display trait like an array, and then try to run the program, it fails to compile. Now, let's see if this capability to return any type based on the traits it implements will allow us to return potentially different data types each time a function is called. Let's add an input parameter to our get displayable function named choice which will be a Boolean. If choice is true, we'll return 13 as an integer. Otherwise, we'll return 13 as a string slice. Then down in the main function, we'll pass the call to get displayable the value true which means we should get back an integer. I'll try to run the program now, and sadly it fails to compile. Even though this function is written to return any data type that implements the display trait,
>
> **[3:09](https://www.linkedin.com/learning/rust-essential-training/return-types-with-implemented-traits?u=76281980&t=189)** when the compiler runs, it needs to determine that actual data type that will be returned so it can include an execute the correct code. The subroutines to display an integer value is probably a bit different than the subroutine to display a string literal. The [rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) compiler doesn't allow this type of ambiguity and return type from a function. If you need to work with data types and trait bounds that can not be known until runtime, that gets into the topic of dynamic dispatch, which goes beyond the scope of this course.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **Definitions:** is called (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Implement the display trait](https://www.linkedin.com/learning/rust-essential-training/challenge-implement-the-display-trait?u=76281980)

> [!transcript]- Transcript
>
> **[0:05](https://www.linkedin.com/learning/rust-essential-training/challenge-implement-the-display-trait?u=76281980&t=5)** - [Narrator] Surprise. It's challenge time again. This time to practice implementing traits. Your goal this time is to implement the display trait for a custom struct representing a satellite. Display is a fairly common trait which gives data types the ability to produce user facing output. To complete this challenge you'll need to refer to the documentation for the display trait shown here to implement the required methods. I've included this code in the exercise files as a starting point. Which defines a custom struct named, Satellite. And then in the main function, initializes a satellite for the Hubble Space Telescope. And then calls the print macro on it. You can replace the comment on line six with your own code to implement the display trait for a satellite. I'll leave the exact text of what it displays up to you. But you should at least include the satellite's name and velocity. As a hint, in order to implement the display trait, you may also need to import the module in which it belongs from the standard library. Take some time to come up with an answer. And then watch the next video to see how I approach this problem. Good luck.

> [!info]- Semantic Content
>
> **Cross-References:** next video (1)
> **Documentation:** the documentation (1)
> **Exercise Files:** exercise files (1)
> **Definitions:** is a  (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [narrator] (1)

#### [Solution: Implement the display trait](https://www.linkedin.com/learning/rust-essential-training/solution-implement-the-display-trait?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/solution-implement-the-display-trait?u=76281980&t=0)** - [Instructor] To solve the challenge to implement the display trait, I started by looking at the documentation page for that trait shown here. A little ways down the page, it describes the method that's required for something to implement the display trait. This fmt, or format method, has a somewhat complex signature, so to make things easier on me, I'll simply copy the example display implementation from this documentation, and then paste that into my code. I'll replace the name, position, with the name of my satellite struct, and then modify the contents of the right macro with the string that says the satellite's name and its velocity. And finally, since the display trait is referenced in relation to the format module, I'll import that format module at the top of the program. And that's it, now our custom satellite struct can be used with a print macro, like most other common datatypes. To prove that, I'll run the program and we get a message from the print statement on line 19, that the Hubble Telescope is flying at 4.72 miles per hour. If you enjoyed this challenge, I encourage you to continue playing around with your solution to implement other traits for this satellite struct. For example, you could implement a version
>
> **[1:33](https://www.linkedin.com/learning/rust-essential-training/solution-implement-the-display-trait?u=76281980&t=93)** of the partial equality trait, which compares satellites based on their velocity or you could define a new custom trait that calculate the satellite's altitude based on its orbital velocity. That involves some additional math that I'll leave up to you to figure out if you want to tackle that challenge. Have fun.

> [!info]- Semantic Content
>
> **CLI Commands:** make (1)
> **Versions:** 4.72 (1)
> **Documentation:** the documentation (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 13. Lifetimes

[↑ Back to Table of Contents](#table-of-contents)

#### [The borrow checker](https://www.linkedin.com/learning/rust-essential-training/the-borrow-checker?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/the-borrow-checker?u=76281980&t=0)** - [Instructor] Earlier in this course, when discussing references and borrowing, we saw that the [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) compiler can detect when your program tries to use a reference, after the thing at points do has gone out of scope. That's known as a dangling reference. Consider the example program shown here, which declares a variable named propellant on line two without initializing it, who's scope is the body of the main function. After that, a pair of curly braces enclose the code on lines four through six, which therefore exists in an inner sub scope. Those three lines initialize a new string variable named rp1, assign the propellant variable a reference to that new rp1 string and then print propellant. Since everything from the creation of rp1 to its final use takes place within that inner code block, if I run this program, everything works fine and we get the output message that propellant is rp1. However, if we move that final print statement to after the inner code block and then run the program again, now we get a compiler error. And this is an error we've encountered before in this course. It says that the borrowed value of rp1, which is assigned to the propellant variable does not live long enough. Rp1 goes out of scope at line six and gets dropped but the propellant variable, which references it, is used later in the print statement on line seven.
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/the-borrow-checker?u=76281980&t=94)** I really appreciate the level of detail and information the Rust compiler provides when it discovers errors like this. Now, let's talk about how it does that. Under the hood, the Rust compiler uses what's called the borrow checker, which compares the scope of variables to make sure all the borrows are valid. Consider our example program with two variables, propellant which is declared at the top of the main function, though not initialized and rp1, which the propellant variable later borrows. The borrow checker will determine the lifetime of the propellant variable or how long it's valid, which lasts here from when it's first declared until it goes out of scope and gets dropped. We'll annotate that lifetime with the name apostrophe or tick mark a, which is the convention for labeling lifetimes in Rust. Along those same lines, the lifetime of rp1, which we'll call tic b, runs from when it's declared until it goes out of scope. The line where the propellant borrows rp1 falls within both lifetimes. So, both variables are valid and everything works fine. Similarly, the print statement on the next line is within the scope of both variables so we're good to go. Now, let's consider the program, when the print statement is moved to after the inner code block. The lifetime for propellant is the same as before but now the lifetime of rp1 is a bit shorter. When propellant borrows rp1,
>
> **[3:08](https://www.linkedin.com/learning/rust-essential-training/the-borrow-checker?u=76281980&t=188)** that's still within both lifetimes so everything is fine. But when the print statement uses the propellant variable which references rp1, now that's outside of rp1's lifetime. The borrow checker recognizes the problem and gives us a detailed error message about it. So, how might we resolve this problem? One solution would be to move the line declaring rp1 to before the inner code block, giving it a larger scope. The lifetime of propellant is the same as before and rp1 has a lifetime that's nearly the same. Now, the print statement using propellant is within both lifetimes and everything will work fine. This concept of lifetimes may seem like we're just rehashing the concept of variable scope, which we already covered earlier in this course. And they're definitely related but it's important to understand that Rust not only considers the scope of variables you create and use but it will also look a layer deeper to consider the scope or lifetime of the values they reference using the borrow checker.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (5)
> **Cross-References:** earlier in (2), later in (1)
> **Definitions:** known as (1), is an  (1), is a  (1)
> **CLI Commands:** make (1)
> **Speakers:** - [instructor] (1)

#### [Lifetime annotation syntax](https://www.linkedin.com/learning/rust-essential-training/lifetime-annotation-syntax?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/lifetime-annotation-syntax?u=76281980&t=0)** - [Instructor] There are certain situations where the [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) compiler will require you to explicitly annotate the lifetime of variables. Consider the best fuel function on line one which when given two options determines which one is the best type of rocket fuel. It accepts two string references as input representing the fuels to compare, and then an if else expression compares the length of the two strings slices and returns whichever one is longer. I'll admit it's not a scientific way to evaluate the quality of rocket fuel, but it works for a simple programming example. Down in the main function, we initialize strings for the two types of propellant past references to those strings to the best fuel function, and then print the result. There's nothing tricky going on here, and both propellant strings will still be alive and in scope when they're borrowed for the best fuel function and when the result is printed. So it seems like everything should work. Let's try running this program and surprise, we get a compiler error. And this is a new one for us. It says we're missing a lifetime specifier and points to the returned string reference saying it expects a named lifetime parameter. The problem is that we're returning a borrowed reference but it's not possible to know which borrowed value that will be x or y. That will depend on which string is longer. Sure, you and I could look down at the main function in this example to see what the best fuel function is being passed as inputs and figure out what's going to happen,
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/lifetime-annotation-syntax?u=76281980&t=95)** but when writing a function, we're writing code that could potentially be reused elsewhere, so it needs to be robust. If we passed it string references based on user input there would be no way to know which one is longer until runtime. The compilers error message suggests we introduce a named lifetime parameter and then provides an example function signature. As always the rust compiler is doing its best to help us, so let's copy that line from the error message and then use it to replace our function signature on line one. This syntax is similar to the generics we covered earlier in this course, but instead of defining a generic data type, it defines a generic lifetime for the input and output parameters. We define the lifetime in angle brackets after the function name and then associate it with parameters. Explicitly defining the lifetime of parameters like this is called lifetime annotation. The name of a lifetime parameter must start with an apostrophe or tick mark. Although you can name the lifetime anything you want, a convention is to use a single lowercase letter that keeps the name short like generic data types. The example signature we got from the compiler defines a single lifetime, take a, which it then associates with both input parameters as well as the return parameter. Notice that the lifetime parameter annotation is placed immediately after the borrow operator
>
> **[3:08](https://www.linkedin.com/learning/rust-essential-training/lifetime-annotation-syntax?u=76281980&t=188)** and adds a space to separate the annotation from the data type. Now this lifetime annotation does not do anything to affect how long the references it gets passed as inputs lift. That's purely on those referenced variables themselves. What it does is tell the compiler how the lifetimes of the input parameters relate to each other. This is telling Rust that the lifetime of the returned reference will be as long as the lifetime of the two input parameters x and y. If x and y have different lifetimes the compiler will use the most restrictive or smaller of the two. The borrow checker then uses that lifetime to validate that wherever the returned reference gets used later the value it points to will still be alive. If I run this program now that we've added lifetime annotations it's able to compile and we get an output message that the result is RP 1, which makes sense because that's the longer of the two strings. This all works because the lifetime of the two propellant variables are roughly the same from where they're declared on line's 11 and 12 to the end of the main function. When they're borrowed as inputs on line 13, and then one of them is referenced as the result on line 14, both will still be alive. Now let's add a set of curly braces to reduce the scope of the second propellant variable. Now, propellant two will only live until the end of that code block at line 15. When the borrow checker goes to validate
>
> **[4:43](https://www.linkedin.com/learning/rust-essential-training/lifetime-annotation-syntax?u=76281980&t=283)** the lifetime of the result, it will use the lifetime of propellant two because it's the more restrictive of the two inputs. If I try to run the program now it fails to compile. The borrow checker recognizes that the value of propellant two does not live long enough to potentially be referenced by the print statement at line 16. The Rust compiler is really smart, so you might be wondering why it can't just analyze the body of our best fuel function to determine the lifetime of the returned value. It's obvious we'll be returning either x or y and therefore the return value should have the same lifetime. Why do we need these annotations? Sure, in this example it's obvious, and the compiler could analyze the body of the function but in a more complex function that references external code from a library or some other source it becomes nearly impossible for the compiler to determine the parameter lifetimes on its own. For example, if the if else expression on lines two through six were part of a function from an external compiled library, the compiler would not have access to that source code to analyze what it's doing. By explicitly annotating the lifetime of parameters we're giving the borrow checker the information it needs to be able to validate the returned reference.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (4)
> **Cross-References:** we covered (1), earlier in (1)
> **Definitions:** is a  (1), is called (1)
> **Exercise Files:** source code (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Multiple lifetime annotations](https://www.linkedin.com/learning/rust-essential-training/multiple-lifetime-annotations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/multiple-lifetime-annotations?u=76281980&t=0)** - [Instructor] In the previous video, we saw that this program fails to compile because the lifetime of the return value from the best_fuel function on line one is annotated to be the most restrictive of the two input parameter lifetimes and the borrow checker detects that the propellant variable declared on line 13 doesn't live long enough to potentially be referenced as the result on line 16. Now, let's see what happens if we remove the possibility that our best_fuel function could ever return the second input parameter by changing line five from y to x. The function is still using the value referenced by y for the comparison on line two but then it just ignores the result of that comparison to always return x. Let's try running this program and it still fails to compile with the same error as before, because propellant2 goes out of scope before line 16 prints the result. But it's obvious here that propellant2 could never be the result because our best_fuel function always returns the first input x, so why is this still failing? Even though y will never be returned, the annotations we added still specified that x, y and the return reference all share the same generic lifetime, take a. So that's what the borrow checker will enforce. Since the lifetime of y doesn't have anything to do with the return value now, we don't actually need it. So let's delete that from the function definition
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/multiple-lifetime-annotations?u=76281980&t=95)** and then run the program again. Now the borrow checker only requires the returned reference to have the same lifetime as x, so everything compiles and works. Even though we don't technically need an annotation for y in this scenario, if someone comes along to use this code later it might not be clear if that was intentional or if we simply forgot to include the annotation on y. So to make things more explicit, let's define a second generic lifetime for y. In the angle brackets after take a, we'll add a comma, followed by the name of our second lifetime, take b then we'll annotate the parameter y to use take b. This accomplishes the same thing as before when we remove the annotation from y but now it's more explicitly clear that the lifetime of the returned reference is not at all dependent on the lifetime of y.

> [!info]- Semantic Content
>
> **Code Identifiers:** best_fuel (3)
> **CLI Commands:** make (1)
> **Cross-References:** previous video (1)
> **Speakers:** - [instructor] (1)

#### [Lifetime elision rules](https://www.linkedin.com/learning/rust-essential-training/lifetime-elision-rules?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/lifetime-elision-rules?u=76281980&t=0)** - [Tutor] You might be wondering why we've been able to write [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) functions throughout this course without needing to explicitly annotate lifetimes. Then when we reach this chapter suddenly the compiler starts requiring it. For example, the code shown here is from an earlier video about using slices as parameters. The get_first_word function on line seven has borrowed string slices as its input and output parameters. But this program will still compile and run just fine without lifetime annotations. Back in the early days of Rust before it even reached version 1.0, the compiler required the programmer to explicitly annotate the lifetime for every parameter that was a reference. So back then this get_first_word function would have had to define a lifetime, tick A and then associate that with the input parameter as well as the return parameter. Requiring those annotations made sense at the time, because it aligned with the goal of making Rust a memory safe language that catches reference problems during compilation rather than later when the program is running and the error can have significant impact. However, after writing lots of code, the team of developers behind Rust realized there were some common situations that followed patterns in which the borrow checker could safely infer the lifetime on its own and adding these explicit annotations wasn't actually necessary. So, to make life easier for Rust programmers, they gave the compiler the ability
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/lifetime-elision-rules?u=76281980&t=94)** to recognize those patterns using a set of Lifetime Elision Rules. It's a series of rules the compiler follows to analyze reference lifetimes. If your code matches these certain patterns, you can allude or omit the explicit lifetime annotations. However, if after going through the rules there's still any ambiguity about the lifetime a reference should have, the compiler will raise an error and require you to include annotations. There are currently three Lifetime Elision rules. The first rule assigns each input parameter that's a reference, its own distinct lifetime. So for example, a function with only one reference parameter would need to have one lifetime. Keep in mind, lifetimes only apply to parameters that are references, so if there are other non-reference parameters, those do not get assigned lifetimes. A function with two input parameters that are references, like get_longest shown here would get two separate lifetimes. Three input references would be assigned three distinct lifetimes and so on. The second rule says, "if there is exactly one input lifetime that lifetime gets used for all output lifetimes." And this makes sense because the lifetime of an output reference needs to match one of the input lifetimes. If there's only one input lifetime then that choice is obvious. So this rule would apply to the get_first_word function shown here and since the compiler is able to infer
>
> **[3:06](https://www.linkedin.com/learning/rust-essential-training/lifetime-elision-rules?u=76281980&t=186)** all of the reference lifetimes, this would qualify for elision and we can choose to omit the explicit annotations. However, rule two does not apply to the get_longest function with two input references because rule number one assigned it two separate input lifetimes. Since it doesn't meet the elision requirements, the compiler will require us to add explicit annotations to get_longest. The third rule applies to the signature for methods which we'll look at in the next video on Storing References and Structs. If one of the input parameters is a reference to self or a mutable self reference then the lifetime assigned to self by rule number one will be used for all output lifetimes. For example this send_transition method transmits the input message and then returns a string slice with information about the sender. It would be assigned to input lifetimes by rule number one and then rule number three would use the lifetime assigned to self, shown here as tick A, with a return value. This is intended to cover the common use case where method returns the value from one of a structs fields which in this case is a reference. That said, if the reference that the method is returning is not coming from the struct itself, but somewhere else the compiler will catch that and require you to include explicit lifetime annotations. If after working through these rules, the compiler is still not able to determine the output lifetime, it will require you to include explicit annotations.
>
> **[4:40](https://www.linkedin.com/learning/rust-essential-training/lifetime-elision-rules?u=76281980&t=280)** Keep in mind, these elision rules are not for you, they're for the compiler to follow to make your life easier. But as a Rust programmer, it's helpful to be aware of these rules, to know when you can leave out lifetime annotations. Also, there's no harm in including explicit annotations even when they're not required. Also keep in mind, these elision rules are enhancements that were added to Rust since its earliest days. So, it's possible that as the compiler continues to be improved, future versions may have even more elision rules to describe common patterns or annotations can be omitted.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (7)
> **Code Identifiers:** get_first_word (3), get_longest (3), send_transition (1)
> **Warnings:** keep in mind (3), be aware (1)
> **Analogies:** for example (3)
> **CLI Commands:** make (2)
> **Definitions:** is a  (2)
> **Versions:** version 1 (1)
> **Cross-References:** in the next (1)

#### [Struct lifetime annotations](https://www.linkedin.com/learning/rust-essential-training/struct-lifetime-annotations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/struct-lifetime-annotations?u=76281980&t=0)** - Instructor] When struct stores data using the string data type it has ownership of that string. So when the struct goes out of scope that string data will also be dropped and removed from the heat. Consider the simplified shuttle structure shown here which stores the shuttle's name as a string. It has a single method named send transmission on line six which accepts an input slice for the message to transmit, prints that message and then returns a reference to the shuttle's name. If I run this program line 17 calls that method to transmit a greeting from orbit and then we see from the return string slice that the sender was endeavor. Now let's try modifying that struck to store the name as a string slice instead of a full string. We'll change the struct definition. And since we're now using a borrow reference we no longer need to use the borrow operator for the return expression on line eight. We also need to change line 14 to initialize the new shuttle, using a string slice for the name. When I run the program now It fails to compile. It gives us an error that says it's missing a lifetime specifier. Since the struct no longer owns the name variable because it's a reference it's not clear how the lifetime of the borrowed string relates to the lifetime of the struct. If that string is dropped then disappears while the struct is still in scope then the struck tries to reference
>
> **[1:32](https://www.linkedin.com/learning/rust-essential-training/struct-lifetime-annotations?u=76281980&t=92)** and use the no longer existence string. And that would be a problem. So we need to add explicit lifetime annotations to indicate how the lifetime of the struck relates to the string slice it's storing. And fortunately, the compiler gives us a hint about how to do that. After the struct named shuttle on line one, we'll use a pair of angle brackets to declare a new generic lifetime tick A and then we'll annotate the reference with that lifetime. Doing that actually changes the structure data type. So we'll need to modify line five so that the shuttle data type matches its definition on line one with the lifetime annotation. And in addition to that we'll also need to declare a lifetime parameter after the implementation keyword. This introduces the lifetime tick A to the whole implementation block so we can use it. I can run the program now and everything compiles and works and endeavor sends that's greeting from orbit. Notice that we did not need to include lifetime annotations in the method definition on line six. And that's because of the third lifetime allision rule. [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) will assign the lifetime of self to the return value and that makes sense because we're returning the struct name which is part of the struct itself and has a similar lifetime. Now let's say, instead of returning to shuttle's name we want to return the message that it just transmitted. To do that I'll modify line five, to return the transmitted message and then run the program again.
>
> **[3:07](https://www.linkedin.com/learning/rust-essential-training/struct-lifetime-annotations?u=76281980&t=187)** And now it fails to compile. It says there's a lifetime mismatch with the message parameter. Remember that lifetime allision rule number one we'll start by giving each of the input parameters their own lifetime. Rule number two, doesn't apply here, but rule number three does and it will assign the lifetime of the self reference to the output parameter. However, since we're now returning the message that output lifetime will need to match it instead of the struct. To fix that we'll need to add explicit annotations to the method signature. We'll annotate these self-reference with tick A, give the message a second generic lifetime tick B, and then annotate the return parameter to use tick B as well. Finally, since this introduces a new lifetime parameter tick B we'll need to declare it. And we can do that for the entire implementation block by adding it alongside tick A after the implement keyword. When I run the program now It's able to compile and we see that the send transmission method was able to return a reference to the message.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **Speakers:** - instructor] (1)

#### [Static lifetime](https://www.linkedin.com/learning/rust-essential-training/static-lifetime?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/static-lifetime?u=76281980&t=0)** - [Instructor] There is a lifetime name that's reserved in [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) for special purposes, and that is static. The static lifetime indicates that data is available for the entire duration of a program. That data never gets dropped, so you can safely reference it at any time. For example, the text for a string literal is stored directly in the program's binary, so it never goes away. That data is available from start to finish. Therefore, all string literals have a static lifetime, which can be annotated as shown here. The static lifetime can be associated with a reference to indicate that it will never become invalid and that it lives longer than any other lifetime. However, references that have a static lifetime such as string literals can be coerced to other more restrictive lifetimes if that reference is passed as the output parameter from a function with another lifetime annotation, though that's rarely done. You may also see the static lifetime used as a trait bound when defining generic data types to ensure that the data has a static lifetime so the receiver can hold onto it and use it as long as they want knowing it will never become invalid. For example, in addition to implementing the display trait, the generic type T described here includes the static lifetime, which indicates that whatever data type T is, it does not contain any non-static references. A full demonstration of the static lifetime is beyond the scope of this course, but I want to make sure you're aware of it
>
> **[1:32](https://www.linkedin.com/learning/rust-essential-training/static-lifetime?u=76281980&t=92)** in case you encounter it in existing code or perhaps need to use it for your own programs.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1)
> **Analogies:** for example (2), such as (1)
> **CLI Commands:** make (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)


### 14. Enums

[↑ Back to Table of Contents](#table-of-contents)

#### [Define enums](https://www.linkedin.com/learning/rust-essential-training/define-enums?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/define-enums?u=76281980&t=0)** - [Instructor] In [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) an enum, which is short for enumeration is a data type with multiple possible variants. It enumerates a finite number of options or types of something. In this chapter, we'll look at how to define custom enum types, how enums are commonly used and a couple of standard enums you'll likely encounter when programming with Rust. I wish I could keep the space theme going here but to demonstrate enums, I think shapes make for an easy to understand example. So let's define an enum to represent one of three possible shapes. To do that, we'll use the keyword enum followed by the name for the new enum type, shape and then a pair of curly braces. Within that code block, we'll list out or enumerate the possible shapes we want to represent, starting with a circle, a rectangle and a triangle. This defines a new data type that can be one of three possible variants. Now let's instantiate a new enum variable named my_shape. To do that, we'll reference the shape enum we just defined then use the double colon path operator to reference it's rectangle variant. This instantiates a new rectangle for my shape, so let's print its value. Similar to a struct, a custom enum like this does not have the built in formatting ability to be printed for regular output. So let's derive the debug trait for it
>
> **[1:41](https://www.linkedin.com/learning/rust-essential-training/define-enums?u=76281980&t=101)** and then modify the print statement to use debug formatting. I'll run this program and we get a message that my shape is a rectangle. Now, in addition to simply representing one of several types of shapes, we can also store additional data based on the type of shape. Let's store values to represent the relevant dimensions for each of these three shapes. To do that, we'll add unnamed parameters in parentheses after each variant name. For the circle, we'll store a single value to represent its radius. For the rectangle, we'll store two values for width and height. And for the triangle, let's store three values representing the length of each side. Now when instantiating the rectangle in the main function, we'll need to provide dimensions. Let's give this rectangle a width of 1.2 and a height of 3.4. I'll run this code and notice that the debug print statement included those stored values. In a later video, we'll learn how to access and use them. Now I've used shapes here to introduce the concept of enums as a simple example. To give you another example use case for an enum consider if we were writing a drawing program. We could use an enum to enumerate the possible commands that could be sent to a draw function.
>
> **[3:13](https://www.linkedin.com/learning/rust-essential-training/define-enums?u=76281980&t=193)** Notice that the clear command does not have any additional values associated with it. Draw a line, takes two tuples representing X and Y coordinates for the end points of a line and draw a shape takes in the shape enum we defined earlier. An enum can hold other enums or struct store pretty much any other data type. Keep in mind, this definition enumerates all of the possible variants for a command but any single instance of the command enum will only have one of these three types.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (2)
> **Definitions:** is a  (2), short for (1)
> **Versions:** 1.2 (1), 3.4 (1)
> **CLI Commands:** make (1)
> **Code Identifiers:** my_shape (1)
> **Analogies:** similar to (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [instructor] (1)

#### [Match operator](https://www.linkedin.com/learning/rust-essential-training/match-operator?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/match-operator?u=76281980&t=0)** - [Narrator] In [rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md), enums are commonly used in match expressions, which can control the flow of a program. Similar to a sequence of, if else expressions the match operator compares a given value to a series of patterns to determine which code to execute, similar to a switch statement in several other programming languages. A good analogy for the match operator is a coin sorting machine which uses a ramp with a series of sequentially larger holes to sort coins, based on the relative size. If you drop a penny into the sorter it will roll pass the first hole because a penny is larger than a dime. And then when it reaches the second hole which is sized for a penny, it will fall through to be collected in a container for pennies below. If you drop a quarter into the sorter it will roll past all the smaller holes until it reaches the quarter size slot, and then it will fall through. To demonstrate that concept in rust, let's implement a match expression to print different messages based on the type of shape. The, my shape variable on line nine is, we start a match expression using the keyword match followed by the value we want to compare. In this case, that's the, my shape variable. After that, within the code block we'll need to enumerate every possible value of my shape and provide the corresponding code to execute. First, let's handle the case that it's a circle, we'll reference circle as a variant of the shape, enum by typing shape. Then the double colon path operator, circle, and since circle can store one value
>
> **[1:36](https://www.linkedin.com/learning/rust-essential-training/match-operator?u=76281980&t=96)** to represent its radius. We'll capture that with a parameter named R, after that we'll tell [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) what to do. If my shape is a circle with an equal and greater than symbol, which looks like an arrow followed by the code to execute. Let's print a message that this is a circle with radius R. After that we'll add a comma, then on the next line, do something similar if my shape is a rectangle. This print statement will describe the rectangles width and height. And finally, we'll add a third case for the triangle which prints a message with the length of all three of its sides.
>
> **[2:29](https://www.linkedin.com/learning/rust-essential-training/match-operator?u=76281980&t=149)** Now, if I run this program, since the my shape variable initialized on line nine is a rectangle, we get an output message that it's a 1.2 by 3.4 rectangle.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (2), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **Definitions:** is a  (5)
> **Versions:** 1.2 (1), 3.4 (1)
> **Analogies:** similar to (2)
> **Speakers:** - [narrator] (1)

#### [Match with default placeholder](https://www.linkedin.com/learning/rust-essential-training/match-with-default-placeholder?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/match-with-default-placeholder?u=76281980&t=0)** - [Instructor] The match operator can be used to evaluate more than just enums. To demonstrate that, let's initialize a variable named my number and assign it the value one, which will be stored as a u8 by using the suffix notation to specify its data type. Next, we'll create a match expression to evaluate my number. As an unsigned integer, it's first possible value is zero. And for that case, let's return a string literal that says zero. Similar to an if else expression, we can use match expressions to return a value based on the selected case. So, let's capture that return value by assigning it to a variable named result. And by doing that, we're changing it from an expression to a statement. So we'll need to add a semi-colon after the match block. Let's also add a print statement after the match block to display that return value. Now, let's continue filling out the match arms to handle the remaining possibilities. If my number is one, we'll return a string that says one, two will return two, three, three. Hmm, there's a lot of potential values that my number could be. As a u8, it will have one of 256 possible values. That's a lot to type out and I feel like stopping right here. We can see that my number is assigned the value of one on line two
>
> **[1:32](https://www.linkedin.com/learning/rust-essential-training/match-with-default-placeholder?u=76281980&t=92)** and our match statement has a case for one so that's covered. If none of the other cases will ever get executed, do we really need them? Let's try running this program to see what happens. Surprise, surprise, it fails to compile. The error message says that patterns ranging from the number four to the maximum value of a u8 are not covered. And the help message reminds us that all possible cases must be handled which can be done by adding wild cards or more match arms. So, even though in this particular example, it's clear that only the case for one will ever get executed, the compiler will not let us leave any ambiguity in a match expression. And that keeps things safe. If we change the value of my number later on, or perhaps if my number comes from an external source, like user input, we want to make sure there is no possible way the program will end up in a state where it doesn't know what to do next. Now, rather than explicitly typing out all 256 possible cases here, [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) gives us a handy wildcard pattern, which will match any value. To use that, we'll add one more match arm to the match sequence after all the [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) using an underscore character which represents the wild card. You can think of this as the default case which will get executed if none of the other arms before it match. For this case, rather than returning a string slice, let's also print a message. To execute multiple operations for a match arm, we'll define a code block using curly braces.
>
> **[3:09](https://www.linkedin.com/learning/rust-essential-training/match-with-default-placeholder?u=76281980&t=189)** We'll print a message that the number did not match, and then return a string slice that says it was something else. That covers all possible cases. So I'll run the program. And we get a message that the result is one, which is the value of my number. Next, let's change my number to a value we haven't accounted for like four, run the program again. And that matches our default case which prints a message that four did not match. And then we see the returned result is something else. It's important that we put the wild card pattern for the default case at the end after all the other match arms, because the match operator will evaluate each pattern sequentially from top to bottom and execute the first match it finds. Let's see what happens if we use the wildcard pattern earlier in that sequence by replacing the pattern to match for one. And then change the value of my number to something that should match later in the sequence, like three. When I run the program now, the output shows that the returned result is one. Which shows that the match sequence never reached the pattern for three on line eight. So, when you're using the wildcard pattern, always make sure to include it at the end.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **CLI Commands:** make (2)
> **Cross-References:** earlier in (1), later in (1)
> **Analogies:** similar to (1)
> **Best Practices:** always make sure (1)
> **Speakers:** - [instructor] (1)

#### [Enum methods](https://www.linkedin.com/learning/rust-essential-training/enum-methods?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/enum-methods?u=76281980&t=0)** - You can define methods that act on enums similar to defining methods for structs to demonstrate that let's implement a method for the shape enum, we defined in an earlier video to get the perimeter of the shape, which can be one of three possible enum types a circle, a rectangle, or a triangle. We'll start by creating an implementation block or the shape type, just like we would with a struct. Then within that block, let's define a function named get perimeter. It will have just one input parameter which is a reference to the enum named self and it will return a floating point value. Now, the equation to calculate the perimeter for each of the three shapes is different. So we need to determine which calculation to perform based on the type of shape. This is the perfect time to use a match expression. We'll perform a match on the reference to yourself. As a side note in past versions of [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md), we would also need to include the D referencing operator here to access the value behind that self reference, to use with the match operator. However, since Rust version 1.26 the compiler will automatically reference and de reference patterns in match statements so that's no longer required that said, I still like to include it because I think it makes the code a little bit more explicit about what's going on. Now for the first match arm if the shape is a circle, the equation for its circumference
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/enum-methods?u=76281980&t=95)** is the radius times two times PI and we can get the value of PI from these standard library F64 Constance module PI. Next, if the shape is a rectangle, its perimeter will be two times its width plus two times its height. And finally for the triangle the perimeter will be the sum of all three sides. Now down in the program's main function let's call it the get perimeter method on the rectangle instantiated on line 19 and then print that resulting perimeter. Now, when I run this program we get an output message indicating that the perimeter of our 1.2 by 3.4 rectangle is 9.2. If our shape had been a circle or a triangle, instead of a rectangle, the get perimeter method would have executed the appropriate calculations for that shape. You'll commonly see match expressions used in enum methods like this to execute different routines based on the enum's variant.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (2)
> **Versions:** version 1 (1), 1.2 (1), 3.4 (1), 9.2 (1)
> **Definitions:** is a  (3)
> **Analogies:** similar to (1), just like (1)
> **Env Vars:** f64 (1)
> **Speakers:** - you (1)

#### [Option<T> enum](https://www.linkedin.com/learning/rust-essential-training/3144757?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/3144757?u=76281980&t=0)** - In addition to working with values that represent something. In programming we'll often also need to represent the concept that a value could be nothing. Many programming languages use a null value to indicate when there is no value. In those languages, variables can either be null or not null meaning they do have a value. It's a simple and straightforward system. But problems arise when you try to use a null value in something that requires a not null value. It's easy to do by accident and it's a common source of runtime errors. That's not safe. And therefore [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) does not have a null value in the traditional sense like many other languages. Instead, Rust implements the concept using a generic Enum named option, which can be one of two variants. If it's the sum variant that indicates it's not null and does have a value which is stored Enum. Otherwise, if the Enum is the none variant that indicates it does not have a value. This achieves the same concept as the traditional null value, but by implementing it in terms of an Enum data type, the compiler can check to make sure you're handling it correctly. The option Enum is so commonly used. It's included in the prelude so you don't need to import anything extra to use it. You can instantiate a new option Enum to hold something using the variant name, some followed by the value to store in parentheses. The generic type T will be replaced with the data type of the value you passed in.
>
> **[1:34](https://www.linkedin.com/learning/rust-essential-training/3144757?u=76281980&t=94)** To instantiate a new option Enum holding nothing, you can simply use the variant name none with a capital N. To demonstrate how you might encounter and use the option Enum, consider this simple example with an array of five numbers and a print statement online for that attempts to index element five which is beyond the range of the array. If I try to run this program, as we should expect the compiler throws an error because the index is out of bounds. Now, instead of using brackets to index that element, let's use the get method. This get method can be used on slices to return an option Enum holding a reference to the value at the specified index. If I run the program now, it successfully compiles and runs without crashing. The output shows that the value returned by the get method was none, which makes sense because we indexed beyond the end of the array. So there was nothing to get. Let's modify the get method to use a valid index, such as four. Run the code again. And now the output shows the number is some with the value one which is at the fifth position in the array. Regardless of whether it ends up being some or none. Rust knows that the number of variable will always be assigned in option Enum referencing an integer so the compiler can verify its usage based on that data type. Now, let's try incrementing the retrieve number before printing it.
>
> **[3:10](https://www.linkedin.com/learning/rust-essential-training/3144757?u=76281980&t=190)** We'll shadow the number variable with another let statement. And assign it the value of number plus one. We know that the number retrieved from the array will be one and one plus one is two. So we should expect the output to be two. I'll run the program again. And this time it fails to compile. The error message says, it cannot add an integer to the option Enum holding an integer. Keep in mind the option Enum is its own data type. One possible solution would be to extract the value from the option Enum using the unwrap method. This will return the value stored by the sum variant. If I run the program, it compiles and we get the expected output of two. Now, using the unwrap method like this is generally discouraged because it creates the potential for problems. What if that option Enum is none. Let's change the index for the get method back up to five, save and run the program. This time, although the program successfully compiles when it's running and tries to unwrap the non-value it panics and crashes. And that makes sense because there's nothing to unwrap. The recommendation here is to use a variation of the unwrap method called unwrap or. This takes in an input parameter for the value to return if the option is none. For this example, let's make that zero. Now, the data type for this parameter
>
> **[4:44](https://www.linkedin.com/learning/rust-essential-training/3144757?u=76281980&t=284)** will need to match the data type of the option Enum which will be a reference to an integer within the array. So we'll need to add the borrow operator in front of zero to make it a reference. So, if number has some value the unwrap or method will return it. Otherwise if it's none, we'll get back zero. I'll run the program one final time. And since the get method returns none, unwrapping it will return zero. And zero plus one is one as shown in the output.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (3)
> **CLI Commands:** make (3)
> **Analogies:** such as (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - in (1)

#### [Matching Option<T>](https://www.linkedin.com/learning/rust-essential-training/3145782?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/3145782?u=76281980&t=0)** - [Instructor] The match expression is often used with the option enum to perform different actions depending on if it has some or none value. To demonstrate that, let's modify the example from the previous video to replace line four which increments the value of the number of variable. We'll replace the right side of that assignment operator with a match expression that matches to the number variable. Then we'll create a match arm for if number has some value. And in that case, we'll return the value of the number plus one. And then for the other case, if the option enum is none, we'll simply return zero. I'll use cargo to compile and run this program. And since the get method on line three, is indexing beyond the array bounds and therefore returning none, the match statement return zero. If we change the get index to a valid index within the array, like two, and run it again. Now, the get method will return some with the value three and the match expression will execute the some case on line five to increment that value and return four. This accomplishes the same thing as the program did at the start of this video. We're just using a match expression instead. It's a simple example, but if you need to do something depending on if a variable is some or none, this is the way to do it.

> [!info]- Semantic Content
>
> **CLI Commands:** cargo (1)
> **Cross-References:** previous video (1)
> **Speakers:** - [instructor] (1)

#### [If-let syntax](https://www.linkedin.com/learning/rust-essential-training/if-let-syntax?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/if-let-syntax?u=76281980&t=0)** - [Instructor] Now that we've learned about the match pattern and its requirement to handle every possible case, you might be wondering, what if I only care about one of those many possible patterns? In the example shown here, we instantiate an option enum with the integer value 13 and then use a match expression to evaluate it. If it's 13, we'll print a message, but otherwise, if that option enum is anything else, including none, we do nothing. This code will work and I can prove it by running it and we get the output message of 13. However, [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) provides a simpler way to write expressions like this one, which only check for a single condition by using an if let statement. We'll replace the match expression with the keywords if let and then the pattern we're looking for, which is some(13). After that, we'll use the assignment operator, followed by the variable we're checking, and then the code to execute. In this case, just a print statement that says 13. If I run this program, it accomplishes basically the same thing as the match statement did before but now in a slightly simpler syntax. If we look at the match and if let versions of that code side by side, we can see the same components at play. The number variable serves as the value we want to compare and the sum value with 13 is the value we're looking to match
>
> **[1:32](https://www.linkedin.com/learning/rust-essential-training/if-let-syntax?u=76281980&t=92)** and then print the message 13. The if let syntax on the right can be described as syntactic sugar for the corresponding match expression on the left because it's simpler to write, and it's something you'll likely encounter when programming with Rust. To see more examples of how if let expressions can be used, I recommend looking at this page from the Rust by Example documentation on the if let syntax.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (3)
> **Speakers:** - [instructor] (1)

#### [Challenge: Represent a location](https://www.linkedin.com/learning/rust-essential-training/challenge-represent-a-location?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/challenge-represent-a-location?u=76281980&t=0)** - [Instructor] It's been a while since our last challenge, so let's have another one. this time, to practice defining enums. Your goal for this challenge is to define an enum named Location to represent, well, a location. The location can be one of three possible variants. It could be unknown, anonymous or known, in which case it should store values for the latitude and longitude as floats. In addition to defining the Location enum, you should also implement a method named Display which prints information about the location to standard output. The message it prints should differ based on the variant. So for example, if the address is unknown, it might say that it's an unknown address. And if it's known, then it would display the latitude and longitude. This example program instantiates several locations and then calls the display method on them. I've included it in the exercise files for you to use to test your solution. Good luck.

> [!info]- Semantic Content
>
> **Exercise Files:** exercise files (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)

#### [Solution: Represent a location](https://www.linkedin.com/learning/rust-essential-training/solution-represent-a-location?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/solution-represent-a-location?u=76281980&t=0)** (upbeat jingle)
>
> **[0:05](https://www.linkedin.com/learning/rust-essential-training/solution-represent-a-location?u=76281980&t=5)** - [Instructor] Let's take a look at my solution to the challenge to represent a location as an enum. The definition for my location enum starts on line one and you can see that I've given it the three required variants for an unknown location, an anonymous location, and a known location. If it's a known location, we'll store its latitude and longitude as 64 bit float values, but for the other two variants there's nothing to store, so they don't have any associated data. Next, in the implementation block starting on line seven, I define the display method for my location enum. It uses a match expression on the enum itself to print one of three possible messages based on the enum variant. The first two match arms print basic messages for unknown or anonymous locations, and the third match case for a known location, prints its latitude and longitude. That's all there is to it. To prove it works, I'll run the program and we see the three output messages for the unknown, anonymous, and known locations. If you enjoyed this challenge and want to take it a step further, rather than implementing a display method, try implementing the display trait for your location enum. So it can be used in print statements and formatted for standard output.

> [!info]- Semantic Content
>
> **Speakers:** - [instructor] (1)


### 15. Error Handling

[↑ Back to Table of Contents](#table-of-contents)

#### [Unrecoverable errors](https://www.linkedin.com/learning/rust-essential-training/unrecoverable-errors?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/unrecoverable-errors?u=76281980&t=0)** - [Instructor] We've seen a lot of errors throughout this course. Usually done on purpose to demonstrate a point, but nonetheless, errors are part of life when it comes to software. Fortunately, [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) has several features for handling errors to make our code more reliable. Now, when we're talking about errors here, we're not talking compilation errors that prevent your program from being built, we're talking about runtime errors that occur after your code has successfully compiled and is executing. Rust categorizes those errors into two categories, recoverable and unrecoverable. Recoverable errors are problems that your program can reasonably do something about to resolve. For example, if a user tries to open a file that doesn't exist, your program might display a message that the file was not found and tell them to try a different path. Unrecoverable errors are problems like indexing beyond the bounds of an array, which is not allowed in Rust. Most languages do not distinguish between these two types of errors and they use exceptions to handle all of them. Rust does not have exceptions in the traditional programming sense. Instead, we have the Result enum type for recoverable errors and the panic macro for unrecoverable errors. Calling the panic macro causes the program to terminate immediately and stop execution while also providing feedback to the caller of the program about what went wrong. We can manually call the panic macro in our program as panic followed by the bang symbol,
>
> **[1:36](https://www.linkedin.com/learning/rust-essential-training/unrecoverable-errors?u=76281980&t=96)** followed by an error message. Houston, we've had a problem. If I run this program, we can see from the error output that the thread main panicked at Houston, we've had a problem. And then it points to the file and line where the panic occurred. This tells us to look at main.rs line two, five characters in to investigate the cause of the problem. The process will also exit with the code 101, indicating that it panicked. That's how to intentionally cause your program to panic and stop. Now let's look at a scenario when something else causes it to panic. I'll comment out the macro on line two, and then paste in a little code snippet, which will cause a problem. This routine initializes an array with the numbers five through zero, then iterates through those numbers to print a countdown message and also uses those numbers as the denominator in the division operation on line eight. That division operation isn't doing anything useful but it's there to cause a problem for this example. When I run this program, we see from the output that it was able to successfully count down to zero and then the program panicked when it attempted to divide by zero, that's not allowed. Notice that the file it points us to this time is not our main.rs file, but instead it's arith.rs which looks to be located somewhere in the Rust library. If I hold control and click on that file path,
>
> **[3:11](https://www.linkedin.com/learning/rust-essential-training/unrecoverable-errors?u=76281980&t=191)** the vs code editor, will open it. This way looks to be part of the division operation from the arithmetic library which is what our program called and caused the panic. To get more information about the sequence of function calls that led to it, we can enable the Rust backtrace environment variable as described in the panic message. To do that, in the [Windows](../../Glossary/Service/Windows.md) [Powershell](../../Skills/Network%20and%20System%20Administration/Powershell.md), I'll type $Env:RUST_BACKTRACE=1.
>
> **[3:46](https://www.linkedin.com/learning/rust-essential-training/unrecoverable-errors?u=76281980&t=226)** Then I'll press enter to set the variable. If you're using another environment or operating system, the commands to set an environment variable may differ. Now I'll use cargo run to run the program again. And this time we get a ton of output when the program panics. This is called a backtrace and it shows us all of the functions that have been called to get us to this point. To read the backtrace, start from top and then scroll down until you see the file names that are part of your program. It looks like the fifth item here, references and unrecoverable error on line eight of main.rs, which is where our program tried to divide by zero. Everything above that is the code our program called. You can see lines three and four reference the division operation from the core library. All of the lines below our file indicate code that called our program. Which might include code from the standard library or other core Rust code. If your program is panicking for unknown reasons, looking at the backtrace can sometimes help you locate the source of the problem. When you're done, you can turn off the backtrace feature by setting that backtrace environment variable back to zero.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (7), [Windows](../../Glossary/Service/Windows.md) (1), [Powershell](../../Skills/Network%20and%20System%20Administration/Powershell.md) (1)
> **File Paths:** main.rs (3), arith.rs (1)
> **CLI Commands:** make (1), cargo (1)
> **Tools:** vs code (1), powershell (1)
> **UI Navigation:** click on (1), scroll down (1)
> **Env Vars:** rust_backtrace (1)
> **Definitions:** is called (1)
> **Analogies:** for example (1)

#### [Result<T, E> enum](https://www.linkedin.com/learning/rust-essential-training/3144759?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/3144759?u=76281980&t=0)** - [Instructor] Many runtime errors are recoverable meaning they're not so serious we need to panic and terminate the program, we can still do something to smoothly handle the problem and continue onwards. For example, if our program tries to access a file that does not exist that's a problem. We might resolve it by letting the user know and giving them the opportunity to select a different file path or our program might choose to create the missing file. It just depends on what we need the program to do. To facilitate handling those types of recoverable errors, the Russ standard library defines the result enum with two variants, okay and error representing the result of an operation that can either succeed or fail. The okay variant stores the value for the success as generic type T and the error variants stores the error value as generic type E. Like the option enum, the result enum is common enough to be included in the prelude so you do not need to explicitly import it into your programs. We've actually encountered the result enum several times throughout this course without directly addressing it. For example, the read_to_string function on line four opens a file and reads its contents to a string. That has the potential for an error if the file is unavailable. So rather than returning a string that function actually returns a result enum indicating whether or not the operation was a success. The program will capture that result with the contents variable and then line five will use debug formatting to print it.
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/3144759?u=76281980&t=95)** If I run this program, we see that content is the error variant of the enum which is storing the error with code two, the kind is not found and a message that says the system cannot find the file specified. The read_to_string function was trying to open a file named the_ultimate_question.txt which doesn't exist because well nobody knows the ultimate question of life, the universe and everything. However, we do know the answer to that question and that's a file that does exist on my computer. We'll all modify the file name on line four to be the answer to the ultimate question. I'll run the program again and this time because that file does exist, the read_to_string function is successful and we get back an okay variant of the result enum, holding a string that says 42 which is the contents of that text file. That result enum is storing the string data we want within it but we generally cannot use the result enum directly. So how do we get that string that it's holding out? One option would be to use the unwrap method. You'll probably recognize this method because we've used it several times throughout this course as a simplified way to work with result enums. If the result is okay, the unwrap method will return it's stored value. So if I run this program, we see that now the output is just a string that says 42 not the result enum holding that string. We've successfully extracted its value.
>
> **[3:10](https://www.linkedin.com/learning/rust-essential-training/3144759?u=76281980&t=190)** While the unwrap method is simple to use, I don't recommend it because if the result is an error it will panic and terminate the program. Let's change that file name back to just the_ultimate_question which does not exist, run the program again and now it panics when it reaches that line and tries to unwrap the error. That panic message points us to the result unwrap method as the source of the problem. If we want to panic with a custom error message, we can use a close cousin to the unwrap method, expect. Expect accepts an input parameter for the message to display. So let's say if the program fails to open the_ultimate_question.txt that's because nobody knows the ultimate question. I'll run the program again. And now when it panics, it includes our custom message along with the other contents of the error. Unlike the unwrap method, the expect method is simple to use but I generally recommend against it because there are better ways to handle recoverable errors as we'll see in the next video.

> [!info]- Semantic Content
>
> **Code Identifiers:** read_to_string (3), the_ultimate_question (3)
> **File Paths:** the_ultimate_question.txt (2)
> **Analogies:** for example (2)
> **CLI Commands:** find (1)
> **Cross-References:** in the next (1)
> **Definitions:** is an  (1)
> **Speakers:** - [instructor] (1)

#### [Matching Result<T, E> to recover from errors](https://www.linkedin.com/learning/rust-essential-training/3142804?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/3142804?u=76281980&t=0)** - [Instructor] Rather than simply panicking if a result enum is an error by using the unwrap or expect methods to extract it stored value, a better solution is to use a match expression to process the result. And in the case that it is an error, you can potentially take some other action to resolve it. Continuing from the instate of the previous video, let's delete the expect method from line four. And since we're no longer extracting the contents from results with the expect method, let's also change the variable name from contents to result to better reflect that it's a result enum. Next, we'll use a match expression to get the contents from the resulte enum. Let contents = match result. If the enum is okay, then it will be storing the message that was read from a file. So let's return that message string. And if the result enum was an error, rather than panic and terminate the program like before, let's return a string with the message that nobody knows the ultimate question. Now, if I run this program, the output message shows that the contents returned by the match expression was our error string because the ultimate question.text does not exist. There may be times when you want to perform different error handling actions
>
> **[1:32](https://www.linkedin.com/learning/rust-essential-training/3142804?u=76281980&t=92)** based on the type of error that occurs. For example, if a file is not found, maybe your program should create it. The errorkind enum lists a bunch of variants of general IO errors your program may encounter. And we can use this with a match expression to select different types of errors. Errorkind is part of the standard libraries IO module. So to use it, we'll need to import the IO module at the top of our program. Next, we'll replace the string for our error case with another match expression. Which we'll match on error.kind. This kind method returns an errorkind enumm indicating the type of error. For the first match arm, let's check to see if it's a notfound error. And if so, to keep this example simple, let's just return a string indicating that the file was not found. For the next match arm, let's check for the permissiondenied error. And if so, we'll return a string saying permission denied. Finally, since there are lots of other kinds of errors, let's use the wildcard pattern to handle all of those. If the error was anything else, we'll panic with a message that it was another type of error. And we'll use debug formatting to display that error. If I run this program now, the match expression detects that the error
>
> **[3:08](https://www.linkedin.com/learning/rust-essential-training/3142804?u=76281980&t=188)** was a file not found error and returns the corresponding string. Using match expressions like this to handle recoverable errors enables you to write programs that are more resilient to runtime errors that will inevitably occur.

> [!info]- Semantic Content
>
> **Definitions:** is an  (2)
> **Cross-References:** previous video (1)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Propagating errors](https://www.linkedin.com/learning/rust-essential-training/propagating-errors?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/propagating-errors?u=76281980&t=0)** - [Teacher] Sometimes when code within a function has the potential to produce an error, rather than handling that error within the function you may want to propagate it upwards to the higher level code that called the function where more information and context may be available to better decide how to deal with that error. Consider the read and combine function shown here on line four. It takes the path of the two input files, reads both of their contents, and then combines their contents to produce a single output string. Notice that the return type for this function is a result enum, which will either be the okay variant containing the combined string or an error. Since the read to string function that it uses has the potential to fail with an IO error and returns a result enum, the match statements on lines five and nine check those results and if either one produces an error it will return that error, propagating it up to where this function was called. We can see down in the main function, line 19 calls read and combine on two files and then the match statement on line 20 prints one of two messages based on the result. If I run this program we can see from the output that it was successful because it displays the result showing a list of the eight planets combined with the five known dwarf planets. Now, I'll modify one of those file paths to be invalid, we'll change planets.txt to planet.txt which does not exist, I'll run the program again, and now it fails
>
> **[1:37](https://www.linkedin.com/learning/rust-essential-training/propagating-errors?u=76281980&t=97)** to open the file. The function passes that error back to the main function for it's error handling code to deal with. Now let's return that file path back to normal. This pattern for propagating errors is so common [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) actually provides an easier shorthand way to accomplish the same thing. Putting the question mark operator immediately after the result enum will accomplish the same thing as the two match statements in the read and combine function, returning if there's an error. Let's modify the first match statement to use the shorthand by deleting the match keyword, and then deleting the code block. Finally we'll add a question mark after the read to string function. I'll leave the second match statement as the more verbose match statement for reference so we can see them side to side because they accomplish the same thing. If I run this program it performs just like before, but the code on line five is more compact and simpler to read. Keep in mind you can only use this question mark shorthand in functions that return a result enum. Also, note that the return type, defined on line four, specifies the error type as an IO error. If we called a function within read and combine that returned a result enum with another type of error we would not be able to propagate that result enum as the return value because the enum types won't match. If you find yourself needing more flexibility
>
> **[3:13](https://www.linkedin.com/learning/rust-essential-training/propagating-errors?u=76281980&t=193)** to potentially return different types of errors check out this section from the Rust By Example documentation which provides several strategies for handling multiple mixed error types. There's also some great discussion in the error handling section of the Rust book that I recommend reading if you'd like to learn more about when it makes sense for code to panic versus returning a result enum.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (3)
> **File Paths:** planets.txt (1), planet.txt (1)
> **Warnings:** keep in mind (1), note that (1)
> **CLI Commands:** find (1)
> **UI Navigation:** open the (1)
> **Definitions:** is a  (1)
> **Analogies:** just like (1)
> **Speakers:** - [teacher] (1)

#### [Challenge: Handle errors](https://www.linkedin.com/learning/rust-essential-training/challenge-handle-errors?u=76281980)

> [!transcript]- Transcript
>
> **[0:05](https://www.linkedin.com/learning/rust-essential-training/challenge-handle-errors?u=76281980&t=5)** - [Narrator] It's time for another challenge. To practice handling errors. Your goal this time will be to enhance your solution to the previous higher or lower guessing game challenge. You incorporate error handling. If the user enters invalid input rather than panicking and terminating the program, it should print a message letting the user know there was a problem. And then prompt them to enter another guess. Keep in mind, if you have an uncooperative user they may try multiple invalid inputs. So your program should be able to handle that situation. You can use your own solution to the previous challenge as a starting point. Or my solution which I've included in the exercise files. Notice that the read line method on line 11 and the parse method on line 12, both have the potential to fail. And therefore, return a result enum. This code is currently using the expect method. To get the value from those result enums. However, if there's an error, the program will panic. Your job is to prevent that panic. Good luck.

> [!info]- Semantic Content
>
> **Exercise Files:** exercise files (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [narrator] (1)

#### [Solution: Handle errors](https://www.linkedin.com/learning/rust-essential-training/solution-handle-errors?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/solution-handle-errors?u=76281980&t=0)** - [Instructor] Here's my solution to the challenge to add error handling to the higher or lower game. Since the read line and parse methods are the two parts of this program that could potentially produce an error, and calling parse is dependent on the read line method having been successful, so there's something in the buffer to parse, I implemented my error handling by putting them in a pair of nested match statements. If the call to read line on line 11 is successful, then the parse method will get called on line 12 to attempt to parse the contents of the buffer into a u32 value. If that is then successful, the match arm on line 13 returns that value, which gets assigned to the guess variable. If the result from either of those two method calls is an error, then one of the match arms on line 14 or 19 will execute. Those code blocks print a message describing what failed, prompt the user to guess again, and then call the continue keyword. Calling continue will terminate the current loop iteration so none of the if else statements down below execute. Instead, execution will jump back to the beginning of the loop at line nine to get another input from the user. That's all there is to it. Now, if I run this program, I can enter a valid number like 50, as five, zero, and it responds like before, telling me that guess was too low. If I enter something that cannot be parsed into a u32,
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/solution-handle-errors?u=76281980&t=95)** such as 50.2, the program says it failed to parse the input and allows me to guess again. I'll try another invalid entry, fifty written out as a string, and the same thing happens. The program will let me keep guessing until I finally start giving it valid inputs and eventually guess the secret number.

> [!info]- Semantic Content
>
> **Versions:** 50.2 (1)
> **Definitions:** is an  (1)
> **Analogies:** such as (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### 16. Collections

[↑ Back to Table of Contents](#table-of-contents)

#### [Vectors](https://www.linkedin.com/learning/rust-essential-training/vectors?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/vectors?u=76281980&t=0)** - [Instructor] As we approach the end of this course, I want to show you a couple more common data types, you're likely to encounter when programming with [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md). The first of those is the vector which we've already encountered as the return type from some standard functions. A vector holds a collection of elements with the same data type and stores them sequentially in order. That may sound like the definition of an array, but there's a key difference. Arrays have a fixed size that must be known at compile time because array data gets stored on the stack. Vectors on the other hand, can dynamically grow and shrink by adding and removing elements so you do not need to know its size when instantiating a vector. The vectors data is stored on the heap, and therefore we need to handle ownership and borrowing like we would with string data which is also stored on the heat. The code on line two shows the Syntax for creating a new vector which will start out empty without any elements. Notice that we have to specify the type of data the vector will hold, which in this case will be strings. I've also made the variable mutable so we can add and remove items from it. The next three lines use the push method to add several astronaut names. The push method will append each item to the back of the vector. Finally, line six displays the content of the vector with debug formatting. I'll run this program. And the output shows that the astronauts vector has three names in the order in which they were pushed onto it. The Syntax to access vector elements is similar to arrays.
>
> **[1:37](https://www.linkedin.com/learning/rust-essential-training/vectors?u=76281980&t=97)** Let's get the third item, which will be at index two because like arrays, vectors are also zero indexed. Now, since the vector owns the value it's storing, we won't be able to pass ownership of the string to the third variable. Instead we'll need to reference it using the borrow operator. Then after that let's print the name of our third astronaut. I'll run the program. And now we see that the third American astronaut into space was [John](../../Glossary/Tool/John%20the%20Ripper.md) Glenn. To remove items from the vector, We can use the pop method, which removes the last element from the vector and returns it as an Option enum. Let's pop the last astronaut off that list and assign it to a variable name last and then print its value. Since it's an Option enum, we'll need to use the debug formatting here. Now, if I run this program, it successfully compiles and we see that last is the sum enum containing Glenn, but then the program panics and terminates. The problem is line 11 which is trying to index the third item but that item no longer exists because we popped it from the vector on line eight. This is similar to the index out of bounds error we previously encountered with arrays, but unlike arrays, since the size of a vector is dynamic, the compiler cannot check
>
> **[3:09](https://www.linkedin.com/learning/rust-essential-training/vectors?u=76281980&t=189)** to make sure an index will be within bounds. That will only be known at runtime when you try to access it. In alternate and perhaps safer way to access vector items is with the [Git](../../Skills/Software%20Development/Git.md) method. I'll comment outline 11 then add another line to instantiate the third variable and I'll assign it astronaut.get with an index of two. This Git method returns an Option enum containing a reference to the value at the specified index. And since we are turning an enum, we'll need to use the debug formatter to display it. So I'll modify the print statement, then I'll run the program. And since the third element of the list has been removed, by the time the Git method is called on line 12, it returns the non-variant of the Option enum. If there had been a third value, it would have returned to some, with a reference to it. One last thing to show you regarding vectors, when creating a new vector, if you want to pre-populate it with some initial values, you can do that using the vec! Macro. Let's create a new vector representing a countdown. This shorthand is a bit cleaner to read than instantiating a new empty vector and then pushing those five values onto it one at a time. Also notice that we don't have to specify the data type for the vector elements. The compiler recognizes these initial values are 32 bit integers and configures the new vector accordingly. There are lots of other methods available
>
> **[4:44](https://www.linkedin.com/learning/rust-essential-training/vectors?u=76281980&t=284)** to manipulate the items in a vector. And I encourage you to check out these standard libraries documentation page for vectors to see all the methods that are available to use.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Git](../../Skills/Software%20Development/Git.md) (3), [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1), [John](../../Glossary/Tool/John%20the%20Ripper.md) (1)
> **CLI Commands:** git (3), make (1)
> **Definitions:** is called (1), is a  (1)
> **Analogies:** similar to (2)
> **Speakers:** - [instructor] (1)

#### [HashMaps](https://www.linkedin.com/learning/rust-essential-training/hashmaps?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/hashmaps?u=76281980&t=0)** - [Instructor] Another common data type for working with collections is the HashMap, which stores data and key value pairs. Instead of accessing elements using a numeric index, like with a vector, you look up data in a HashMap by providing a key to retrieve the corresponding value. Note this key value pairing only maps one way, so you cannot easily go the other way to provide a value and get the corresponding key or keys. Under the hood, [REST](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) uses a hashing function to determine how to store the keys and values in memory so they can be quickly located. If you have experienced programming in other languages, you may have encountered a similar data structure, although often under different names, such as map, hash table, dictionary or associative array. the keys and their corresponding values can be different data types represented with the generic type variables, K and V respectively. However, all of the keys must have the same type and all of the values must have the same type. Additionally, each key can only have one value associated with it at a time. It's possible to have multiple instances of the same value associated with different keys, but you cannot have duplicate keys. Let's take a look at some example code. Unlike vectors, which are common enough to be included in the prelude, to use a HashMap, we need to manually import it as I've done here on the first line. Line four shows the syntax to create a new HashMap, in this case, a HashMap storing the number of missions
>
> **[1:35](https://www.linkedin.com/learning/rust-essential-training/hashmaps?u=76281980&t=95)** flown by several astronauts. Notice that I have not defined the data types for the HashMap's key and values on line four. by inserting entries into the HashMap on lines five through seven, the compiler is able to infer those data types. The first argument for the insert method is a key, which in this example, are string slices representing the last names of astronauts. And then the second argument is the value to associate with that key. When I run this program, the print statement on line eight shows that Barron has zero missions, Hurley has three, and Hadfield has three. Something to keep in mind when working with HashMaps is that the order keys are stored is not necessarily the order in which you inserted them. It depends on the seed value for the underlying hash algorithm, which can vary from run to run. Therefore, you should not rely on the keys being stored in a certain relative order when using a HashMap. Now that we've stored a bunch of values in a HashMap, let's see how to retrieve them. Let's say we want to see how many missions Kayla Barron has flown. On the missions_flown HashMap, we'll call the get method and pass it a key for it to retrieve the corresponding value. That get method returns an option enum. If the key does not exist, you'll get back none. Otherwise, if it does exist, you'll get the sum variant containing the value. Next let's use a print statement to display that return value.
>
> **[3:14](https://www.linkedin.com/learning/rust-essential-training/hashmaps?u=76281980&t=194)** I'll run the program, and we see that Kayla Barron hasn't flown any missions yet. Let's change that. There are three common ways to update the entries within a HashMap. One is to overwrite an existing key value pair with a new one. You could insert a new key value pair into the HashMap if the desired key does not already exist, or when a key does exist, you can update an existing value based on its existing value. Let's look at examples of those three ways to update HashMaps in that order. First, to overwrite an existing entry, we can simply call the insert method again with the same key. To demonstrate that, I'll copy and paste line seven for Kayla Barron's missions flown. We'll replace it with a new entry saying Barron has flown one mission. I'll run the program. And now we see that astronaut Barron has flown one mission. The next common way to update a HashMap is to insert a new key value pair if the key doesn't already exist. To do that, we'll call the entry method, and we'll pass it in the key we want, in this case, Barron. That will return the corresponding entry from the HashMap, which we can then use for in-place modification. So on that entry, we'll call the or_insert method, and insert a value of two if the entry does not exist. I'll run this program.
>
> **[4:52](https://www.linkedin.com/learning/rust-essential-training/hashmaps?u=76281980&t=292)** Notice that it still shows Kayla Barron has only flown one mission. That's because her entry already existed, so the or_insert method did not do anything to change this value. Let's try modifying the key for that entry method to the name of an astronaut that doesn't exist yet. Stone, that's me. When I run the program now, the output shows that a fourth astronaut has been added to our HashMap for the key Stone with two missions under his belt. We still want to send Kayla Barron on another mission, so let's look at the third common way to update a HashMap based on its existing value. When you call the or_insert method, in addition to inserting a default value if the entry does not already exist, it also returns a mutable reference to the entries value, which we can use to modify it. Let's create a new variable named Kayla to capture that reference. We'll call the entry method on the missions_flown HashMap to get the entry for Kayla Barron, and use the or_insert method to get a reference to it. Then, on the next line, we'll use the dereference operator to access that value in memory, and then increment it by one. I'll run this program one final time. And now we see that Kayla Barron's mission count has increased from one to two. As in the previous video on vectors, we only covered a portion of the methods that are available to use with the HashMap.
>
> **[6:26](https://www.linkedin.com/learning/rust-essential-training/hashmaps?u=76281980&t=386)** So I encourage you to look through the standard libraries documentation page to get a sense for everything HashMaps can do.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **Code Identifiers:** or_insert (4), missions_flown (2)
> **Env Vars:** rest (1)
> **Cross-References:** previous video (1)
> **Definitions:** is a  (1)
> **Analogies:** such as (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Count words](https://www.linkedin.com/learning/rust-essential-training/challenge-count-words?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/challenge-count-words?u=76281980&t=0)** - [Narrator] Get ready. You've reached the final challenge for this course. And I've made this one complex. Not only to give you the opportunity, to work with vectors in hash maps. But also to use your experience, from the previous challenges. Your goal is to write a program, that reads in a given text file. Counts the number of times, each [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) occurs in that file. And then displays the most common word or words, along with how many times they appeared. That's a lot. So let's break it down into parts. Starting with reading in the file. Your program should accept the path, to the text file to read, as a command line argument. So for example, if your program was named count words. Hauling it from the command line on a text file, might look something like this. Depending on your operating system. Your program should then read the file. And of course include some sort of error handling. If there's a problem accessing it. Once you've read the file, you'll then need to parse it into individual words. As a hint. The split_whitespace method may be useful here. When determining if a word is unique, you should ignore its capitalization, and I'll leave it up to you, to figure out how to do that. Finally, you'll need to keep track, of how many times each unique word occurs in the file. And then at the end print an output message, with the most common word or words, along with how many times they appeared. Although unlikely it is possible,
>
> **[1:33](https://www.linkedin.com/learning/rust-essential-training/challenge-count-words?u=76281980&t=93)** that multiple words could tie, for the coveted place, as the most commonly used word. Your program should be able to handle that situation. To test my solution. I'll be using a plain text version of, from the Earth to the Moon by Jules Verne. Which you can download for free from [gutenberg.org](https://gutenberg.org). But feel free to use any other text files you want, to test out your own solution. This is the final challenge, and it's a lot tougher than the previous ones. I'm not giving you an exercise file to use, as a starting point. So you'll need to create your own project from scratch. To solve this challenge, you'll not only need to use things we've covered, throughout this course. But you'll almost certainly need, to look beyond that, to explore the documentation and other references. Learning to search the documentation, is an important part of programming. Good luck.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (6)
> **Documentation:** the documentation (2)
> **Tools:** command line (2)
> **Prerequisites:** you'll need (2)
> **Code Identifiers:** split_whitespace (1)
> **URLs:** [gutenberg.org](https://gutenberg.org) (1)
> **Exercise Files:** exercise file (1)
> **Definitions:** is an  (1)

#### [Solution: Count words](https://www.linkedin.com/learning/rust-essential-training/solution-count-words?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/solution-count-words?u=76281980&t=0)** - [Instructor] My solution to the count words challenge has four stages. So let's walk through those in sequence. The first section on lines, seven through 20 reads the input text file, and then breaks it up into a vector containing the individual words. The match expression on line seven checks to make sure the program was passed and input argument for the file to open. If it's Some, the second match expression on line eight, leads that file to a string and then the Ok match arm on line nine uses the two lowercase method to convert all the texts to lowercase. That way we can ignore capitalization when comparing words. If either of those match expressions fail, I print an error message to let the user know what went wrong and then exit the program. Line 20 takes the lowercase string of file contents and uses the split white space method, to break it up into individual words. That method returns an iterator, so I use the collect method on it to turn the iterator into a vector of string slices. Collect is a really useful method when you need to put items from an iterator into a collection. So I recommend adding it to your bag of [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) programming tricks. The next section of code on lines 23 through 26, counts how many times each unique [word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) occurs. To do that, I initialize a hash map, which will use each of the words for keys stored as strings slices
>
> **[1:32](https://www.linkedin.com/learning/rust-essential-training/solution-count-words?u=76281980&t=92)** and the corresponding value will be an integer counting how many times that word occurred. The for-loop iterates through the vector of word, if a word already exists in the hash map, then I increment its count value by one. Otherwise, if it's a new word that has not been added to the hash map yet, I insert a new entry for it with an initial count value of zero. After populating the hash map of word counts, the next section of code searches through the hash map to determine which word or words has the highest count value. Lines 29 and 30 initialize variables to keep track of the top words and their count value, then the four loop on the next line iterates through each key value pair in the hash map. If a value is greater than the current top count we've seen thus far, it updates the top count variable, then clears and pushes the corresponding word onto the top words vector. The LCF clause on line 36, checks to see if the value is the same as the top count variable which indicates we've found another equally used most common word, so it gets pushed onto the top words vector as well. Finally, the last section of the program prints a message with the results using a for loop to iterate through the top words vector to print them all if there happened to be multiple top words. Now, to demonstrate my solution and show that it works, I'll call cargo run and then pass it in argument for the text file containing Jule's burns' book "From the Earth to the Moon." I'll press Enter to build and run the program,
>
> **[3:08](https://www.linkedin.com/learning/rust-essential-training/solution-count-words?u=76281980&t=188)** and we see that the top word is 'the' not too exciting but also not totally unexpected. If you enjoyed this challenge and want to take it further, rather than just finding the most common word, try enhancing your program to find the top five most commonly used words that will require you to get a bit more creative with how you search the hash map for top words.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (11), [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **CLI Commands:** make (1), cargo (1), find (1)
> **Env Vars:** lcf (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Where to go next](https://www.linkedin.com/learning/rust-essential-training/where-to-go-next?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/rust-essential-training/where-to-go-next?u=76281980&t=0)** - [Barron] Congratulations, you've reached the end of this course. We've covered a ton of information and laid a solid groundwork for programming with [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md), but there's still a lot left to learn. Which raises the question, what should you do next? You could learn how to manage and build larger more complex projects using Cargo to create your own modules and crates. You can choose to focus on writing code for concurrent or parallel execution, or you might want to learn how to write code that bypasses some of the compilers strict memory checks, known as unsafe code. There are countless different directions you can choose to take your learning journey, so I want to leave you with a few resources to help take that next step. The Rust website has a fantastic collection of resources for learning about Rust under the learn section. One of the most popular resources for new learners in the Rust community is "the book." The entire book, formerly titled "The Rust Programming Language" is available for free, and it walks you through learning Rust from the very beginning with hello world, all the way to building a multithreaded web server. The book includes pretty much everything we covered in this course and a lot more. Another great resource to use in addition to the book is Rust by Example, which is a huge collection of example code to demonstrate lots of different [Programming Concepts](../../Skills/Software%20Development/Programming%20Concepts.md) and how to implement them in Rust. It's well-organized and serves as a great reference. In addition to the book which is great for beginners, the core rust documentation includes several other books
>
> **[1:36](https://www.linkedin.com/learning/rust-essential-training/where-to-go-next?u=76281980&t=96)** that are focused on specific topics, including Cargo, how to write documentation for your own crates, and details on the Rust compiler. As you grow more comfortable using Rust in general, you may want to specialize in certain types of applications and there are several books to help you with that too, including how to build effective command line applications, how to build browser native libraries through WebAssembly, and how to write Rust programs to target microcontrollers and other embedded systems. Finally, when you get stuck or have questions, you can turn to the Rust community. The Rust website has an active users forum where you can go to ask for help and join in the conversation. I hope you've enjoyed this course and have a great experience continuing to learn about Rust. Thanks for watching and happy programming.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (15), [Programming Concepts](../../Skills/Software%20Development/Programming%20Concepts.md) (1)
> **CLI Commands:** cargo (2)
> **Definitions:** known as (1), is a  (1)
> **Cross-References:** we covered (1)
> **Tools:** command line (1)
> **UI Navigation:** go to (1)
> **Speakers:** - [barron] (1)


## Instructor

- [Barron Stone](../../Instructors/Software%20Development/Barron%20Stone.md)

## Resources

- Exercise files available

## Skills Covered

- Rust (Programming Language)

## Path Context

### In [Develop Your Rust Skills for Data Engineering](../../Paths/Data%20Science/Learning%20Paths/Develop%20Your%20Rust%20Skills%20for%20Data%20Engineering.md)
← [Hands-On Introduction- Data Engineering](Hands-On%20Introduction-%20Data%20Engineering.md) | **3 of 6** | [Rust for Data Engineering](Rust%20for%20Data%20Engineering.md) →

## Appears In

- [Develop Your Rust Skills for Data Engineering](../../Paths/Data%20Science/Learning%20Paths/Develop%20Your%20Rust%20Skills%20for%20Data%20Engineering.md)

## Related Courses

_Courses sharing skills:_

- [Level Up- Rust](Level%20Up-%20Rust.md) — Rust (Programming Language)
- [Rust for Data Engineering](Rust%20for%20Data%20Engineering.md) — Rust (Programming Language)

---

[↑ Back to top](#)