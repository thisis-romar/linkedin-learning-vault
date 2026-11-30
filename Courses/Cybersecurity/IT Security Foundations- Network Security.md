---
type: course
cssclasses:
  - lle-course
slug: it-security-foundations-network-security-15189799
url: "https://www.linkedin.com/learning/it-security-foundations-network-security-15189799"
duration_minutes: 163
duration: 2h 43m
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/C560DAQGbAWaIPiK3Xg/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1663700741013?e=2147483647&amp;v=beta&amp;t=DqieY9A9jEQrQqOs4YkA2t-avMExTs1Q2GtcRYLslhE"
linkedin_topic: Cybersecurity
learning_paths:
  - '[Become an IT Security Specialist](../../Paths/Cybersecurity/Learning%20Paths/Become%20an%20IT%20Security%20Specialist.md)'
  - '[Network Administration- Build Core Skills for Network Management and Security](../../Paths/Cybersecurity/Learning%20Paths/Network%20Administration-%20Build%20Core%20Skills%20for%20Network%20Management%20and%20Security.md)'
  - '[Cybersecurity Fundamentals](../../Paths/Cloud%20Computing/Learning%20Paths/Cybersecurity%20Fundamentals.md)'
prev_courses:
  - '[IT Security Foundations- Operating System Security](IT%20Security%20Foundations-%20Operating%20System%20Security.md)'
  - '[Learning Network Troubleshooting- Practical Network Diagnostics and Solutions](Learning%20Network%20Troubleshooting-%20Practical%20Network%20Diagnostics%20and%20Solutions.md)'
  - '[IT Security Foundations- Operating System Security](IT%20Security%20Foundations-%20Operating%20System%20Security.md)'
next_courses:
  - '[TLS for Beginners- Securing Network Communications](TLS%20for%20Beginners-%20Securing%20Network%20Communications.md)'
  - null
  - '[Introduction to Identity and Access Management](Introduction%20to%20Identity%20and%20Access%20Management.md)'
path_nav: '[{"path":"Become an IT Security Specialist","position":4,"total":12,"prev":"IT Security Foundations- Operating System Security","next":"TLS for Beginners- Securing Network Communications"},{"path":"Network Administration- Build Core Skills for Network Management and Security","position":6,"total":6,"prev":"Learning Network Troubleshooting- Practical Network Diagnostics and Solutions","next":null},{"path":"Cybersecurity Fundamentals","position":8,"total":12,"prev":"IT Security Foundations- Operating System Security","next":"Introduction to Identity and Access Management"}]'
path_count: 3
tags:
  - course
  - topic/security
  - topic/network-and-system-administration
  - topic/cloud-computing
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Cybersecurity/IT%20Security%20Foundations-%20Network%20Security.md)

