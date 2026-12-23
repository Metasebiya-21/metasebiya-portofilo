type Testimonial = { quote: string; author: string; org: string };

export const profile = {
  name: "Metasebiya Mulugeta",
  brandName: "Metasebiya",
  role: "Data Engineer & Architect",
  niche:
    "I design, build and run batch and real-time data pipelines and analytical data stores for fintech.",
  headline:
    "Batch & Real-time Pipelines • Apache Airflow, dbt, Debezium CDC, Redpanda • ClickHouse, PostgreSQL • MDM & Data Governance • ML & RAG",
  location: "Addis Ababa, Ethiopia",
  email: "metasebiya8@gmail.com",
  linkedin: "https://www.linkedin.com/in/metasebiya21",
  github: "https://github.com/Metasebiya-21",
  website: "https://metasebiya.vercel.app/",
  resumeUrl: "https://github.com/Metasebiya-21",
  availability:
    "Open to senior data engineering, backend and applied AI roles (remote or relocation).",
  contactIntro: "Reach me at",
  summary:
    "Data engineer and architect with 4+ years in fintech. I moved a lending platform used by 6 banks from batch ETL to real-time CDC with Debezium, migrated its analytics from PostgreSQL to ClickHouse, and build Airflow and dbt ELT for Power BI and predictive analytics. Strong in SQL performance, data modeling, governance and master data management, with ML (XGBoost) and LLM/RAG experience. I work independently from requirements to deployment and lead through code review, testing and documentation.",
  impactMetrics: [
    { label: "Banks on the lending platform", value: "6" },
    { label: "MICHU customers", value: "1.5M+" },
    { label: "ETB disbursed via MICHU", value: "70B+" },
    { label: "Records consolidated in MDM", value: "2M+" },
  ],
  trustSignals: [
    "Data Architect & Data Engineer at EagleLion System Technology",
    "Lead Software Engineer at Kifiya Financial Technologies (2024–2026), leading a team of 5",
    "Built the data pipelines behind a digital lending platform used by 6 banks",
    "Co-author of GA-XAI, accepted at PanAfriCon 2026",
  ],
  clientLogos: ["EagleLion", "Kifiya", "MICHU · Coop Bank", "Addis Ababa University"],
  testimonials: [] as Testimonial[],
  highlights: [
    "Replaced batch ETL with real-time CDC (Debezium → Redpanda) across PostgreSQL, MongoDB, Oracle and MySQL for a 6-bank lending platform.",
    "Migrated the analytics store from PostgreSQL to ClickHouse to keep aggregations fast as loan volume grew.",
    "Implemented master data management: coded reference data and record linkage consolidating 2M+ records into master records.",
    "Led a team of 5 building a multi-tenant KYC/KYB onboarding and verification platform, the central hub for PII across products.",
    "Credit-scoring services with XGBoost and an adaptive, branched RAG system for smart banking.",
  ],
};
