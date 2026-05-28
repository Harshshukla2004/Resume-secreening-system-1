import { JobDescriptionPreset, CandidatePreset } from "./types";

export const jobPresets: JobDescriptionPreset[] = [
  {
    id: "ml-engineer",
    title: "Senior Machine Learning Engineer",
    description: `We are looking for a Senior Machine Learning Engineer to join our AI team. 
The ideal candidate will design, build, and deploy production-grade machine learning models with a strong focus on NLP and deep learning.

Key Responsibilities:
- Design and train deep learning models using framework likes PyTorch or TensorFlow.
- Optimize and deploy ML algorithms in highly scalables cloud environments.
- Build data pre-processing and feature engineering pipelines at scale.
- Collaborate with product and backend teams to integrate core AI/ML services.

Required Skills & Qualifications:
- Strong programming background in Python, including libraries like NumPy, Pandas, Scikit-Learn.
- Deep expertise in Deep Learning frameworks (PyTorch is highly preferred).
- Hands-on experience with NLP models (Transformers, BERT, Hugging Face).
- Solid understanding of MLOps tools (Docker, Kubernetes, MLflow, AWS or GCP).
- 3+ years of experience in AI/ML software development.`,
    requiredSkills: ["Python", "PyTorch", "NLP", "Transformers", "Hugging Face", "Scikit-Learn", "MLOps", "Docker"]
  },
  {
    id: "nlp-scientist",
    title: "NLP & LLM Research Scientist",
    description: `We are seeking an NLP Research Scientist to spearhead our Generative AI initiatives and Large Language Model (LLM) fine-tuning processes.

Core Duties:
- Fine-tune and align LLMs using techniques like LoRA, QLoRA, and RLHF.
- Implement advanced Retrieval-Augmented Generation (RAG) frameworks and semantic search engines.
- Conduct experiments with tokenizers, prompt engineering, and agent systems.
- Publish research or design novel architectures for proprietary domain text understanding.

Academic and Technical Requirements:
- Advanced knowledge of Natural Language Processing (NLP) foundations (parsing, POS tagging, named entity recognition).
- Expert proficiency in Hugging Face ecosystem, PyTorch, and tokenization libraries.
- Experience with key RAG architectures, LangChain, LlamaIndex, or vector databases (Pinecone, Chroma, Milvus).
- Excellent Python coding standards, clean architectures, and modular codebases.`,
    requiredSkills: ["NLP", "Python", "PyTorch", "Hugging Face", "LLM Fine-tuning", "RAG", "LangChain", "Vector Databases", "Transformers"]
  },
  {
    id: "python-backend",
    title: "Full Stack Python Developer (FastAPI & AI Integration)",
    description: `We are searching for a highly skilled Python Backend Engineer to construct high-throughput web APIs and integrate AI models into user-facing products.

Key Responsibilities:
- Design and code robust REST/GraphQL APIs using FastAPI, Django, or Flask.
- Connect server-side applications with relational databases (PostgreSQL) and caching systems.
- Embed AI endpoints, LLM wrappers, and background queue workers safely.
- Maintain high-quality test coverage, automated CI/CD configurations, and containerization.

Minimum Requirements:
- In-depth, expert mastery of Python and backend design patterns.
- Direct work with web frameworks (specifically FastAPI or Django).
- Experience making API requests to OpenAI, Anthropic, or Google Gemini.
- Databases proficiency (SQL, ORM, relational design).
- Docker and standard cloud deployment experience.`,
    requiredSkills: ["Python", "FastAPI", "Django", "PostgreSQL", "Docker", "API Integration", "SQL"]
  }
];

