// Fallback and seed for the resume profiles (admin → Resume edits the live copies in the database).
// Each profile is a complete resume; only name and contact links come from the profile data.
// `**text**` renders bold, `*text*` italic.
import type { ResumeProfile } from "@/lib/resume-profiles";
import { profile } from "./profile";
import { experiences } from "./experience";

const phone = "+251 922 308 505";

const education = [
  { degree: "M.Sc. Artificial Intelligence", school: "Addis Ababa University", period: "2024 – Present (final year)" },
  { degree: "B.Sc. Computer Engineering", school: "Bahir Dar University", period: "2016 – 2021" },
];

const publications = [
  '**M. Mulugeta and B. Gizachew**, "GA-XAI: A Benchmark of Metaheuristic and Classical Feature Selection for Clinical Machine Learning," *accepted at PanAfriCon 2026*. A leakage-controlled benchmark of 11 feature selectors (GA, BPSO, SA, GWO, NSGA-II, Tree-SHAP, LIME, RFE, LASSO, Boruta) across 5 datasets, 5 classifiers and 1,375 runs, with Friedman and Holm-corrected statistical tests.',
];

export const resumeProfiles: ResumeProfile[] = [
  {
    slug: "data-engineer",
    label: "Data Engineer",
    sortOrder: 0,
    role: profile.role,
    summary: profile.summary,
    phone,
    skills: [
      { label: "Languages", value: "SQL (advanced), Python (Snowpark)" },
      {
        label: "Data Pipelines",
        value: "ETL/ELT, batch & streaming, Apache Airflow, dbt, Debezium CDC, Kafka/Redpanda, Kafka Connect, API integrations",
      },
      { label: "Data Stores", value: "Snowflake, ClickHouse, PostgreSQL, Oracle, MySQL, MongoDB, Redis" },
      { label: "Performance", value: "Query optimization, indexing, warehouse management" },
      {
        label: "Modeling & Governance",
        value: "Dimensional modeling, MDM, reference data, record linkage, data lineage, RBAC, PII pseudonymization",
      },
      {
        label: "AI / ML",
        value:
          "XGBoost, Bayesian networks, multinomial logistic regression, feature selection (GA, SHAP, LIME), adaptive RAG, Snowflake Cortex, LLMs, LangChain/LangGraph, MCP, PCA, factor analysis",
      },
      {
        label: "Engineering",
        value: "Agile/Scrum sprints, Git, code review, automated testing, data validation, CI/CD, Docker, Linux, Azure",
      },
      { label: "BI & Monitoring", value: "Power BI, Prometheus, Grafana, ELK" },
    ],
    experience: experiences.map(({ title, role, period, bullets }) => ({ title, role, period, bullets })),
    education,
    highlights: ["6 banks · 1.5M+ customers", "70B+ ETB disbursed", "2M+ records in MDM", "Led a team of 5"],
    projects: [
      "**MongoDB → Oracle ETL (Airflow):** incremental sync of nested documents into a normalized schema, with change-stream capture of inserts, updates and deletes, plus full-refresh and initial-load modes.",
      "**Entity Resolution / Customer 360:** record linkage with a Bayesian network and XGBoost; blocking cut 14.7B candidate pairs to 77M.",
      "**AI Agent Orchestration (n8n):** workflows orchestrating Claude Code agents to handle CRM tickets and notifications.",
    ],
    publications,
  },
  {
    slug: "ml-engineer",
    label: "ML Engineer",
    sortOrder: 1,
    role: "Data & Machine Learning Engineer",
    summary:
      "Data and ML engineer with 4+ years in fintech, working across the full stack: real-time pipelines and warehouses through features, models and deployment. Moved a 6-bank lending platform from batch ETL to real-time CDC, built master data over 2M+ records, and build explainable credit-scoring, entity-resolution and recommendation models validated for calibration and fairness. Co-author of GA-XAI, a leakage-controlled ML benchmark accepted at PanAfriCon 2026.",
    phone,
    skills: [
      {
        label: "ML & Modeling",
        value:
          "Recommendation (SVD / matrix factorization), ranking & scoring (XGBoost, LightGBM, logistic regression), Bayesian & dynamic Bayesian networks, PCA, factor analysis, feature selection (SHAP, LIME, Boruta, GA)",
      },
      {
        label: "Evaluation",
        value: "Leakage-controlled validation, calibration, KS distance, error-parity fairness audits, Friedman / Wilcoxon / Holm tests",
      },
      { label: "AI", value: "scikit-learn, TensorFlow, LangChain/LangGraph, adaptive RAG, LLMs, MCP" },
      { label: "Data Pipelines", value: "ETL/ELT, batch & streaming, Apache Airflow, dbt, Debezium CDC, Kafka/Redpanda" },
      { label: "Data Stores", value: "PostgreSQL, ClickHouse, Snowflake, Oracle, MySQL, MongoDB, Redis" },
      {
        label: "Engineering & MLOps",
        value: "Python, SQL (advanced), Docker, CI/CD, FastAPI model serving, Git, Prometheus, Grafana, Azure, Power BI",
      },
    ],
    experience: [
      {
        title: "EagleLion System Technology",
        role: "Data Architect & Data Engineer",
        period: "Jun 2026 - Present",
        bullets: [
          "Build credit-scoring models: an explainable multinomial logistic regression baseline first, then XGBoost, with factor analysis and PCA producing interpretable risk signals.",
          "Own the ML data pipeline: Airflow ELT from MySQL, Oracle, MongoDB and PostgreSQL with tested dbt models (staging → marts) feeding model training and Power BI.",
          "Building an adaptive RAG system for smart banking that classifies each query and routes it to the right retrieval branch.",
        ],
      },
      {
        title: "Kifiya Financial Technologies",
        role: "Lead Software Engineer (2024 – 2026) · Software Engineer (2022 – 2024)",
        period: "Mar 2022 - Jun 2026",
        bullets: [
          "Built the data pipelines for a digital lending platform used by 6 banks; its flagship, MICHU (Coop Bank), serves **1.5M+ customers** and has disbursed **70B+ ETB**.",
          "Replaced batch ETL with **real-time CDC** (Debezium → Redpanda) across PostgreSQL, MongoDB, Oracle and MySQL and migrated analytics to **ClickHouse**; fixed CDC stalls with resume tokens and alerting, and tuned PostgreSQL for ~900 req/s.",
          "**Hybrid Bayesian entity resolution:** BN → XGBoost identity model with a dynamic Bayesian network as causal encoder for attribute drift, Ethiopian–Gregorian calendar mismatch and latent conflict states (reuse vs impersonation); consolidated **2M+ records**, with blocking cutting 14.7B candidate pairs to 77M.",
          "Audited that model for fairness with calibration curves, KS distance and error parity across conflict bins, using diversity-aware contested sampling (gamma signatures).",
          "Led a team of 5 building a multi-tenant KYC/KYB platform, the central PII hub: per-bank RBAC, maker-checker, PII pseudonymization and OIDC SSO.",
        ],
      },
    ],
    education,
    highlights: ["6 banks · 1.5M+ customers", "2M+ records resolved", "14.7B → 77M candidate pairs", "1,375-run ML benchmark"],
    projects: [
      "**Recommendation System:** personalized recommendations with SVD matrix factorization.",
      "**Ge'ez–Amharic Neural Machine Translation** (in progress): script-structured character parameters for a low-resource script.",
      "**MongoDB → Oracle ETL (Airflow):** incremental sync of nested documents with change-stream capture of inserts, updates and deletes.",
    ],
    publications,
  },
];
