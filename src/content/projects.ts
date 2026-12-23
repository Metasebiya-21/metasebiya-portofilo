export const projects = [
  {
    title: "Real-time CDC for a 6-Bank Lending Platform (Kifiya)",
    category: "Data Engineering",
    summary:
      "Replaced batch ETL with real-time change data capture using Debezium across PostgreSQL, MongoDB, Oracle and MySQL, streaming through Redpanda, and moved analytics from PostgreSQL to ClickHouse. Fixed recurring CDC stalls (connection-pool misuse, long-running queries, missing indexes, WAL growth from replication slots) with resume tokens and alerting.",
    tags: ["Debezium", "Redpanda", "Kafka Connect", "ClickHouse", "PostgreSQL", "MongoDB", "Oracle", "MySQL"],
    link: "",
  },
  {
    title: "MICHU — Digital Lending Platform",
    category: "Fintech",
    summary:
      "Built the data pipelines for a digital lending platform used by 6 banks. Its flagship deployment, MICHU for Coop Bank, serves 1.5M+ customers and has disbursed 70B+ ETB.",
    tags: ["Python", "PostgreSQL", "ClickHouse", "Debezium", "Redpanda"],
    link: "https://play.google.com/store/apps/details?id=com.kifiya.digital.lending",
  },
  {
    title: "Master Data Management & Customer 360 (Kifiya)",
    category: "Data Engineering",
    summary:
      "Coded reference data (region, woreda, business sector, line of business) and record linkage with a Bayesian network and XGBoost; blocking cut 14.7B candidate pairs to 77M, consolidating 2M+ records into master records with UUID surrogate keys for fraud detection and portfolio intelligence.",
    tags: ["Python", "XGBoost", "Bayesian Networks", "Record Linkage", "PostgreSQL"],
    link: "",
  },
  {
    title: "KYC/KYB Onboarding & Verification Platform (Kifiya)",
    category: "Backend",
    summary:
      "Led a team of 5 building a multi-tenant onboarding and verification platform. Owned the data architecture and standards and made it the central hub for all platforms' PII, with per-bank role-based access, maker-checker workflow, immutable KYC records, PII pseudonymization and OIDC single sign-on.",
    tags: ["Python", "PostgreSQL", "OIDC", "RBAC", "PII Pseudonymization"],
    link: "",
  },
  {
    title: "MongoDB → Oracle ETL (Airflow)",
    category: "Data Engineering",
    summary:
      "Incremental sync of nested MongoDB documents into a normalized Oracle schema, with change-stream capture of inserts, updates and deletes, plus full-refresh and initial-load modes.",
    tags: ["Apache Airflow", "Python", "MongoDB", "Oracle"],
    link: "",
  },
  {
    title: "Credit Scoring & Adaptive RAG (EagleLion)",
    category: "AI/ML",
    summary:
      "Credit-scoring services with XGBoost against a multinomial logistic regression baseline, using factor analysis and PCA for interpretable risk signals; plus an adaptive, branched RAG system for smart banking that routes each query to the right retrieval branch.",
    tags: ["Python", "XGBoost", "PCA", "RAG", "LLMs"],
    link: "",
  },
  {
    title: "GA-XAI: Benchmarking Feature Selection (PanAfriCon 2026)",
    category: "Research",
    summary:
      "With B. Gizachew. A leakage-controlled benchmark of 11 feature selectors (GA, BPSO, SA, GWO, NSGA-II, Tree-SHAP, LIME, RFE, LASSO, Boruta) across 5 datasets, 5 classifiers and 1,375 runs, with Friedman and Holm-corrected tests. Accepted at PanAfriCon 2026.",
    tags: ["Python", "Genetic Algorithms", "SHAP", "LIME", "scikit-learn"],
    link: "",
  },
  {
    title: "AI Agent Orchestration (n8n)",
    category: "AI/ML",
    summary: "n8n workflows orchestrating Claude Code agents to handle CRM tickets and notifications.",
    tags: ["n8n", "LLMs", "AI Agents"],
    link: "",
  },
  {
    title: "OCR for Handwritten Amharic Sentences",
    category: "AI/ML",
    summary:
      "A* algorithm for precise line segmentation (near-touching lines) and a BLSTM trained on handwritten Amharic.",
    tags: ["Python", "TensorFlow", "PyTorch", "OpenCV", "BLSTM", "A*"],
    link: "https://github.com/Metasebiya-21/amharic-ocr-prepocessor",
  },
  {
    title: "Live Event Streaming Platform (Personal)",
    category: "Backend",
    summary:
      "Node.js/Express backend with Mediasoup, Sequelize + MySQL; optimized SQL and DB config for low-latency delivery.",
    tags: ["Node.js", "Express", "Mediasoup", "Sequelize", "MySQL"],
    link: "https://github.com/Metasebiya-21/live-event-stream",
  },
  {
    title: "Healthcare Chatbot (Personal)",
    category: "AI/ML",
    summary: "NLP-driven chatbot for health FAQs and triage support.",
    tags: ["Python", "Transformers", "FastAPI", "NLP"],
    link: "https://github.com/Metasebiya-21/health-care-chatbot",
  },
  {
    title: "Decision Support: Stroke Diagnosis (Bahir Dar Univ.)",
    category: "AI/ML",
    summary: "SVM-based system for stroke detection; Django backend for clinician-facing predictions.",
    tags: ["Python", "Django", "SVM", "MySQL"],
    link: "https://github.com/Metasebiya-21/stroke-diagnosis.git",
  },
  {
    title: "Robotics: Arm & Vehicle (Personal)",
    category: "Robotics",
    summary: "Robotic arm and autonomous vehicle with A* path planning for navigation.",
    tags: ["Python", "ROS", "C++", "A*"],
    link: "https://github.com/Metasebiya-21/autonomous_vehicle",
  },
];
