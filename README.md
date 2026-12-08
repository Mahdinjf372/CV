<div align="center">

# Mehdi Najafi

### Backend Developer | .NET Specialist

Curriculum vitae / Backend engineering

Backend developer · .NET specialist

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Profile%20link-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/MehdiNajafi-dev)
[![Email](https://img.shields.io/badge/Email-mahdinjf372%40gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:mahdinjf372@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-Mahdinjf372-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Mahdinjf372)

</div>

---

## About me

I am a backend developer with around 6 years of experience developing and maintaining software systems. Most of my work experience has been in developing enterprise systems using C#, .NET, and SQL Server, although I have also worked with technologies such as Redis, MongoDB, Elasticsearch, and Python on various projects.

Throughout my career, I have worked on projects with a wide range of technical and organizational challenges. from rewriting an active online product used daily by users, to developing large enterprise systems with incomplete technical documentation where I first needed to examine and understand the code structure and business logic before adding new features.

A significant part of my experience comes from solving technical problems in real projects: handling time-consuming and asynchronous processing, communication between different systems, working with large databases, optimizing performance, and developing new features in systems that are already in use.

In addition to organizational work, I have also developed several independent projects from analysis and design through implementation. These experiences have made me pay attention not only to programming, but also to software structure, choosing suitable solutions, and understanding a product’s actual needs.

---

## Technical skills

### Programming languages

- C# — Advanced
- SQL — Intermediate
- Python — Intermediate
- JavaScript — Basic

### Backend and .NET development

- .NET Framework, .NET Core, and modern .NET
- ASP.NET Core, Web API, Razor Pages
- Entity Framework, LINQ
- RESTful APIs, Dependency Injection
- Asynchronous Programming, Background Processing
- ASP.NET Core Identity, SignalR, gRPC

### Databases

- Microsoft SQL Server, MongoDB, Redis
- Database Design, Indexing

### Software architecture and design

- Layered Architecture, Service-Oriented Architecture
- Distributed Systems, Message-Based Communication
- Performance Optimization
- Logging and Error Handling
- Legacy System Maintenance
- Clean Architecture

### Infrastructure and tools

- Git, GitHub, GitLab
- IIS, Windows Server, Plesk
- Apache Kafka, RabbitMQ

### Frontend development

- JavaScript, AngularJS, Kendo UI
- HTML, CSS

### Additional Technologies Used in Personal Projects

- Docker
- Domain-Driven Design (DDD)
- Onion Architecture
- Polly, Eureka, Steeltoe, Ocelot

---

## Professional experience

### Rastano Company | Backend Developer

**June 2025 – Present**

At this company, I work on developing and maintaining the Ministry of Education’s software systems. These systems cover diverse processes, from electronic services for students and schools to nationwide management and organizational processes.

**Projects and work experiences:**

- Developing and maintaining different parts of the Ministry of Education’s unified electronic services portal ([my.medu.ir](https://my.medu.ir)).
- Developing and maintaining services related to the Student Integrated System (SIDA) and implementing communication between different systems for data exchange.
- Parent-Teacher Association (PTA) Election System and redeveloping its different sections.
- Developing Windows software to encrypt and distribute the country’s final examination questions (the secure examination software).
- Developing communication services with inter-organizational systems and other ministries.
- Designed and implemented asynchronous processing pipelines and multi-step workflows using Apache Kafka and a custom database-backed queue.

**Technical experiences and challenges solved:**

#### 1. Designing infrastructure to generate and deliver student report cards at national scale

**Summary:**

Designing and developing an on-demand PDF report-card generation and delivery service for about 14 million students through Bale, my.medu.ir, and SIDA.

To retrieve information from independent systems such as SIDA and Civil Registration, without creating additional processing load on them, different APIs, multiple message queues and dedicated PDF generation services were used. The generated files were also stored in Object Storage.

<details>
<summary>Full description:</summary>

One of the important projects was designing and developing a service to deliver PDF report cards for about 14 million students in the country. The service had to make report cards available for viewing and download through different platforms, such as the Bale messenger, the unified electronic services portal (my.medu.ir), and the SIDA system.

Report cards had to be generated on demand in response to user requests. At the same time, the information required for each report card had to be retrieved from several independent systems, including SIDA, Civil Registration, and my.medu.ir. The main challenge was that these systems already had high processing loads, and sending numerous requests for information could put additional pressure on their services and databases.

To manage these conditions, I divided the processing architecture into several independent parts. Different APIs, Load Balancing, multiple Message Queues, and dedicated PDF Generation engines were used. The generated files were also stored in Object Storage and made available to users from there. This structure made it possible to manage requests more effectively, separate the information-retrieval and file-generation stages, and control processing pressure on dependent systems.

</details>

#### 2. Managing processing load and reporting in the Parents and Teachers Association election system

**Summary:**

To manage high request loads and extensive reporting across schools, districts, provinces, and headquarters, I used SQL Server Transactional Replication and a Replica Database to run reports outside the primary database. Asynchronous processing was also separated from the user request cycle with Background Jobs.

<details>
<summary>Full description:</summary>

In this system, the volume of requests increased sharply at specific times of day. At the same time, continuous reporting at the school, district, provincial, and headquarters levels put significant pressure on the system, especially the primary database.

To solve this problem, I used SQL Server Transactional Replication to provide a Replica Database for running reports. As a result, heavy reports ran on the Replica instead of the primary database. Background Jobs were also used to separate processes that did not need to run directly within a user request from the main request path.

</details>

#### 3. Analyzing and developing legacy systems without a clear structure

**Summary:**

In systems with complex Business Logic and insufficient documentation, I first elicited the Business Workflow through discussions with experts. I then reviewed the code and process execution paths to gain a more accurate understanding of the system’s structure and actual behavior, so new features could be developed without disrupting existing functionality.

<details>
<summary>Full description:</summary>

In some of the systems I worked on, both the code structure and Business Logic were highly complex, and there was no reliable documentation for understanding the processes.

To understand these systems, I first formed an initial picture of the Business Workflow and how the work was done through meetings and discussions with business experts. I then traced process execution paths and the connections between system components by reviewing the existing code. Finally, I compared these two perspectives to gain a more accurate understanding of the system’s actual behavior and develop new features without disrupting earlier processes.

</details>

#### 4. Developing a Secure Environment for National Examination Question Distribution

**Summary:**

Implementing a Secure and Isolated Environment for storing and distributing final examination questions, including File Encryption, Access Control, and control of Network Communications at the operating-system level. Compatibility with different and older Windows versions was also a key development consideration.

<details>
<summary>Full description:</summary>

In developing the Windows software for designing and distributing the country’s final examination questions, one of the main challenges was creating a Secure and Isolated Environment for storing and working with sensitive examination information.

In this software, all files were encrypted and Access Control was implemented to restrict access to information. In addition, Network Communications were controlled at the operating-system and computer levels so that the software’s runtime environment was restricted in terms of access and information exchange.

Another technical consideration for this project was compatibility with older systems and different Windows versions. Therefore, in implementing different parts of the software, I had to use capabilities and methods that did not depend heavily on features from newer operating-system versions and would also run correctly in older environments.

</details>

### Lahzeakhar Company | Full Stack Developer

**April 2021 – March 2025**

Worked on the development and rewriting of the Lahze Akhar online product; began the collaboration as a Full Stack Developer and gradually took on more technical responsibilities and participated in product-related decisions.

**Projects and responsibilities:**

- Contributed to a complete rewrite of the active system from .NET Framework to .NET 5, without stopping development or service delivery.
- Completely redesigned the main SQL Server database and improved the data structure.
- Developed and optimized the software infrastructure using SQL Server, Redis, MongoDB, and Elasticsearch.
- Designed and implemented a custom database-backed message queue for managing asynchronous processing.
- Developed parts of the Frontend using Tailwind CSS and improved CI/CD processes.
- Worked directly with the Design, Marketing, SEO, and Sales teams to implement product requirements.

**Specialized experience in Technical SEO:**

- Implemented and optimized Server-Side Rendering (SSR).
- Designed and optimized Schema Markup and Sitemap.
- Improved Core Web Vitals and achieved a score of 100 in Google Lighthouse.
- Managed Crawl Budget and redesigned URL Structure with an SEO approach.

**Technical challenges and achievements:**

- Rewrote an active online product and managed infrastructure changes without stopping service delivery.
- Implemented Web Scraping to extract hotel information from reference sources such as Booking.
- Integrated external flight-information services through webhook-based communication.
- Identified and resolved race conditions in concurrent operations to prevent data inconsistencies.
- Optimized Performance across the Backend, Database, and Frontend layers.
- Turned different teams’ requirements into technical solutions and aligned development with business goals.

### Gaat Language Institute | Full Stack | Remote

**September 2024 – September 2026**

Remote collaboration on developing and maintaining the software infrastructure of a language institute.

**Responsibilities and activities:**

- Developed and maintained three content and blog websites.
- Developed and supported a Content Management System (CMS).
- Developed and maintained an accounting system.
- Developed and maintained a branch-management system and related processes.

### Rentija Startup | Full Stack Developer

**November 2020 – April 2021**

Took over the development of an online accommodation-rental platform after the previous development team left, with limited technical documentation and no reliable test coverage.

**Responsibilities and activities:**

- Analyzed the existing codebase and extracted the system’s Business Logic and Workflows.
- Identified the structure and relationships between Backend components to recover the project’s technical knowledge.
- Continued Backend development based on ASP.NET Core 2 and the existing architecture.
- Rewrote the user interface (UI) and improved page structure.
- Developed new features using C#, SQL Server, and Entity Framework.
- Implemented the Frontend with Bootstrap and the project’s existing technologies.

**Technical challenges and experience:**

- Recovered the business logic of a product without documentation or software tests.
- Analyzed and resolved ambiguity in code left by the previous development team.
- Developed and maintained the product without being able to rely on the previous team’s technical knowledge or documentation.
- Enabled continued product development while preserving the existing infrastructure and technologies.

---

## Independent and selected projects

### Trading Backtest Studio

**Independent Developer | 2023 – Present**

Independently designed and developed a comprehensive research, analysis, and backtesting platform for trading systems, with capabilities for managing market data, detecting trading patterns, evaluating strategies, and connecting to trading infrastructure.

**Developed subsystems and capabilities:**

- Designed and developed an advanced pattern-detection engine for trading patterns.
- Designed and implemented a backtesting engine to evaluate and analyze trading-strategy performance.
- Developed a complex management and analytics dashboard with extensive reporting, statistical analysis, and specialized charts.
- Developed infrastructure for automated market-data acquisition, processing, and updating.
- Implemented integration with MetaTrader 5 and the ability to connect to different brokers.
- Designed asynchronous communication architecture between Python and .NET services using a queue system.
- Developed the capability to connect to and control the system through an Agent.
- Managed and processed large volumes of market data using MongoDB.
- Evaluated and optimized processing performance and resource consumption when handling high data volumes.

**Technologies:**

Python, C#, .NET, MongoDB, MetaTrader 5, Trading Systems, Data Processing

### Kaateb | کاتب

**Full Stack Developer / Technical SEO | 2023**

Designed and technically developed an intelligent content production platform, in collaboration with the Kaateb team, in collaboration with the SEO, content, and design teams. I was responsible for the technical architecture and end-to-end implementation of the platform.

**Responsibilities and activities:**

- Analyzed requirements and designed the system’s technical structure through joint sessions with the SEO team, content writers, and design team.
- Designed and developed the system’s complete Backend and Frontend.
- Turned business requirements and content-production processes into software capabilities.
- Coordinated and integrated technical, content, and design requirements into the product structure.
- Managed and carried out all technical stages of product development.

### Filteryab | فیلتر‌یاب

**Full Stack Developer | 2024**

Designed and developed an An industrial filter catalog and compatibility-search platform designed to help users identify suitable filters for machinery and equipment. to make it easier to search for, identify, and match filters with industrial machinery and equipment.

**Developed capabilities and sections:**

- Searched for filters compatible with machinery by brand, name, or equipment code.
- Identified machinery and equipment compatible with a filter using the filter code.
- Searched for and matched filters and equipment by dimensions and thread size.
- Designed and developed an information structure connecting filters, brands, and machinery.
- Developed the system’s Backend and Frontend using ASP.NET Core.

### Full Stack Developer | D'Arte Stone

**2022**

Developed the D'Arte Stone online store, focusing on Backend and Frontend design and development and implementing online-sales processes.

**Responsibilities and activities:**

- Developed the store’s Backend using ASP.NET Core and implemented online-sales capabilities.
- Designed and developed a custom user interface (Custom UI).
- Redesigned the structure of entities and product-sales processes.
- Implemented authentication and user management using ASP.NET Core Identity.
- Integrated Stripe and PayPal payment gateways.

### Javane | جوانه

**Full Stack Developer | 2021**

Designed and developed a single-page corporate website for a company building software solutions for family health and wellness.

**Responsibilities and activities:**

- Designed and implemented the user interface and product-introduction pages.
- Developed the Backend according to the project’s requirements.

---

## Education

### Islamic Azad University, Shahr-e Qods Branch

Bachelor's Degree in Computer Engineering

_Currently studying_

### University of Zanjan

Bachelor's Studies in Surveying Engineering

_Completed 2 years of coursework (withdrew in the 5th semester)_

## Languages

- **Persian** — Native
- **English** — Intermediate

---

## Contact

- Email: [mahdinjf372@gmail.com](mailto:mahdinjf372@gmail.com)
- Phone: [+98 912 842 4345](tel:+989128424345)
- LinkedIn: [linkedin.com/in/MehdiNajafi-dev](https://linkedin.com/in/MehdiNajafi-dev)
- GitHub: [Mahdinjf372](https://github.com/Mahdinjf372)
- Location: Tehran
