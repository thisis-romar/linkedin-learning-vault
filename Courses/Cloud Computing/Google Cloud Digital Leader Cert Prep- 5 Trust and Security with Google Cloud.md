---
type: course
cssclasses:
  - lle-course
  - lle-level-beginner
slug: google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud
url: "https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud"
duration_minutes: 47
duration: 47m
level: Beginner
updated: 3/15/2024
learners: 3849
skills:
  - Cloud Security
  - Google Cloud Platform (GCP)
exercise_files: false
thumbnail: "https://media.licdn.com/dms/image/v2/D4E0DAQHI27HDfYHu7Q/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1711389635804?e=2147483647&amp;v=beta&amp;t=ui9KcdgqGOrM9ob7N-p0f1vg5USB86bdmJMK7kagmLM"
linkedin_topic: Cloud Computing
learning_paths:
  - '[Prepare for the Google Cloud Digital Leader Certification](../../Paths/Cloud%20Computing/Learning%20Paths/Prepare%20for%20the%20Google%20Cloud%20Digital%20Leader%20Certification.md)'
prev_courses:
  - '[Google Cloud Digital Leader Cert Prep- 4 Modernize Infrastructure and Applications with Google Cloud](Google%20Cloud%20Digital%20Leader%20Cert%20Prep-%204%20Modernize%20Infrastructure%20and%20Applications%20with%20Google%20Cloud.md)'
next_courses:
  - '[Google Cloud Digital Leader Cert Prep- 6 Scaling with Google Cloud Operations](Google%20Cloud%20Digital%20Leader%20Cert%20Prep-%206%20Scaling%20with%20Google%20Cloud%20Operations.md)'
path_nav: '[{"path":"Prepare for the Google Cloud Digital Leader Certification","position":5,"total":6,"prev":"Google Cloud Digital Leader Cert Prep- 4 Modernize Infrastructure and Applications with Google Cloud","next":"Google Cloud Digital Leader Cert Prep- 6 Scaling with Google Cloud Operations"}]'
path_count: 1
tags:
  - course
  - topic/cloud-computing
  - topic/security
  - topic/software-development
  - skill/cloud-security
  - skill/google-cloud-platform-gcp
status: not-started
created: 2026-05-03
---

> <!-- lle:github-source --> [View this note for Obsidian](https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse/Courses/Cloud%20Computing/Google%20Cloud%20Digital%20Leader%20Cert%20Prep-%205%20Trust%20and%20Security%20with%20Google%20Cloud.md)

