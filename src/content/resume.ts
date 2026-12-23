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
    experience: [...experiences.map(({ title, role, period, bullets }) => ({ title, role, period, bullets }))],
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
          "Building a **RAG** system for smart banking that combines three patterns: an *adaptive* planner picks single, parallel or chained (multi-hop) retrieval per question, a *branching* executor runs it, and a *corrective* critic grades retrieval with a cross-encoder, rewrites weak queries and checks answers with an NLI model, escalating or abstaining when unsupported.",
          "Built **face liveness detection** (anti-spoofing) with pretrained MiniFASNet, MobileNetV3 and SRENet as base models and an XGBoost classifier trained on top.",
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
  {
    slug: "ai-engineer",
    label: "AI Engineer",
    sortOrder: 2,
    role: "AI Engineer · Agents, RAG & Data",
    summary:
      "AI and data engineer with 4+ years in fintech. I build AI agents that work on real company data and end in software that runs: a **Claude Code** team of specialist agents with guardrails enforced in code, **RAG** over company documents, and **n8n** workflows that route email and tickets, all on reliable pipelines from a lending platform used by 6 banks.",
    phone,
    skills: [
      {
        label: "AI Agents",
        value: "Claude Code (CLAUDE.md, subagents, hooks), LangChain/LangGraph, MCP, tool calling, guardrails, n8n",
      },
      { label: "RAG & LLMs", value: "Adaptive, branching & corrective RAG, cross-encoder grading, NLI answer checks, Claude and OpenAI APIs, Snowflake Cortex" },
      { label: "Integration", value: "Python, FastAPI, REST APIs, webhooks, JSON, OIDC SSO" },
      {
        label: "Data",
        value: "SQL (advanced), Apache Airflow, dbt, Debezium CDC, PostgreSQL, ClickHouse, Snowflake, Oracle, MySQL, MongoDB, Redis",
      },
      { label: "ML", value: "XGBoost, logistic regression, Bayesian networks, SHAP, LIME" },
      { label: "Engineering", value: "Docker, CI/CD, Git, code review, automated testing, Prometheus, Grafana" },
    ],
    experience: [
      {
        title: "EagleLion System Technology",
        role: "Data Architect & Data Engineer",
        period: "Jun 2026 - Present",
        bullets: [
          "Building a **RAG** system for smart banking that combines three patterns: an *adaptive* planner picks single, parallel or chained (multi-hop) retrieval per question, a *branching* executor runs it, and a *corrective* critic grades retrieval with a cross-encoder, rewrites weak queries and checks answers with an NLI model, escalating or abstaining when unsupported.",
          "Built **face liveness detection** (anti-spoofing) with pretrained MiniFASNet, MobileNetV3 and SRENet as base models and an XGBoost classifier trained on top.",
          "Own the data pipeline behind models and reports: Airflow ELT from MySQL, Oracle, MongoDB and PostgreSQL with tested dbt models feeding Power BI.",
          "Build credit-scoring models (logistic regression, XGBoost) with interpretable risk signals.",
        ],
      },
      {
        title: "Kifiya Financial Technologies",
        role: "Lead Software Engineer (2024 – 2026) · Software Engineer (2022 – 2024)",
        period: "Mar 2022 - Jun 2026",
        bullets: [
          "Built the data pipelines for a digital lending platform used by 6 banks; its flagship, MICHU (Coop Bank), serves **1.5M+ customers** and has disbursed **70B+ ETB**.",
          "Replaced batch ETL with **real-time CDC** (Debezium → Redpanda) and added monitoring with alerts for silent stream stalls.",
          "Led a team of 5 building a multi-tenant KYC/KYB platform, the central PII hub: per-bank RBAC, maker-checker, PII pseudonymization and OIDC SSO.",
          "Consolidated **2M+ customer records** with entity resolution; blocking cut 14.7B candidate pairs to 77M.",
        ],
      },
    ],
    education,
    highlights: ["Claude Code agent team", "6 banks · 1.5M+ customers", "2M+ records resolved", "M.Sc. AI (final year)"],
    projects: [
      "**AI Agent Team (Claude Code):** a lead agent with 8 specialist subagents across FastAPI, React and Flutter; a PreToolUse hook enforces which files each agent may change and blocks git writes, and a SubagentStop hook rejects incomplete reports and logs every one.",
      "**RAG Chatbot with Source Checks:** answers only from company content and shows where each answer comes from (github.com/Metasebiya-21/ai-chatbot).",
      "**AI Agent Orchestration (n8n):** workflows orchestrating Claude Code agents to handle CRM tickets and notifications.",
    ],
    publications,
  },
  {
    slug: "ai-ml-engineer",
    label: "AI/ML Engineer",
    sortOrder: 3,
    role: "AI/ML Engineer · Agentic Systems, ML & Evaluation",
    summary:
      "AI/ML engineer in Addis Ababa with 4+ years in fintech. I build agentic AI and ML systems and judge them by measured results, not impressive-sounding ones: a multi-hop RAG system whose ablation showed the simple baseline was just as accurate, a 1,375-run ML benchmark (accepted at PanAfriCon 2026) in which I traced and removed a test-data leak in my own pipeline, and entity-resolution, credit-scoring and liveness-detection models for banks. AI-first day to day: I run a **Claude Code** agent team with guardrails enforced in code, and I own every change it ships.",
    phone,
    skills: [
      {
        label: "Agentic AI",
        value: "Multi-agent workflows (planner, executor, critic), Claude Code subagents & hooks, LangChain/LangGraph, MCP, tool calling, approval rules, n8n",
      },
      {
        label: "LLMs & RAG",
        value: "Adaptive, branching & corrective RAG, cross-encoder reranking, NLI answer verification, abstention thresholds, Llama 3.2 (Ollama), Claude & OpenAI APIs",
      },
      {
        label: "ML & Evaluation",
        value: "XGBoost, LightGBM, logistic regression, Bayesian networks, stacking; validation splits, hyperparameter sweeps, threshold calibration, segment-error & fairness audits, bootstrap CIs, Friedman / Wilcoxon / Holm tests",
      },
      {
        label: "Data & EDA",
        value: "Python (pandas, NumPy), SQL (advanced), duplicate & leakage analysis, Apache Airflow, dbt, Debezium CDC, PostgreSQL, Snowflake, ClickHouse",
      },
      { label: "Vision", value: "Face anti-spoofing (MiniFASNet, MobileNetV3, SRENet), PaddleOCR" },
      { label: "MLOps", value: "FastAPI, Docker, CI/CD, Git & code review, pytest, Prometheus / Grafana monitoring & alerts" },
    ],
    experience: [
      {
        title: "EagleLion System Technology",
        role: "Data Architect & Data Engineer",
        period: "Jun 2026 - Present",
        bullets: [
          "Building a **RAG** system for smart banking that combines three patterns: an *adaptive* planner picks single, parallel or chained (multi-hop) retrieval per question, a *branching* executor runs it, and a *corrective* critic grades retrieval with a cross-encoder, rewrites weak queries and checks answers with an NLI model, escalating or abstaining when unsupported.",
          "Built **face liveness detection** (anti-spoofing) with pretrained MiniFASNet, MobileNetV3 and SRENet as base models and an XGBoost classifier trained on top.",
          "Build credit-scoring models: an explainable logistic regression baseline first, then XGBoost, with factor analysis and PCA producing interpretable risk signals.",
          "Own the data pipeline behind models and reports: Airflow ELT from MySQL, Oracle, MongoDB and PostgreSQL with tested dbt models.",
        ],
      },
      {
        title: "Kifiya Financial Technologies",
        role: "Lead Software Engineer (2024 – 2026) · Software Engineer (2022 – 2024)",
        period: "Mar 2022 - Jun 2026",
        bullets: [
          "**Entity resolution:** traced how duplicate and conflicting customer records arose across systems (attribute drift, Ethiopian–Gregorian calendar mismatch, reused identities) and built a Bayesian network → XGBoost identity model; consolidated **2M+ records**, with blocking cutting 14.7B candidate pairs to 77M.",
          "Audited that model with calibration curves, KS distance and error parity across conflict segments.",
          "Built the data pipelines for a digital lending platform used by 6 banks (flagship MICHU: **1.5M+ customers**); replaced batch ETL with **real-time CDC** and added alerts for silent stream stalls.",
          "Led a team of 5 building a multi-tenant KYC/KYB platform, the central PII hub: per-bank RBAC, maker-checker, PII pseudonymization and OIDC SSO.",
        ],
      },
    ],
    education,
    highlights: ["1,375-run leakage-controlled benchmark", "2M+ records resolved", "6 banks · 1.5M+ customers", "M.Sc. AI (final year)"],
    projects: [
      "**Multi-hop RAG with measured trade-offs** (github.com/Metasebiya-21/ai-chatbot): a 200-question ablation with 95% CIs showed the full pipeline matched the baseline's exact match (0.455) but abstained instead of guessing (EM on answered questions 0.489 → 0.520) at ~5× the latency; NLI refusal threshold calibrated on 182 labelled answers.",
      "**AI Agent Team (Claude Code):** a lead agent routes work to 8 specialist subagents; a PreToolUse hook enforces which files each may change and blocks git writes, and a SubagentStop hook rejects incomplete reports and logs every one.",
    ],
    publications: [
      '**M. Mulugeta and B. Gizachew**, "GA-XAI: A Benchmark of Metaheuristic and Classical Feature Selection for Clinical Machine Learning," *accepted at PanAfriCon 2026*. 11 selectors, 5 datasets, 5 classifiers, 1,375 runs; found and removed a leak that had inflated one method by 1–7 points, then showed with Holm-corrected tests that no metaheuristic beat Tree-SHAP.',
    ],
  },
  {
    slug: "data-software-engineer",
    label: "Data & Software Engineer",
    sortOrder: 4,
    role: "Data & Software Engineer · Correct, Tested Data Pipelines",
    summary:
      "Data and software engineer with 4+ years in fintech, where correctness lives in the data. I build pipelines whose numbers others can trust: tested dbt models, real-time CDC across four databases, and monitoring that catches silent failures. When two sources disagree I dig until I know why, from 2M+ conflicting customer records reconciled into master data to a test-data leak I traced in my own published benchmark. AI-native day to day: I run a **Claude Code** agent team and n8n workflows that automate support work, and I own every change they ship. Curious about markets and mechanism design.",
    phone,
    skills: [
      { label: "Languages", value: "Python, SQL (advanced); reading Rust (learning)" },
      { label: "Pipelines", value: "dbt (tested staging → marts), Apache Airflow, Debezium CDC, Kafka/Redpanda, batch & streaming ELT" },
      { label: "Data Stores", value: "ClickHouse, PostgreSQL (tuning, WAL & replication slots), Snowflake, Oracle, MySQL, MongoDB, Redis" },
      {
        label: "Data Quality",
        value: "dbt tests, validation checks, reconciliation across sources, record linkage, root-cause analysis, reproducible outputs",
      },
      { label: "Monitoring", value: "Prometheus, Grafana, ELK; alerts for silent pipeline stalls" },
      {
        label: "Automation & AI",
        value: "n8n support workflows, Claude Code agents & hooks, LLM/RAG systems, FastAPI internal tools",
      },
      { label: "Engineering", value: "Git & code review, automated testing (pytest), CI/CD, Docker, Linux, async remote teams" },
    ],
    experience: [
      {
        title: "EagleLion System Technology",
        role: "Data Architect & Data Engineer",
        period: "Jun 2026 - Present",
        bullets: [
          "Build ELT pipelines with Apache Airflow from MySQL, Oracle, MongoDB and PostgreSQL, with tested **dbt** models (staging → marts) that feed reporting and model training.",
          "Build credit-scoring models (logistic regression baseline, then XGBoost) on transaction, repayment and default data, with interpretable risk signals.",
          "Building a RAG assistant that checks every answer against its sources with an NLI model and refuses when the evidence doesn't support it.",
        ],
      },
      {
        title: "Kifiya Financial Technologies",
        role: "Lead Software Engineer (2024 – 2026) · Software Engineer (2022 – 2024)",
        period: "Mar 2022 - Jun 2026",
        bullets: [
          "Built the data pipelines for a digital lending platform used by 6 banks; its flagship, MICHU (Coop Bank), serves **1.5M+ customers** and has disbursed **70B+ ETB** in loans, so every repayment and balance figure had to reconcile.",
          "Replaced batch ETL with **real-time CDC** (Debezium → Redpanda) across PostgreSQL, MongoDB, Oracle and MySQL, and migrated analytics to **ClickHouse** to keep aggregations fast as volume grew.",
          "Root-caused recurring CDC stalls to overloaded sources and PostgreSQL WAL growth from replication slots; fixed them with resume tokens and **Prometheus/Grafana alerts**, and tuned PostgreSQL for ~900 req/s.",
          "**Reconciled conflicting records:** traced why customer data disagreed across systems (attribute drift, Ethiopian–Gregorian calendar mismatch, reused identities) and built record linkage (Bayesian network → XGBoost) consolidating **2M+ records**; blocking cut 14.7B candidate pairs to 77M.",
          "Led a team of 5 engineers on a multi-tenant KYC/KYB platform; set code review and automated testing practices and traced production incidents to root cause.",
        ],
      },
    ],
    education,
    highlights: ["6 banks · 1.5M+ customers", "2M+ records reconciled", "Real-time CDC · ClickHouse", "Peer-reviewed benchmark"],
    projects: [
      "**AI Support Automation (n8n):** workflows that run AI agents on incoming tickets and email, triaging and drafting replies for review.",
      "**AI Agent Team (Claude Code):** a lead agent routes work to 8 specialist subagents; hooks enforce which files each may change and block risky git commands, and every report is validated and logged.",
    ],
    publications: [
      '**M. Mulugeta and B. Gizachew**, "GA-XAI: A Benchmark of Metaheuristic and Classical Feature Selection for Clinical Machine Learning," *accepted at PanAfriCon 2026*. A reproducible 1,375-run benchmark; I traced an apparent win to a data leak that inflated results by 1–7 points, rebuilt the pipeline so test data stayed sealed, and verified the results with Holm-corrected statistical tests. Code and data archived on GitHub and Zenodo.',
    ],
  },
];
