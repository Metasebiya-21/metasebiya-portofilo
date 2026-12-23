export const aboutContent = {
  sectionLabel: "About",
  stats: [
    { label: "Experience", value: "4+ years" },
    { label: "Focus", value: "Data Engineering" },
  ],
  skillGroups: [
    {
      label: "Languages",
      skills: ["SQL", "Python"],
    },
    {
      label: "Data Pipelines",
      skills: ["Apache Airflow", "dbt", "Debezium", "Redpanda", "Kafka Connect", "ETL/ELT"],
    },
    {
      label: "Data Stores",
      skills: ["ClickHouse", "PostgreSQL", "Oracle", "MySQL", "MongoDB", "Redis"],
    },
    {
      label: "Modeling & Governance",
      skills: ["Dimensional Modeling", "MDM", "Record Linkage", "Data Lineage", "RBAC", "PII Pseudonymization"],
    },
    {
      label: "AI/ML",
      skills: ["XGBoost", "Bayesian Networks", "PCA", "RAG", "LLMs", "LangChain/LangGraph"],
    },
    {
      label: "Engineering",
      skills: ["Docker", "CI/CD", "Linux", "Azure", "Power BI", "Prometheus", "Grafana", "ELK"],
    },
  ],
  focusAreas: [
    {
      title: "Real-time pipelines that keep running",
      detail:
        "I build batch and CDC pipelines across PostgreSQL, MongoDB, Oracle and MySQL, and I care about what happens when they stall: connection pools, long queries, WAL growth, resume tokens and alerting.",
    },
    {
      title: "Analytical stores and models people can trust",
      detail:
        "Columnar analytics in ClickHouse, dbt models from staging to marts with tests, and master data management with coded reference data and record linkage so every product reads the same customer.",
    },
    {
      title: "Governance and applied ML for fintech",
      detail:
        "Per-bank access control, maker-checker workflows and PII pseudonymization, alongside credit scoring with XGBoost and RAG systems for banking.",
    },
  ],
};

type ProjectSkillSource = {
  category: string;
  tags: string[];
};

export function buildSkillGroupsByCategory(projects: ProjectSkillSource[]) {
  const byCategory = projects.reduce<Record<string, Record<string, number>>>((acc, project) => {
    const category = project.category?.trim();
    if (!category) return acc;
    if (!acc[category]) acc[category] = {};
    for (const tag of project.tags) {
      const normalizedTag = tag.trim();
      if (!normalizedTag) continue;
      acc[category][normalizedTag] = (acc[category][normalizedTag] ?? 0) + 1;
    }
    return acc;
  }, {});

  const groups = Object.entries(byCategory)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([label, tagCounts]) => ({
      label,
      skills: Object.entries(tagCounts)
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([tag]) => tag),
    }))
    .filter((group) => group.skills.length > 0);

  return groups.length ? groups : aboutContent.skillGroups;
}
