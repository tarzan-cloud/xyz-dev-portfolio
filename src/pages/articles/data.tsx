export type Article = {
  slug: string;
  title: string;
  date: string;
  content: string[];
};

export const articles: Article[] = [
  {
    slug: "building-resilient-rest-apis",
    title: "Building Resilient REST APIs",
    date: "2025-11-10",
    content: [
      "Design patterns and practices to make REST services robust under load.",
      "Covers retries, circuit breakers, timeouts and observability best practices."
    ]
  },
  {
    slug: "spring-boot-production-deployments",
    title: "Spring Boot Production Deployments",
    date: "2025-10-22",
    content: [
      "Practical checklist for deploying Spring Boot apps to cloud environments.",
      "Configuration, health checks, logging and metrics are highlighted." 
    ]
  },
  {
    slug: "migrating-from-monolith-to-microservices",
    title: "Migrating from Monolith to Microservices",
    date: "2025-09-30",
    content: [
      "An incremental approach to split large applications with minimal disruption.",
      "Focus on domain boundaries and data migration strategies." 
    ]
  },
  {
    slug: "react-performance-optimizations",
    title: "React Performance Optimizations",
    date: "2025-09-05",
    content: [
      "Techniques for improving rendering performance and perceived speed.",
      "Use memoization, code-splitting, and smart state design." 
    ]
  },
  {
    slug: "secure-cicd-pipelines",
    title: "Secure CI/CD Pipelines",
    date: "2025-08-18",
    content: [
      "Security considerations for continuous integration and delivery.",
      "Secrets management, least privilege, and automated testing." 
    ]
  },
  {
    slug: "observability-for-modern-systems",
    title: "Observability for Modern Systems",
    date: "2025-07-09",
    content: [
      "Why logs, metrics and traces matter together for troubleshooting.",
      "Designing instrumentation to reduce MTTR." 
    ]
  },
  {
    slug: "cloud-cost-optimization-tips",
    title: "Cloud Cost Optimization Tips",
    date: "2025-06-15",
    content: [
      "Simple strategies to reduce cloud spend without sacrificing reliability.",
      "Rightsizing, reserved instances, and efficient storage patterns." 
    ]
  },
  {
    slug: "designing-secure-apis",
    title: "Designing Secure APIs",
    date: "2025-05-02",
    content: [
      "Authentication, authorization, and input validation best practices.",
      "Threat modelling and dependency management guidance." 
    ]
  },
  {
    slug: "effective-technical-leadership",
    title: "Effective Technical Leadership",
    date: "2025-03-28",
    content: [
      "Bridging technical excellence with people management.",
      "Mentoring, code reviews and building productive teams." 
    ]
  },
  {
    slug: "resume-crafting-for-developers",
    title: "Resume Crafting for Developers",
    date: "2025-02-14",
    content: [
      "Tips to present technical experience clearly to recruiters and hiring managers.",
      "Structure, metrics, and keywords to improve discoverability." 
    ]
  }
];