![Google Cloud Digital Leader Cert Prep: 5 Trust and Security with Google Cloud](https://media.licdn.com/dms/image/v2/D4E0DAQHI27HDfYHu7Q/learning-public-crop_675_1200/learning-public-crop_675_1200/0/1711389635804?e=2147483647&amp;v=beta&amp;t=ui9KcdgqGOrM9ob7N-p0f1vg5USB86bdmJMK7kagmLM)

# Google Cloud Digital Leader Cert Prep: 5 Trust and Security with Google Cloud

> As organizations move their data and applications to the cloud, they must address new security challenges. This course explores the basics of cloud security, the value of Google Cloud's multilayered approach to infrastructure security, and how Google earns and maintains customer trust in the cloud. Learn about these topics and prepare for the Google Cloud Digital Leader certification exam—a certif

> [LinkedIn Learning](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud) | 47m | Beginner | 4K learners
> [Jump to Path Context ↓](#path-context)

## Table of Contents

### Chapter Overview

- [**Introduction**](#introduction) (1 videos)
  - [Course introduction](#course-introduction)
- [**1. Trust and Security in the Cloud**](#1-trust-and-security-in-the-cloud) (5 videos)
  - [Introduction](#introduction)
  - [Key security terms and concepts](#key-security-terms-and-concepts)
  - [Cloud security components](#cloud-security-components)
  - [Cloud security vs. traditional on-premises security](#cloud-security-vs-traditional-on-premises-security)
  - [Cybersecurity threats](#cybersecurity-threats)
- [**2. Google’s Trusted Infrastructure**](#2-googles-trusted-infrastructure) (6 videos)
  - [Introduction](#introduction)
  - [Data centers](#data-centers)
  - [Secure storage](#secure-storage)
  - [Identity](#identity)
  - [Network security](#network-security)
  - [Security operations](#security-operations)
- [**3. Google Cloud’s Trust Principles and Compliance**](#3-google-clouds-trust-principles-and-compliance) (4 videos)
  - [Introduction](#introduction)
  - [The Google Cloud trust principles and transparency reports](#the-google-cloud-trust-principles-and-transparency-reports)
  - [Data residency and data sovereignty](#data-residency-and-data-sovereignty)
  - [Industry and regional compliance](#industry-and-regional-compliance)
- [**Conclusion**](#conclusion) (1 videos)
  - [Course summary](#course-summary)

### Introduction

[↑ Back to Table of Contents](#table-of-contents)

#### [Course introduction](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/course-introduction?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/course-introduction?u=76281980&t=0)** - [Instructor] At [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md), we understand the responsibility that comes with hosting, serving, and safeguarding our customers' valuable data. As organizations increasingly migrate their data and applications to the cloud, it becomes crucial to address the emerging security challenges. Trust and security lie at the heart of our [Product Design](../../Skills/Software%20Development/Product%20Design.md) and development philosophy. We firmly believe that customers own their data and have complete control over its usage. Although we've implemented robust security measures to defend against potential breaches, we also acknowledge that security is a dynamic and ongoing process that demands constant attention and investment. To support you in this journey, we provide a range of security [products](../../Skills/Software%20Development/Microsoft%20Products.md) and services that enable you to detect, investigate, and mitigate cyber threats while aligning with your policy, regulatory, and business objectives. The objective of this course trust and security with Google Cloud is to equip you with the knowledge and skills necessary to discuss fundamental [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) concepts, explain the business value of [Google](../../Glossary/Service/Google.md)'s multilayered approach to infrastructure security, and describe how Google Cloud earns and maintains customer trust in the cloud. Throughout the course, you're presented with graded knowledge assessments. You must pass these assessments to receive course credit. Okay, let's get started.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (3), [Product Design](../../Skills/Software%20Development/Product%20Design.md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1), [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) (1), [Google](../../Glossary/Service/Google.md) (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)


### 1. Trust and Security in the Cloud

[↑ Back to Table of Contents](#table-of-contents)

#### [Introduction](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/introduction-23232112?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/introduction-23232112?u=76281980&t=0)** - [Instructor] In recent years, the rise of [Cloud Computing](../../Topics/Cloud%20Computing.md) has transformed the way that organizations store, process, and manage their data. However, with this increased reliance on the cloud, the need for robust security measures has become essential. Securing data, applications, and infrastructure in the cloud is a complex and ever-evolving challenge. As new threats and vulnerabilities emerge, organizations must stay ahead of the curve and adapt their security strategies to mitigate risks effectively. In this section of the course, you'll define key security terms and concepts. Describe the importance of confidentiality, integrity, availability, control, and compliance in a [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) model. Differentiate between cloud security and traditional on-premises security. And describe today's top [Cybersecurity](../../Topics/Cybersecurity.md) threats and business implications.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) (2), [Cloud Computing](../../Topics/Cloud%20Computing.md) (1), [Cybersecurity](../../Topics/Cybersecurity.md) (1)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Key security terms and concepts](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/key-security-terms-and-concepts?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/key-security-terms-and-concepts?u=76281980&t=0)** - [Instructor] In the field of [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md), understanding the terminology is crucial to navigating the landscape effectively. In this lesson, we introduce essential security terms and concepts that are commonly encountered when discussing cloud security. Let's explore these terms and their significance. The first three concepts relate to reducing the risk of unauthorized access to sensitive data. The privileged access security model grants specific users access to a broader set of resources than ordinary users. For example, a system administrator may have privileged access to perform tasks such as troubleshooting and data restoration. However, the misuse of privileged access can pose risks, so it's essential to manage and monitor such access carefully. The least privileged security principle advocates granting users only the access they need to perform their job responsibilities. By providing the minimum required access, organizations can reduce the risk of unauthorized access to sensitive data. For instance, a sales representative might only need access to a customer relationship management, CRM, system without requiring access to other systems like payroll or finance. The zero-trust architecture security model assumes that no user or device can be trusted by default. Every user and device must be authenticated and authorized before accessing resources. Zero-[rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) architecture helps ensure robust security
>
> **[1:34](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/key-security-terms-and-concepts?u=76281980&t=94)** by implementing strict access controls and continuously verifying user identities. The next three concepts relate to how an organization can protect itself from cyber threats. Security by default is a principle that emphasizes integrating security measures into systems and applications from the initial stages of development. By prioritizing security throughout the entire process, organizations can establish a strong security foundation in their cloud environments. Security posture refers to the overall security status of a cloud environment. It indicates how well an organization is prepared to defend against cyber attacks by evaluating their security controls, policies and practices. Cyber resilience refers to an organization's ability to withstand and recover quickly from cyber attacks. It involves identifying, assessing, and mitigating risks, responding to incidents effectively, and recovering from disruptions quickly. Finally, let's explore essential security measures to protect cloud resources from unauthorized access. A firewall is a network device that regulates traffic based on predefined security rules. You can think of a firewall like a security guard for a network. It follows certain rules to decide which traffic is allowed to enter or leave a network. These rules help keep unauthorized people or harmful things away from important cloud resources such as servers, [Databases](../../Skills/Software%20Development/Databases.md), and applications.
>
> **[3:09](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/key-security-terms-and-concepts?u=76281980&t=189)** Following our previous analogy, a security guard checks everyone who wants to enter and only lets in those who have permission. Similarly, a firewall checks the incoming and outgoing traffic in a network and only allows the ones that are safe and authorized. Encryption is the process of converting data into an unreadable format by using an encryption algorithm. Decryption, however, is the reverse process that uses an encryption key to restore encrypted data back to its original form. Safeguarding the encryption key is crucial because it holds the secret algorithm necessary for decrypting the data. Another way to think about encryption and decryption is writing a message in a secret language that only you and the person you want to send it to can understand. This way, even if someone intercepts the message, they won't be able to read it because they don't know the secret language.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) (2), [Rust](../../Skills/Software%20Development/Rust%20(Programming%20Language).md) (1), [Databases](../../Skills/Software%20Development/Databases.md) (1)
> **Definitions:** is a  (2), refers to (2)
> **Analogies:** such as (2), for example (1), for instance (1)
> **Env Vars:** crm (1)
> **Speakers:** - [instructor] (1)

#### [Cloud security components](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/cloud-security-components?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/cloud-security-components?u=76281980&t=0)** - [Instructor] In this lesson, we learn about the components that make up a [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) model and discover how they contribute to a robust security posture in today's digital landscape. We'll first explore three essential aspects of security: Confidentiality, integrity, and availability. These three principles form the foundation of the CIA triad, a widely used model for developing effective security systems. The CIA triad emphasizes the importance of protecting sensitive information, ensuring data accuracy and trustworthiness, and maintaining uninterrupted access to resources and services. By understanding and implementing measures to address these aspects, organizations can establish a strong security framework to safeguard their digital assets. Confidentiality is about keeping important information safe and secret. It ensures that only authorized people can access sensitive data no matter where it's stored or sent. Confidentiality is of utmost importance in the cloud, and sensitive information stored and transmitted across cloud environments must be protected from unauthorized access or disclosure. Encryption plays a crucial role in ensuring confidentiality in the cloud. By using encryption techniques and safeguarding encryption keys, organizations can ensure that only authorized individuals can access and decrypt sensitive data, effectively mitigating the risk of data breaches in the cloud. Integrity means keeping data accurate and trustworthy.
>
> **[1:35](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/cloud-security-components?u=76281980&t=95)** It ensures that information doesn't get changed or corrupted no matter where it's stored or how it's moved around. You can think of it like making sure a message doesn't get altered during delivery. Integrity in the cloud involves ensuring the accuracy and trustworthiness of data throughout its lifecycle. Implementing [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) controls, such as checksums or digital signatures, enables organizations to verify the authenticity and reliability of their data in the cloud. This helps prevent unauthorized modifications or tampering, ensuring the integrity of critical information stored and processed in cloud environments. Availability is all about making sure that cloud systems and services are always accessible and ready for use by the right people when needed. It's like having a reliable electricity supply that never goes out. Cloud environments must be designed with redundancy, failover mechanisms, and disaster recovery plans to maximize availability and minimize downtime. By implementing these measures, organizations can ensure that their systems and applications in the cloud remain accessible whenever needed, promoting business continuity even in the face of potential disruptions. Control refers to the measures and processes implemented to and mitigate security risks. It involves establishing policies, procedures, and technical safeguards to protect against unauthorized access,
>
> **[3:07](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/cloud-security-components?u=76281980&t=187)** misuse, and potential threats. Control measures in the cloud include implementing robust authentication mechanisms, access restrictions, and [Security Awareness](../../Skills/Cybersecurity/Security%20Awareness.md) training. These measures help organizations manage and mitigate security risks associated with cloud-based systems. By ensuring that only authorized individuals have access to sensitive data and systems in the cloud, organizations can reduce the risk of data breaches and unauthorized activities. Finally, compliance relates to adhering to industry regulations, legal requirements, and organizational policies. It involves ensuring that security practices and measures align with established standards and guidelines. Meeting compliance standards in the cloud demonstrates an organization's commitment to [Data Privacy](../../Skills/Data%20Science/Data%20Privacy.md) and security, [Building Trust](../../Skills/Data%20Science/Building%20Trust.md) with stakeholders, and minimizing legal and financial risks. Cloud providers often offer compliance frameworks and certifications that organizations can leverage to meet their regulatory obligations. By integrating these principles into a comprehensive cloud security model, organizations can establish a strong foundation for protecting their data, maintaining data integrity, and ensuring continuous access to critical resources.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) (2), [Data Integrity](../../Skills/Cybersecurity/Data%20Integrity.md) (2), [Security Awareness](../../Skills/Cybersecurity/Security%20Awareness.md) (1), [Data Privacy](../../Skills/Data%20Science/Data%20Privacy.md) (1), [Building Trust](../../Skills/Data%20Science/Building%20Trust.md) (1)
> **Analogies:** think of it like (1), such as (1), it's like (1)
> **Env Vars:** cia (2)
> **CLI Commands:** make (1)
> **Definitions:** refers to (1)
> **Speakers:** - [instructor] (1)

#### [Cloud security vs. traditional on-premises security](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/cloud-security-versus-traditional-on-premises-security?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/cloud-security-versus-traditional-on-premises-security?u=76281980&t=0)** - [Host] In the past, businesses heavily relied on their own infrastructure and local data centers to manage and protect their digital assets. They had complete control over their [Hardware](../../Topics/Hardware.md), software, and network components fostering a sense of trust within their premises. However, as organizations now connect digitally with customers, partners, and employees worldwide, new risks have emerged that require enhanced security measures. This is where [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) comes into play by offering a different approach compared to traditional on-premises security. Let's explore these important differences. The first is location. Cloud security involves hosting and managing data and applications in offsite data centers operated by cloud service providers, the responsibility for securing the infrastructure and underlying hardware lies with the cloud provider. Conversely, traditional on-premises, security involves hosting and managing data and applications locally on an organization's own servers and infrastructure, granting direct control and responsibility for securing the physical and virtual environment. Next is responsibility. In a cloud model, the cloud service provider is responsible for securing the infrastructure, network, and physical facilities. The customer is typically responsible for securing their data applications, user access and configurations. On the other hand, in an on-premises setup, the organization is responsible
>
> **[1:33](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/cloud-security-versus-traditional-on-premises-security?u=76281980&t=93)** for securing the entire infrastructure, including hardware, network, operating systems, applications, and data. The next difference is [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md). Cloud security offers scalability and elasticity, which allows organizations to easily scale their resources up or down based on demand. This flexibility is suitable for dynamic workloads and rapid growth. In contrast on-premises, security requires organizations to provision and maintain their own infrastructure, which can be more time consuming and costly when they scale up or down. Next is maintenance and updates. Cloud service providers handle infrastructure maintenance, including security updates, patching, and software upgrades. Customers can focus on managing their applications and data without worrying about the underlying infrastructure. On-premises environments require organizations to maintain and update their own infrastructure involving regular tasks such as patching, software updates, and hardware upgrades. The final difference is capital expenditure. Cloud security follows an operational expenditure model, OpEx, where organizations pay for the services they consume on a subscription basis. This eliminates the need for large upfront capital investments in physical security infrastructure. Traditional on-premises security models involve significant capital expenditure CapEx because organizations must purchase and maintain their own security infrastructure. Understanding these differences between cloud security
>
> **[3:08](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/cloud-security-versus-traditional-on-premises-security?u=76281980&t=188)** and traditional on-premises security helps organizations make informed decisions about the most suitable approach for their specific needs. Cloud security offers benefits such as offloading, infrastructure management, scalability, and cost flexibility. However, traditional on-premises security provides direct control over the entire infrastructure. Organizations must carefully evaluate their requirements and consider factors such as data sensitivity, compliance regulations, and scalability to determine the most effective security strategy for their business.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) (6), [Hardware](../../Topics/Hardware.md) (4), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (4)
> **Analogies:** such as (3)
> **CLI Commands:** make (1)
> **Prerequisites:** setup (1)
> **Speakers:** - [host] (1)

#### [Cybersecurity threats](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/cybersecurity-threats?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/cybersecurity-threats?u=76281980&t=0)** - [Instructor] In today's fast-paced digital world, we're bombarded with attention-grabbing headlines. CEOs Beware: The perils of career ending cyber attacks. Retailer pays a hefty $179 million due to data breach fallout. Credit agency settles US data breach, facing up to $700 million in penalties. The realm of cyber attacks is evolving rapidly, and these threats can emerge from unexpected sources, even disguised as government entities. So what are some common [Cybersecurity](../../Topics/Cybersecurity.md) threats faced by organizations? First is deceptive social engineering. Imagine that a skilled manipulator is seeking to extract confidential system information from unsuspecting individuals. These cyber criminals employ [Phishing](../../Skills/Software%20Development/Phishing.md) attacks which collect personal details about you, your employees, or your students. They skillfully craft tailored emails and mimic authenticity to deceive their targets. Therefore, anyone within your organization can be tricked into inadvertently downloading malicious attachments, divulging passwords, or compromising sensitive data. Next is physical damage. Whether it be damage to [Hardware](../../Topics/Hardware.md) components, power disruptions, or natural disasters, such as floods, fires, and earthquakes, organizations are responsible for safeguarding data even in the face of physical adversity. You can think of this as protecting precious assets amidst nature's unforgiving forces. Another threat is malware, viruses, and ransomware.
>
> **[1:37](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/cybersecurity-threats?u=76281980&t=97)** These digital adversaries architect chaos within the cyber domain. Employing malicious software, they aim to disrupt operations, inflict damage, or gain unauthorized access to computer systems. The most insidious of these is ransomware, where crucial files are held hostage until a considerable ransom is paid. It's like witnessing the digital equivalent of a calculated extortion scheme. The next cybersecurity threat is vulnerable third party systems. Imagine inviting a trusted ally into your domain only to discover that they inadvertently compromise your security. Many organizations rely on third party systems for essential functions such as finance, inventory management, or account operations. However, without adequate security measures and regular evaluations, these systems can transform into potential threats, leaving [Data Security](../../Skills/Data%20Science/Data%20Security.md) vulnerable. It's like using a tool that unwittingly introduces risks to your own treasured possessions. The final threat is configuration mishaps. Even the most seasoned experts make mistakes. Misconfiguration occurs when errors arise during the setup or configuration of resources, which inadvertently exposes sensitive data and systems to unauthorized access. Surveys consistently identify misconfiguration as the most prominent threat to [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md). In turn, adopting principles of least privileged and privileged access are imperative because they allow resource access
>
> **[3:10](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/cybersecurity-threats?u=76281980&t=190)** only when explicitly required and authorized. This is like granting access only to those who have earned your trust. As technology continues to advance at an astonishing pace, organizations must invest in the right expertise to assess, develop, implement, and maintain robust data security plans.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Cybersecurity](../../Topics/Cybersecurity.md) (2), [Data Security](../../Skills/Data%20Science/Data%20Security.md) (2), [Phishing](../../Skills/Software%20Development/Phishing.md) (1), [Hardware](../../Topics/Hardware.md) (1), [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) (1)
> **Analogies:** imagine (2), such as (2), it's like (2)
> **CLI Commands:** make (1)
> **Prerequisites:** setup (1)
> **Speakers:** - [instructor] (1)


### 2. Google’s Trusted Infrastructure

[↑ Back to Table of Contents](#table-of-contents)

#### [Introduction](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/introduction?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/introduction?u=76281980&t=0)** - [Narrator] At [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md), we believe in going beyond reliance on a single technology for security. Our multi-layered strategy builds progressive security layers, combining global data centers, purpose-built servers, custom security [Hardware](../../Topics/Hardware.md) and software, and two-step authentication. This approach provides true defense in depth. In this section of the course, you'll learn about how [Google](../../Glossary/Service/Google.md) designs and builds its own data centers by using purpose-built servers, networking, and custom security hardware and software. The role that encryption plays in securing an organization's data and the ways that it can protect data exposed to risks in different states, the differences between authentication, authorization, and auditing, the benefits of using two-step verification and cloud identity and access management, or IAM, how an organization can protect against network attacks by using Google [products](../../Skills/Software%20Development/Microsoft%20Products.md), in [Security Operations](../../Skills/Artificial%20Intelligence%20(AI)/Security%20Operations.md) in the cloud and its related business benefits.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Hardware](../../Topics/Hardware.md) (2), [Google](../../Glossary/Service/Google.md) (2), [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1), [Security Operations](../../Skills/Artificial%20Intelligence%20(AI)/Security%20Operations.md) (1)
> **Env Vars:** iam (1)
> **Speakers:** - [narrator] (1)

#### [Data centers](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/data-centers?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/data-centers?u=76281980&t=0)** - [Presenter] Data centers are more than just facilities filled with computers. They're the backbone of round-the-clock operations for [Google](../../Glossary/Service/Google.md) Services, including Search, Gmail and YouTube. Moreover, they play a crucial role in storing and processing data for all the services provided on [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md). At present, Google operates over 30 state-of-the-art data centers worldwide, with some still under construction. These advanced facilities are meticulously designed to deliver exceptional reliability, top-notch security, and outstanding efficiency, and they ensure that Google Services are always available when you need them, but it doesn't stop there. Google is committed to minimizing the environmental impact of data centers. By using cutting edge technologies and renewable energy sources, we strive to reduce our ecological footprint. Let's explore the benefits of Google designing and building its own data centers using purpose-built servers, advanced networking solutions, and custom security [Hardware](../../Topics/Hardware.md) and software. One of the greatest advantages of Google's data centers is the implementation of a zero-trust architecture, which ensures enhanced security at every level. Our custom hardware and software are purpose-built, with features like tamper-evident hardware, secure boot, and hardware-based encryption, which establish a strong security posture within the data center environment. Physical security is paramount as well, with robust access control measures and biometric authentication in place. By adopting the principle of lease privilege,
>
> **[1:35](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/data-centers?u=76281980&t=95)** only authorized personnel have access to the data centers, which minimizes the risk of physical breaches and maintains a privileged access framework. Furthermore, our data centers embody the concept of security by default. From the moment you step into a Google data center, you can trust that every aspect has been designed and implemented with your security in mind. With cyber resilience as a core principle, our data centers are equipped to withstand and recover from potential security incidences and ensure the continuity and integrity of your data. Efficiency is another important aspect of our data center design. Purpose-built servers are optimized for specific tasks, which allows them to perform at great speed and with exceptional efficiency. This reduces energy consumption, cuts down on operating costs, and saves resources in the environment. In fact, we measure our success through the power usage effectiveness or PUE score. By continually striving for the lowest PUE scores, we ensure maximum efficiency in our data centers, leading to significant cost savings and a reduced carbon footprint. For instance, our data center in Hamina, Finland, stands out as one of the most advanced and efficient facilities in our fleet. Its innovative cooling system, which uses sea water from the Bay of Finland, sets a new standard for energy efficiency worldwide. [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) is another benefit. Our data centers can quickly and seamlessly accommodate new hardware and servers, which allows us to scale up computing resources on demand.
>
> **[3:11](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/data-centers?u=76281980&t=191)** This flexibility is critical for Google to handle massive data volumes and traffic without any disruptions to services. Furthermore, managing our own servers and network provides us with unparalleled customization capabilities. This level of flexibility empowers us to deliver unique services and capabilities that are not available from other providers, giving you access to exclusive features and innovations. Although designing and building data centers requires significant upfront investment, the long-term benefits are substantial. By optimizing resources for efficiency and scalability, Google can significantly reduce energy consumption and operating costs, which results in remarkable savings over time.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google](../../Glossary/Service/Google.md) (9), [Hardware](../../Topics/Hardware.md) (5), [Scalability](../../Skills/Artificial%20Intelligence%20(AI)/Scalability.md) (2), [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (1)
> **Env Vars:** pue (2)
> **Analogies:** for instance (1)
> **Speakers:** - [presenter] (1)

#### [Secure storage](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/secure-storage?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/secure-storage?u=76281980&t=0)** - [Presenter] Previously, we learned that encryption is like a secret code that transforms data into an unreadable format using special [Algorithms](../../Skills/Software%20Development/Algorithms.md). This process ensures that only those with the right key or password can make sense of the data. It's like using a secret language to protect your information. By encrypting your data, you can protect it from various risks, such as unauthorized access, loss, or damage. Imagine your data is locked away in a safe. Without the right key, no one can steal it, tamper with it, or even understand the information inside. Let's take a closer look at how encryption protects your data In different states. When data is at [rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md), it's stored on physical devices like computers or servers. By encrypting data at rest, even if someone gains physical access to the device, they won't be able to decipher the data without the encryption key. At [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md), we automatically encrypt all customer content at rest without any effort required from you. It's a free and built-in feature that adds an extra layer of protection to your valuable data. And if you prefer to manage your encryption keys yourself, you can use our Cloud Key Management Service, Cloud KMS, for added control. When data is in transit, it's moving over networks or the internet. Encryption plays a crucial role here by shielding your data from interception by cyber criminals or unauthorized parties. It's like sending your information in a locked box that only the intended recipient can open. At Google Cloud, we employ robust security measures
>
> **[1:34](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/secure-storage?u=76281980&t=94)** to ensure the authenticity, integrity, and [Privacy](../../Skills/Data%20Science/Privacy.md) of your data during transit. We encrypt and authenticate data at multiple network layers, especially when it travels outside the physical boundaries we control. This way, your information remains safe and secure as it journeys through the digital world. Data in use refers to data being actively processed by a computer. Encrypting data in use adds another layer of protection, especially against unauthorized users who might physically access the computer. We use a technique called memory encryption, which locks your data inside the computer's memory, making it nearly impossible for unauthorized users to gain access to it. When it comes to encryption algorithms, the advanced encryption standard, AES, take center stage. AES is a powerful encryption algorithm trusted by governments and businesses worldwide. It's like having a top secret encryption method that keeps your data safe from prying eyes. So whether your data is resting, traveling, or actively in use, encryption acts as your loyal guardian because it ensures its confidentiality and protection. At Google Cloud, we take encryption seriously to provide you with a secure storage solution you can trust.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Rest](../../Skills/Web%20Development/Representational%20State%20Transfer%20(REST).md) (3), [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (3), [Algorithms](../../Skills/Software%20Development/Algorithms.md) (2), [Privacy](../../Skills/Data%20Science/Privacy.md) (1)
> **Analogies:** it's like (3), such as (1), imagine (1)
> **Env Vars:** aes (2), kms (1)
> **Definitions:** refers to (1), is a  (1)
> **CLI Commands:** make (1)
> **Speakers:** - [presenter] (1)

#### [Identity](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/identity?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/identity?u=76281980&t=0)** - [Instructor] Often referred to as the 3As, authentication. authorization and auditing are important aspects of cloud identity management used to ensure secure access, manage user privileges, and monitor resource usage. Let's begin with the first A, authentication. It serves as a gatekeeper because it verifies the identity of users or systems that seek access. Authentication involves presenting unique credentials such as passwords, physical [Tokens](../../Skills/Web%20Development/Tokens.md), or biometric data like fingerprints or voice recognition. Think of it as presenting your identification card before entering a restricted area. By validating the credentials provided, the server confirms that you are who you claim to be. Two-step verification, which you may also hear being referred to as two-factor authentication or [Multi-factor Authentication](../../Skills/Software%20Development/Multi-factor%20Authentication.md) is a security feature that adds an extra layer of protection to cloud-based systems. With two SV enabled, users need to provide two different pieces of information to log in. For example, it could be a combination of a password and a code sent to their phone through text message, voice call, or an app like [Google](../../Glossary/Service/Google.md) Authenticator. This powerful feature makes unauthorized access more difficult even if someone manages to obtain your password. The second A is authorization. After a user's identity is authenticated, authorization steps in to determine what that user or system is allowed to do within the system. Think of it as the access control mechanism. Different permissions are assigned to individuals
>
> **[1:34](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/identity?u=76281980&t=94)** or groups based on their roles, responsibilities, and organizational hierarchy. For example, a system administrator might have the authority to create and remove user accounts, whereas a standard user might only be able to view a list of other users. This fine-grain control ensures that each user has the appropriate level of access to perform their tasks while preventing unauthorized actions. The third A, auditing, sometimes referred to as accounting, plays a critical role in monitoring and tracking user activities within a system. By collecting and analyzing logs of user activity, system events, and other data, auditing helps organizations detect anomalies, security breaches, and policy violations. It provides a comprehensive record of actions taken on a system or resource, which proves invaluable during security incident investigations, compliance tracking, and system performance evaluation. Just like the surveillance cameras in a shopping mall, auditing keeps a watchful eye on activities happening within your system. To provide granular control over who has access to [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) resources and what they can do with those resources, organizations can use Identity and Access Management or IAM. With IAM, you can create and manage user accounts, assign roles to users, grant and revoke permissions to resources, audit user activity, and monitor your security position. It provides a centralized and efficient approach
>
> **[3:07](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/identity?u=76281980&t=187)** to managing access control within your Google Cloud environment. Imagine IAM as your organization's security headquarters equipped with robust tools to manage and safeguard your digital assets. By integrating IAM into your Google Cloud Security Strategy, you can ensure fine-grained access control, enhanced visibility, and centralized resource management. This empowers you to protect your organization's sensitive data and resources effectively.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (3), [Tokens](../../Skills/Web%20Development/Tokens.md) (1), [Multi-factor Authentication](../../Skills/Software%20Development/Multi-factor%20Authentication.md) (1), [Google](../../Glossary/Service/Google.md) (1)
> **Analogies:** think of it as (2), for example (2), such as (1), just like (1), imagine (1)
> **Env Vars:** iam (4)
> **Definitions:** is a  (1)
> **Speakers:** - [instructor] (1)

#### [Network security](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/network-security?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/network-security?u=76281980&t=0)** - [Instructor] When you expand your network to include cloud environments, security considerations take on a whole new dimension. Unlike traditional on-premises setups with clear perimeters, the cloud brings new possibilities and challenges. Let's explore some strategies to secure your organization's network and ensure the safety of your valuable data and workloads in [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md). Embrace the power of zero-trust networks. In the world of security, trust shouldn't be given freely. With Google Cloud's BeyondCorp Enterprise, you can implement a zero-trust security model. It means that every access request is thoroughly verified and both the user's identity and contexts are considered. This way you maintain strict control over who can access your network and resources both inside and outside your organization. Secure your connections to on-premises and multi-cloud environments. Many organizations have a mix of cloud and on-premises workloads, or they use multiple cloud providers for [Resiliency](../../Skills/Software%20Development/Resiliency.md). Ensuring secure connectivity across these environments is crucial. Google Cloud provides private access methods through services like Cloud VPN and Cloud Interconnect, which let you establish secure connections between your on-premises networks and Google Cloud resources. Protect your perimeter with Google Cloud's powerful tools. Google Cloud offers various methods to help secure your perimeter, including firewalls and virtual private cloud, VPC, service controls, which help you divide your cloud into different sections
>
> **[1:34](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/network-security?u=76281980&t=94)** and keep them secure. You can also utilize Shared VPC, which is like having a large fence that separates each Google Cloud project so they can work independently and safely. With these tools, you can keep your cloud environment protected and give different teams their own space to work in. Stay ahead with a web application firewall. External web applications and services are often targeted by cyber threats, including DDoS attacks. DDoS, which stands for distributed denial of service, is a cyber attack that uses multiple compromised computer systems to flood a target with more traffic than it can handle, which causes a denial of service to legitimate users. Google Cloud Armor comes to the rescue by providing robust DDoS protection. It's like a force field that stops harmful attacks and keeps your website or application safe from things that can make it stop working properly. Automate infrastructure provisioning for enhanced security. By adopting automation tools, you can create immutable infrastructure, which means that it can't be changed after provisioning. Think of infrastructure provisioning tools as your personal assistance for setting up and maintaining your cloud environment. When you use tools like [Terraform](../../Skills/DevOps/Terraform.md), [Jenkins](../../Skills/DevOps/Jenkins.md), and Cloud Build, they handle all the behind the scenes work to create a secure and reliable cloud environment. It's like having a team of efficient workers who build and organize everything you need to run your environment smoothly. With these tools,
>
> **[3:07](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/network-security?u=76281980&t=187)** your cloud environment becomes a well-designed workspace where everything has its place and functions perfectly, and the best part is when it's set up, it stays that way. No unexpected changes or disruptions. If anything does go wrong, these tools are there to quickly identify and fix any issue and ensure that your cloud environment keeps running smoothly. These examples illustrate just a few of the ways organizations use Google Cloud to fortify their networks against attacks. Your specific network setup and security measures will depend on your unique business requirements and risk tolerance.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (9), [Resiliency](../../Skills/Software%20Development/Resiliency.md) (1), [Terraform](../../Skills/DevOps/Terraform.md) (1), [Jenkins](../../Skills/DevOps/Jenkins.md) (1)
> **Definitions:** means that (2), stands for (1), is a  (1)
> **Env Vars:** vpc (2), vpn (1)
> **CLI Commands:** make (1), terraform (1)
> **Analogies:** it's like (2)
> **Prerequisites:** set up (1), setup (1)
> **Speakers:** - [instructor] (1)

#### [Security operations](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/security-operations?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/security-operations?u=76281980&t=0)** - [Instructor] SecOps, short for [Security Operations](../../Skills/Artificial%20Intelligence%20(AI)/Security%20Operations.md), is all about protecting your organization's data and systems in the cloud. It involves a combination of processes and technologies that help reduce the risk of data breaches, system outages, and other security incidents. Think of it as your secret weapon for keeping your valuable data safe. Let's explore some of the essential activities involved in SecOps. Vulnerability management is the process of identifying and fixing security vulnerabilities in [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md) and applications. It's like regularly checking your castle walls for weak spots. [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md)'s Security Command Center or SCC provides a centralized view of your security posture. It helps to identify and fix vulnerabilities, and it ensures that your infrastructure remains solid and protected. Another crucial activity is log management. It's like having a watchful eye on your castle grounds, looking out for any suspicious activity. Google Cloud offers cloud logging, a service to collect and analyze security logs from your entire Google Cloud environment. It helps you detect or respond to any signs of trouble and ensures you anticipate any potential threats. Of course, being prepared for security incidents is equally important. This is where [Incident Response](../../Skills/Cybersecurity/Incident%20Response.md) comes in. Imagine having a team of knights ready to defend your castle at a moment's notice. Google Cloud has expert incident responders across various domains who are equipped with the knowledge
>
> **[1:35](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/security-operations?u=76281980&t=95)** and tools to tackle any security incident swiftly and effectively. Another crucial aspect of SecOps is educating your employees on security best practices. Just like teaching everyone in the castle to be vigilant and lock the gates, [Security Awareness](../../Skills/Cybersecurity/Security%20Awareness.md) training helps prevent incidents by raising awareness and empowering employees to protect themselves and the organization. Now, you might be wondering, why should your organization implement SecOps? Well, here are the benefits. Reduced risk of data breaches. SecOps helps identify and fixed vulnerabilities, which significantly reduces the risk of data breaches≥ Increased uptime. A [swift](../../Skills/Mobile%20Development/Swift%20(Programming%20Language).md) and effective incident response minimizes the impact of outages on your [Business Operations](../../Skills/Data%20Science/Business%20Operations.md), which ensures smoother and uninterrupted services. Improved compliance. SecOps helps with meeting security regulations such as the General Data Protection Regulation or GDPR and keeps your organization in good standing. Enhanced employee productivity. By educating employees on security best practices, SecOps minimizes the risk of human error and promotes a more secure and productive work environment. SecOps is an integral part of your organization's security strategy. By implementing SecOps practices, you can fortify your defenses, reduce security risks, and protect your data in the ever-changing landscape of [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md).

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (4), [Incident Response](../../Skills/Cybersecurity/Incident%20Response.md) (2), [Security Operations](../../Skills/Artificial%20Intelligence%20(AI)/Security%20Operations.md) (1), [Cloud Infrastructure](../../Skills/Cloud%20Computing/Cloud%20Infrastructure.md) (1), [Security Awareness](../../Skills/Cybersecurity/Security%20Awareness.md) (1)
> **Analogies:** it's like (2), think of it as (1), imagine (1), just like (1), such as (1)
> **Env Vars:** scc (1), gdpr (1)
> **Definitions:** short for (1), is an  (1)
> **Speakers:** - [instructor] (1)


### 3. Google Cloud’s Trust Principles and Compliance

[↑ Back to Table of Contents](#table-of-contents)

#### [Introduction](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/introduction-23227177?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/introduction-23227177?u=76281980&t=0)** - [Narrator] At [Google](../../Glossary/Service/Google.md), we know that [Privacy](../../Skills/Data%20Science/Privacy.md) plays a critical role in earning and maintaining trust. Customers need to be sure that their data and applications are safe and secure, and so [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) has a strong set of trust principles and compliance programs in place, which are designed to protect customer data and meet the needs of a wide range of customers, from small businesses to large enterprises. In this final section of the course, you learn about Google's seven trust principles, data residency and data sovereignty options with Google Cloud, and how the Google Cloud Compliance Resource Center and Compliance Reports Manager support industry and regional compliance needs.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (3), [Google](../../Glossary/Service/Google.md) (2), [Privacy](../../Skills/Data%20Science/Privacy.md) (1)
> **Speakers:** - [narrator] (1)

#### [The Google Cloud trust principles and transparency reports](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/the-google-cloud-trust-principles-and-transparency-reports?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/the-google-cloud-trust-principles-and-transparency-reports?u=76281980&t=0)** - [Narrator] At [Google](../../Glossary/Service/Google.md), we believe in transparency and want you to have complete confidence in our services. [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md)'s trust principles are designed to empower you and ensure that the security and control of your business data isn't compromised. Let's review these principles. One, you own your data, not Google. We prioritize your control and let you access, export, delete, and manage data permissions within Google Cloud. Two, Google does not sell customer data to third parties. We safeguard your data from being used for Google's marketing or advertising purposes. Three, Google Cloud does not use customer data for advertising. Your data remains confidential, because Google Cloud ensures that it's never utilized to target ads. Four, all customer data is encrypted by default. Your data is protected with robust encryption, because Google Cloud safeguards it even in the unlikely event of unauthorized access. Five, we guard against insider access to your data. We implement stringent security measures to prevent unauthorized employee access to customer data. Six, we never give any government entity backdoor access. Your data remains secure and no government entity can access it without proper authorization. And seven, our [Privacy](../../Skills/Data%20Science/Privacy.md) practices are audited against international standards. We undergo regular audits to ensure compliance
>
> **[1:33](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/the-google-cloud-trust-principles-and-transparency-reports?u=76281980&t=93)** with rigorous privacy standards. Transparency reports and independent audits transparency are a core element of our commitment to trust. We provide valuable insights and [Accountability](../../Skills/Data%20Science/Accountability.md) through our transparency reports, which shed light on government and corporate actions that affect privacy, security, and access to information. These reports let you stay informed and maintain trust in our services. Additionally, Google Cloud undergoes independent third party audits and certifications. This verification process ensures that our data protection practices align with our commitments and industry standards. Our participation in initiatives like the EU Cloud Code of Conduct further reinforces our dedication to accountability, compliance support, and robust data protection principles.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (6), [Google](../../Glossary/Service/Google.md) (4), [Privacy](../../Skills/Data%20Science/Privacy.md) (3), [Accountability](../../Skills/Data%20Science/Accountability.md) (2)
> **Speakers:** - [narrator] (1)

#### [Data residency and data sovereignty](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/data-residency-and-data-sovereignty?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/data-residency-and-data-sovereignty?u=76281980&t=0)** - [Narrator] When it comes to storing data and keeping it secure, data sovereignty and data residency are two important concepts to understand. Data sovereignty refers to the legal concept that data is subject to the laws and regulations of the country where it resides. For example, the General Data Protection Regulation, GDPR, in the European Union requires companies to comply with data protection laws when processing or storing personal data of EU citizens regardless of their location. This ensures that individuals have control over their personal data and its usage. In contrast, data residency refers to the physical location where data is stored or processed. Some countries or regions have laws or regulations that require data to be stored within their borders. For instance, some countries mandate that personal data of its citizens must be stored on servers within the country. This ensures data remains within the jurisdiction of local laws. Now let's explore how [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) addresses data residency requirements. We offer a range of options to control the physical location of your data through regions. Each region consists of one or more data centers, which lets you choose where your data resides. For example, within the European Union, you can select regions located in various countries like the UK, Belgium, Germany, Finland, Switzerland, and the Netherlands.
>
> **[1:35](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/data-residency-and-data-sovereignty?u=76281980&t=95)** By configuring your resources in specific regions, [Google](../../Glossary/Service/Google.md) ensures that your data is stored only within the selected region as stated in our service specific terms. Additionally, Google Cloud provides organization policy constraints coupled with IAM configuration to prevent accidental [Data Storage](../../Skills/Data%20Science/Data%20Storage.md) in the wrong region. These controls offer peace of mind and reinforce your data residency requirements. Furthermore, Google Cloud offers features like VPC Service Controls, which lets you restrict network access to data based on defined perimeters. You can limit user access through IP address filtering, even if they have authorization. Google Cloud Armor lets you restrict traffic locations for your external load balancer by adding an extra layer of protection. By using these capabilities, organizations can adhere to data residency and data sovereignty requirements, ensure compliance, and maintain control over their valuable data within the Google Cloud ecosystem.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (5), [Google](../../Glossary/Service/Google.md) (1), [Data Storage](../../Skills/Data%20Science/Data%20Storage.md) (1)
> **Env Vars:** gdpr (1), iam (1), vpc (1)
> **Analogies:** for example (2), for instance (1)
> **Definitions:** refers to (2)
> **Speakers:** - [narrator] (1)

#### [Industry and regional compliance](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/industry-and-regional-compliance?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/industry-and-regional-compliance?u=76281980&t=0)** - [Narrator] As the organizations migrate to the cloud, it becomes essential to protect sensitive workloads while ensuring compliance with diverse regulatory requirements and guidelines. Compliance is a critical aspect of the cloud journey because not meeting regulatory obligations can have far-reaching consequences. To assist you in achieving compliance, [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) offers robust resources and tools tailored to support your specific needs. First, let's explore the Google Cloud Compliance Resource Center. This comprehensive hub provides detailed information on the certifications and compliance standards we satisfy. You can find mappings of our security, [Privacy](../../Skills/Data%20Science/Privacy.md), and compliance controls to global standards. This transparency lets you validate our adherence to industry-leading practices. The Resource Center also offers valuable documentation on regional and sector-specific regulations, and empowers you to navigate complex compliance landscapes. Imagine you're a healthcare organization subject to HIPAA regulations, which protect sensitive patient health information from being disclosed without the patient's consent or knowledge. The Resource Center equips you with the necessary insights and documentation to align your compliance efforts with HIPAA requirements. Similarly, if you operate within the financial sector, you'll find guidance on meeting regulations like [PCI DSS](../../Glossary/Standard/PCI%20DSS.md), which stands for Payment Card Industry
>
> **[1:33](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/industry-and-regional-compliance?u=76281980&t=93)** [Data Security](../../Skills/Data%20Science/Data%20Security.md) Standard. Google Cloud's compliance resource center is your go-to source for actionable information and support. In addition to the resource center, we provide the Compliance Reports Manager, a powerful tool at your disposal. This intuitive platform offers easy, on-demand access to critical compliance resources at no extra cost. Within the Compliance Reports Manager, you'll discover our latest ISO/IEC certificates, SOC reports and self-assessments. These resources provide evidence of our adherence to rigorous compliance standards, and help streamline your own reporting and compliance efforts. Imagine you're an enterprise seeking ISO/IEC 27001 certification. The Compliance Reports Manager lets you access the necessary documentation efficiently, and it saves you time and effort in the certification process. With this tool, we aim to simplify your compliance journey and empower you to meet your regulatory obligations effectively. By using the Google Cloud Compliance Resource Center and the Compliance Reports Manager, you can navigate the complex realm of industry and regional compliance with confidence. Our dedicated teams of engineers and compliance experts work hand in hand with you to address your specific regulatory needs. Together we create an integrated controls and governance framework, while we ensure a robust compliance posture. You can visit the compliance resource center
>
> **[3:08](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/industry-and-regional-compliance?u=76281980&t=188)** at cloud.[google.com/security/compliance](https://google.com/security/compliance). And explore the Compliance Reports Manager at cloud.[google.com/security/compliance](https://google.com/security/compliance)/ compliance-reports-manager.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (4), [Google](../../Glossary/Service/Google.md) (2), [Privacy](../../Skills/Data%20Science/Privacy.md) (1), [PCI DSS](../../Glossary/Standard/PCI%20DSS.md) (1), [Data Security](../../Skills/Data%20Science/Data%20Security.md) (1)
> **Env Vars:** hipaa (2), iso (2), iec (2), pci (1), dss (1)
> **CLI Commands:** find (2)
> **URLs:** [google.com](https://google.com) (2)
> **Definitions:** is a  (1), stands for (1)
> **Analogies:** imagine (2)
> **Speakers:** - [narrator] (1)


### Conclusion

[↑ Back to Table of Contents](#table-of-contents)

#### [Course summary](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/course-summary?u=76281980)

> [!transcript]- Transcript
>
> **[0:00](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/course-summary?u=76281980&t=0)** - [Instructor] This brings us to the end of the Trust and Security with [Google Cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) course. Let's do a quick recap. In the first section of the course, titled Trust and Security in the Cloud, you explored important security terms and concepts, the difference between [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) and traditional on-premises security, today's top [Cybersecurity](../../Topics/Cybersecurity.md) threats and business implications, and the importance of control, compliance, confidentiality, integrity, and availability in a cloud security model. In the second section of the course, titled [Google](../../Glossary/Service/Google.md)'s Trusted Infrastructure, you learned about how Google designs and builds data centers, the role encryption plays in securing an organization's data, the differences between authentication, authorization, and auditing, the benefits of using two-step verification in IAM, ways to protect against network attacks by using Google [products](../../Skills/Software%20Development/Microsoft%20Products.md), and [Security Operations](../../Skills/Artificial%20Intelligence%20(AI)/Security%20Operations.md) in the cloud and its related business benefits. And finally, in the third section of the course, titled Google Cloud's Trust Principles and Compliance, you examined Google seven trust principles, data residency and data sovereignty options with Google Cloud and how the Google Cloud compliance resource center and Compliance Reports Manager support industry and regional compliance needs. Now that you had a comprehensive introduction to trust and security on Google Cloud, you can move on to the final course
>
> **[1:32](https://www.linkedin.com/learning/google-cloud-digital-leader-cert-prep-5-trust-and-security-with-google-cloud/course-summary?u=76281980&t=92)** in the Cloud Digital Leader series, Scaling with Google Cloud Operations, where you'll learn about how Google Cloud supports an organization's financial governance and ability to control their cloud costs, the basic concepts of modern operations, reliability, and resilience in the cloud, and how Google Cloud helps organizations meet [Sustainability](../../Skills/Software%20Development/Sustainability.md) goals and reduce environmental impact. We'll see you next time.

> [!info]- Semantic Content
>
> **Frameworks & Libraries:** [Google cloud](../../Skills/Software%20Development/Google%20Cloud%20Platform%20(GCP).md) (8), [Google](../../Glossary/Service/Google.md) (4), [Cloud Security](../../Skills/Cloud%20Computing/Cloud%20Security.md) (2), [Cybersecurity](../../Topics/Cybersecurity.md) (1), [Products](../../Skills/Software%20Development/Microsoft%20Products.md) (1)
> **Env Vars:** iam (1)
> **Speakers:** - [instructor] (1)


## Instructor

- [Google Cloud](../../Instructors/Cloud%20Computing/Google%20Cloud.md)

## Skills Covered

- Cloud Security
- Google Cloud Platform (GCP)

## Path Context

### In [Prepare for the Google Cloud Digital Leader Certification](../../Paths/Cloud%20Computing/Learning%20Paths/Prepare%20for%20the%20Google%20Cloud%20Digital%20Leader%20Certification.md)
← [Google Cloud Digital Leader Cert Prep- 4 Modernize Infrastructure and Applications with Google Cloud](Google%20Cloud%20Digital%20Leader%20Cert%20Prep-%204%20Modernize%20Infrastructure%20and%20Applications%20with%20Google%20Cloud.md) | **5 of 6** | [Google Cloud Digital Leader Cert Prep- 6 Scaling with Google Cloud Operations](Google%20Cloud%20Digital%20Leader%20Cert%20Prep-%206%20Scaling%20with%20Google%20Cloud%20Operations.md) →

## Appears In

- [Prepare for the Google Cloud Digital Leader Certification](../../Paths/Cloud%20Computing/Learning%20Paths/Prepare%20for%20the%20Google%20Cloud%20Digital%20Leader%20Certification.md)

## Related Courses

_Courses sharing skills:_

- [Google Cloud Security for Beginners- Tools and Services](Google%20Cloud%20Security%20for%20Beginners-%20Tools%20and%20Services.md) — Cloud Security, Google Cloud Platform (GCP)
- [Leveraging Google Cloud Developer and DevOps Tools](Leveraging%20Google%20Cloud%20Developer%20and%20DevOps%20Tools.md) — Google Cloud Platform (GCP)
- [Choosing A Cloud Platform For Developers Aws Azure And Gcp](Choosing%20A%20Cloud%20Platform%20For%20Developers%20Aws%20Azure%20And%20Gcp.md) — Google Cloud Platform (GCP)
- [Google Cloud Data and Storage Foundations](Google%20Cloud%20Data%20and%20Storage%20Foundations.md) — Google Cloud Platform (GCP)
- [Google Cloud Foundations](Google%20Cloud%20Foundations.md) — Google Cloud Platform (GCP)

---

[↑ Back to top](#)