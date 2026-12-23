export const experiences = [
  {
    title: "EagleLion System Technology",
    role: "Data Architect & Data Engineer",
    period: "Jun 2026 - Present",
    techStacks: ["Apache Airflow", "dbt", "Python", "PostgreSQL", "MongoDB", "Oracle", "MySQL", "XGBoost", "Power BI", "RAG"],
    bullets: [
      "Build ELT pipelines with Apache Airflow that extract data from MySQL, Oracle, MongoDB and PostgreSQL, with dbt transformations (staging → marts, with tests) serving Power BI dashboards and predictive analytics.",
      "Build credit-scoring services with XGBoost, using multinomial logistic regression as the baseline and factor analysis and PCA to produce interpretable risk signals.",
      "Building a **RAG** system for smart banking that combines three patterns: an *adaptive* planner picks single, parallel or chained (multi-hop) retrieval per question, a *branching* executor runs it, and a *corrective* critic grades retrieval with a cross-encoder, rewrites weak queries and checks answers with an NLI model, escalating or abstaining when unsupported.",
      "Built **face liveness detection** (anti-spoofing) with pretrained MiniFASNet, MobileNetV3 and SRENet as base models and an XGBoost classifier trained on top.",
    ],
  },
  {
    title: "Kifiya Financial Technologies",
    role: "Lead Software Engineer (2024 – 2026) · Software Engineer (2022 – 2024)",
    period: "Mar 2022 - Jun 2026",
    techStacks: ["Python", "Debezium", "Redpanda", "ClickHouse", "PostgreSQL", "MongoDB", "Oracle", "MySQL", "Prometheus", "Grafana"],
    bullets: [
      "Built the data pipelines for a digital lending platform used by 6 banks; its flagship deployment, MICHU for Coop Bank, serves 1.5M+ customers and has disbursed 70B+ ETB.",
      "Built batch ETL from source databases to analytics databases for BI and predictive analytics, then replaced it with real-time CDC using Debezium across PostgreSQL, MongoDB, Oracle and MySQL, streaming through Redpanda.",
      "Migrated the analytics store from PostgreSQL to ClickHouse (columnar) to keep aggregations fast as loan and repayment volume grew.",
      "Diagnosed recurring CDC stalls caused by overloaded source databases and PostgreSQL WAL growth from replication slots; added resume tokens and monitoring with alerts. Tuned PostgreSQL for ~900 requests/second.",
      "Led a team of 5 engineers building a multi-tenant KYC/KYB onboarding and verification platform; owned its data architecture and standards and made it the central hub for all platforms' PII.",
      "Implemented master data management: coded reference data (region, woreda, business sector, line of business) and record linkage with a Bayesian network and XGBoost, consolidating 2M+ records into master records used for fraud detection and portfolio intelligence.",
      "Enforced data governance: role-based access scoped per bank, a maker-checker workflow, immutable KYC records, PII pseudonymization and OIDC single sign-on on the master record.",
      "Established code review and automated testing practices in Agile sprints; traced production incidents to root cause with Prometheus, Grafana and ELK.",
    ],
  },
];
