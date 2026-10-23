export const codingTemplates = [
  {
    id: "prod-api",
    title: "Production API Endpoint",
    config: {
      taskType: "Write new code",
      language: "TypeScript",
      framework: "Express",
      outputFormat: "Complete working code only",
      codeStyle: "Production-ready / enterprise-grade",
      errorHandling: "Full error handling with try/catch",
      codeQuality: "Production-ready",
      includeTypes: true,
      security: true
    }
  },
  {
    id: "bug-fix",
    title: "Bug Fix Request",
    config: {
      taskType: "Debug / fix a bug",
      outputFormat: "Code with explanation below",
      codeStyle: "Idiomatic / best practices",
      edgeCases: true
    }
  },
  {
    id: "code-review",
    title: "Code Review",
    config: {
      taskType: "Review and audit code",
      outputFormat: "Code with explanation below",
      codeStyle: "Idiomatic / best practices",
      security: true,
      multiAgentReview: true
    }
  },
  {
    id: "full-stack-web",
    title: "Full-Stack Web App (HTML + C# + JS)",
    config: {
      taskType: "Write new code",
      description: "Build or update a web app using the responsibilities assigned in this stack.",
      framework: "ASP.NET Core",
      languageStack: [
        {
          language: "HTML5",
          responsibility: "Accessible frontend page structure and semantic markup."
        },
        {
          language: "C#",
          responsibility: "Trusted server-side business logic, authoritative input validation, authentication, authorization, and security enforcement."
        },
        {
          language: "JavaScript",
          responsibility: "Browser interactions and client-side validation for usability; never rely on it for security enforcement."
        }
      ],
      security: true,
      multiAgentReview: true
    }
  },
  {
    id: "boilerplate",
    title: "Boilerplate Scaffold",
    config: {
      taskType: "Generate a boilerplate / scaffold",
      language: "TypeScript",
      framework: "React",
      outputFormat: "Complete working code only",
      codeStyle: "Production-ready / enterprise-grade",
      targetComplexity: "Intermediate"
    }
  },
  {
    id: "perf-opt",
    title: "Performance Optimization",
    config: {
      taskType: "Optimize for performance",
      performancePriority: "Optimize for speed",
      outputFormat: "Multiple approaches (compare tradeoffs)",
      targetComplexity: "Highly optimized / algorithmic"
    }
  },
  {
    id: "test-suite",
    title: "Test Suite",
    config: {
      taskType: "Add unit tests",
      outputFormat: "Code + unit tests",
      includeTests: true,
      edgeCases: true
    }
  }
];