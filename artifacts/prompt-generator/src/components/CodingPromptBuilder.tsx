import { useState } from "react";
import { PromptPreview } from "./PromptPreview";
import { codingTemplates } from "@/data/codingTemplates";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Plus, Wand2, X } from "lucide-react";
import { SelectAllButton } from "./SelectAllButton";

const taskTypes = ["Write new code", "Debug / fix a bug", "Refactor / improve code", "Add a feature to existing code", "Explain how this code works", "Optimize for performance", "Add unit tests", "Write documentation / comments", "Convert between languages", "Review and audit code", "Generate a boilerplate / scaffold", "Design a system architecture"];
const languages = ["HTML5", "CSS3", "Python", "JavaScript", "TypeScript", "JSX", "Rust", "Go", "Java", "C++", "C#", "Ruby", "PHP", "Swift", "Kotlin", "Dart", "Scala", "Elixir", "Perl", "Lua", "Haskell", "Solidity", "SQL", "Bash/Shell", "PowerShell", "R", "MATLAB", "JSON", "YAML", "XML"];
const frameworks = ["React", "Next.js", "Vue", "Angular", "Svelte", "Web Components", "Tailwind CSS", "Bootstrap", "Express", "FastAPI", "Django", "Flask", "Spring Boot", "Rails", "Laravel", "ASP.NET Core", ".NET", "None / Vanilla"];
const runtimes = ["Browser", "Node.js", "Deno", "Python 3.x", "JVM", "Native / System", "Serverless / Edge", "Mobile (iOS/Android)", "Embedded / IoT"];
const outputFormats = ["Complete working code only", "Code with inline comments", "Code with explanation below", "Code + unit tests", "Code + documentation + tests", "Pseudocode first then implementation", "Multiple approaches (compare tradeoffs)"];
const codeStyles = ["Concise / minimal", "Well-commented / verbose", "Idiomatic / best practices", "Beginner-friendly with explanations", "Production-ready / enterprise-grade"];
const errorHandlings = ["Basic / minimal", "Full error handling with try/catch", "Defensive programming style", "Log errors + fail gracefully", "No error handling needed"];
const performancePriorities = ["No specific requirement", "Optimize for speed", "Optimize for memory", "Optimize for readability", "Balance all three"];
const dependenciesOpts = ["No external libraries", "Minimal dependencies", "Standard library only", "Any libraries allowed", "Specific library (specify below)"];
const targetComplexities = ["Simple / straightforward", "Intermediate", "Complex / production-grade", "Highly optimized / algorithmic"];
const codeQualities = ["Quick prototype / MVP", "Clean code standards", "Production-ready", "Battle-tested / hardened"];
const commentsStyles = ["No comments", "Minimal inline comments", "Full JSDoc / docstring", "Explain every non-obvious line"];
const namingConventions = ["camelCase", "snake_case", "PascalCase", "kebab-case", "Follow language defaults"];
const architectures = ["None / Procedural", "MVC", "Clean Architecture", "Event-driven", "Functional", "Object-oriented", "Microservices"];
const folderLayouts = [
  "Purpose-based (components, services, tests)",
  "Feature-based (group by feature or domain)",
  "Layer-based (UI, business logic, data, tests)",
];

