export const personalInfo = {
  name: "Shashank Shekhar Singh",
  tagline: "ML Engineer & Open Source Developer",
  bio: "4th year B.Tech student at IIT (BHU) Varanasi, building at the intersection of Machine Learning, NLP, and Open Source. From Google Summer of Code to American Express, I turn research into real-world impact.",
  email: "shashankshekharsingh1205@gmail.com",
  phone: "+91 8303130207",
  location: "Varanasi, India",
  github: "https://github.com/Shashankss1205",
  linkedin: "https://www.linkedin.com/in/shashank-shekhar-singh-121128254/",
  portfolio: "https://shashankss1205.github.io/Portfolio/",
};

export const stats = [
  { label: "Internships", value: "8+" },
  { label: "GitHub Stars", value: "3K+" },
  { label: "Contributions", value: "300+" },
  { label: "Hackathon Wins", value: "7+" },
];

export const education = [
  {
    degree: "B.Tech in Mechanical Engineering",
    institution: "IIT (BHU), Varanasi",
    cgpa: "8.37",
    year: "2022 - 2026",
  },
  {
    degree: "CBSE (XII)",
    institution: "Pragati Public School, Kota",
    cgpa: "93.60%",
    year: "2022",
  },
  {
    degree: "CBSE (X)",
    institution: "Little Flower House, Varanasi",
    cgpa: "97.20%",
    year: "2020",
  },
];

export const skills = {
  languages: ["Python", "C", "C++", "JavaScript", "SQL", "Bash", "HTML", "LaTeX"],
  ml: [
    "PyTorch",
    "TensorFlow",
    "Keras",
    "Scikit-learn",
    "Hugging Face",
    "OpenCV",
    "Langchain",
    "PySpark",
  ],
  tools: [
    "Git/GitHub",
    "Docker",
    "Linux",
    "Flask",
    "FastAPI",
    "SQLite3",
    "Neo4j",
    "Jupyter",
    "Kaggle",
    "GCP",
  ],
  areas: [
    "Machine Learning",
    "NLP / LLMs",
    "RAG & Agents",
    "Computer Vision",
    "Generative AI",
    "Data Science",
    "Zero/Few-shot Learning",
  ],
};

export const experiences = [
  {
    company: "American Express",
    role: "ML Intern",
    period: "May 2025 — Jul 2025",
    location: "Gurgaon",
    highlights: [
      "Built an end-to-end NLP tool to cluster 40,000+ monthly survey comments into meaningful topics in under 1 minute.",
      "Created a keyword-aware topic mapping system using unsupervised techniques to surface latent issues and sentiments.",
    ],
  },
  {
    company: "Google Summer of Code — HumanAI",
    role: "ML Intern (2025)",
    period: "May 2025 — Jul 2025",
    location: "Remote",
    highlights: [
      "Improved CRNN-based OCR with beam search decoding, attention mechanisms, and language models — 97% accuracy.",
      "Deployed the pipeline as a web app for real-time inference and digitization of archival documents.",
    ],
  },
  {
    company: "Summer of Bitcoin — Braidpool",
    role: "NLP Intern (2025)",
    period: "May 2025 — Jul 2025",
    location: "Remote",
    highlights: [
      "Developed a RAG system tailored for Bitcoin development, reducing hallucinations in API usage.",
      "Integrated domain-specific retrieval over Bitcoin APIs, dev discussions, and protocol standards.",
    ],
  },
  {
    company: "Code for GovTech — Pratham Books",
    role: "ML Intern (C4GT 2025)",
    period: "May 2025 — Jul 2025",
    location: "Remote",
    highlights: [
      "Developed multilingual voice/text search combining speech-to-text with GPT tag generation.",
      "Implemented hybrid semantic-keyword search enabling discovery in 330+ languages across 53K+ storybooks.",
    ],
  },
  {
    company: "Google Summer of Code — HumanAI",
    role: "ML Intern (2024)",
    period: "May 2024 — Jul 2024",
    location: "Remote",
    highlights: [
      "Implemented CRNN architecture for text recognition in historical Spanish documents.",
      "Applied data augmentation and fine-tuned model parameters for enhanced accuracy.",
    ],
  },
  {
    company: "Linux Foundation Mentorship (LFX)",
    role: "ML Intern",
    period: "May 2024 — Jul 2024",
    location: "Remote",
    highlights: [
      "Developed NLP-driven anonymization pipelines to redact sensitive entities in telecom datasets.",
      "Automated pre-processing, entity masking, and validation using scalable open-source frameworks.",
    ],
  },
  {
    company: "Summer of Bitcoin — Libbitcoin",
    role: "Software Development Intern (2024)",
    period: "May 2024 — Jul 2024",
    location: "Remote",
    highlights: [
      "Designed and implemented a SQLite database in C++ for libbitcoin, optimizing storage and retrieval.",
      "Developed scripts and APIs to efficiently query and manage blockchain data.",
    ],
  },
  {
    company: "Blue Yonder",
    role: "ML/DS Intern",
    period: "May 2024 — Jul 2024",
    location: "Hyderabad",
    highlights: [
      "Developed a Fashion Trend prediction model using Transfer Learning on historical sales and social media.",
      "Engineered features like seasonal trends, color, category, and style to improve model performance.",
    ],
  },
];

