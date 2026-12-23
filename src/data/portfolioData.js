export const portfolioData = {
  personalInfo: {
    name: "Tahaa Mushtaq",
    title: "Computer Science & Engineering Graduate | AI, Data & Research",
    roles: [
      "AI & Data Engineer",
      "Applied NLP & LLM Builder",
      "CSE Researcher"
    ],
    tagline: "Bridging academic rigor, quantitative research, and applied AI to solve complex real-world problems.",
    bio: "Computer Science & Engineering graduate (Big Data Analytics) from SRM University-AP and currently a Research Analyst at Black Komodo Investments FZE. Hands-on experience across Artificial Intelligence, RAG/NLP, quantitative macroeconomic research, and full-stack development — from building internal AI tools at Bain & Company to developing my deep learning thesis, DeepRetina. Driven to deepen this foundation through both high-impact industry roles and advanced graduate studies and research.",
    location: "Srinagar, Jammu & Kashmir, India",
    email: "mushtaqtahaa@gmail.com",
    github: "https://github.com/Tahaa-Mushtaq",
    linkedin: "https://www.linkedin.com/in/tahaamushtaq",
    twitter: "#",
    resumeUrl: "#contact",
    availability: "Research Analyst • Open to Roles & Grad Studies",
    languages: [
      { name: "English", level: "C2 Proficient (EF SET 79)" },
      { name: "Urdu", level: "Mother Tongue" },
      { name: "Kashmiri", level: "Mother Tongue" },
      { name: "Hindi", level: "Proficient" }
    ],
    profileHighlights: [
      { tag: "FOCUS", text: "Applied LLMs, NLP & Quantitative Research" },
      { tag: "DOMAINS", text: "AI Systems • Data Analytics • Document Intelligence" },
      { tag: "APPROACH", text: "Analytical rigor, research depth & practical impact" },
      { tag: "GOAL", text: "AI/Data Industry Roles • Graduate Studies & Research" }
    ],
    documents: [
      {
        id: "resume",
        title: "Industry Resume",
        subtitle: "Concise • Recruiter-Focused",
        description: "A streamlined 1-page overview highlighting AI tools built at Bain & Company, technical stack, internships, and measurable impact.",
        fileName: "Tahaa_Mushtaq_Resume.pdf",
        // Drop the PDF in public/ and set url: "/Tahaa_Mushtaq_Resume.pdf" (or paste a Drive link)
        url: "/Tahaa_Mushtaq_Resume.pdf"
      },
      {
        id: "cv",
        title: "Academic CV",
        subtitle: "Detailed • Grad Studies & Research",
        description: "A comprehensive record covering academic honors, research interests, coursework, leadership, and credentials.",
        fileName: "Tahaa_Mushtaq_Academic_CV.pdf",
        // Drop the PDF in public/ and set url: "/Tahaa_Mushtaq_Academic_CV.pdf" (or paste a Drive link)
        url: "/Tahaa_Mushtaq_Academic_CV.pdf"
      }
    ]
  },

  stats: [
    { label: "Final CGPA", value: "9.50" },
    { label: "Batch Rank", value: "3/311" },
    { label: "AI Tools Built", value: "4 (Bain)" },
    { label: "Experience", value: "2+ Yrs" }
  ],

  skillCategories: [
    {
      id: "ai-data",
      title: "AI, NLP & Data Analytics",
      icon: "Cpu",
      skills: [
        { name: "Large Language Models (LLMs)", level: "Proficient", icon: "Sparkles" },
        { name: "Retrieval-Augmented Generation (RAG)", level: "Proficient", icon: "Layers" },
        { name: "BM25 Retrieval & Document Parsing", level: "Proficient", icon: "Terminal" },
        { name: "Prompt Engineering", level: "Proficient", icon: "Code" },
        { name: "Natural Language Processing (NLP)", level: "Proficient", icon: "Terminal" },
        { name: "Machine Learning", level: "Proficient", icon: "Cpu" },
        { name: "Sentiment Analysis & Summarization", level: "Proficient", icon: "Layers" },
        { name: "Exploratory & Statistical Analysis (EDA)", level: "Proficient", icon: "CheckSquare" },
        { name: "Pandas, NumPy & Scikit-Learn", level: "Proficient", icon: "Database" }
      ]
    },
    {
      id: "backend",
      title: "Backend & Development",
      icon: "Server",
      skills: [
        { name: "Python", level: "Proficient", icon: "Terminal" },
        { name: "FastAPI & RESTful APIs", level: "Proficient", icon: "Globe" },
        { name: "SQL, MySQL & MS SQL", level: "Proficient", icon: "Database" },
        { name: "MongoDB", level: "Intermediate", icon: "Layers" },
        { name: "React & JavaScript Frameworks", level: "Intermediate", icon: "Layout" },
        { name: "Streamlit & Plotly", level: "Proficient", icon: "Layout" },
        { name: "C++", level: "Intermediate", icon: "Code" },
        { name: "Unity & C#", level: "Intermediate", icon: "Box" },
        { name: "R & Statistical Computing", level: "Intermediate", icon: "Box" }
      ]
    },
    {
      id: "tools",
      title: "Tools, APIs & Visualization",
      icon: "Wrench",
      skills: [
        { name: "OpenAI API Integration", level: "Proficient", icon: "Zap" },
        { name: "Git & GitHub Version Control", level: "Proficient", icon: "GitBranch" },
        { name: "Power BI & Dashboarding", level: "Proficient", icon: "Layout" },
        { name: "Matplotlib & Seaborn", level: "Proficient", icon: "Palette" },
        { name: "Google & Bing RSS Feeds", level: "Proficient", icon: "Globe" },
        { name: "Google Workspace & Microsoft Office", level: "Proficient", icon: "CheckSquare" }
      ]
    }
  ],

  projects: [
    {
      id: "deepretina",
      title: "DeepRetina",
      category: "Medical AI Research",
      badge: "Undergraduate Thesis",
      featured: true,
      description: "Deep learning system for automated diabetic retinopathy detection using retinal fundus images — combining classification, segmentation, and automated clinical report generation.",
      longDescription: "Developed as my undergraduate research project and capstone thesis at SRM University-AP. DeepRetina integrates three core pipelines — image classification, retinal image segmentation, and automated clinical report generation — to assist accessible interpretation of diabetic retinopathy findings from retinal fundus imagery.",
      tags: ["Deep Learning", "DinoV3 ConvNeXt", "MedGemma", "Image Segmentation", "Medical AI", "Python"],
      liveUrl: null,
      githubUrl: null,
      highlights: [
        "Prepared and processed a hybrid retinal fundus image dataset for model development",
        "Built image classification models using DinoV3 ConvNeXt-based architectures with iterative tuning",
        "Integrated MedGemma for accessible interpretations of clinical findings and automated report generation",
        "Contributed to research documentation, the final thesis draft, and capstone presentations"
      ]
    },
    {
      id: "story-analyser",
      title: "Story Analyser",
      category: "Document Intelligence",
      badge: "Featured Bain AI Tool",
      description: "LLM-powered application automating the analysis and summarisation of lengthy financial analyst research reports, often exceeding 500 pages.",
      longDescription: "Developed an internal Bain & Company LLM-powered application enabling corporate finance teams to navigate extensive analyst research reports (>500 pages), retrieve relevant sections, and produce structured summaries under 30 pages. Originally built with Python and Streamlit, subsequently contributing to its migration toward a FastAPI and React architecture.",
      tags: ["LLMs", "RAG", "BM25", "Prompt Engineering", "Python", "Streamlit", "FastAPI", "React"],
      liveUrl: null,
      githubUrl: null,
      highlights: [
        "Built PDF processing, document parsing, and automated table-of-contents extraction workflows",
        "Integrated BM25-based retrieval and Retrieval-Augmented Generation (RAG) across lengthy reports",
        "Condenses analyst reports exceeding 500 pages into structured summaries under 30 pages",
        "Built in Python/Streamlit and contributed to migrating the architecture to FastAPI and React"
      ]
    },
    {
      id: "news-sentiment-analysis",
      title: "News Sentiment Analysis",
      category: "AI / NLP App",
      badge: "Full-Stack AI",
      description: "AI-powered financial news platform aggregating live feeds and web search to assess market sentiment and surface emerging themes.",
      longDescription: "Built an end-to-end LLM-powered application that retrieves relevant financial news through Google News RSS, Bing News RSS, and OpenAI web search, then applies prompt-engineered OpenAI models to extract key developments, filter low-quality noise, and analyse market sentiment.",
      tags: ["Python", "OpenAI API", "Web Search", "React", "FastAPI", "Google RSS", "Bing RSS"],
      liveUrl: null,
      githubUrl: null,
      highlights: [
        "Aggregates financial news via Google News RSS, Bing News RSS, and OpenAI web search",
        "Improves retrieval relevance by filtering unrelated or low-quality news results",
        "Uses OpenAI LLMs for real-time sentiment scoring, theme extraction, and summarisation",
        "Engineered with an interactive interface backed by a React frontend and FastAPI backend"
      ]
    },
    {
      id: "qa-gaps",
      title: "Q&A Gaps Analysis Tool",
      category: "Knowledge Intelligence",
      badge: "Bain IP Tool",
      description: "LLM-powered tool analysing earnings call transcripts to evaluate analyst questions, management responses, and undisclosed information gaps.",
      longDescription: "Developed an internal Bain & Company AI workflow that processes corporate earnings call transcripts, evaluates the quality of analyst questions and management responses, identifies unanswered gaps requiring further investigation, and automates structured presentation slide generation.",
      tags: ["LLMs", "RAG", "Prompt Engineering", "NLP", "Python", "Financial Research"],
      liveUrl: null,
      githubUrl: null,
      highlights: [
        "Processes and analyses corporate earnings call transcripts end-to-end",
        "Evaluates analyst questions against management responses to surface disclosure gaps",
        "Automates generation of structured analytical insights and presentation slides",
        "Iterated directly with internal stakeholders to streamline financial research workflows"
      ]
    },
    {
      id: "sentiment-bridge",
      title: "Sentiment Bridge",
      category: "Sentiment Analytics",
      badge: "Bain IP Tool",
      description: "Integrated corporate finance research app consolidating presentation analysis, earnings call assessments, and news sentiment into automated presentations.",
      longDescription: "Developed an internal Bain & Company LLM-powered application that brings together outputs from Q&A Gaps, News Sentiment, and corporate presentation gap analysis into a single analytical view — generating structured research insights and automated PowerPoint decks for corporate finance teams.",
      tags: ["LLMs", "NLP", "Sentiment Analysis", "Python", "PowerPoint Automation", "Text Mining"],
      liveUrl: null,
      githubUrl: null,
      highlights: [
        "Integrates outputs from Q&A Gaps and News Sentiment into a unified analytical workflow",
        "Incorporates presentation gap analysis to flag inconsistencies and missing disclosures",
        "Synthesises analyst sentiment, news sentiment, and presentation insights with OpenAI models",
        "Automates PowerPoint presentation generation for corporate finance research teams"
      ]
    }
  ],

  experiences: [
    {
      category: "work",
      role: "Research Analyst",
      company: "Black Komodo Investments FZE",
      period: "Oct 2026 — Present",
      location: "Remote, UAE",
      description: "Conduct financial and macroeconomic research across global markets (US, India, UK, and Europe) to support investment analysis, market outlooks, and decision-making.",
      achievements: [
        "Analyse macroeconomic indicators including inflation, GDP growth, employment, manufacturing activity, and monetary policy",
        "Research central bank policies, interest rate decisions, and their implications for global financial markets",
        "Evaluate publicly listed companies through financial statement analysis, earnings reviews, and industry research",
        "Develop positive and neutral investment scenarios assessing business fundamentals, growth drivers, risks, and valuation",
        "Contribute to the founder's monthly investor newsletter, translating market developments into research-backed insights"
      ]
    },
    {
      category: "work",
      role: "Analyst Intern",
      company: "Bain & Company",
      period: "Jan 2026 — Jul 2026",
      location: "Gurugram, India",
      description: "Designed and developed four core LLM-powered internal applications (Story Analyser, Q&A Gaps, News Sentiment, and Sentiment Bridge) supporting over 50 users across corporate finance research workflows.",
      achievements: [
        "Built applications using Python, Streamlit, FastAPI, React, and OpenAI APIs for over 50 department users",
        "Implemented RAG, BM25-based retrieval, document parsing, and prompt engineering across financial research workflows",
        "Automated extraction, analysis, and summarisation of lengthy financial documents, earnings transcripts, and news feeds",
        "Contributed to automating workflows that previously required ~2 days of manual work down to a few hours",
        "Collaborated closely with stakeholders to test, refine, and deploy production tools"
      ]
    },
    {
      category: "work",
      role: "Research Intern",
      company: "Black Komodo Investments FZE",
      period: "Dec 2024 — Jan 2026",
      location: "Remote, UAE",
      description: "Selected under the Black Komodo Curiosity Scholarship Program to support financial and macroeconomic research and market monitoring.",
      achievements: [
        "Researched macroeconomic developments including inflation, economic growth, employment, and monetary policy",
        "Collected and interpreted economic data from official statistical agencies, central banks, and primary sources",
        "Monitored global financial markets and prepared research notes on macroeconomic trends and market implications",
        "Applied quantitative research methods under the Black Komodo Curiosity Scholarship Program"
      ]
    },
    {
      category: "work",
      role: "Data Analyst Intern",
      company: "Edunet Foundation",
      period: "Jun 2024 — Aug 2024",
      location: "Remote, India",
      description: "Executed data cleaning, exploratory data analysis (EDA), and statistical interpretation using Python to derive actionable insights.",
      achievements: [
        "Cleaned, processed, and organised real-world datasets to improve data quality and consistency",
        "Performed exploratory data analysis (EDA) using Python to uncover trends, patterns, and relationships",
        "Contributed to a CarDekho data analysis project focused on data preparation and exploratory analysis",
        "Prepared analytical reports and presented findings to communicate data-driven insights effectively"
      ]
    },
    {
      category: "leadership",
      role: "Student Lead",
      company: "International Relations Council — SRM University-AP",
      period: "Feb 2023 — Jun 2026",
      description: "Coordinated international programmes, institutional collaborations, and delegation engagements supporting partnerships with 10+ institutions and 200+ students.",
      achievements: [
        "Supported international partnerships with over 10 institutions and participation from 200+ students",
        "Organised an industrial visit to Infosys, Hyderabad, for visiting students from UTP Malaysia",
        "Managed on-campus international initiatives including study abroad fairs and Global Principal Conclaves",
        "Served as a key member responsible for managing all Japanese delegation visits to SRM University-AP"
      ]
    },
    {
      category: "leadership",
      role: "Associate",
      company: "Next Tech Lab (Pausch Lab) — SRM University-AP",
      period: "Feb 2024 — Jun 2026",
      description: "Worked at Next Tech Lab's Pausch Lab contributing to game development, interactive software projects, and collaborative student initiatives.",
      achievements: [
        "Developed interactive game components and gameplay mechanics using Unity and C#",
        "Collaborated with fellow lab members on technical innovation, software projects, and peer workshops"
      ]
    },
    {
      category: "leadership",
      role: "Business Relations Lead",
      company: "Google Developer Groups — SRM University-AP",
      period: "Sep 2024 — Sep 2025",
      description: "Led external partnerships, business relations, and stakeholder engagement for a campus developer community of over 1,000 members.",
      achievements: [
        "Established and maintained relationships with external organisations, industry professionals, and partners",
        "Coordinated business relations and community initiatives across a 1,000+ member developer community"
      ]
    },
    {
      category: "leadership",
      role: "Member",
      company: "Student Council — SRM University-AP",
      period: "Nov 2022 — May 2024",
      description: "Contributed to planning and executing large-scale university events, overseeing event operations, budgeting, and vendor coordination.",
      achievements: [
        "Led execution of national-level cultural competitions with a ₹6 lakh prize pool and 5,000+ attendees",
        "Managed budgets and negotiated with vendors across 5+ events, reducing operational costs by 15%"
      ]
    },
    {
      category: "leadership",
      role: "Student Volunteer → Team Lead",
      company: "AFS Intercultural Programs",
      period: "Apr 2019 — Nov 2022",
      description: "Progressed from Student Volunteer to Team Lead, organising cultural exchange programmes and initiatives promoting intercultural understanding.",
      achievements: [
        "Led and coordinated a team of volunteers in delivering cultural exchange programmes and events",
        "Oversaw event execution, logistics, partner coordination, and participant experience initiatives"
      ]
    }
  ],

  education: [
    {
      degree: "B.Tech. in Computer Science & Engineering",
      specialization: "Big Data Analytics",
      institution: "SRM University-AP",
      period: "Oct 2022 — Jun 2026",
      location: "Amaravati, Andhra Pradesh, India",
      gpa: "9.50 / 10.0",
      thesis: "DeepRetina: Automated Diabetic Retinopathy Detection using Deep Learning",
      honorsHighlight: [
        {
          label: "BATCH RANK",
          value: "3rd / 311",
          subtext: "Bronze Medal • CSE",
          accent: "yellow"
        },
        {
          label: "SCHOLARSHIP",
          value: "90%",
          subtext: "Merit Tuition Fee Waiver",
          accent: "magenta"
        },
        {
          label: "MINOR EARNED",
          value: "Minor in Management",
          subtext: "Separate 5-Course Minor Program",
          accent: "cyan",
          fullWidth: true
        }
      ],
      coursework: [
        "Artificial Intelligence & ML",
        "Data Analytics & Statistics",
        "Natural Language Processing",
        "Information Retrieval",
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Software Engineering"
      ],
      achievements: [
        "Student Lead (IR Council) | Business Relations Lead (GDG) | Associate (Next Tech Lab) | Student Council"
      ]
    }
  ],

  academicInterests: {
    summary: "Interested in advancing the intersection of technical AI systems, statistical reasoning, and real-world decision-making—through both graduate studies and research as well as applied industry work.",
    areas: [
      {
        title: "Applied AI & Large Language Models",
        description: "Designing reliable, prompt-engineered LLM workflows for knowledge extraction, summarization, and enterprise decision support."
      },
      {
        title: "NLP & Document Intelligence",
        description: "Transforming unstructured long-form text and live news streams into structured, accurate, and actionable insights."
      },
      {
        title: "Quantitative & Analytical Research",
        description: "Applying exploratory data analysis, statistical thinking, and structured market research to evaluate complex problems."
      },
      {
        title: "Interdisciplinary Tech & Strategy",
        description: "Combining Computer Science foundations and a Minor in Management to bridge technical systems with real-world impact."
      }
    ]
  },

  certifications: [
    {
      category: "academic",
      name: "Managerial Skills for Interpersonal Dynamics",
      issuer: "NPTEL – IIT Roorkee",
      date: "Nov 2025",
      score: "88/100 • Top 1%",
      badge: "Top 1%"
    },
    {
      category: "academic",
      name: "MongoDB Node.js Developer Path",
      issuer: "MongoDB University",
      date: "Feb 2025",
      badge: "Developer"
    },
    {
      category: "academic",
      name: "Data Visualization Using Python",
      issuer: "IBM",
      date: "Jul 2024",
      badge: "Data Viz"
    },
    {
      category: "academic",
      name: "Financial Literacy Certification",
      issuer: "National Institute of Securities Markets (NISM)",
      date: "2024",
      badge: "Finance"
    },
    {
      category: "academic",
      name: "The Joy of Computing Using Python",
      issuer: "NPTEL – IIT Madras",
      date: "Nov 2023",
      score: "86% • Elite + Silver",
      badge: "Elite + Silver"
    },
    {
      category: "academic",
      name: "C++ Programming",
      issuer: "CodeChef",
      date: "2023",
      badge: "Programming"
    },
    {
      category: "academic",
      name: "EF SET English Certificate",
      issuer: "EF SET",
      date: null,
      score: "Score: 79 • C2 Proficient",
      badge: "C2 English"
    },
    {
      category: "non-academic",
      name: "Best Delegate Award",
      issuer: "SRMAP-MUN 2023",
      date: "2023",
      badge: "1st Place Award"
    },
    {
      category: "non-academic",
      name: "Special Mention Award",
      issuer: "SRMAP-MUN 2024",
      date: "2024",
      badge: "Award"
    },
    {
      category: "non-academic",
      name: "Special Mention Award",
      issuer: "9-Hacks Hackathon",
      date: "2024",
      badge: "Hackathon"
    },
    {
      category: "non-academic",
      name: "Black Komodo Curiosity Scholarship Program",
      issuer: "Black Komodo Investments",
      date: "2024 — 2025",
      badge: "Scholarship"
    }
  ]
};