export const candidatePresets: CandidatePreset[] = [
  {
    id: "alice-resume",
    name: "Alice Chen (ML & NLP Specialist)",
    resumeText: `ALICE CHEN
Email: alice.chen@email.com | Phone: +1-555-0192 | Location: San Francisco, CA
GitHub: github.com/alicechen-nlp | LinkedIn: linkedin.com/in/alice-chen

PROFESSIONAL SUMMARY
Senior AI Engineer with 4 years of dedicated experience building Natural Language Processing systems and training Large Language Models. Expert in Python, PyTorch, and Hugging Face library. Developed and deployed RAG pipelines that cut search times by 40%. Passionate about Deep Learning and MLOps.

TECHNICAL SKILLS
- Languages: Python (Expert), C++, SQL, Bash
- frameworks & Libraries: PyTorch, NumPy, Pandas, Scikit-Learn, Hugging Face Transformers, SpaCy, NLTK, LangChain
- AI/ML Concepts: LLM Fine-tuning (LoRA, QLoRA), Deep Learning, Semantic Search, Named Entity Recognition (NER), Sentiment Analysis
- Tools & Cloud: Docker, Kubernetes, MLflow, AWS, PostgreSQL, Pinecone Vector DB, Git, CI/CD

PROFESSIONAL EXPERIENCE
Senior AI Research Engineer | BrainWave Technologies | Jan 2024 - Present
- Led a team of 3 engineers to develop a domain-specific LLM using PyTorch and Hugging Face, improving factual accuracy by 25%.
- Built a vector-db-based Retrieval-Augmented Generation (RAG) system with LangChain and Pinecone, scaling search over 10M documents.
- Set up automated MLOps pipelines with Docker and MLflow, cutting training-to-deployment turnarounds in half.

Machine Learning Engineer | Apex Insights | Aug 2021 - Dec 2023
- Designed neural networks for multi-class document classification, utilizing BERT and RoBERTa embeddings.
- Maintained core analytical pipelines in Python, leveraging Pandas and Scikit-Learn for preprocessing high-dimensional data.
- Handled PostgreSQL migrations and SQL performance tuning for storing training data.

EDUCATION
Master of Science in Computer Science (AI Specialization) | Stanford University | 2021
Bachelor of Science in Computer Science | UC Berkeley | 2019`,
    summary: "Senior AI Engineer. Expert in Python, PyTorch, Hugging Face, and LLM fine-tuning."
  },
  {
    id: "bob-resume",
    name: "Bob Miller (Python Backend Developer)",
    resumeText: `BOB MILLER
Email: bob.miller@email.com | Phone: +1-555-8932 | Location: Seattle, WA
Web: bobcodes.dev | LinkedIn: linkedin.com/in/bobmiller-codes

SUMMARY
Reliable Python Backend Developer with 5 years of experience crafting enterprise-grade REST APIs and full-stack solutions. Strong expert in Django, FastAPI, databases, and Docker-based deployments. Enthusiastic about integrating AI models and LLM endpoints to maximize software automation.

TECHNICAL SKILLS
- Backend Frameworks: FastAPI, Django, Flask, Express.js
- Programming: Python, TypeScript, SQL, HTML/CSS
- Databases & Queues: PostgreSQL, MySQL, Redis, Celery, MongoDB
- Devops & Tools: Docker, AWS (S3, EC2), GitHub Actions, NGINX, Git
- AI Experience: OpenAI API integration, LangChain basics, Scikit-Learn (basic data manipulation)

EXPERIENCE
Lead Python Architect | CloudStream SaaS | Mark 2022 - Present
- Architected resilient FastAPI solutions serving over 50,000 active daily clients, maintaining 99.9% uptime.
- Transitioned legacy database schemas to optimized PostgreSQL structures, cutting latency on critical API queries by 35%.
- Implemented automated AI customer support routing using LangChain and FastAPI to proxy LLM API endpoints.

Backend Software Engineer | DevLaunch Labs | Jun 2019 - Feb 2022
- Developed core microservices using Django and PostgreSQL, adhering to SOLID principles.
- Managed containerization using Docker, resolving complex local development environment mismatch issues.
- Integrated third-party payment gateways and notification microservices securely.

EDUCATION
Bachelor of Science in Software Engineering | University of Washington | 2019`,
    summary: "Professional backend engineer with expert Python, FastAPI, Django, PostgreSQL, and Docker chops."
  },
  {
    id: "charlie-resume",
    name: "Charlie Kumar (Data Scientist & ML Analyst)",
    resumeText: `CHARLIE KUMAR
Email: charlie.k@email.com | Phone: +1-555-4512 | Location: Austin, TX
LinkedIn: linkedin.com/in/charliekumar-ds

SUMMARY
Analytical Data Scientist with 3 years of experience leveraging data-driven statistical models to guide business operations. Highly proficient in Python, Scikit-Learn, data visualization, and predictive modeling. Experienced in deploying supervised and unsupervised learning networks.

SKILLS
- Machine Learning: Scikit-Learn, TensorFlow, Keras, Linear Regression, Random Forests, XGBoost, Clustering
- Python Ecosystem: Pandas, NumPy, Matplotlib, Seaborn, SQL, Jupyter Notebooks
- BI & Analytics: Tableau, PowerBI, Excel, Google Analytics
- Devops: Docker (basic), Git, AWS S3

EXPERIENCE
Data Scientist | RetailMetrics Group | Oct 2022 - Present
- Authored predictive churn models featuring Scikit-Learn and XGBoost, successfully preserving 14% of high-risk clients.
- Cleaned and aggregated petabyte-scale data repositories utilizing Python, Pandas, and complex SQL joins.
- Formulated interactive Tableau command dashboards demonstrating pipeline efficiency directly to key executives.

ML Analyst | TechVanguard | Oct 2021 - Sep 2022
- Implemented image clustering and classification algorithms in TensorFlow to automate catalog inspection.
- Authored automation scripts in Python to scrape, standardise, and structure text databases from various partner feeds.

EDUCATION
Bachelor of Science in Statistics & Data Science | University of Texas at Austin | 2021`,
    summary: "Solid Data Scientist. Proficient in Python, Scikit-Learn, Pandas, and classic ML models (XGBoost/TensorFlow)."
  },
  {
    id: "diana-resume",
    name: "Diana Prince (Junior Web Developer)",
    resumeText: `DIANA PRINCE
Email: diana.p@email.com | Phone: +1-555-7761 | Location: Boston, MA

SUMMARY
Enthusiastic Junior Web Developer with a strong foundation in modern web technologies, seeking an entry-level software development position. Fast learner and self-taught in coding, with several personal Python and Javascript portfolio projects.

TECHNICAL SKILLS
- Languages: Python (Introductory), JavaScript, HTML5, CSS3, Ruby
- Libraries & Tools: React.js, basic Git, SQL, Bootstrap

PROJECTS
Personal Portfolio Site
- Coded from scratch using HTML, CSS, and basic JavaScript.
- Configured light/dark modes and responsive desktop/mobile layouts.

Task Tracker CLI
- Created a terminal command-line tool in Python to add and check tasks.
- Utilized JSON files for persistent backup.

EDUCATION
Full-Stack Web Development Bootcamp | General Assembly | Nov 2024
Bachelor of Arts in Literature | Boston University | 2023`,
    summary: "Junior programmer with base Python, JavaScript, HTML/CSS. Excellent general developer potential."
  }
];