export const projects = [
  {
    title: "CodeGraphContext",
    description:
      "A powerful CLI toolkit & MCP server that indexes local code into a knowledge graph for AI assistants. Scaled to 50K+ downloads and 3K+ GitHub stars within 8 months.",
    tags: ["Python", "Neo4j", "MCP", "Knowledge Graph"],
    link: "https://github.com/CodeGraphContext/CodeGraphContext",
    featured: true,
  },
  {
    title: "Graph-RAG Travel Recommender",
    description:
      "Travel assistant & itinerary planner using Google Maps and Wikipedia APIs, with Gemini generating Cypher commands to query a Neo4j knowledge graph via a RAG pipeline.",
    tags: ["RAG", "Neo4j", "Gemini", "Google Maps API"],
    link: "https://github.com/Shashankss1205",
    featured: true,
  },
  {
    title: "Tabular Data Analysis Tool",
    description:
      "Multilingual Flask chatbot using Gemini API and SQLite3 for analyzing handwritten/printed table images, supporting multiple schemas and CRUD operations. Hosted on GCP.",
    tags: ["Flask", "Gemini API", "SQLite3", "GCP"],
    link: "https://github.com/Shashankss1205",
    featured: false,
  },
  {
    title: "Dark Pattern Detection",
    description:
      "Transformer-based detection system (BERT, XLNet, RoBERTa) to identify and categorize dark patterns in text, extended with a browser plugin for real-time visual highlighting.",
    tags: ["BERT", "RoBERTa", "XLNet", "Browser Extension"],
    link: "https://github.com/Shashankss1205",
    featured: false,
  },
];

export const openSource = [
  {
    title: "CodeGraphContext",
    description: "CLI toolkit & MCP server — 3K+ stars, 50K+ downloads",
    role: "Creator & Maintainer",
    link: "https://github.com/CodeGraphContext/CodeGraphContext",
  },
  {
    title: "HumanAI Foundation",
    description: "GSoC 2026 Mentor — mentoring 10+ mentees",
    role: "Maintainer",
    link: "https://github.com/humanai-foundation",
  },
  {
    title: "Sktime-MCP",
    description: "MCP layer on top of sktime package",
    role: "Maintainer",
    link: "https://github.com/sktime/sktime-mcp/",
  },
];

export const achievements = [
  "First prize — NLP.py competition at Optima, IIT Kharagpur",
  "National Winner — Crystal Ball event by Blue Yonder",
  "Best Use of Knowledge Graph RAG — Hypermode AI Challenge",
  "First runner-up — Ikigai's Low Code ML Competition at IIM Ahmedabad",
  "First runner-up — TechTrove at IIM Trichy",
  "First runner-up — Asteroid Venture, NSSC, IIT Kharagpur",
  "Second runner-up — Byte Synergy 2.0 by Zense, IIIT Bangalore",
  "Finalist — Dark Patterns Buster Hackathon (DPBH-2023) at IIT BHU",
  "Kaggle Dataset Contributor — 4000+ views, Official Trending Datasets",
  "Problem Setter — DeepLearn 2024, 11th Intl. School on Deep Learning",
];

export const responsibilities = [
  {
    title: "Head of COPS IG, IIT BHU",
    period: "Jul 2024 — May 2025",
    description:
      "Led the Machine Learning group with 20 AI/ML research students. Speaker at workshops, mentored students, organized ML tracks.",
  },
  {
    title: "Core Team — Robotics Club, IIT BHU",
    period: "Jul 2023 — Present",
    description:
      "Coordinated Mazex, ROS Installation fest. Conducted workshops on AI/ML and Computer Vision.",
  },
];

export const publications = [
  {
    title: "OCR Approaches for Humanities",
    description:
      "An OCR pipeline combining CRNN with CRAFT for precise text localization and recognition with 95% character-level accuracy.",
    link: "https://link.springer.com",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];