export function CodingPromptBuilder() {
  const [state, setState] = useState<any>({});
  const [stackLanguage, setStackLanguage] = useState("");
  const [stackResponsibility, setStackResponsibility] = useState("");
  const languageStack = Array.isArray(state.languageStack) ? state.languageStack : [];
  const advancedToggleValues = [
    !!state.includeTests,
    !!state.includeTypes,
    !!state.edgeCases,
    state.security !== false,
    state.multiAgentReview !== false,
  ];
  const allAdvancedSelected = advancedToggleValues.every(Boolean);
  const organizationChecksSelected = [
    state.avoidGodFiles !== false,
    state.organizeFolders !== false,
    state.separateConcerns !== false,
    state.verifyFileStructure !== false,
  ];
  const allOrganizationChecksSelected = organizationChecksSelected.every(Boolean);

  const generatePrompt = () => {
    const parts = [];
    if (state.taskType || state.description) {
      parts.push(`${state.taskType || "Task"}: ${state.description || "Write code."}`);
    }
    if (languageStack.length > 0) {
      parts.push(`Project language stack:\n${languageStack.map((entry: { language: string; responsibility?: string }) =>
        `- ${entry.language}${entry.responsibility ? `: ${entry.responsibility}` : ""}`
      ).join("\n")}`);
      if (state.language && !languageStack.some((entry: { language: string }) => entry.language === state.language)) {
        parts.push(`Additional language: ${state.language}.`);
      }
    } else if (state.language) {
      parts.push(`Language: ${state.language}.`);
    }
    if (state.framework) parts.push(`Framework: ${state.framework}.`);
    if (state.runtime) parts.push(`Runtime: ${state.runtime}.`);

    if (languageStack.length > 1) {
      parts.push("For this multi-language task, trace behavior across language boundaries and API/data contracts. Group code changes or review findings by language, identify integration mismatches, and keep each technology within its assigned responsibility.");
      const stackLanguages = languageStack.map((entry: { language: string }) => entry.language);
      if (stackLanguages.includes("C#") && stackLanguages.includes("JavaScript")) {
        parts.push("For web security, enforce authentication, authorization, and input validation on the trusted C# server; JavaScript-side checks are for usability and must not be treated as a security boundary.");
      }
    }
    
    if (state.existingCode) parts.push(`\nExisting code:\n\`\`\`\n${state.existingCode}\n\`\`\`\n`);
    
    if (state.outputFormat) parts.push(`Output: ${state.outputFormat}.`);
    if (state.codeStyle) parts.push(`Style: ${state.codeStyle}.`);
    if (state.errorHandling) parts.push(`Error handling: ${state.errorHandling}.`);
    if (state.performancePriority) parts.push(`Performance: ${state.performancePriority}.`);
    if (state.dependencies) parts.push(`${state.dependencies}.`);
    if (state.specificLibrary) parts.push(`Specific libraries to use/avoid: ${state.specificLibrary}.`);
    if (state.targetComplexity) parts.push(`Target complexity: ${state.targetComplexity}.`);
    if (state.codeQuality) parts.push(`Quality: ${state.codeQuality}.`);
    if (state.commentsStyle) parts.push(`Comments: ${state.commentsStyle}.`);
    if (state.namingConvention) parts.push(`Naming: ${state.namingConvention}.`);
    if (state.architecture) parts.push(`Architecture pattern: ${state.architecture}.`);
    
    if (state.includeTests) parts.push("Include unit tests using the standard testing framework for this language.");
    if (state.includeTypes) parts.push("Use strict typing / type annotations throughout.");
    if (state.edgeCases) parts.push("Handle edge cases and document them.");
    if (state.security !== false) parts.push("Check for relevant security risks and use secure defaults; validate untrusted input, avoid exposing secrets, and report any remaining concerns.");
    if (state.multiAgentReview !== false) {
      parts.push("Code review: use at least two independent reviewers when multi-agent review is available—one focused on correctness, edge cases, and maintainability, and one on security and privacy. If separate agents are unavailable, perform these as distinct review passes. Report only actionable, evidence-based findings and verify fixes.");
    }
    if (state.avoidGodFiles !== false) {
      parts.push("Never create a god file or monolithic module. Keep each file cohesive and focused on a clear responsibility. Split unrelated responsibilities into modules when the project warrants it; do not split files solely to satisfy an arbitrary line count.");
    }
    if (state.organizeFolders !== false) {
      parts.push(`Folder organization: prefer ${state.folderLayout || folderLayouts[0]}. Follow the existing project structure first; for substantial multi-file work, organize related files in multiple meaningful folders instead of placing everything in the project root. Do not create empty, redundant, or artificial folders for a small change.`);
    }
    if (state.separateConcerns !== false) {
      parts.push("Separate concerns: keep presentation, business logic, data access, shared types, and tests in appropriate modules and locations, following the repository's conventions.");
    }
    if (state.verifyFileStructure !== false) {
      parts.push("Final structure check: review the changed-file and folder tree, verify every referenced path and import exists, and check for orphaned or duplicate files. If a single-file solution is appropriate, keep it single-file and briefly explain why.");
    }
    const fileReviewThreshold = Number(state.fileReviewThreshold ?? 400);
    if (Number.isFinite(fileReviewThreshold) && fileReviewThreshold > 0) {
      parts.push(`Soft file-size review threshold: ${fileReviewThreshold} lines. Treat this only as a review trigger—not a hard cap or an automatic split rule—and split only when responsibility, cohesion, or maintainability calls for it.`);
    } else {
      parts.push("File-size review: use cohesion and maintainability rather than a fixed line-count limit.");
    }
    parts.push("Implementation approach: make the smallest change that fully meets the request, follow established project and language best practices, and avoid unnecessary abstractions, dependencies, or complexity unless explicitly requested.");
    if (state.customInstruction) parts.push(`Additional instruction: ${state.customInstruction}`);
    
    return parts.join(" ").trim();
  };

  const update = (key: string, value: any) => setState((s: any) => ({ ...s, [key]: value }));
  const toggleAllAdvanced = () => {
    const enabled = !allAdvancedSelected;
    setState((s: any) => ({
      ...s,
      includeTests: enabled,
      includeTypes: enabled,
      edgeCases: enabled,
      security: enabled,
      multiAgentReview: enabled,
    }));
  };
  const toggleAllOrganizationChecks = () => {
    const enabled = !allOrganizationChecksSelected;
    setState((s: any) => ({
      ...s,
      avoidGodFiles: enabled,
      organizeFolders: enabled,
      separateConcerns: enabled,
      verifyFileStructure: enabled,
    }));
  };
  const addStackLanguage = () => {
    if (!stackLanguage) return;
    const remaining = languageStack.filter((entry: { language: string }) => entry.language !== stackLanguage);
    update("languageStack", [...remaining, { language: stackLanguage, responsibility: stackResponsibility.trim() }]);
    setStackLanguage("");
    setStackResponsibility("");
  };

  const resetPrompt = () => {
    setState({});
    setStackLanguage("");
    setStackResponsibility("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-[1600px] mx-auto p-4 lg:p-8">
      <div className="lg:col-span-7 flex flex-col gap-6">
        
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
          {codingTemplates.map(t => (
            <Card 
              key={t.id} 
              className="p-4 cursor-pointer hover:border-primary shrink-0 transition-colors bg-card"
              onClick={() => {
                setState(t.config);
                setStackLanguage("");
                setStackResponsibility("");
              }}
            >
              <div className="flex items-center gap-2">
                <Wand2 className="w-4 h-4 text-primary" />
                <span className="font-medium whitespace-nowrap">{t.title}</span>
              </div>
            </Card>
          ))}
        </div>

        <ScrollArea className="h-[calc(100vh-14rem)] pr-4">
          <div className="space-y-8 pb-12">
            
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Task</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Task Type</Label>
                  <Select value={state.taskType || ""} onValueChange={(v) => update("taskType", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {taskTypes.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea placeholder="Describe exactly what you need — be specific about inputs, outputs, and behavior..." value={state.description || ""} onChange={e => update('description', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Existing Code</Label>
                  <Textarea className="font-mono text-xs" placeholder="Paste your existing code here if relevant..." value={state.existingCode || ""} onChange={e => update('existingCode', e.target.value)} />
                </div>
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Language & Stack</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Primary Language / Markup / Data Format</Label>
                  <Select value={state.language || ""} onValueChange={(v) => update("language", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {languages.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Framework / Library</Label>
                  <Select value={state.framework || ""} onValueChange={(v) => update("framework", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {frameworks.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Runtime / Environment</Label>
                  <Select value={state.runtime || ""} onValueChange={(v) => update("runtime", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {runtimes.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-3 border-t border-border pt-4">
                <div>
                  <h4 className="font-medium">Multi-language project stack</h4>
                  <p className="text-sm text-muted-foreground">
                    Add each technology and describe its role. This stack applies to writing, reviewing, and debugging prompts.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] gap-3 items-end">
                  <div className="space-y-2">
                    <Label>Language / technology</Label>
                    <Select value={stackLanguage} onValueChange={setStackLanguage}>
                      <SelectTrigger><SelectValue placeholder="Choose a language..." /></SelectTrigger>
                      <SelectContent>
                        {languages.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Responsibility</Label>
                    <Input
                      placeholder="e.g. frontend markup, server security, browser behavior"
                      value={stackResponsibility}
                      onChange={e => setStackResponsibility(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addStackLanguage();
                        }
                      }}
                    />
                  </div>
                  <Button type="button" onClick={addStackLanguage} disabled={!stackLanguage} className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add
                  </Button>
                </div>
                {languageStack.length > 0 && (
                  <ul className="space-y-2" aria-label="Project language stack">
                    {languageStack.map((entry: { language: string; responsibility?: string }) => (
                      <li key={entry.language} className="flex items-start justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3 py-2">
                        <span className="text-sm">
                          <strong>{entry.language}</strong>
                          {entry.responsibility ? ` — ${entry.responsibility}` : ""}
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 shrink-0"
                          aria-label={`Remove ${entry.language} from project stack`}
                          onClick={() => update("languageStack", languageStack.filter((item: { language: string }) => item.language !== entry.language))}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Output Requirements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Output Format</Label>
                  <Select value={state.outputFormat || ""} onValueChange={(v) => update("outputFormat", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {outputFormats.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Code Style</Label>
                  <Select value={state.codeStyle || ""} onValueChange={(v) => update("codeStyle", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {codeStyles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Error Handling</Label>
                  <Select value={state.errorHandling || ""} onValueChange={(v) => update("errorHandling", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {errorHandlings.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Constraints</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Performance Priority</Label>
                  <Select value={state.performancePriority || ""} onValueChange={(v) => update("performancePriority", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {performancePriorities.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Dependencies</Label>
                  <Select value={state.dependencies || ""} onValueChange={(v) => update("dependencies", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {dependenciesOpts.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Specific library/constraint</Label>
                  <Input placeholder="e.g., only use stdlib, must use lodash..." value={state.specificLibrary || ""} onChange={e => update('specificLibrary', e.target.value)} />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Target Complexity</Label>
                  <Select value={state.targetComplexity || ""} onValueChange={(v) => update("targetComplexity", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {targetComplexities.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Context & Style</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Code Quality Level</Label>
                  <Select value={state.codeQuality || ""} onValueChange={(v) => update("codeQuality", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {codeQualities.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Comments Style</Label>
                  <Select value={state.commentsStyle || ""} onValueChange={(v) => update("commentsStyle", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {commentsStyles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Naming Convention</Label>
                  <Select value={state.namingConvention || ""} onValueChange={(v) => update("namingConvention", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {namingConventions.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Architecture Pattern</Label>
                  <Select value={state.architecture || ""} onValueChange={(v) => update("architecture", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {architectures.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Advanced</h3>
              <div className="space-y-4">
                <div className="flex justify-end">
                  <SelectAllButton
                    allSelected={allAdvancedSelected}
                    groupLabel="advanced coding options"
                    onClick={toggleAllAdvanced}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Switch checked={!!state.includeTests} onCheckedChange={(v) => update("includeTests", v)} />
                    <Label>Include unit tests</Label>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch checked={!!state.includeTypes} onCheckedChange={(v) => update("includeTypes", v)} />
                    <Label>Use strict typing</Label>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch checked={!!state.edgeCases} onCheckedChange={(v) => update("edgeCases", v)} />
                    <Label>Handle edge cases</Label>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch checked={state.security !== false} onCheckedChange={(v) => update("security", v)} />
                    <Label>Request security checks (on by default)</Label>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch checked={state.multiAgentReview !== false} onCheckedChange={(v) => update("multiAgentReview", v)} />
                    <Label>Request independent multi-reviewer code review (on by default)</Label>
                  </div>
                </div>
                <div className="space-y-2 mt-4">
                  <Label>Custom Instruction</Label>
                  <Textarea placeholder="Any other instruction, constraint, or style preference..." value={state.customInstruction || ""} onChange={e => update('customInstruction', e.target.value)} />
                </div>
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <div className="flex items-start justify-between gap-4 border-b border-border pb-2">
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold">Code Organization &amp; Checks</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Add structural best-practice instructions and a final project-layout review to the generated prompt.
                  </p>
                </div>
                <SelectAllButton
                  allSelected={allOrganizationChecksSelected}
                  groupLabel="code organization checks"
                  onClick={toggleAllOrganizationChecks}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Switch checked={state.avoidGodFiles !== false} onCheckedChange={(v) => update("avoidGodFiles", v)} />
                  <div>
                    <Label>Never create a god file or monolithic module</Label>
                    <p className="text-xs text-muted-foreground">Keep files focused; split by responsibility, not by arbitrary size.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Switch checked={state.organizeFolders !== false} onCheckedChange={(v) => update("organizeFolders", v)} />
                  <div>
                    <Label>Use multiple purpose-based folders when appropriate</Label>
                    <p className="text-xs text-muted-foreground">For substantial multi-file work, avoid putting every file in the project root.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Switch checked={state.separateConcerns !== false} onCheckedChange={(v) => update("separateConcerns", v)} />
                  <div>
                    <Label>Separate UI, business logic, data access, and tests</Label>
                    <p className="text-xs text-muted-foreground">Follow the project's existing conventions and keep responsibilities clear.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Switch checked={state.verifyFileStructure !== false} onCheckedChange={(v) => update("verifyFileStructure", v)} />
                  <div>
                    <Label>Check the final file tree and imports</Label>
                    <p className="text-xs text-muted-foreground">Confirm referenced paths exist and no duplicate or orphaned files remain.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <Label>Folder organization preference</Label>
                  <Select value={state.folderLayout || folderLayouts[0]} onValueChange={(v) => update("folderLayout", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {folderLayouts.map((layout) => <SelectItem key={layout} value={layout}>{layout}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="file-review-threshold">Soft file review threshold (lines)</Label>
                  <Input
                    id="file-review-threshold"
                    type="number"
                    min={0}
                    max={5000}
                    step={1}
                    value={state.fileReviewThreshold ?? 400}
                    onChange={(e) => {
                      const value = e.target.value;
                      const threshold = Number(value);
                      update(
                        "fileReviewThreshold",
                        value === "" ? "" : Number.isFinite(threshold) ? Math.min(5000, Math.max(0, threshold)) : "",
                      );
                    }}
                  />
                  <p className="text-xs text-muted-foreground">Default 400; use 0 for no fixed threshold. This prompts a review, not an automatic split.</p>
                </div>
              </div>
            </section>

          </div>
        </ScrollArea>
      </div>
      <div className="lg:col-span-5">
        <PromptPreview prompt={generatePrompt()} onReset={resetPrompt} />
      </div>
    </div>
  );
}