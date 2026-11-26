// Fallback for the resume-only sections (admin → Resume edits the live copy in the database).
// Name, title, contact, profile and experience come from the profile and experience data.
// `**text**` renders bold, `*text*` italic.
export const resumeExtras = {
  phone: "+251 922 308 505",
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
  education: [
    { degree: "M.Sc. Artificial Intelligence", school: "Addis Ababa University", period: "2024 – Present (final year)" },
    { degree: "B.Sc. Computer Engineering", school: "Bahir Dar University", period: "2016 – 2021" },
  ],
  highlights: ["6 banks · 1.5M+ customers", "70B+ ETB disbursed", "2M+ records in MDM", "Led a team of 5"],
  projects: [
    "**MongoDB → Oracle ETL (Airflow):** incremental sync of nested documents into a normalized schema, with change-stream capture of inserts, updates and deletes, plus full-refresh and initial-load modes.",
    "**Entity Resolution / Customer 360:** record linkage with a Bayesian network and XGBoost; blocking cut 14.7B candidate pairs to 77M.",
    "**AI Agent Orchestration (n8n):** workflows orchestrating Claude Code agents to handle CRM tickets and notifications.",
  ],
  publications: [
    '**M. Mulugeta and B. Gizachew**, "GA-XAI: A Benchmark of Metaheuristic and Classical Feature Selection for Clinical Machine Learning," *accepted at PanAfriCon 2026*. A leakage-controlled benchmark of 11 feature selectors (GA, BPSO, SA, GWO, NSGA-II, Tree-SHAP, LIME, RFE, LASSO, Boruta) across 5 datasets, 5 classifiers and 1,375 runs, with Friedman and Holm-corrected statistical tests.',
  ],
};
