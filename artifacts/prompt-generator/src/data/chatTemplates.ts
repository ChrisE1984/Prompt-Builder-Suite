export const chatTemplates = [
  {
    id: "technical-deep-dive",
    title: "Technical Deep-Dive",
    config: {
      role: "World-class Expert",
      domain: "Software Engineering",
      taskType: "Explain a concept",
      format: "Detailed report",
      length: "Long (detailed)",
      style: "Technical jargon-heavy",
      audience: "Domain professional",
      chainOfThought: true,
      showReasoning: true,
    }
  },
  {
    id: "eli5",
    title: "ELI5 Explainer",
    config: {
      role: "Friendly Mentor",
      domain: "Education",
      taskType: "Explain a concept",
      format: "Paragraph prose",
      length: "Short (1 paragraph)",
      style: "Simple (ELI5)",
      audience: "Complete beginner",
    }
  },
  {
    id: "devils-advocate",
    title: "Devil's Advocate",
    config: {
      role: "Devil's Advocate",
      taskType: "Analyze critically",
      format: "Bullet points",
      length: "Medium (3-5 paragraphs)",
      style: "Persuasive/argumentative",
      audience: "Intermediate learner",
      multiplePerspectives: true,
    }
  },
  {
    id: "executive-summary",
    title: "Executive Summary",
    config: {
      role: "Senior Consultant",
      domain: "Business Strategy",
      taskType: "Summarize",
      format: "Executive summary",
      length: "Medium (3-5 paragraphs)",
      style: "Professional business",
      audience: "C-suite executive",
    }
  },
  {
    id: "socratic-teaching",
    title: "Socratic Teaching",
    config: {
      role: "Socratic Tutor",
      domain: "Philosophy",
      taskType: "Answer questions",
      format: "Q&A format",
      length: "Medium (3-5 paragraphs)",
      style: "Conversational casual",
      audience: "Intermediate learner",
      formatReminder: true,
    }
  },
  {
    id: "creative-writing",
    title: "Creative Writing",
    config: {
      role: "Storyteller",
      domain: "Creative Writing",
      taskType: "Write from scratch",
      format: "Paragraph prose",
      length: "Exhaustive (comprehensive)",
      style: "Persuasive/argumentative",
      audience: "General public",
    }
  }
];