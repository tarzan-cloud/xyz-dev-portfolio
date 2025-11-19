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
      `Resilient REST APIs are a crucial part of modern distributed systems. In production, services face
      transient failures, network issues, and variable load — and your API must keep serving users while
      degrading gracefully. The first step is designing clear contracts and ensuring operations are idempotent
      where practical so retries do not cause duplicate side effects.`,

      `Use timeouts on all outgoing calls and prefer short, well-defined deadlines. Implement retries with
      exponential backoff for transient errors but guard against retry storms with jitter. Circuit breakers
      protect downstream systems by failing fast when a service is unhealthy, and bulkheading isolates
      failures to reduce blast radius. Combine these patterns with robust observability (metrics, logs,
      traces) to detect and diagnose issues quickly. Finally, perform regular chaos testing and load testing
      to validate your resilience strategy under realistic conditions.`
    ]
  },
  {
    slug: "spring-boot-production-deployments",
    title: "Spring Boot Production Deployments",
    date: "2025-10-22",
    content: [
      `Deploying Spring Boot applications to production requires attention to packaging, configuration,
      observability and operational concerns. Start by externalizing configuration (use environment variables
      or a config service) so the same artifact can be deployed across environments. Containerize the app
      with a minimal base image and ensure the JVM is tuned for container environments (set heap and CPU
      limits explicitly).`,

      `Add liveness and readiness probes so orchestrators like Kubernetes can manage restarts without
      disrupting traffic. Expose health endpoints and include important subsystems (DB, caches, message queues)
      in the checks. Instrument the app with metrics and structured logs (JSON) and forward them to a central
      system for analysis. Finally, create a deployment runbook describing rollback steps, feature flag
      usage, and how to perform database migrations safely.`
    ]
  },
  {
    slug: "migrating-from-monolith-to-microservices",
    title: "Migrating from Monolith to Microservices",
    date: "2025-09-30",
    content: [
      `Moving from a monolith to a microservices architecture is best done incrementally. Begin by identifying
      clear domain boundaries and the most valuable candidate components to extract first — usually those with
      clear separation of concerns or independent scaling needs. Implement a strangler pattern where new
      functionality is developed as services while the monolith remains the system of record during transition.`,

      `Design a migration plan for data ownership: avoid creating distributed transactions; instead, model
      eventual consistency and use events for synchronization when appropriate. Invest in API gateways,
      observability and distributed tracing early to make debugging across services tractable. Finally, keep
      rollback paths and ensure teams have a shared understanding of SLAs and operational responsibilities.`
    ]
  },
  {
    slug: "react-performance-optimizations",
    title: "React Performance Optimizations",
    date: "2025-09-05",
    content: [
      `Improving React performance requires focusing on both real and perceived performance. First, avoid
      unnecessary re-renders by designing component boundaries carefully and using memoization where it helps
      (React.memo, useMemo, useCallback). Keep state local when possible and lift it only when required to avoid
      broad re-render cascades.`,

      `Adopt code-splitting and lazy-loading for large routes and components to reduce initial bundle size. Use
      image optimization techniques (responsive sizes, modern formats) and prioritise critical rendering paths.
      Measure with Lighthouse and React DevTools Profiler to find actual bottlenecks rather than guessing, and
      iterate by removing or deferring expensive computations from render paths.`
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