![IT Security Foundations: Network Security](https://media.licdn.com/dms/image/v2/C560DAQGbAWaIPiK3Xg/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1663700741013?e=2147483647&amp;v=beta&amp;t=DqieY9A9jEQrQqOs4YkA2t-avMExTs1Q2GtcRYLslhE)

# IT Security Foundations: Network Security

> Want to keep your interconnected systems and data safe? In this course, Lisa Bock covers network security and securing an organization's infrastructure. Lisa introduces security devices such as firewalls and honeypots. In addition, she reviews the importance of isolating networks with VLANS and NAT addressing, along with a review of common security protocols. She also provides overviews of how to 

> [LinkedIn Learning](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799) | 2h 43m
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (2 videos)
  - [Securing the network](#securing-the-network)
  - [Discovering resources](#discovering-resources)
- [**1. Recognize Security Devices**](#1-recognize-security-devices) (6 videos)
  - [Understanding firewalls](#understanding-firewalls)
  - [Comparing advanced networking devices](#comparing-advanced-networking-devices)
  - [Luring with honeypots](#luring-with-honeypots)
  - [Examining honeypot findings](#examining-honeypot-findings)
  - [Challenge: Exploring honeypot data](#challenge-exploring-honeypot-data)
  - [Solution: Exploring honeypot data](#solution-exploring-honeypot-data)
- [**2. Isolate the Network**](#2-isolate-the-network) (6 videos)
  - [Segmenting using routers and VLANS](#segmenting-using-routers-and-vlans)
  - [Configuring VLANS](#configuring-vlans)
  - [Creating server and domain isolation](#creating-server-and-domain-isolation)
  - [Translating the network address](#translating-the-network-address)
  - [Recognizing perimeter networks](#recognizing-perimeter-networks)
  - [Configuring NAT](#configuring-nat)
- [**3. Secure the Cloud**](#3-secure-the-cloud) (4 videos)
  - [Summarize cloud concepts](#summarize-cloud-concepts)
  - [Connecting to the cloud](#connecting-to-the-cloud)
  - [Outlining virtualized technology](#outlining-virtualized-technology)
  - [Safeguarding cloud services](#safeguarding-cloud-services)
- [**4. Identify Attacks**](#4-identify-attacks) (5 videos)
  - [Comparing attack methods](#comparing-attack-methods)
  - [Attacking passwords](#attacking-passwords)
  - [Sniffing the network](#sniffing-the-network)
  - [Spoofing protocols](#spoofing-protocols)
  - [Poisoning the ARP cache](#poisoning-the-arp-cache)
- [**5. Secure Protocols and Procedures**](#5-secure-protocols-and-procedures) (6 videos)
  - [Using antivirus](#using-antivirus)
  - [Safeguarding DNS](#safeguarding-dns)
  - [Securing internet protocol](#securing-internet-protocol)
  - [Protecting DHCP](#protecting-dhcp)
  - [Encrypting data in transit (VPN)](#encrypting-data-in-transit-vpn)
  - [Assessing security baselines](#assessing-security-baselines)
- [**6. Limiting Access**](#6-limiting-access) (7 videos)
  - [Using the principle of least privilege](#using-the-principle-of-least-privilege)
  - [Controlling access](#controlling-access)
  - [Restricting network access](#restricting-network-access)
  - [Protecting buildings](#protecting-buildings)
  - [Securing hardware](#securing-hardware)
  - [Challenge: Physical security requirements](#challenge-physical-security-requirements)
  - [Solution: Physical security requirements](#solution-physical-security-requirements)
- [**Conclusion**](#conclusion) (1 videos)
  - [Summary](#summary)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Securing the network](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/securing-the-network?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/securing-the-network?u=76281980&t=0)** - [Lisa] Managing a network today requires a proactive approach to reduce overall risk. Data is either in motion or at [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md). And protection is implemented in a number of different ways. Logically securing the network is not enough. We must look at the entire organization including user policies and physical security. In this course, I'll introduce you to some of the security devices and practices used in industry today. I'll review the importance of network isolation and securing the cloud. We'll discover protocol security and learn ways to avoid attacks and limit access to protected resources. Hello, my name is Lisa Bock and I'm a security ambassador. If you are ready to lock down and strengthen your network, then let's get started.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (1)
> **Speakers:** - [lisa] (1)

#### [Discovering resources](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/discovering-resources?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/discovering-resources?u=76281980&t=0)** - [Instructor] This course is an intermediary course designed to introduce you to [Network Security](../../Skills/Cybersecurity/Network%20Security.md). We'll cover concepts related to securing an organization's infrastructure. Now, I cover a lot of information but I've provided some files for you. Go to the exercise file on the welcome screen, where you will find the following: a file with the links to the resources that I reference in the course and a challenge document where you can write out responses to the challenges that I cover throughout the course. Now, how this will work is that during each segment, I will identify a challenge using the following icon along with a question from the video. So that you can follow along, select the exercise file link and that will take you to the PDF with all of the links that I reference in the course along with the challenges document. So, sharpen your pencil and let's start the learning.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Network Security](../../Skills/Cybersecurity/Network%20Security.md) (1)
> **UI Navigation:** go to (1), select the (1)
> **Exercise Files:** exercise file (2)
> **CLI Commands:** find (1)
> **Env Vars:** pdf (1)
> **Speakers:** - [instructor] (1)


### 1. Recognize Security Devices

[↑ Back to Table of Contents](#table-of-contents)

#### [Understanding firewalls](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/understanding-firewalls?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/understanding-firewalls?u=76281980&t=0)** - [Instructor] You're looking at a [Real-Time](../../Skills/Database%20Management/Real-Time.md) cyberthreat map. The reality is that cyberattacks occur in significant numbers every single minute of every single day. For most organizations, a firewall is used as a first line of defense. A firewall is a [Hardware](../../Topics/Hardware.md) or software-based method to control incoming and outgoing traffic, and it's based on a set of rules that either permit or deny traffic on a network or host. With a firewall, the concept is simple. Traffic is either allowed or denied and gives the administrator greater control over the types of traffic originating from inside and outside of the protected network. Today, there are many different types of firewalls, from software-based to dedicated appliances that defend an enterprise network. First, let's talk about software-based firewalls. Now, personal or software-based firewalls generally reside on a host, such as a laptop or desktop computer. Most support stateful packet inspection, and some offer network address translation. Rules can be set to allow specific applications to pass through, such as HTTPS or DNS. Software-based firewalls work in the background on the device to protect the integrity of the system from malicious activity
>
> **[1:35](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/understanding-firewalls?u=76281980&t=95)** by controlling connections to and from a user's computer. The firewall filters inbound and outbound traffic and alerts the user to attempted intrusions. A good example of this is the [Windows](../../Glossary/Service/Windows.md) Firewall. You can gain access to this by finding it in the Control Panel. Now I've opened it up, and here we can see Windows [Defender](../../Skills/Network%20and%20System%20Administration/Microsoft%20Defender.md) Firewall with Advanced Security. And if you click on Inbound Rules, you can see a list of applications and whether they're allowed or blocked. And the same is with Outbound Rules. Now you can modify any of those rules or add to those. But prior to modifying any of the rules on a firewall, be careful because, remember, it's part of a layered defense for your system. Now, a router firewall is a physical device that can provide straightforward firewall features that block or allow certain IP addresses and port numbers and use network address translation to mask private IP addresses. They're often ready out of the box but can be further configured to meet specific needs. Firewalls ensure access control between networks by using what's called an access control list that filters traffic and monitors established traffic patterns. Rules can be set on each interface
>
> **[3:08](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/understanding-firewalls?u=76281980&t=188)** for ingress and egress filtering. Ingress filtering prevents attack packets such as malware from entering the protected network. Egress filtering is just as important as it prevents certain packets from leaving the network. Now some reasons to include egress filtering are as follows. It can stop malware from connecting to the malware's command server, block unwanted services such as YouTube, and avoid contributing to distributed denial of service attacks, spamming, and botnets. Let's test your knowledge. Imagine you're talking to a friend about security devices. How would you describe what is a firewall, and what can it do to protect the network? You can record your answer on the Challenge worksheet. Firewalls block malicious traffic and protect hosts from untrusted users. Because of this, during selection, ensure that the firewall is robust and is able to handle the volume of traffic passing through the device. In addition, keep the firewall updated so that it's resistant to attacks. On a host or on an enterprise network, firewalls provide a first line of defense against many of today's threats.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Windows](../../Glossary/Service/Windows.md) (2), [Real-Time](../../Skills/Database%20Management/Real-Time.md) (1), [Hardware](../../Topics/Hardware.md) (1), [Defender](../../Skills/Network%20and%20System%20Administration/Microsoft%20Defender.md) (1)
> **Analogies:** such as (4), imagine (1)
> **Definitions:** is a  (3)
> **Env Vars:** https (1), dns (1)
> **UI Navigation:** click on (1)
> **Warnings:** be careful (1)
> **Speakers:** - [instructor] (1)

#### [Comparing advanced networking devices](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/comparing-advanced-networking-devices?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/comparing-advanced-networking-devices?u=76281980&t=0)** - [Instructor] In addition to using standard devices such as firewalls to defend against threats, many networks employ advanced threat management devices. The devices are used to proactively defend against complex threats, and include high-end [Hardware](../../Topics/Hardware.md) firewalls, unified threat management appliances, [Intrusion Detection](../../Skills/Network%20and%20System%20Administration/Intrusion%20Detection.md), intrusion prevention systems, and proxy servers. Advanced threat management devices have additional features, such as [artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) and reputation-based monitoring. Let's talk about a few of the devices, starting with high-end hardware firewalls. These are dedicated appliances that provide high performance for small and mid-size businesses. These firewalls protect the edge and critical infrastructure environments without reducing network performance. We use this type of firewall when the stakes are high, as the appliance is designed for high throughput requirements. Most have intelligent features, such as built-in unified threat management. Now, unified threat management devices are also referred to as next generation firewalls, because in addition to firewall capabilities, they have intrusion prevention, antivirus and antispyware capabilities, and some have data loss prevention and content filtering. Intrusion detection and prevention systems are sensors
>
> **[1:36](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/comparing-advanced-networking-devices?u=76281980&t=96)** that monitor for unusual or suspicious data or activities. These systems monitor and inspect ingress and egress traffic using deep packet inspection and a combination of signature and heuristic-based analysis. Intrusion detection, intrusion prevention systems provide a proactive approach to monitor the network for unusual and suspicious behavior on a network, and some take action against possible threats, such as questionable processes, login attempts at odd hours, and other indicators outside the range of normal behavior. Both technologies do share several characteristics. However, the two have distinct differences. Intrusion detection systems sit out of band. Now, that means it's not in line with the traffic. Intrusion detection will passively monitor the network traffic. The traffic is mirrored to the system where it checks the captured traffic against the signature database. If the traffic is malicious, it will detect and log information about the activity and report an attack. However, it requires other devices to respond to attacks, and because the attack is not actively stopped, damage to the network may have already happened. An intrusion prevention system is in band
>
> **[3:12](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/comparing-advanced-networking-devices?u=76281980&t=192)** or in line with traffic. An intrusion prevention system will actively monitor the traffic. However, intrusion prevention can stop a threat. Another device which is helpful on a network is a proxy server. Now, for example, if a company is using a web server, it's common to have a web proxy send request to the server, instead of clients directly interacting with the server. The proxy will monitor the traffic and then will generate logs so that you can see the type of activity that's occurring on your network. The log files can show evidence of potentially malicious traffic, such as malware downloads, command and control check-ins, or evidence of attempted break-ins. Now, let's test your knowledge. Being aware of the variety of known and unknown threats that exist today, what types of advanced networking devices can be used to defend and protect an enterprise network? You can record your answer on the Challenge worksheet. Today the stakes are high, as malicious actors try many different ways to gain access to our critical systems. Using advanced threat management helps defend against many of today's complex threats.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Intrusion Detection](../../Skills/Network%20and%20System%20Administration/Intrusion%20Detection.md) (5), [Hardware](../../Topics/Hardware.md) (2), [Artificial intelligence](../../Topics/Artificial%20Intelligence%20(AI).md) (1)
> **Analogies:** such as (5), for example (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Luring with honeypots](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/luring-with-honeypots?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/luring-with-honeypots?u=76281980&t=0)** - [Educator] A honeypot is a system set up to lure a would-be attacker with the goal of observing their behavior. Organizations set up a honeypot to mimic the real target so that we can learn attack methods in order to better protect the real network. A honeypot is also used to gather forensic evidence that may be required to aid in the apprehension or prosecution of intruders. Now, where you put your honey pot will depend on your objectives. A honeypot can be inside the land to help monitor for possible insider threats. You can also put the honeypot in the DMZ so that you can receive an early warning of a possible attack. You can even put a honeypot outside the network as a tasty treat for a would-be attacker. Placing a honeypot outside the network will provide plenty of malicious attacks to observe. Now, there are some best practices when setting up a honeypot. You want to keep the system as generic as possible. You'll want to put interesting data in the system to appear as if they hit a valuable target, but be careful in how you design your system. If you soup up the system too much, an attacker may disconnect.
>
> **[1:34](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/luring-with-honeypots?u=76281980&t=94)** And if you have too many traps, this might inspire the hacker community to come back in a more aggressive manner. In addition, while we use a honeypot to observe behavior, keep in mind that information you obtain may not be admissible in court. A honeypot, many times, is part of an [Intrusion Detection](../../Skills/Network%20and%20System%20Administration/Intrusion%20Detection.md) system, but keep in mind the main focus is on gathering information. Once an intruder breaks into a system, many times, they will come back for subsequent visits where more information can be monitored and saved. Once you've gathered the information, use those log files to analyze the data. From the logs, we can glean some information, such as, is it a human or an automated system, or even malware? For example, a human will be slow, have misspellings, and directs commands using previously gained knowledge of the targeted network. An automated attack will be fast, no misspellings, more of a shotgun approach, trying everything, such as where is the attacker? What is their target? What operating system did they try to target, and what are the vulnerabilities? What could be their ultimate goal? Vandalism, data exfiltration, or just a test to see how far they can go into your system. Now, let's test your knowledge.
>
> **[3:11](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/luring-with-honeypots?u=76281980&t=191)** Imagine you are a network administrator for an enterprise network. Describe reasons why you would use a honeypot in an organization. You can record your answer on the challenge worksheet. We can also find out other information.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Intrusion Detection](../../Skills/Network%20and%20System%20Administration/Intrusion%20Detection.md) (1)
> **Analogies:** such as (2), for example (1), imagine (1)
> **Warnings:** keep in mind (2), warning (1), be careful (1)
> **Prerequisites:** set up (2), required to (1)
> **CLI Commands:** find (1)
> **Env Vars:** dmz (1)
> **Definitions:** is a  (1)
> **Speakers:** - [educator] (1)

#### [Examining honeypot findings](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/examining-honeypot-findings?u=76281980)

> [!transcript]- Transcript
>
> **[0:01](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/examining-honeypot-findings?u=76281980&t=1)** - [Narrator] Many times, if you get an out of the box honeypot, it contains logging capabilities. The honeypot acts as a sniffer and gathers data while it's traveling through the network and in the honeypot. Now that information can be stored and then used for forensic purposes. Let's take a look. Here, I have a pre captured packet that we can use to dig down and see some of the evidence contained in the capture file. I've opened it up in [Wireshark](../../Skills/Cybersecurity/Wireshark.md), a free protocol analysis tool. Now, when you take a look at a capture file or a log file or any evidence that you get where you're concerned about an indication of compromise, the information doesn't always stand out. You have to take a look and then do further analysis. For this, what I'm going to do is go to [Statistics](../../Skills/Data%20Science/Statistics.md) and conversations. Now, once here, I'll go to TCP, and then I'm going to sort by port A, because what I'm looking for is specific ports that could be associated with malicious activity. Now I'll scroll down, and here I'm concerned about port 6,000. And there's one more port that I'm concerned about, port 8585. So when you're not familiar with the ports and why they're being used, it's best to investigate. So I've looked up Port 6,000,
>
> **[1:34](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/examining-honeypot-findings?u=76281980&t=94)** and here we see it's identified with Trojan behavior. Now I'll scroll down and you can see there's other information that's not related to Trojan behavior, but it's still worth taking a look. Another port that I was concerned about was port 8585. And here speedguide tells us, this, again, is identified with Trojan activity. Now we don't stop there because we really want to see if there is some type of Trojan activity or other malicious activity. So what I've done is I uploaded the file into Virus Total. Virus Total is very handy, and what it does is it goes through and tries to detect unusual or suspicious behavior or viruses. And when we take a look at this, we can see there's information that's interesting contained in this capture. So Virus Total scans for viruses, but it also has a built-in [Intrusion Detection](../../Skills/Network%20and%20System%20Administration/Intrusion%20Detection.md) system engine in the backend. And here we see one vendor's identified a worm, but nothing else. But let's go to the details right here and we'll scroll down. And this will have other information about DNS requests, interesting HTTP requests. And down below you see some snort alerts and suricata. Now here we can see snort alerts. And within those alerts you see sensitive data transmitted
>
> **[3:09](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/examining-honeypot-findings?u=76281980&t=189)** across the network, potentially bad traffic, and executable code was detected. And there's other information as well. And here we see Suricata says a network Trojan was detected. So it's important to recognize that a honeypot can tell us a lot of information about a potential attack. Now let's take a look at a couple of sites with information on honeypots. Now here's one site, Project Honeypot. It has a lot of valuable information that's found within the honeypots. I'll go to the About Us tab, and here it talks about Project Honeypot. This is a system that identifies spammers and spam bots, and it's really important to gather this information as spam is dangerous and accounts for about 96% of the ransomware attacks today. There's also a lot of statistics and you can scroll down and see information about top five countries for harvesting, spam sending, and other information such as dictionary attacks. And here's a list of malicious IP addresses that you can take a look at. This is limited to the top 25. You'd have to an account and log in to see the entire list, which is very large. I'm at this website that tells us a little bit
>
> **[4:42](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/examining-honeypot-findings?u=76281980&t=282)** of information gleaned in a blog about some stats found on most commonly guessed passwords and most commonly used user ID. Here we'll see some of the most commonly guessed passwords, and those include admin, default, and root. In addition, you see some of the most commonly used user IDs, root, test, and user. Of course, those are the ones we want to avoid using in our system. We want to create strong passwords so that they're not easily guessed. Okay, now let's test your knowledge. We know that honeypots can provide a generous amount of information on methods used by malicious actors. What kind of information do you think we might find when we investigate the activity found in a honeypot? You can record your answer on the challenge worksheet.
>
> **[5:46](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/examining-honeypot-findings?u=76281980&t=346)** The bottom line is that today there are many ways attackers can gain access into our networks. Many times, an attacker's going to try to exploit a vulnerability such as using a weak or predictable password. It's best to be aware of possible malicious activity that can lead to an attack, and that is why a honeypot is yet another method that can help defend the network.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Statistics](../../Skills/Data%20Science/Statistics.md) (2), [Wireshark](../../Skills/Cybersecurity/Wireshark.md) (1), [Intrusion Detection](../../Skills/Network%20and%20System%20Administration/Intrusion%20Detection.md) (1)
> **UI Navigation:** go to (4), scroll down (4)
> **Ports:** port 6 (2), port 8585 (2)
> **Env Vars:** tcp (1), dns (1), http (1)
> **Analogies:** such as (2)
> **Best Practices:** it's best to (2)
> **CLI Commands:** find (1)
> **Definitions:** is a  (1)

#### [Challenge: Exploring honeypot data](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/challenge-exploring-honeypot-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/challenge-exploring-honeypot-data?u=76281980&t=0)** - [Instructor] Let's do a challenge. Now one of the jobs of a network administrator is to investigate unusual or suspicious traffic, typically in response to a possible cyber attack, such as a malware infection or a data breach. Many times we're searching for indicators of compromise, which includes evidence related to malicious activity identified on a system or a network. In this challenge, I'll show you a few simple ways to investigate possible indicators of compromise along with a few things to look for when hunting for network threats and malicious activity. First, I'll show you where I obtain the file. Now go to malware traffic analysis, which is the site dedicated to investigating captures with malware infections. And when you take a look at this, we're going to drill down to the page 2017/01/28, and the file is right here, which if you want, you can follow along. And once you download it, you'll need the password, which is infected. Now I downloaded the file and opened it in [Wireshark](../../Skills/Cybersecurity/Wireshark.md), and this is completely optional, but you can do the same, and you can do a spot check to see if the capture contains malicious activity. Now, for this challenge, complete the following: You'll Discover VirusTotal, and I want you to look for specific information
>
> **[1:35](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/challenge-exploring-honeypot-data?u=76281980&t=95)** on VirusTotal. You'll investigate Snort and Suricata alerts. You'll also explore resources on CloudShark, and we'll investigate further by going to websites that will help describe possible indicators of compromise. So follow the instructions as listed on the challenge worksheet. This challenge should take about 10 minutes. Good luck.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Wireshark](../../Skills/Cybersecurity/Wireshark.md) (1)
> **UI Navigation:** go to (1)
> **Analogies:** such as (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (upbeat music) (1)

#### [Solution: Exploring honeypot data](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/solution-exploring-honeypot-data?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/solution-exploring-honeypot-data?u=76281980&t=0)** - [Instructor] Okay, now let's check our work. The first thing you are to do is to go to VirusTotal and discover a little bit about what VirusTotal is and how it can help us identify malicious activity. There's a splash screen and this is where you would upload a file, a URL, or some other information that would analyze the suspicious file. And I went to the about us page and it talks about VirusTotal being a free service that analyses files and URLs for malicious activities such as viruses, worms and trojans and other malicious content. And I do use it quite a bit. So what we also then did was go to VirusTotal where I uploaded the questionable file. So when we first take a look at this, I've asked you, "Have any vendors or sandboxes flagged this file as malicious?" And here, we could see that no security vendors and no sandboxes flagged this file as malicious. However, we're going to go to the details tab. Now we'll select this and now we'll find a little bit more information. Because on the back end of VirusTotal, there is an intrusion-detection-system engine that identifies malicious and suspicious behavior. So we'll scroll down here. And here, we can see some of the alerts and you can pick any of those. I wanted you to take a look at five possible alerts
>
> **[1:36](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/solution-exploring-honeypot-data?u=76281980&t=96)** that you might want to look into, potentially bad traffic, attempted user privilege gain, a network trojan was detected, attempted denial of service and potentially bad traffic. Next, you were to go to CloudShark. And within CloudShark, I've already uploaded this traffic-analysis-exercise file for you and I want you to see what's available at CloudShark. Now when we take a look at this, you are to drop down analysis tools and I'll drop this down. And here, we can see threat assessment. We'll open this up. And here, we can see the threat assessment summary for this packet capture. The threat assessment summary shows that there is a 60% chance that there is a high-severity threat within this packet capture. Now what we can also then do is go here, open advanced analysis and we'll select that. Now once you get into this, now we can take a look at seeing what type of activity there was and you can scroll down. And here, we want to take a look at, scroll down to the following marker, 5:55:27. And right here is where we see the ransomware, Cerber Onion Domain Lookup. We'll select that one time. And here, we can see some of the signatures in the alerts section.
>
> **[3:10](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/solution-exploring-honeypot-data?u=76281980&t=190)** And I'll just scroll down here. And here, you can see the details again mirroring what VirusTotal saw. And here, we see that a network trojan was detected and also potentially bad traffic. Now remember that was just one part of this whole capture, so there's a lot of other indicators within this. Now we'll go to the analysis tools and I'll select DNS activity. I'm going to select query list and open in a new window, which will take us here. Now once in here, I'm going to take a look at some of the queries that were issued. And here, we see two queries that I wanted to take a closer look and see what information I could find on tyu.[benme.com](https://benme.com) and then the other one, api.[blockcypher.com](https://blockcypher.com). Now what you do is if you do find something, you want to do a little more analysis on, I start doing a query. I do a [Google](../../Glossary/Service/Google.md) search and try to find more information. So we'll go here to this one right here, Hybrid Analysis. And here, we see the URL. And I'm going to scroll down here. And the antivirus results show not really much going on. However, we'll scroll down here and there we see the Falcon Sandbox reports showing that there is malicious activity. And then we'll go to this one here where I wanted to show you an [alienvault.com](https://alienvault.com). And with the indicator facts,
>
> **[4:43](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/solution-exploring-honeypot-data?u=76281980&t=283)** this shows 970 malicious files are communicating. And the last question, is "Knowing what you found in the preliminary investigation, how will you proceed?" How you would proceed is by getting your team together and locking down and locking out that type of malicious activity. I hope you enjoyed this challenge.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google](../../Glossary/Service/Google.md) (1)
> **UI Navigation:** go to (6), scroll down (6)
> **CLI Commands:** find (4)
> **URLs:** [benme.com](https://benme.com) (1), [blockcypher.com](https://blockcypher.com) (1), [alienvault.com](https://alienvault.com) (1)
> **Env Vars:** url (2), dns (1)
> **Definitions:** is a  (2), is an  (1)
> **Ports:** :55 (1), :27 (1)
> **Exercise Files:** exercise file (1)


### 2. Isolate the Network

[↑ Back to Table of Contents](#table-of-contents)

#### [Segmenting using routers and VLANS](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/segmenting-using-routers-and-vlans?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/segmenting-using-routers-and-vlans?u=76281980&t=0)** - [Instructor] Properly segmenting the network using routers and VLANs provides isolation and protection of the subnetworks. Let's explore this concept. First, we'll talk about the differences between a switch and a router. Switches are Layer 2 devices that switch traffic between computers on a [local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md). They use a MAC address to identify the hosts, and switches encapsulate frames in the proper format. Routers are Layer 3 devices that route traffic between networks. They use an IP address to identify hosts, and routers logically segment the networks. Routers provide a logical separation between networks and can filter traffic using access control lists. However, we can also use switches to segment networks by creating virtual local area networks. First, let's talk about how a traditional switch works on a LAN. When using a switch, devices are physically tethered to that switch. Off of that switch is a single broadcast domain, which means every device that's attached to the switch will see the broadcast. As you can see, the traffic on LAN 1 is physically separate from LAN 2, and the two are separate networks. To get from LAN 1 to LAN 2, the traffic must go through a router. Using a VLAN removes the physical barrier
>
> **[1:34](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/segmenting-using-routers-and-vlans?u=76281980&t=94)** and treats the hosts as if they are all part of the same subnetwork. This logically separates networks within networks and creates smaller broadcast domains. Although it seems as if a VLAN is on the same network, each VLAN is a separate subnetwork with its own IP address. Now, here we can see three computers illustrated in red, and they would all be part of the same virtual local area network. However, they are not all attached to the same switch. VLANs logically separate networks, and as a result, for any traffic to go from the red VLAN to the green VLAN, they must use a router. VLANs offer a number of advantages over traditional LANs. One is performance by creating smaller broadcast domains. We also use a VLAN for voiceover IP. Now, this is common today. With a VoIP VLAN, we can treat the VoIP traffic differently and prioritize the traffic. This will help prevent delays in delivering voice packets and reduce latency and jitter. We can also create [Virtual Work](../../Skills/Software%20Development/Virtual%20Work.md) groups and provide additional isolation. For example, to prevent the manufacturing employees from viewing YouTube videos, you can create a VLAN that doesn't allow internet access but is trunked to the main network. And VLANs can provide security.
>
> **[3:08](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/segmenting-using-routers-and-vlans?u=76281980&t=188)** They can also be used to restrict access between VLANs. We can also implement wireless constraints by ensuring a user assigned to a specific VLAN will always connect to that VLAN regardless of location. Now let's test your knowledge. List three benefits of using a VLAN. You can record your answer on the challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md) (2), [Virtual Work](../../Skills/Software%20Development/Virtual%20Work.md) (1)
> **Env Vars:** vlan (11), lan (5), mac (1)
> **Definitions:** is a  (2)
> **Analogies:** for example (1)
> **Speakers:** - [instructor] (1)

#### [Configuring VLANS](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/configuring-vlans?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/configuring-vlans?u=76281980&t=0)** - [Tutor] VLANs are commonly used on a [local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md) as they have many benefits. In this segment, we'll review the steps taken to configure a VLAN on a switch. But first, let's talk about the five main types of VLANs A data VLAN handles user-created data. A voice VLAN carries Voice over IP traffic and is given a higher transmission priority. A default VLAN is created automatically upon boot, and includes all interfaces on the switch. A management VLAN is used to manage and interact with the switch, and a native VLAN moves untagged traffic across a trunk line. Now, to configure a VLAN, you'll first need to decide what type of VLAN you'll need, typically a voice or data VLAN. For example, we want to create vlan 30 and name the VLAN "students," and we've created some other ones as you see here. Then, you'll need to assign the appropriate switch ports so that the switch knows how to handle the data. And because the VLAN represents a subnetwork on a network, you'll need to assign the network address for the VLANs, and then you'll need to configure the switch ports to carry different VLAN traffic. Now, VLANs communicate through switches,
>
> **[1:35](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/configuring-vlans?u=76281980&t=95)** and the switch must be configured to allow VLAN traffic to pass between two switches, by using what's called a trunk line. Let's explore this. On a switch, the default for a port is access mode. Now this carries traffic of a single VLAN and regular ethernet frames from host to switch. A trunk port or trunk line is a link between switches that can carry traffic for multiple VLANs. To use a trunk line, a switch must be configured to allow trunking, and here we see the command to enable trunking on, "interface FastEthernet0/1". VLANs must also be tagged. They're identified by using either inner switch link ISL or IEEE802.1Q.
>
> **[2:39](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/configuring-vlans?u=76281980&t=159)** Then when a switch receives data from a workstation, it tags the data with a VLAN identifier, so that the switch knows where it belongs. Now, VLAN tags are incorporated into a frame. Let's compare the difference between a standard ethernet frame and one that's tagged. Here we see the standard ethernet frame, it's got the source and destination MAC address, type/length, and data. When VLAN tagging is used, right in the center of the frame is the tag. Now let's test your knowledge. Compare the difference between an access port and a trunk port. You can record your answer on the Challenge worksheet. One last thought, because it's important to keep the database updated, Cisco devices use VLAN Trunking Protocol or VTP, and this is used to propagate VLAN information to all the switches. VLAN Trunking Protocol maintains consistency throughout the network by synchronizing VLAN information.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md) (1)
> **Env Vars:** vlan (21), isl (1), ieee802 (1), mac (1), vtp (1)
> **Prerequisites:** you'll need (4), configure (3)
> **Definitions:** is a  (1)
> **Analogies:** for example (1)
> **Speakers:** - [tutor] (1)

#### [Creating server and domain isolation](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/creating-server-and-domain-isolation?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/creating-server-and-domain-isolation?u=76281980&t=0)** - [Instructor] Within any network, there can be attacks, such as malware, ransomware, and data exfiltration. How do we protect our networks from these threats? Well, one way is by using server and domain isolation. This zero-trust model provides an additional layer of protection by requiring IPsec authentication and encryption for communication within the domain. Now let's step through how this works. Computers within the domain can communicate with one another. However, any request for communication from computers that are outside of the isolated network are ignored. Server and domain isolation can defend against hackers, prevent malware attacks, and provide a means to encrypt data between computers, all of which can help satisfy regulatory requirements. Now, key players in creating isolation include IPsec, [Active Directory](../../Skills/Network%20and%20System%20Administration/Active%20Directory.md), and Kerberos. First, let's discuss IPsec. Internet Protocol Security, or IPsec, offers policy-based security that can provide peer authentication. IPsec is not a single protocol, but a framework, that provides a set of security processes that have three main functions.
>
> **[1:36](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/creating-server-and-domain-isolation?u=76281980&t=96)** The encapsulating security payload is a combination encryption and authentication protocol. The authentication header provides support for [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) and authentication of IP packets. And key management. IPsec manages the keys to ensure that they are not intercepted or used by unauthorized parties, using Internet Key Exchange, or IKE. To create server and domain isolation, authentication is accomplished through a common trust model, in this case, membership in an Active Directory domain. So let's talk about Active Directory. Active Directory is a directory service that is part of the [Windows Server](../../Skills/Network%20and%20System%20Administration/Windows%20Server.md) operating system that provides authentication and authorization to systems and services on a network. Active Directory enables the network administrator to manage permissions within the domain for objects, such as users and computers to access network resources. And we also need Kerberos. Kerberos is the protocol built within Active Directory that provides strong authentication and is built on symmetric key encryption. Kerberos is used by IPsec for Internet Key Exchange authentication. So let's take a look
>
> **[3:09](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/creating-server-and-domain-isolation?u=76281980&t=189)** at how we can implement server and domain isolation. I'm here in [Windows](../../Glossary/Service/Windows.md) Administrative Tools, and I'm going to go to Windows [Defender](../../Skills/Network%20and%20System%20Administration/Microsoft%20Defender.md) Firewall with Advanced Security. Now, in this case, I'm going to go to Connection Security Rules and create a new rule. Now here we have some choices. For example, we could select server-to-server. For example, IPsec could be used to encrypt traffic between two servers, such as between two branch offices. Now in this case, I'll select Isolation, and then I'll select Next. Now, which type of authentication? In this case, I'm going to select Require authentication for inbound and outbound connections. Now, this is a strong method of authentication, as both inbound and outbound connections must be authenticated to be allowed. Now we'll go to Next, and here we ask, what authentication would you like to use? I'll select Computer and user, and this is going to use Kerberos V5, restrict communications to connections from domain-joined users and computers. When does this rule apply? Well, I'll just keep the defaults. And here we have a chance to name our rule, and I'll just call it Domain Isolation, but you can name it anything that you feel is appropriate and also add a description.
>
> **[4:45](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/creating-server-and-domain-isolation?u=76281980&t=285)** So now let's test your knowledge. What are three key elements required when creating server and domain isolation? You can record your answer on the challenge worksheet. To provide a little bit more information, I'm at this website, Domain Isolation Policy Design, where you can read a little bit more on policy design and best practices. And I'm at this webpage where you can learn more on how to secure network traffic between two servers using IPsec.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Active Directory](../../Skills/Network%20and%20System%20Administration/Active%20Directory.md) (6), [Windows](../../Glossary/Service/Windows.md) (2), [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) (1), [Windows Server](../../Skills/Network%20and%20System%20Administration/Windows%20Server.md) (1), [Defender](../../Skills/Network%20and%20System%20Administration/Microsoft%20Defender.md) (1)
> **Analogies:** such as (3), for example (2)
> **Definitions:** is a  (3)
> **UI Navigation:** go to (2)
> **Env Vars:** ike (1)
> **Speakers:** - [instructor] (1)

#### [Translating the network address](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/translating-the-network-address-20644047?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/translating-the-network-address-20644047?u=76281980&t=0)** - [Instructor] IPv4 was standardized in 1981. I'm here at this site where you can see the original request for comments. IPv4 is a 32 bit address represented in dotted decimal. If we think about the potential address space, it would be two to the 32nd. Let's ask [Google](../../Glossary/Service/Google.md). Well, here we see a pretty large number, and in 1981, this was a large number. However, the reality is that scientists knew early on that we would run out of address space. Efforts to conserve address space began soon after the internet became public in 1992. In 1996, RFC 1918 outlines a method called private [IP Addressing](../../Skills/Network%20and%20System%20Administration/IP%20Addressing.md) that became a standard way to provide IP addressing for inside of a [local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md). RFC 1918 outlines three specific groups for private IP addressing. The addresses are divided into groups as follows, for class A, class B, and class C. Private IP addresses are unregistered, and they cannot exist outside of the local area network. So what do we mean by being unregistered? Well, any device on the internet will use a public address,
>
> **[1:34](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/translating-the-network-address-20644047?u=76281980&t=94)** and no two hosts can have the same address. The American Registry for Internet Numbers, or ARIN, registers IP addresses, and your ISP will assign you your own unique IP address. You can also look up someone's IP address by going to an app such as this, Google Admin Toolbox, where I put [discordapp.com](https://discordapp.com), and press enter. And there you can see the IP addresses below. We know that private IP addresses are only used on a local area network. In order to get to the internet, a host on the inside of a lan must go through a router and be translated into a public IP address. Network address translation operates on a router, and converts a private IP address to a public address and vice versa. Let's see how this works. In the search bar, I typed what is my IP, and I came to this website. And there you'll see an IP address. My IP address is as follows. However, that's not my private IP address. Let's go to the command line and see what my private IP address is. I've issued this command, and here we see my private IP address. When communicating on the network, any external host will only see the public IP address. Now, the benefits of this is it provides an additional layer of security
>
> **[3:08](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/translating-the-network-address-20644047?u=76281980&t=188)** by concealing the entire internal network behind that address. Let's test your knowledge. List the range of private IP addresses for class A, class B, and class C. You can record your answer on the challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [IP Addressing](../../Skills/Network%20and%20System%20Administration/IP%20Addressing.md) (3), [Local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md) (3), [Google](../../Glossary/Service/Google.md) (2)
> **Env Vars:** rfc (2), arin (1), isp (1)
> **Documentation:** rfc (2)
> **URLs:** [discordapp.com](https://discordapp.com) (1)
> **Tools:** command line (1)
> **UI Navigation:** go to (1)
> **Definitions:** is a  (1)
> **Analogies:** such as (1)

#### [Recognizing perimeter networks](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/recognizing-perimeter-networks-20644049?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/recognizing-perimeter-networks-20644049?u=76281980&t=0)** - [Lecturer] Malicious actors are constantly trying to gain access to our networks. One way to defend against a direct attack is by using a perimeter network. This provides a barrier between a trusted network and an untrusted network, such as the internet. The barrier isolates the internal network. Isolation occurs by configuring a demilitarized zone or screened subnet. Now, this is where the traffic is filtered by a firewall placed in between the outside world and the [local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md). For example, the DMZ might be used to house a mail or a web server. The DMZ is also a great place to put a honeypot to trap hacking attempts. Now, the DMZ can be designed in a few ways. One way is, as we see here, which is called multi-homed or three-legged firewall. Now, there are a couple concerns about this configuration. The firewall must be able to handle all the traffic going to the DMZ as well as the internal network. It's essentially a single point of failure. A more secure approach is to use a DMZ with two firewalls. The web and mail servers are accessed by external as well as internal users, but they don't need to communicate with each other. The front-end firewall must be configured
>
> **[1:35](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/recognizing-perimeter-networks-20644049?u=76281980&t=95)** to allow traffic destined for the DMZ only. And the backend or internal firewall should allow traffic from the DMZ to the internal network. Now, it's important to periodically test to ensure that the firewall is blocking unwanted traffic. Now, I've gone to this site because I wanted to show you that there are a lot of different resources that you can use to scan your networks. There's OpenVAS and this is what we're using here in Pentest Tools, and then there's [Nmap](../../Glossary/Tool/Nmap.md). So in this case, you can run a light scan for free, two per day. And I did, and what I did scan was scanme.[nmap.org](https://nmap.org). Now that's okay, they want you to scan Nmap organization houses that, and it's a vulnerable server, so we can take a look here. And it shows us all of the vulnerabilities that were found. And I'll scroll down here. And it also shows you exposed ports. So these contain vulnerabilities, and you want to make sure that if you're using methods to protect your network, you need to periodically test to make sure they're working. Okay, now let's test your knowledge. While creating a logical drawing on the network, you notice that there is no DMZ and you're concerned that this puts your organization at risk. You approach your manager to share your findings. Explain the benefits of utilizing a perimeter network.
>
> **[3:13](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/recognizing-perimeter-networks-20644049?u=76281980&t=193)** You can record your answer on the challenge worksheet. Now, there's a couple other considerations with the DMZ. When there's heavy traffic, load balancers can be used in the DMZ to reduce traffic on the main LAN while accessing the application servers. And in addition to having two firewalls, it's suggested that there should be two different vendors as an even more layered approach. And our discussion focuses on perimeter networks. You might want to keep in mind that the idea of a DMZ can be used inside the network as well to provide isolation.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Nmap](../../Glossary/Tool/Nmap.md) (3), [Local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md) (1)
> **Env Vars:** dmz (11), lan (1)
> **CLI Commands:** make (2)
> **Analogies:** such as (1), for example (1)
> **URLs:** [nmap.org](https://nmap.org) (1)
> **UI Navigation:** scroll down (1)
> **Definitions:** is called (1)
> **Warnings:** keep in mind (1)

#### [Configuring NAT](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/configuring-nat?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/configuring-nat?u=76281980&t=0)** - [Instructor] Network Address Translation works on a router and converts a private IP address to a public IP address and vice versa. NAT is used on most networks, as it offers the ability for every host in an organization to have a public IP address. It also provides an additional layer of security by concealing a host's actual IP address. NAT is used in one of three ways. Static NAT is a one-to-one mapping between a private and public IP address. Dynamic NAT is similar to Static NAT, however, it uses a pool of addresses that are dynamically assigned. NAT Overloading or port address translation [Forms](../../Skills/Web%20Development/Forms.md) a unique public IP address and port number combination. Now, here we see a basic configuration for network address translation on a router. During configuration, the interface will be either NAT inside or NAT outside, along with a set of rules for translating the IP addresses. Now, understand that using either static or dynamic NAT will require enough IP addresses to do a one-to-one translation, however, this isn't the case anymore. An organization may need 1,000 or 5,000 or more IP addresses. So, how do we overcome this and make that translation?
>
> **[1:35](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/configuring-nat?u=76281980&t=95)** We use NAT overloading or port address translation. Port address translation uses an IP address and port number combination. Let's step through the process. Here, we see two internal hosts that need to access the internet. They can both use the public IP address. When they hit the router, the router will search for an available port and attach it to the public IP address as shown. So, what about using NAT in an IPv6 environment? Well, as many organizations migrate to IPv6, this may ultimately reduce the need for NAT, as the address base for IPv6 is extensive. However, many may still choose to use NAT as a method to provide [Privacy](../../Skills/Data%20Science/Privacy.md) by concealing the IP addresses of the hosts on a LAN. So, now let's test your knowledge. What's the difference between NAT and PAT? You can record your answer on the Challenges worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Forms](../../Skills/Web%20Development/Forms.md) (1), [Privacy](../../Skills/Data%20Science/Privacy.md) (1)
> **Env Vars:** nat (14), lan (1), pat (1)
> **CLI Commands:** make (1)
> **Definitions:** is a  (1)
> **Analogies:** similar to (1)
> **Speakers:** - [instructor] (1)


### 3. Secure the Cloud

[↑ Back to Table of Contents](#table-of-contents)

#### [Summarize cloud concepts](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/summarize-cloud-concepts?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/summarize-cloud-concepts?u=76281980&t=0)** - [Instructor] For many organizations, the cloud is an extension of the network. In this segment, we'll review the types of [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) available for businesses and consumers. Today, the concept of [Cloud Computing](../../Topics/Cloud%20Computing.md) is pervasive and is used by nearly everyone. Cloud computing is accessing network resources, such as [Hardware](../../Topics/Hardware.md) and software services, from a provider on the internet. While some services and data are accessed locally, for example, a server on the [local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md), many see the benefits of having access to data and services from anywhere in the world. There are several types of cloud delivery models for businesses or consumers that are public, private or hybrid. The three main types of cloud services are [infrastructure as a service](../../Glossary/Concept/IaaS.md), [platform as a service](../../Glossary/Concept/PaaS.md) and [software as a service](../../Glossary/Concept/SaaS.md). I'm here at this site where we can see a graphical representation of the three main services. First, there's infrastructure as a service and this helps supply your infrastructure needs, such as storage, computing and network resources. Platform as a service encompasses all those things in infrastructure as a service, but gives you an ability to create an application that includes the environment, development tools and the operating systems.
>
> **[1:33](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/summarize-cloud-concepts?u=76281980&t=93)** And software as a service encompasses all those things necessary such as platform as a service and infrastructure as a service and provides the ability for you to access hosted applications, such as [Microsoft Office](../../Skills/Web%20Development/Microsoft%20Office.md) 365. I'm here at this webpage where we can see some common software as a service examples, and there are plenty of them. Here's the list, but let's talk about just a few of those. Common cloud services include Apple iCloud. This provides online storage, backup and synchronization of all your data. This feature helps to keep all your Apple devices up to date. [Google Drive](../../Skills/Software%20Development/Google%20Drive.md) provides personal storage and collaboration tools and you have the ability to create documents, spreadsheets and slides. Dropbox has been around since 2007 and provides the ability to synchronize and store files along with collaboration with your coworkers. To bring it all together, Chromebook is something that a lot of us use, because it's a laptop used for both productivity and entertainment needs where you access pretty much everything via the cloud. Now, let's test your knowledge. For many organizations and individuals, the cloud is an extension of the network. Discuss the three main types of cloud services. You can record your answer on the challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) (4), [Infrastructure as a service](../../Glossary/Concept/IaaS.md) (4), [Platform as a service](../../Glossary/Concept/PaaS.md) (3), [Software as a service](../../Glossary/Concept/SaaS.md) (3), [Cloud Computing](../../Topics/Cloud%20Computing.md) (2)
> **Analogies:** such as (4), for example (1)
> **Definitions:** is an  (2)
> **Code Identifiers:** icloud (1)
> **Speakers:** - [instructor] (1)

#### [Connecting to the cloud](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/connecting-to-the-cloud?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/connecting-to-the-cloud?u=76281980&t=0)** - Network administrators are tasked with managing all aspects of the network. However, network boundaries have blurred. In this segment, we'll outline the relationship between local, fog and cloud resources. Let's outline each of the components so you are aware of the complexity. A [local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md) is a private network in a localized area that an organization or individual owns, controls and manages. [Cloud Computing](../../Topics/Cloud%20Computing.md) is accessing network resources, such as [Hardware](../../Topics/Hardware.md) and software services, from a provider on the internet. Today, there are multiple options for cloud connectivity. You can have a dedicated WAN connection along with vendor options such as [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) Interconnect, or IBM Cloud Direct Link. Businesses constantly collect data and use a good deal of the data for [Statistical Analysis](../../Skills/Data%20Science/Statistical%20Analysis.md), [Forecasting](../../Skills/Data%20Science/Forecasting.md), and data analytics. The cloud represents opportunity, growth, and productivity. The cloud is a resource somewhere else, and the problem with the cloud is simply distance. Cloud servers have the power to process and mine large data sets, but they are too far away to process data and respond in real time, especially if an organization is using mission-critical data
>
> **[1:35](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/connecting-to-the-cloud?u=76281980&t=95)** and situations where milliseconds can have fatal consequences. For example, data might be used in a healthcare setting for diagnosis and treatment of patients, or for vehicle-to-vehicle communications to prevent collisions and accidents. Because of the distance, the cloud model can be a problem in environments where operations are mission-critical or internet connectivity is less than ideal. One solution to deal with the distance is to distribute the computing requirements and bring processing closer to the edge of the network, reducing the amount of data that is sent to the cloud for processing and analysis. Bringing computing resources and application services closer to the edge is fog computing. Fog computing is a combination of hardware and software solutions that decentralizes the cloud. It monitors and analyzes [Real-Time](../../Skills/Database%20Management/Real-Time.md) data from network connected things and then they take action. The fog reduces data analysis time from minutes to seconds. As the networks expand, we need to be aware of the potential of an attack on all levels of the network. That includes local, fog and cloud resources, as each one can represent an attack vector. Now, let's test your knowledge. Compare the difference between local, fog and cloud resources.
>
> **[3:10](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/connecting-to-the-cloud?u=76281980&t=190)** You can record your answer on the challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hardware](../../Topics/Hardware.md) (2), [Local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md) (1), [Cloud Computing](../../Topics/Cloud%20Computing.md) (1), [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (1), [Statistical Analysis](../../Skills/Data%20Science/Statistical%20Analysis.md) (1)
> **Definitions:** is a  (3)
> **Analogies:** such as (2), for example (1)
> **Env Vars:** wan (1), ibm (1)
> **Warnings:** be aware (1)
> **Speakers:** - network (1)

#### [Outlining virtualized technology](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/outlining-virtualized-technology?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/outlining-virtualized-technology?u=76281980&t=0)** - [Instructor] Virtualization uses the [Hardware](../../Topics/Hardware.md) of a single device and shares the processing, memory, and storage among multiple [Virtual Machines](../../Skills/Cloud%20Computing/Virtual%20Machines.md). In this segment, we'll review virtualization concepts related to cloud technologies. A virtual platform requires at least three components. We'll need the host hardware. Now this represents the platform that will host the virtual environment. Another essential element is the hypervisor or virtual machine monitor. This manages the virtual machine environment and facilitates interaction with the computer hardware and the network, and the guest operating systems. This represents the operating systems installed under the virtual environment. Now, there's two ways to look at virtualization. You could use either hosted or bare metal. Hosted is installed onto a host operating system. Any virtual machines that are created are a guest and ride on top of the native operating system. Examples of host-based hypervisors include VMware Workstation, Parallels, and Oracle VirtualBox. In contrast to the host-based model, a bare metal model isn't riding on top of a native operating system. Instead, the virtualization software is installed directly
>
> **[1:34](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/outlining-virtualized-technology?u=76281980&t=94)** on the hardware. In an enterprise network, it's common to use a bare metal virtual platform. Once the hypervisor is installed, the virtual machines can then be installed. The resources are then managed by the hypervisor. Bare metal applications include VMware ESXi server, Citrix Send server, and [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md)'s Hyper-V. One concept that is now part of the networking environment is the use of [Cloud Storage](../../Skills/Cloud%20Computing/Cloud%20Storage.md) containers. Containers provide a simplified, secure method to provision-specific infrastructure requirements and are a lightweight alternative to virtual machines. Cloud containers are referred to as buckets or blobs that can host data objects, which are the equivalent of files in a local file system. In addition, a container can have customizable [Metadata](../../Skills/Web%20Development/Metadata.md) attributes. Containers also have an advantage of enforcing resource separation at the operating system level. On the left hand side, we see how virtual machines virtualize a machine down to the hardware layers and use a hypervisor to manage the machines. On the right, we see how containers virtualize the software layers above the operating system level and use a container engine to manage the containers. Containers are being widely used in all types of organizations.
>
> **[3:08](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/outlining-virtualized-technology?u=76281980&t=188)** It's essential to monitor security-relevant container activities that include process activity, along with communications, among containerized services, between containerized services, and with external clients and servers. In addition, properly manage all secrets, such as API keys, [Tokens](../../Skills/Web%20Development/Tokens.md), and passwords, to reduce container security risks and vulnerabilities. Now let's test your knowledge. What is the difference between virtualization and cloud containers? You can record your answer on the challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hardware](../../Topics/Hardware.md) (5), [Virtual Machines](../../Skills/Cloud%20Computing/Virtual%20Machines.md) (5), [Microsoft](../../Instructors/Artificial%20Intelligence%20(AI)/Microsoft.md) (1), [Cloud Storage](../../Skills/Cloud%20Computing/Cloud%20Storage.md) (1), [Metadata](../../Skills/Web%20Development/Metadata.md) (1)
> **Env Vars:** api (1)
> **Analogies:** such as (1)
> **Speakers:** - [instructor] (1)

#### [Safeguarding cloud services](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/safeguarding-cloud-services?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/safeguarding-cloud-services?u=76281980&t=0)** - [Instructor] [Cloud Computing](../../Topics/Cloud%20Computing.md) has become extremely popular in the past decade as it represents a flexible and dynamic option for provisioning resources. With cloud computing, an organization can access and manage data and applications from any host anywhere in the world. Even though [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) are offsite, it's essential to monitor the environment. In this segment, we'll review best practices for virtualization and container security. Virtualization and containers are an extension of the network, and security vulnerabilities exist. Some of those include the elastic and flexible nature of virtualization. This actually is a benefit of virtualization, however, it makes it difficult to enforce policies. There is an increased attack surface. Cloud computing has become popular, but this can result in cloud and virtualization sprawl where instances of [Virtual Machines](../../Skills/Cloud%20Computing/Virtual%20Machines.md) and containers become unmanageable. There is a lack of visibility because, unlike locally hosted [Hardware](../../Topics/Hardware.md) and applications, the cloud providers have full control over their infrastructure layer, which is largely hidden from the customer. And secrets management. Poorly managing secrets,
>
> **[1:31](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/safeguarding-cloud-services?u=76281980&t=91)** such as passwords, certificates, and API keys, can lead to a costly breach. There are several best practices for virtualization and cloud asset management, which are similar to managing assets on a [local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md), and those include controlling access. You need to control access only to authorized individuals using robust methods to ensure proper identification of entities. And authorize access using the principle of least privilege. Ensure system integrity by identifying and correcting system flaws. With [Configuration Management](../../Skills/Software%20Development/Configuration%20Management.md), we need to establish and maintain a secure baseline configuration of all images. And with auditing activity, we define the activity to be monitored and issue alerts whenever there is a policy violation. Now, some of these guidelines you might not be familiar with, but some of them are embedded in regulations, such as [PCI DSS](../../Glossary/Standard/PCI%20DSS.md). Now that is [Payment Card Industry Data Security Standard](../../Glossary/Standard/PCI%20DSS.md). There's granular references to how we secure our environments when dealing with cardholder data, and the link is included in your link document, but here it talks about requirements and testing procedures. Now, I've drilled down and what I want to show you is Appendix A1
>
> **[3:05](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/safeguarding-cloud-services?u=76281980&t=185)** where additional PCI DSS requirement for multi-tenant service providers, and that would be your cloud environment. And here it talks about additional requirements for that environment, such as protect and separate all customer environments and data, and facilitate logging and [Incident Response](../../Skills/Cybersecurity/Incident%20Response.md) for all customers. And you could read more about this, but a lot of these are good practice and things that you would do in a local area network as well. Now, let's test your knowledge. What are three good practice activities to secure cloud services? You can record your answer on the Challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Computing](../../Topics/Cloud%20Computing.md) (3), [Cloud Services](../../Skills/Cloud%20Computing/Cloud%20Services.md) (2), [Local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md) (2), [PCI DSS](../../Glossary/Standard/PCI%20DSS.md) (2), [Virtual Machines](../../Skills/Cloud%20Computing/Virtual%20Machines.md) (1)
> **Env Vars:** pci (2), dss (2), api (1)
> **Definitions:** is a  (3), is an  (1)
> **Analogies:** such as (3), similar to (1)
> **Best Practices:** good practice (2)
> **Speakers:** - [instructor] (1)


### 4. Identify Attacks

[↑ Back to Table of Contents](#table-of-contents)

#### [Comparing attack methods](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/comparing-attack-methods?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/comparing-attack-methods?u=76281980&t=0)** - [Presenter] On any network, security controls are needed on multiple levels, as without a layered approach, you could be victim of an attack. Passive attacks are things such as traffic sniffing or scanning, and these are done during reconnaissance to discover information about a network. Active attacks are designed to interrupt service, destroy data, or steal information. Here we see a depiction of the seven-layer OSI model. There is a potential for attacks in every layer of the OSI model. We'll take one more step and separate this and I'll show you that the first two layers, layer one and layer two, are essentially [Hardware](../../Topics/Hardware.md) attacks. Layers three through seven are more directed at software attacks. So now let's go through each layer starting at layer seven, the application layer. The application layer is where we initiate contact with the network. Attacks can include software attacks, and these are designed to exploit some weakness in the code. There could be [Phishing](../../Skills/Software%20Development/Phishing.md) via email or popups, and malware such as viruses, ransomware, Trojans, and worms. The presentation layer is where the data is presented to the application so we can view it. Attacks include forced browsing, and this is also called a failure to restrict URL access.
>
> **[1:38](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/comparing-attack-methods?u=76281980&t=98)** Now, this will allow access to authenticated areas without proper credentials. And then there's an SSL/TLS strip. Now, this is a man-in-the-middle attack, where a malicious actor is between a client and a server. Here we see the attacker in the middle, and the malicious actor will monitor, capture, and control the communication with the goal of obtaining sensitive information such as usernames and passwords. The session layer is responsible for initiating, maintaining, and tearing down a session. A couple of attacks can take place at this layer. Session hijacking is also known as cookie hijacking. It grabs the session key to gain access to the services. A session initiation protocol or SIP flood is where clients are flooded with multiple invite messages in order to take down the phone, and A DNS poison attack, and now this is where fake address records are inserted into the DNS cache so that any request for the address are answered with a fake IP address. The transport layer is responsible for transportation of the data. At the transport layer, there are a few attacks that include port scanning. This is simply a reconnaissance attack
>
> **[3:11](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/comparing-attack-methods?u=76281980&t=191)** to see what ports are open and listening, and a SYN flood. Now, this floods the server with multiple SYN packets with no final acknowledgement. The result is that it overwhelms the server so that legitimate users are locked out. The network layer is responsible for addressing and [Routing](../../Skills/Network%20and%20System%20Administration/Routing.md). In this layer, we can see the following. We can see operating system fingerprinting using ICMP. Now, this again is a passive attack to determine the operating system of the host. There could be routing attacks, which are done to misdirect traffic. An IP spoofing attack is where data appears to be coming from another source. A replay attack is where a malicious actor intercepts credentials and then uses the credentials to gain access to a protected resource. And there are numerous ICMP attacks, such as a smurf attack, which is a distributed denial-of-service attack. At the data link layer, this is where the data is ready to be transmitted onto the network. Here we could see the following. We can see network sniffing, which is simply eavesdropping, and this is common in a [local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md), WPA cracking, which is done on a wireless network to decrypt the encrypted packets,
>
> **[4:46](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/comparing-attack-methods?u=76281980&t=286)** and ARP cache poisoning, which is used in a man-in-the-middle attack. Now, the physical layer is really simply a physical attack, and that can include theft of devices, cutting cables, or a skimming attack, where someone attaches a device to an ATM or a point of sale system to gather credit card numbers. Now let's test your knowledge. List one type of attack that can occur in each layer of the OSI model and you can record your answer on the Challenge worksheet. On a network, security controls are needed on multiple levels, as an attack can happen at every layer of the OSI model.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Routing](../../Skills/Network%20and%20System%20Administration/Routing.md) (2), [Hardware](../../Topics/Hardware.md) (1), [Phishing](../../Skills/Software%20Development/Phishing.md) (1), [Local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md) (1)
> **Env Vars:** osi (4), dns (2), syn (2), icmp (2), url (1)
> **Definitions:** is a  (4), known as (1)
> **Analogies:** such as (4)
> **Speakers:** - [presenter] (1)

#### [Attacking passwords](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/attacking-passwords?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/attacking-passwords?u=76281980&t=0)** - [Instructor] A password is something you know. It's a series of numbers and characters, and it provides access control. It's important to create strong passwords and protect them because if you obtain someone's password, you'll have the same rights as the user. Now, there are a number of different password attacks. Let's talk about a few. One way to do a password attack is by using a keystroke logger. A keystroke logger is either a physical device or software that captures keystrokes. When logging someone's keystrokes, you'll probably get a lot of information, but you might capture a username and password. Password sniffing is pulling the password or hash via packet analysis using an app such as [Wireshark](../../Skills/Cybersecurity/Wireshark.md). Another password attack is a brute force attack. A brute force attack is a trial and error method where thousands and thousands of possible combinations are tried. A dictionary attack is a subset of a brute force attack where all common passwords are tried. Because it's easier to reset a password than to guess or crack one, an attacker might try to reset a password. In this case, the goal is for the attacker to obtain a reset token. And a very common method today is by using
>
> **[1:37](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/attacking-passwords?u=76281980&t=97)** a social engineering attack. Here we see a social engineering email. The attacker has set up a bogus webpage and simply waits for the victim to visit the page and enter new information. The email is carefully crafted. Here it begins with, "As part of our ongoing security efforts, the Landon Hotel has conducted a security audit. We have found that your username and password were previously exposed on other sites. We are requiring you to reset your password in order to continue to have access to your account information." And here's the call to action. There's a hyperlink that will go to the attacker's website, and then once the victim enters the information, the attacker then has your username and password. So, let's review some best practices. One really important one is to avoid using common passwords. Let's take a look at 10 of the most common passwords. I'm here at this site, and I'll just scroll down here, and you can see that they're very simple, 123456, password, 11111. These passwords would most likely be tried first in a dictionary attack. You might also consider using a password manager.
>
> **[3:11](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/attacking-passwords?u=76281980&t=191)** In addition, you should change your passwords periodically. Now, if you need a strong password, there are plenty of sites that will help you generate a strong password. Let's take a look. Here I'm at [random.org](https://random.org) and you can just generate five very strong passwords. In addition, you might also consider using a passphrase, which is easier to remember and many times just as strong. And if your organization supports this, you might consider using multifactor authentication. This requires a second form of authentication. That would mean that in addition to your password, you'll get a one-time token on your cell phone. So now, let's test your knowledge. List some best practice methods used to prevent a password attack. You can record your answer on the challenge worksheet. Now, I have a few more sites for you. One is that you might want to check to see, haveibeenpwned. At this site you can check if your email or phone was involved in a data breach. And here is a graphic that you can share with your family and friends to remind them to create strong passwords and protect them to avoid becoming a victim of a password attack.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Wireshark](../../Skills/Cybersecurity/Wireshark.md) (1)
> **Definitions:** is a  (4)
> **UI Navigation:** go to (1), scroll down (1)
> **URLs:** [random.org](https://random.org) (1)
> **Analogies:** such as (1)
> **Best Practices:** best practice (1)
> **Prerequisites:** set up (1)
> **Speakers:** - [instructor] (1)

#### [Sniffing the network](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/sniffing-the-network?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/sniffing-the-network?u=76281980&t=0)** - [Instructor] Network sniffing uses a packet sniffer, network monitor, or analyzer. The sniffer captures the packets and deciphers the bits. It then displays the field values in a readable format. Now, sniffing can help the network administrator with troubleshooting network issues. However, this also could be done for malicious reasons. If an attacker has physical access to a device, they can tap into the data stream to see even more of the traffic. This is because sniffing can also be used as a reconnaissance technique on either a wired or wireless network. If the traffic is in plaintext and not encrypted while in transit, the contents can be read. I'm going to show you three examples of packet sniffing and how we can see the data that's not encrypted. If you'd like to follow along, go to this website, wiki.[wireshark.org](https://wireshark.org), and we'll find three captures. Here, we'll select this one, mysql_complete.pcap. Another one is Network_Join_Nokia_Mobile.pcap. And then, we'll also select telnet-cooked.pcap. Then, I'll open them in [Wireshark](../../Skills/Cybersecurity/Wireshark.md). So, first we'll select mysql_complete.pcap. Now, your screen might look a little different because I've increased the font so that you can see this.
>
> **[1:34](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/sniffing-the-network?u=76281980&t=94)** Now, this is the entire packet capture, and I'm going to show you first one stream. Now, we'll go here and say Follow, TCP Stream, and here it is. It's in plaintext, but here we can see SELECT DATABASE, and then down below, show tables. Now, we can see the names of the tables. Now, this is something we wouldn't want anyone to see. The details of your database, including the names of the tables. I'll close that. Next, we'll go to Network_Join_Nokia_Mobile.pcap. This example shows an access point broadcasting the SSID. Now, let me pull these columns over so we can focus in on the information. Okay, now there we have this information. We can see that the SSID is broadcast. Broadcasting makes it one step closer for a hacker or even a neighbor to get access to your network. So, to conceal your access point, disable SSID broadcasting. Now, my last example is Telnet. Telnet is a protocol that is used for terminal emulation. It is deprecated in the [Windows](../../Glossary/Service/Windows.md) operating system, meaning it's off by default, but Telnet can still be used, but you should encrypt it using PuTTY or Secure Shell. Here in this Telnet transaction, it's not encrypted.
>
> **[3:12](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/sniffing-the-network?u=76281980&t=192)** So, I'll follow the stream, Follow, TCP Stream, and there we can see the information in plaintext. Now, this is actually just a test and we're going to go here and show you the login fake, password user. But the key here is that the data is not encrypted, and many times we can obtain information from a site that's not secure. As shown, network sniffing can be used for reconnaissance techniques, and if the data isn't encrypted, I can see it in plaintext, which can lead to data leakage. Now, let's test your knowledge. What is the best way to prevent data traveling across the network from being exposed? You can record your answer on the challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Wireshark](../../Skills/Cybersecurity/Wireshark.md) (2), [Windows](../../Glossary/Service/Windows.md) (1)
> **Env Vars:** ssid (3), tcp (2), select (1), database (1)
> **Code Identifiers:** mysql_complete (2)
> **UI Navigation:** go to (2)
> **CLI Commands:** find (1)
> **URLs:** [wireshark.org](https://wireshark.org) (1)
> **SQL:** select (1)
> **Tools:** terminal (1)

#### [Spoofing protocols](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/spoofing-protocols?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/spoofing-protocols?u=76281980&t=0)** - Protocol spoofing is when a malicious actor impersonates another entity on the network. This is done with the objective of stealing data, spreading malware or circumventing access controls. An attacker has several tools in his or her arsenal. Common methods include spoofing DNS entries, IP addresses, email or address resolution protocol. Let's talk about a few examples of protocol spoofing. [Domain name system](../../Skills/Network%20and%20System%20Administration/Domain%20Name%20System%20(DNS).md) is a host name to IP address resolution. It's essential to any network. A spoof will modify the DNS server cache. Now, on your own system, you have a DNS cache, so you can access websites quickly. To see your own cache go into the command prompt on a [Windows](../../Glossary/Service/Windows.md) operating system, and there I will type IP config display DNS, and press Enter. Now there is where you can see your own local cache. Now, if we were to modify the server cache or any cache for that matter, it would direct us to websites we probably wouldn't want to visit. An IP address uniquely identifies a host on a network. Spoofing an IP address will conceal the actual IP. Now, it doesn't change the IP address because if it did, it wouldn't be able to return data because it wouldn't know where to go.
>
> **[1:35](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/spoofing-protocols?u=76281980&t=95)** Anonymous browsing uses proxies to hide the sender's location, and hackers commonly use this technique to conceal their true location. If they don't spoof or conceal their IP address somehow, then we'll know exactly where the location is of the IP address. Let's take a look. Let's say I received traffic from 172.217.12.238. I went into search and it came up with this, [ipinfo.io](https://ipinfo.io). Now this shows me, and I'll scroll down here, that the IP address belongs to [Google](../../Glossary/Service/Google.md) as we see information listing Google's addresses and the geolocation, and I'll scroll down. Here, is where we can see geolocation information. Here we can see that the traffic is coming from around the Washington DC area. If I do want to spoof my IP address, there are many sites that can help you achieve this. Here I go to Hide My IP where I can conceal my IP address. So hackers have this in their arsenal, as well. An email spoof makes an email look like it came from someone else with the goal of obtaining information. This technique is used as part of a social engineering strategy when someone wants you to read an email. I found this site where it talks about the seven best sites to prank your friends with fake email messages.
>
> **[3:11](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/spoofing-protocols?u=76281980&t=191)** And I selected Deadfake. And then I went to send fake mail. And here you can put in whatever name somebody important and have the inclusion of something like, please read this and send information. So as we can see, there are many ways to spoof protocols. So let's test your knowledge. List some reasons why a malicious actor might use protocol spoofing. You can record your answer on the Challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google](../../Glossary/Service/Google.md) (2), [Domain name system](../../Skills/Network%20and%20System%20Administration/Domain%20Name%20System%20(DNS).md) (1), [Windows](../../Glossary/Service/Windows.md) (1)
> **Env Vars:** dns (4)
> **UI Navigation:** scroll down (2), go to (1)
> **URLs:** [ipinfo.io](https://ipinfo.io) (1)
> **Versions:** 172.217.12 (1)
> **Tools:** command prompt (1)
> **Definitions:** is a  (1)
> **Speakers:** - protocol (1)

#### [Poisoning the ARP cache](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/poisoning-the-arp-cache?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/poisoning-the-arp-cache?u=76281980&t=0)** - [Instructor] Address resolution protocol is used on a local network to associate an IP address with a [Hardware](../../Topics/Hardware.md) address so a device can deliver data to the correct host. It's also used to test for duplicate IP addresses. Normal ARP traffic is simply a request and a reply. ARP is not routable and there's no IP header because it's already in the correct network. Poisoning the ARP cache is a man-in-the-middle attack that redirects traffic to an attacker's computer. Most systems have an ARP cache, which is a table of IP addresses to MAC address pairings. Let's take a look. I'm at the command prompt, and I'll issue the command arp -a, and here we can see my own local ARP cache. Now that we understand how the ARP cache works, let's discuss how an ARP cache poisoning attack works. With ARP spoofing, a fake or spoofed MAC address is placed on the LAN. This then allows the attacker to redirect traffic to somewhere else in order to steal information by performing a man-in-the-middle attack. To launch this attack, a malicious actor will use a tool such as Ettercap, which is a suite for a man-in-the-middle attack on a LAN, and you can learn more here. Now, we'll step through the process.
>
> **[1:35](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/poisoning-the-arp-cache?u=76281980&t=95)** Here we see the attacker using Ettercap. The malicious actor is now the Ettercap poisoner and is positioned right in the center of the network. Here we see the players, the Ettercap poisoner, and then over on the right-hand side, we see Aaron's computer. The Ettercap poisoner is attached to Port 1, and Aaron's computer is attached to Port 4. We see the switch, and then over on the right-hand side, we see the router. In the upper left-hand corner, we see what's called a CAM, or content addressable memory table. You might also hear this being called a Mac address table or a switching table. Now, this table is used by the switch, and it associates the Mac address to the port. Before the attack, the Ettercap poisoner has the last two digits of the Mac address as 69. And on Aaron's computer, the last two digits of the Mac address is 87. After the poison takes place, now you can see that the Ettercap poisoner holds the Mac address of 87, just like Aaron. Now, traffic destined for Aaron's computer will be sent to Aaron and the attacker. Now, to show you what this might look like on a LAN, I'll take you out to CloudShark. And here we can see a packet capture that shows an ARP poison attack. Now, I'll go to this here 'cause I wanted to highlight this
>
> **[3:11](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/poisoning-the-arp-cache?u=76281980&t=191)** to show you that in this capture, you can see the IP addresses of two hosts. .1 and .254 are both using the same Mac address. This traffic appears to be unique, but as you can see, the traffic has been poisoned. Now, keep in mind, ARP is not routable. So while this attack is possible, this attack only works on a [local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md), meaning you have to be in the local area network where an ARP poison attack can be launched. Now, let's test your knowledge. What are the possible consequences of an ARP cache poison attack? You can record your answer on the challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Local area network](../../Skills/Network%20and%20System%20Administration/Local%20Area%20Network%20(LAN).md) (2), [Hardware](../../Topics/Hardware.md) (1)
> **Env Vars:** arp (12), lan (3), mac (2), cam (1)
> **Definitions:** is a  (3)
> **Ports:** port 1 (1), port 4 (1)
> **Analogies:** such as (1), just like (1)
> **Tools:** command prompt (1)
> **UI Navigation:** go to (1)
> **Warnings:** keep in mind (1)


### 5. Secure Protocols and Procedures

[↑ Back to Table of Contents](#table-of-contents)

#### [Using antivirus](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/using-antivirus?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/using-antivirus?u=76281980&t=0)** - [Narrator] Antivirus and anti-malware protection are part of a layered security approach, as there are many avenues for viruses to attack your system. A common way to get a computer virus is by opening an email attachment that has an infected file. You could also be a victim of a malware attack by clicking on a malicious ad or simply surfing by what is called a drive-by download. Or you could go to a site to download software, which may contain malware. Or you became a victim because you had unpatched software or didn't update your operating system, and that made it possible for you to get a virus. Antivirus runs in the background and monitors your system as you download software, open documents, or extract files. Signature based matches a signature of a known virus. Now, virus definitions contain signatures for virus in other malware that have been defined. Updated definitions are downloaded daily or in some cases more often. A compliment to this method is heuristics. Heuristics works by how something behaves and can generally detect an unknown program, such as a new and possibly undetected virus. Depending on your antivirus program,
>
> **[1:35](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/using-antivirus?u=76281980&t=95)** the process may be called background or realtime protection or something similar. Antivirus will check the file or executable before you open it and possibly damage your system. Many users are unaware of this process until they get a notification from their antivirus software that the file that they downloaded was quarantined for being a known threat. Once identified, the antivirus may quarantine your file. Now you may be able to open the file and run it anyway if you're confident it's safe. However, some programs may even delete the file. Most antivirus programs set up full system scans often once a week to ensure that the latest virus definitions are used to check for dormant or hidden viruses. A manual scan is not always necessary as antivirus should pick up a virus signature if you did download malware. However, a manual scan should be run after you install a new antivirus program to ensure that there are no dormant viruses present. False positives sometimes occur and they'll flag a file as it's malware, well, it's really a safe file. Heuristics may increase the rate of false positives because the antivirus inappropriately felt the program was behaving like a virus. Despite this, false positives are fairly rare.
>
> **[3:09](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/using-antivirus?u=76281980&t=189)** If your antivirus says that the file is malicious, you should generally believe it. Now, let's test your knowledge. Describe how signature based and heuristics work together to protect a system. You can record your answer on the challenge worksheet. Best practices to prevent getting a virus include use programs that automatically update and scan, update your browser and operating system when prompted, and follow safe computing practices.

> [!info]- Semantic Content
>
> **UI Navigation:** go to (1), open the (1)
> **Prerequisites:** set up (1), install (1)
> **Definitions:** is called (1)
> **Analogies:** such as (1)
> **Speakers:** - [narrator] (1)

#### [Safeguarding DNS](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/safeguarding-dns?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/safeguarding-dns?u=76281980&t=0)** - [Instructor] [Domain Name System](../../Skills/Network%20and%20System%20Administration/Domain%20Name%20System%20(DNS).md) is an application layer protocol that's essential to any network. DNS resolves host names to an IP address, and it uses Port 53 over UDP or TCP. In general, DNS will use UDP because we want our responses fast. However, for a full zone transfer, TCP is used. Normal queries and responses occur when a client sends a request to a DNS server for an IP address. The server then responds with information, but it can ask other servers for the information as well. DNS failures will prevent hosts from communicating or locating each other. There are many different types of DNS records, as we see here. Let's point out a couple of examples. Here is an A record, which is a 32-bit IP version four address. A quad A is for IP version six. And an MX record is for a mail exchange server. Using DNS started back in 1983. During this time, there was no consideration for any security methods to protect DNS. As networks grew and evolved, DNS remained an insecure protocol that had no way to provide authentication between entities. When we request information, there are two types of servers.
>
> **[1:37](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/safeguarding-dns?u=76281980&t=97)** An authoritative server contains a master set of data, which is updated whenever there is a change. A non-authoritative server is a cache server containing copies of normal back and forth user queries. Data could be outdated on a non-authoritative server. One concern we have with DNS is a man in the middle attack. Now, here you see the attacker sitting in the middle when there's a request for a website. The IP address may come back correct, but the man in the middle attack can change it, and then it would be redirected to possibly a website you wouldn't want to go. DNS security extensions add security to the domain name system. This is designed to protect against attacks such as DNS cache poisoning. The extensions provide origin authentication of data and [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md). However, DNS security does not provide confidentiality. I wanted to show you an example of some of the extensions. I'm here at CloudShark, where we can take a look at a precaptured packet. Now, within this capture, we have a standard query and response session, but DNS has added some new resource record types. Now within this, and using DNS security, a digital signature will help to provide authentication.
>
> **[3:12](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/safeguarding-dns?u=76281980&t=192)** Now, to see that, I've clicked on frame four, and then I've modified the interface so that we can drill down to the answer section. There you can see some of those extensions. Keep in mind, DNS security must be supported on the DNS servers to check the authentication and integrity values. This will then reassure the resolvers that the information is correct and complete. Now let's test your knowledge. Explain how DNS security can help protect against attacks. You can record your answer on the challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Domain name system](../../Skills/Network%20and%20System%20Administration/Domain%20Name%20System%20(DNS).md) (2), [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) (1)
> **Env Vars:** dns (17), udp (2), tcp (2)
> **Definitions:** is a  (4), is an  (2)
> **Ports:** port 53 (1)
> **Analogies:** such as (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [instructor] (1)

#### [Securing internet protocol](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/securing-internet-protocol?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/securing-internet-protocol?u=76281980&t=0)** - [Presenter] Internet protocol is a best-effort connectionless protocol, used to transfer data across networks by [Routing](../../Skills/Network%20and%20System%20Administration/Routing.md) and addressing each packet. IP on its own is not secure. So how do we secure IP communications? Well, that is where Internet Protocol Security or IPsec comes into play. IPsec is a protocol suite for securing IP communications. IPsec can both encrypt and authenticate each IP packet of a session between hosts or networks within a private land or across the internet. We can add IPsec to IPv4 or IPv6 by using additional headers. If we take a look at our figure and security methods used in the TCP/IP stack, we see that IPsec provides security at the network layer. Unlike an SSL/TLS VPN, IPsec requires the use of proprietary software. In addition, the network administrator will need to set up and maintain the connection. Many feel because of the added steps when setting up an IPsec VPN, this provides improved security.
>
> **[1:36](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/securing-internet-protocol?u=76281980&t=96)** IPsec is not a single protocol, but a framework that provides a set of security processes and has three main elements, the Encapsulating Security Payload, the Authentication Header and key management. Let's first talk about the Encapsulating Security Payload protocol. This is a robust protocol that's a combination of encryption and authentication protocols that provide confidentiality, authentication, integrity, and anti-replay services for both IPv4 and IPv6. The Authentication Header protocol provide support for [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) and authentication of IP packets using a message authentication code. Now, why would we use the Authentication Header? Because we have just seen that the Encapsulating Security Payload also provides authentication. Well, sometimes all we need is authentication because when devices on the network communicate with one another, the Authentication Header can provide assurance that a neighbor advertisement comes from an authorized router. However, you need to keep in mind that the Authentication Header does not provide data confidentiality as it does not encrypt the data. And then there's key management.
>
> **[3:14](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/securing-internet-protocol?u=76281980&t=194)** IPsec provides key management by managing the session keys to ensure that they are not intercepted or used by unauthorized parties. Key management can be done in one of two ways. Manual is practical for small, relatively static environments. With this method, the network administrator will need to configure each system with its own keys and the keys of other communicating systems. However, most enterprise networks use an automated key management system. This is the most flexible, as it enables on demand creation of keys during a session and an automated system will facilitate the use of keys in a large distributed system. So now let's test your knowledge. What are the three main elements of the IPsec framework? You can record your answer on the challenge worksheet. IPsec provides flexibility in the way you implement an IPsec VPN. It depends on your needs and what level of security is required. You can implement an IPsec VPN in one of three ways. Host to host. Now, this is simply one host to another. Gateway to gateway. This is between a pair of routers.
>
> **[4:49](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/securing-internet-protocol?u=76281980&t=289)** And then remote access, this is from an outside host to the gateway and vice versa. IPsec is a framework that can encrypt and authenticate each IP packet of a session between endpoints.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Routing](../../Skills/Network%20and%20System%20Administration/Routing.md) (1), [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) (1)
> **Env Vars:** vpn (4), tcp (1), ssl (1), tls (1)
> **Definitions:** is a  (4)
> **Prerequisites:** set up (1), configure (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [presenter] (1)

#### [Protecting DHCP](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/protecting-dhcp?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/protecting-dhcp?u=76281980&t=0)** - [Instructor] [Dynamic Host Configuration Protocol](../../Glossary/Standard/DHCP.md) dynamically assigns IP addresses. The four step process is called the DORA Process, Discover, Offer, Request, and Acknowledge. Let's step through the process. When a host joins a network, it doesn't have an IP address, so it begins the DORA Process by broadcasting a Discover Packet out onto the network. The server will then respond with an offer. The client then formally requests an IP address, and the server will then formally acknowledge by sending a [DHCP](../../Glossary/Standard/DHCP.md) ACK. The acknowledgement contains critical configuration information, such as the IP address of the DNS server and the default gateway. Now, let's test your knowledge. What are the four steps in the DORA process? You can record your answer on the Challenge Worksheet. We know that DHCP is widely used. However, there are threats to the process. One main concern is that DHCP doesn't have a Native Authentication Process. Now, whenever a client requests an IP address
>
> **[1:33](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/protecting-dhcp?u=76281980&t=93)** from a DHCP server, the client has no reassurance that the server is legitimate. In addition, the server has no way of knowing that the client requesting the address is a legitimate client on the network. The client can then be a victim of DHCP Spoofing. As we see in the graphic, when a client requests an IP address, a reply can come from a legitimate server or a Rogue DHCP server. Rogue clients and servers on a network can cause serious problems, as they can be used in a Man in the Middle Attack. The attacker will configure the Rogue server with bogus DNS server and default gateway information. This will then misdirect traffic to other rogue devices. Now, there are a few Best Practices to prevent an attack. One main thing is that the network administrator can reduce the risk of an attack by configuring devices to monitor for trusted hosts. Now, there are several things that we can do to help assure trust. One is to authorize DHCP servers in [Active Directory](../../Skills/Network%20and%20System%20Administration/Active%20Directory.md). In a [Windows](../../Glossary/Service/Windows.md) environment,
>
> **[3:06](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/protecting-dhcp?u=76281980&t=186)** Active Directory will authorize DHCP servers before they can start leasing addresses to the clients. Another technique is to use VLAN Access Control Lists. Now, a regular Access Control List resides on a router's interface, and it's used only for routed packets. However, a VLAN Access Control List provides access control on a switch. And here we see an example of a VLAN Access Control List on a switch. Another technique is to employ DHCP Snooping. Now, this works on the concept of trusted ports and untrusted ports. Trusted ports are interfaces that connect to authorized DHCP servers and switch uplinks, and untrusted ports are user access ports. So DHCP is widely used. It's important to prevent DHCP Spoofing by configuring devices to monitor for trusted and authorized hosts.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [DHCP](../../Glossary/Standard/DHCP.md) (12), [Active Directory](../../Skills/Network%20and%20System%20Administration/Active%20Directory.md) (2), [Dynamic host configuration protocol](../../Glossary/Standard/DHCP.md) (1), [Windows](../../Glossary/Service/Windows.md) (1)
> **Env Vars:** dhcp (12), dora (3), vlan (3), dns (2), ack (1)
> **Definitions:** is called (1), is a  (1)
> **Analogies:** such as (1)
> **Prerequisites:** configure (1)
> **Speakers:** - [instructor] (1)

#### [Encrypting data in transit (VPN)](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/encrypting-data-in-transit-vpn?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/encrypting-data-in-transit-vpn?u=76281980&t=0)** - [Instructor] Today when you click on a hyperlink, you'll want to access a remote resource. In most cases, we must transport data over an insecure network, such as the internet. We access resources in the cloud or remote [office](../../Skills/Web%20Development/Microsoft%20Office.md) via a laptop or home office or on a mobile device in an airport or even another country. As a result, many businesses and consumers use [virtual private network](../../Skills/Network%20and%20System%20Administration/Virtual%20Private%20Network%20(VPN).md), or VPN, technology to transmit data. A VPN is a secure channel or tunnel between two endpoints. It protects your communication and can protect your identity when traversing the internet. VPNs provide confidentiality by encrypting the data, authentication to ensure only authorized entities are communicating, and integrity by detecting any message modification. VPNs can protect at different layers of the OSI model, from the data link all the way to the application layer. Today there are many choices in the ways that you create a VPN. Commonly used VPNs include IPsec, Secure Shell, multi-protocol label switching, SSL/TLS, OpenVPN,
>
> **[1:37](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/encrypting-data-in-transit-vpn?u=76281980&t=97)** and browser-based VPNs for consumers. Now let's talk about a couple of different types of VPNs. An IPsec VPN can be used with both IPv4 and IPv6 and is commonly used to secure remote access between offices in different locations. IPsec uses symmetric encryption such as AES to secure the data between the endpoints. IPsec can run into trouble with network address translation and firewall rules, so you'll need to carefully configure your device. Secure Shell, or SSH, offers VPN tunneling and built-in username and password authentication to establish a connection to a single computer. Now, this would be used in case you need to administer a different computer in a different location. It uses port 22 by default when initiating the connection, however that can be changed. Putty is an application that you can use to create the connection for Secure Shell. I'm here at the Putty download page, and you would be able to download the appropriate version for your system. I downloaded and installed Putty, and here you can see the interface. It's pretty well straightforward in where you put the host name or IP address. And there it is, defaulted at port 22. Once you connect,
>
> **[3:12](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/encrypting-data-in-transit-vpn?u=76281980&t=192)** your interface would look something like this. Another type of VPN is a Secure Socket Layer/Transport Layer Security VPN. These VPNs have been around since the early 1990s and were first developed by Netscape. Eventually they were adopted by nearly everyone to create tunnels between specific applications, primarily in web browsers. SSL/TLS VPNs provide encryption and reliability for the upper layers, layers five through seven, of the OSI model. We use an SSL/TLS VPN for transmitting sensitive information, such as [Banking](../../Skills/Software%20Development/Banking.md) or credit card information, to a server using HTTPS. Businesses commonly use an SSL certificate to reassure clients that their data transfer is secure. Unlike SSH, it doesn't require any authentication and typically uses port 443 to make a connection. OpenVPN is an open source solution that has many security and control features. I'm here at this webpage where you can learn more about this. OpenVPN uses SSL/TLS and is able to cross NAT and firewalls. In some cases,
>
> **[4:43](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/encrypting-data-in-transit-vpn?u=76281980&t=283)** you might simply want or need a browser-based created VPN, and you can go online to select a couple of them, such as this one I found here, HTTPS Everywhere. As you can see, you can download and install it so it will work with your browser. ZenMate is another option. With this option, you can browse anonymously when a secure connection is not available. Now let's test your knowledge. Name three types of VPNs. You can record your answer on the challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Office](../../Skills/Web%20Development/Microsoft%20Office.md) (2), [Virtual private network](../../Skills/Network%20and%20System%20Administration/Virtual%20Private%20Network%20(VPN).md) (1), [Banking](../../Skills/Software%20Development/Banking.md) (1)
> **Env Vars:** vpn (9), ssl (5), tls (4), osi (2), ssh (2)
> **Definitions:** is a  (2), is an  (2)
> **Analogies:** such as (4)
> **CLI Commands:** ssh (2), make (1)
> **Ports:** port 22 (2), port 443 (1)
> **Prerequisites:** you'll need (1), configure (1), install (1)
> **UI Navigation:** click on (1)

#### [Assessing security baselines](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/assessing-security-baselines?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/assessing-security-baselines?u=76281980&t=0)** - [Instructor] Threats can come from a number of different sources that include hackers, malware, or even a disgruntled employee. Hardening is taking steps to protect our systems and minimize our exposure to threats. Let's review some common best practice methods to protect and defend our systems. Use antivirus and anti-spyware protection and schedule daily automatic definition updates and scans. Secure email system to minimize threats. Do not open suspicious email attachments or respond to requests from unknown senders. Backup and secure all data files. Make sure you use strong passwords or passphrases for all user accounts. Disable any unneeded user accounts and remove any unnecessary programs. As you can see, there are a number of things that we can do to harden a system. A security baseline ensures that the configuration settings for all devices are in line with an organization's minimum security standards and that all devices are properly secured. Keep in mind, an enterprise network will have thousands of managed devices that include routers, laptops, desktops, and even [IoT](../../Glossary/Concept/IoT.md) devices. All of the devices must be hardened to meet the minimum security standards.
>
> **[1:35](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/assessing-security-baselines?u=76281980&t=95)** In most cases, the organization will assign a person responsible for security who will manage the network and ensure that all devices are in compliance with the organization's security posture. Now, for example, I brought you to this webpage and this shows mandatory security baselines, and it talks about a security baseline, defining a set of security objectives, which must be met by any given service or system. Now, it is an older document, but keep in mind, the guidelines are updated, and I'll scroll down and show you some of the documents. Now, I went to one here, you can see security baseline for hardened PCs and laptops, and this was last modified in 2019. Now I've opened it up and I've drilled down, and here, it shows security baseline requirements, and it talks about what are the requirements for access control and accounts. For example, restrict access to privileged accounts, and there's comments as well, so you really understand what it is and why you're doing it. Applying the rule of least privilege reduces the scope a successful attacker can have. It also covers network interfaces, physical security, and more. And here's another one, security baseline for industrial embedded devices. Again, I've opened it and I drilled down,
>
> **[3:09](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/assessing-security-baselines?u=76281980&t=189)** and again, it talks about all elements of how do we secure this system, including access control, industrial devices, network configuration, monitoring, and logging, and more. Now, let's test your knowledge. A security baseline ensures that all device configuration settings are in line with the organization's minimum security standards. List five good practice techniques to minimize the impact of an attack. You can record your answer on the challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [IoT](../../Glossary/Concept/IoT.md) (1)
> **Analogies:** for example (2)
> **Best Practices:** best practice (1), good practice (1)
> **Warnings:** keep in mind (2)
> **CLI Commands:** make (1)
> **UI Navigation:** scroll down (1)
> **Definitions:** is an  (1)
> **Speakers:** - [instructor] (1)


### 6. Limiting Access

[↑ Back to Table of Contents](#table-of-contents)

#### [Using the principle of least privilege](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/using-the-principle-of-least-privilege?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/using-the-principle-of-least-privilege?u=76281980&t=0)** - [Instructor] In any organization, permissions are given in order to perform certain duties, complete operations, or access applications and files. Everyone plays a role in keeping an organization's information and systems safe and secure. However, with the many different groups and individuals within an organization, this makes the job of managing permissions difficult. Even if permissions are carefully given, removing the privilege isn't always a trivial task. Over time, individuals in an organization are granted extra rights as their roles and responsibilities change. Permitting permissions beyond minimal rights increases the risk that privileges will be abused, and this can result in a condition known as permission creep. One of the best defenses against a costly data breach is by using the principle of least privilege. The principle of least privilege states assign only the privileges needed to a program, process or privileged user of a system for the shortest time necessary, and in as small a domain as possible to complete a task without hindrance. Implementing the principle of least privilege is many times as part of compliance requirements, and this again will help prevent a costly breach. Now, let's take a look at some examples of how we can minimize threats
>
> **[1:32](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/using-the-principle-of-least-privilege?u=76281980&t=92)** by implementing the principle of least privilege. Now, one example is by properly using the administrator's role. In any organization, it's best to issue an administrator two accounts, and an administrator account for administrative work only. When that individual is not doing administrative tasks, they should be logged in as a regular user. Additionally, run any applications with the least privilege needed to complete a job. If administrative privileges are unnecessary when running applications, log in as a general user instead of an administrator. This will reduce the risk of malware escalating privileges to the administrator level. And [Active Directory](../../Skills/Network%20and%20System%20Administration/Active%20Directory.md) security groups can be used to assign role-based permissions to all members of a group according to what is needed to perform the functions. Now, this makes managing permissions easier, as you apply permissions only once for the entire group of users. If someone leaves the group, their permissions are no longer valid. Let's take a look at a few other suggestions. I'm here at this website where you can read more about least privilege, and I'll scroll down, there is a graphic here. And we'll go to that graphic, and it talks about some key things that you can do to prevent a service account compromise. A couple of things that we talk about
>
> **[3:06](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/using-the-principle-of-least-privilege?u=76281980&t=186)** is remove unnecessary service accounts, rotate credentials, and monitor all privileged account activity to detect suspicious behavior. Okay, now let's test your knowledge. List three activities used to ensure network clients will adhere to the principle of least privilege. You can record your answer on the challenge worksheet. Today's complex multiuser environments make it challenging to successfully implement the principle of least privilege. However, efforts should be made to adhere to this rule, as this will minimize the potential for an attack.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Active Directory](../../Skills/Network%20and%20System%20Administration/Active%20Directory.md) (1)
> **UI Navigation:** scroll down (1), go to (1)
> **Definitions:** known as (1), is a  (1)
> **CLI Commands:** make (1)
> **Best Practices:** it's best to (1)
> **Speakers:** - [instructor] (1)

#### [Controlling access](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/controlling-access?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/controlling-access?u=76281980&t=0)** - [Instructor] Access control is a framework comprised of methods that limit access to only authorized subjects, such as a person or a process, to objects or resources, such as a [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) doc or spreadsheet on the network. Controlling access helps ensure confidentiality, integrity, and availability of the company assets. Confidentiality protects information from unauthorized disclosure. Integrity protects information from unauthorized modification. And availability ensures that only authorized individuals can access resources. With a wide range of data available on the network, including the internet, controls are put into place to allow or disallow access to objects. Access control can be enforced in one of three main categories: Administrative, logical, and physical. Now, let's talk about each of these. Administrative access control works in the following way: It enforces rules through policies and procedures that define acceptable behavior. Some of the elements include: Credit and background checks, classifying data, along with security training and awareness. Logical access control
>
> **[1:33](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/controlling-access?u=76281980&t=93)** enforces the rules using technical controls. Some of the elements would include firewalls, encryption, and anti-malware. Physical access control limits physical access to [Hardware](../../Topics/Hardware.md) or specific locations. And this is enforced by using locks, gates, and surveillance. Because no single method can provide enough protection, most organizations implement a layered approach using multiple methods according to the level of security required. In addition, all access control models should follow the least privilege rule. When implementing access control, consider the way objects and subjects are identified and what decisions are necessary in order to allow or deny access. You also want to think about the level of security required along with the impact of the security measures. And the reason is, if access control is too cumbersome, the subject may try to circumvent the access control method. For example, if a complex password is required that must be changed every month, users might write down the password, which can be a [Security Risk](../../Skills/Cybersecurity/Security%20Risk.md). Now let's test your knowledge. Discuss three main methods used to ensure access control. You can record your answer on the challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Word](../../Skills/Cloud%20Computing/Microsoft%20Word.md) (1), [Hardware](../../Topics/Hardware.md) (1), [Security Risk](../../Skills/Cybersecurity/Security%20Risk.md) (1)
> **Analogies:** such as (2), for example (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Restricting network access](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/restricting-network-access?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/restricting-network-access?u=76281980&t=0)** - [Instructor] When dealing with [Network Security](../../Skills/Cybersecurity/Network%20Security.md), we use the term Triple-A, which is a security model that provides authentication, authorization, and accounting. Authentication asks, who are you? You'll need to provide proof. With authorization, now that I know who you are, let's see what you're allowed to do while you're here. And with accounting, I'm going to monitor and log what you do while you're here. When providing centralized management of Triple-A, the network administrator commonly will use RADIUS or TACACS+ with an access control server. Let's compare the two. Remote access dial-in user service is used for the communication between a client and an access control server. RADIUS uses UDP as the transport protocol and combines authentication and authorization. RADIUS has more extensive accounting support than TACACS+, however, it only encrypts the passwords. Terminal access controller access control system is used as an authentication program on Unix and [Linux](../../Skills/Network%20and%20System%20Administration/Linux.md)-based systems and is commonly used on Cisco routers. It's an extension of the RADIUS protocol and uses TCP as the transport agent, and many feel it's more reliable than RADIUS. TACACS+ will encrypt the entire payload
>
> **[1:35](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/restricting-network-access?u=76281980&t=95)** and separates authentication and authorization. Let's step through an example. The client wants to access the network remotely, but they'll first need to provide authentication. The login process can either use PAP, which is password authentication protocol, CHAP, which is challenge handshake authentication protocol, and in most cases will add multifactor authentication. So with PAP, a username and password are sent in plain text to the server to authenticate. An alternative is to use CHAP. Now, after a login request is sent to the remote access server, the remote access server sends a challenge to the remote access client. The remote access client sends a CHAP challenge response message, which is the hash of the user's response. After that, the remote access server checks the CHAP response message from the client and sends back a response message. The remote access client verifies the authentication response, and if it's correct, uses the connection. In most cases today, an organization will include multifactor authentication where a code is sent to the user in some way to provide an additional method to verify the user. Once the client is authenticated, the RADIUS server then checks the user account to see their permissions.
>
> **[3:10](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/restricting-network-access?u=76281980&t=190)** If the user has proper rights to access network resources, it then grants the user access to the network. Let's check your knowledge. Outline the components of Triple-A security. You can record your answer on the challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Network Security](../../Skills/Cybersecurity/Network%20Security.md) (1), [Linux](../../Skills/Network%20and%20System%20Administration/Linux.md) (1)
> **Env Vars:** radius (6), chap (4), tacacs (3), pap (2), udp (1)
> **Tools:** terminal (1)
> **Definitions:** is a  (1)
> **Prerequisites:** you'll need (1)
> **Speakers:** - [instructor] (1)

#### [Protecting buildings](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/protecting-buildings?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/protecting-buildings?u=76281980&t=0)** - [Instructor] Physical security is one of the most overlooked [Forms](../../Skills/Web%20Development/Forms.md) of security there is today. Any object can be stolen, damaged, destroyed, or observed by an unauthorized individual. When planning for physical security, we want to design with security in mind. If we take a look here at the designing of a courthouse, we'll see that there are granular specifications, and I'll scroll down here and it talks about some of the attributes that are necessary. But when designing for security in mind, we don't want it to look like a fortress. We want to keep in mind the visually appealing nature of the building while providing security. It has to be comfortable and provide easy access to individuals that inhabit the building. So let's talk about some of the physical security elements. Now, interior protection includes a number of different components such as secure equipment rooms or possibly a vault or a strong room. Now inside of the building and designing for security in mind is one thing, but we also have to take a look at the outside in. Take a look at manholes, crates and storage drains. Are there any that could lead to access inside of your building? And what about roof openings? Are there any? Is anyone able to gain access to the roof
>
> **[1:35](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/protecting-buildings?u=76281980&t=95)** and then get in through somewhere on the roof? Consider fire escapes and building walls. Fire escapes are very important in case of a fire, but are they too easy to access by someone on the bottom trying to get into the building? Exterior protection includes physical barriers to slow down a would be intruder. Now gates are one thing, but we also want to include sufficient lighting on the exterior of the building. We don't want to have an area where someone could hide or conceal themselves to gain access to restricted areas. Doors have to be able to provide sufficient protection, but we also want to make sure that those that are inside can have easy egress outside in case of an emergency. Consideration of the [Windows](../../Glossary/Service/Windows.md) includes factors such as, how high off the ground should they be? Should they be able to be opened? Would we want to put some type of bars on those windows or alarms? In addition, we might want to put some type of diffusion or shading on those windows so someone can't see in. We also want to include physical access controls, and that might include biometric systems such as an iris scan or fingerprint reader, or other devices such as mechanical or electronic devices and locks.
>
> **[3:11](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/protecting-buildings?u=76281980&t=191)** Any method that would stop a would-be attacker from simply traipsing through your building should be in place. Even something as simple as a receptionist will slow someone down. Along with designing for security in mind, we have to promote security education, training, and awareness. For example, if we put a keyless entry system in place, we will need to tell those that are using it to notify someone if someone tries to get in without using the keyless entry system. And train them, that they should be told to go back up to the reception or other authorized individual to obtain entry into a restricted area. Now with a possible physical breach, there will be indications, for example, damage to a door or fence. Ask yourself, was it there before? Has anyone been notified? Are there missing or unaccountable items or items that have all of the sudden appeared? Why are they there? Does anyone know about this item? Unexplained loss of communications is another indicator. All of these things should be followed up because early detection in location of intruders is also an important concept. You'll want to delay intruders as long as possible from achieving their goal and respond as quickly as possible to any intrusion attempts, and then afterwards, assess or determine the cause of the intrusion
>
> **[4:46](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/protecting-buildings?u=76281980&t=286)** to prevent any further breaches. Finally, create an [Incident Response](../../Skills/Cybersecurity/Incident%20Response.md) plan. The team should know what to do in case of an obvious breach, such as, who do I call in case of a breach, and what steps do I need to take to minimize damage? Now let's test your knowledge. List five areas to include when designing for physical security. You can record your answer on the Challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Windows](../../Glossary/Service/Windows.md) (3), [Forms](../../Skills/Web%20Development/Forms.md) (1), [Incident Response](../../Skills/Cybersecurity/Incident%20Response.md) (1)
> **Analogies:** such as (5), for example (2)
> **CLI Commands:** make (1)
> **UI Navigation:** scroll down (1)
> **Warnings:** keep in mind (1)
> **Speakers:** - [instructor] (1)

#### [Securing hardware](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/securing-hardware?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/securing-hardware?u=76281980&t=0)** - [Instructor] Physical computer security involves preventing theft, destruction, or tampering of computers, network [Hardware](../../Topics/Hardware.md), or devices, such as an overhead projector. Some physical attacks can include cutting a fiber optic backbone, theft of a computer or handheld device, or removing RAM or components from a desktop or laptop. Now, there are several best practices for physical security. For example, secure access to buildings and rooms, such as a server room, by using locks or access cards. You might want to consider surveillance and monitor those who enter and exit the rooms. Audit or log services, users, and administrators to verify compliance with security policies. Secure any backup media. Even though this is your backup and not live data, many times sensitive information is held on that backup media. Disable any external drives so it isn't a method to gain access to your data. And protect your printers. Many times, printers have large hard drives that can contain a lot of sensitive information. Some other recommendations include don't leave laptops or handheld devices unattended ever. There are times that theft can occur right in the [office](../../Skills/Web%20Development/Microsoft%20Office.md)
>
> **[1:35](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/securing-hardware?u=76281980&t=95)** while you're away or on on a perceived short break. Stow any devices left in the car in your trunk, and don't forget to lock your car. Purchase and use a laptop cable lock. They're inexpensive and easy to use. For air travel, don't check portable IT equipment. Bring it with you on the plane as a carry-on and protect it. And set your devices to require a user password or biometric for login. If someone was able to obtain your handheld device or laptop, they might not be able to get into it if your password or biometric is required. And when purchasing a laptop bag or backpack when traveling, use something simple so you don't advertise that there's expensive equipment within the bag. And protect your storage devices, such as flash drives or removable hard drives, by using encryption. And you might even select one that will activate a self-wipe if 10 unsuccessful login attempts occur. Now let's test your knowledge. List five recommendations to protect computer hardware. You can record your answer on the Challenge worksheet.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hardware](../../Topics/Hardware.md) (2), [Office](../../Skills/Web%20Development/Microsoft%20Office.md) (1)
> **Analogies:** such as (3), for example (1)
> **Env Vars:** ram (1)
> **Best Practices:** don't forget (1)
> **Speakers:** - [instructor] (1)

#### [Challenge: Physical security requirements](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/challenge-physical-security-requirements?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/challenge-physical-security-requirements?u=76281980&t=0)** (bright music) (bright music fades)
>
> **[0:05](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/challenge-physical-security-requirements?u=76281980&t=5)** - [Instructor] Let's do a challenge. In this challenge, we'll take a look at physical security requirements, but first, let me give you a little bit of background. [Payment Card Industry Data Security Standard](../../Glossary/Standard/PCI%20DSS.md), or [PCI DSS](../../Glossary/Standard/PCI%20DSS.md), is a set of widely accepted requirements to secure credit card transactions. Several major credit card companies developed PCI DSS, and that included American Express, Discover, JCB International, MasterCard, and Visa. The credit card industry developed the standard in order to help organizations that deal with credit cards to have more control over cardholder data and reduce the risk of possible exposure and fraud. PCI DSS requirements covers management policy, [Network Security](../../Skills/Cybersecurity/Network%20Security.md), and best practices for handling transactions and cardholder data. In this challenge, we'll take a look at the physical security requirements as outlined by PCI DSS version 4. You'll find the link and the details in the Challenge Worksheet. Once there, you'll go to Requirement 9.2. Then list four key elements that should be in place to ensure physical security. I'll start you out, and this is what you should see when you open the document, and then drill down to page 197. This challenge should take you about five minutes. Good luck.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [PCI DSS](../../Glossary/Standard/PCI%20DSS.md) (4), [Payment card industry data security standard](../../Glossary/Standard/PCI%20DSS.md) (1), [Network Security](../../Skills/Cybersecurity/Network%20Security.md) (1)
> **Env Vars:** pci (4), dss (4), jcb (1)
> **Versions:** version 4 (1), 9.2 (1)
> **UI Navigation:** go to (1), open the (1)
> **Non-Speech:** (bright music) (1), (bright music fades) (1)
> **CLI Commands:** find (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Solution: Physical security requirements](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/solution-physical-security-requirements?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/solution-physical-security-requirements?u=76281980&t=0)** (bright music)
>
> **[0:05](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/solution-physical-security-requirements?u=76281980&t=5)** - [Instructor] Okay, now let's check our work. I've marked up this document because I wanted to highlight some areas that provide guidance and best practice suggestions to secure your data. 9.2.1 states we really need to restrict physical access to systems in the cardholder data environment, and then, over on the right, lists some guidance and good practice techniques to help secure your system. 9.2.2 pretty much says that we need to put controls in place to restrict the use of publicly accessible network jacks within the facility. 9.2.3 goes further where we want to restrict access to wireless access points, gateways, networking communications [Hardware](../../Topics/Hardware.md), and telecommunication lines within the facility. And 9.2.4 states "Access to consoles in sensitive areas is restricted via locking when not in use." So I wanted you to take the broad strokes of this document to see some really good practice guidelines and how you can secure any organization. I hope you enjoyed this challenge.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hardware](../../Topics/Hardware.md) (1)
> **Versions:** 9.2.1 (1), 9.2.2 (1), 9.2.3 (1), 9.2.4 (1)
> **Best Practices:** good practice (2), best practice (1)
> **Speakers:** - [instructor] (1)
> **Non-Speech:** (bright music) (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Summary](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/summary?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/it-security-foundations-network-security-15189799/summary?u=76281980&t=0)** - [Narrator] Thank you for watching, "Foundations of IT Security: [Network Security](../../Skills/Cybersecurity/Network%20Security.md)." In this course, we covered network security concepts, including an overview of security devices, ways to isolate the network and secure the cloud. We discussed how to implement protocol security, identify various network attacks, along with the importance of limiting access to protected system resources. If you're interested in learning more, please check out the library where new courses are added all the time. If you're interested in learning more about packet analysis, please check out my [Wireshark](../../Skills/Cybersecurity/Wireshark.md) series. Discover more about the billions of devices designed to improve the quality of life in my course, "Securing the [IoT](../../Glossary/Concept/IoT.md): Introduction," and any course in the "Cisco CyberOps" series will be well worth your time. For a complete list of courses, visit my author page. Keep learning, I hope to see you again soon.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Network Security](../../Skills/Cybersecurity/Network%20Security.md) (2), [Wireshark](../../Skills/Cybersecurity/Wireshark.md) (1), [IoT](../../Glossary/Concept/IoT.md) (1)
> **Cross-References:** we covered (1), we discussed (1)
> **Speakers:** - [narrator] (1)


## Instructor

- [Lisa Bock](../../Instructors/Cybersecurity/Lisa%20Bock.md)

## Path Context

### In [Become an IT Security Specialist](../../Paths/Cybersecurity/Learning%20Paths/Become%20an%20IT%20Security%20Specialist.md)
← [IT Security Foundations- Operating System Security](IT%20Security%20Foundations-%20Operating%20System%20Security.md) | **4 of 12** | [TLS for Beginners- Securing Network Communications](TLS%20for%20Beginners-%20Securing%20Network%20Communications.md) →

### In [Network Administration- Build Core Skills for Network Management and Security](../../Paths/Cybersecurity/Learning%20Paths/Network%20Administration-%20Build%20Core%20Skills%20for%20Network%20Management%20and%20Security.md)
← [Learning Network Troubleshooting- Practical Network Diagnostics and Solutions](Learning%20Network%20Troubleshooting-%20Practical%20Network%20Diagnostics%20and%20Solutions.md) | **6 of 6**

### In [Cybersecurity Fundamentals](../../Paths/Cloud%20Computing/Learning%20Paths/Cybersecurity%20Fundamentals.md)
← [IT Security Foundations- Operating System Security](IT%20Security%20Foundations-%20Operating%20System%20Security.md) | **8 of 12** | [Introduction to Identity and Access Management](Introduction%20to%20Identity%20and%20Access%20Management.md) →

## Appears In

- [Become an IT Security Specialist](../../Paths/Cybersecurity/Learning%20Paths/Become%20an%20IT%20Security%20Specialist.md)
- [Network Administration- Build Core Skills for Network Management and Security](../../Paths/Cybersecurity/Learning%20Paths/Network%20Administration-%20Build%20Core%20Skills%20for%20Network%20Management%20and%20Security.md)
- [Cybersecurity Fundamentals](../../Paths/Cloud%20Computing/Learning%20Paths/Cybersecurity%20Fundamentals.md)

---

[↑ Back to top](#)