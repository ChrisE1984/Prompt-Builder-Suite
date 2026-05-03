import { useState } from "react";
import { PromptPreview } from "./PromptPreview";
import { chatTemplates } from "@/data/chatTemplates";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Wand2 } from "lucide-react";

const roles = ["Expert", "Senior Consultant", "Research Analyst", "Life Coach", "Debate Partner", "Devil's Advocate", "Socratic Tutor", "Creative Collaborator", "Domain Expert", "Technical Advisor", "Friendly Mentor", "Harsh Critic", "Storyteller", "Interviewer", "Therapist"];
const domains = ["Software Engineering", "Data Science", "Marketing", "Finance", "Medicine", "Law", "Psychology", "Physics", "Philosophy", "History", "Creative Writing", "Product Management", "Education", "Business Strategy"];
const experienceLevels = ["Junior", "Mid-level", "Senior", "World-class Expert", "Nobel Laureate–level"];
const taskTypes = ["Explain a concept", "Summarize", "Write from scratch", "Analyze critically", "Compare and contrast", "Generate ideas (brainstorm)", "Debug / troubleshoot", "Provide step-by-step instructions", "Review and give feedback", "Role-play a scenario", "Answer questions", "Translate/adapt for audience"];
const formats = ["Paragraph prose", "Numbered list", "Bullet points", "Table", "JSON", "Markdown", "Code block", "Step-by-step guide", "Q&A format", "Executive summary", "Detailed report"];
const lengths = ["Very brief (1-2 sentences)", "Short (1 paragraph)", "Medium (3-5 paragraphs)", "Long (detailed)", "Exhaustive (comprehensive)"];
const styles = ["Formal academic", "Professional business", "Conversational casual", "Simple (ELI5)", "Technical jargon-heavy", "Journalistic", "Persuasive/argumentative", "Neutral/objective"];
const audiences = ["Complete beginner", "Intermediate learner", "Domain professional", "C-suite executive", "General public", "Children (age 8-12)", "Teenagers", "Academics", "Investors", "Engineers"];
const wordLimits = ["No limit", "Under 100 words", "Under 250 words", "Under 500 words", "Under 1000 words", "Under 2000 words"];

const citationFormats = [
  "No citations needed",
  "Inline (Author, Year) — APA style",
  "APA 7th edition — full reference list",
  "MLA 9th edition",
  "Chicago / Turabian — notes-bibliography",
  "Chicago / Turabian — author-date",
  "IEEE — numbered references",
  "Vancouver — numbered (medicine/science)",
  "Harvard referencing",
  "Hyperlinks where possible",
  "Footnotes only",
];

const sourceTypes = [
  "Any reliable source",
  "Peer-reviewed academic journals only",
  "Primary sources only (original research, official documents)",
  "Government and institutional sources (.gov, .edu, .org)",
  "News outlets with editorial standards",
  "Published books and textbooks",
  "Official documentation (technical specs, whitepapers)",
  "Court records and legal documents",
  "Statistical databases (e.g., WHO, World Bank, CDC)",
];

export function ChatPromptBuilder() {
  const [state, setState] = useState<any>({});

  const generatePrompt = () => {
    const parts: string[] = [];

    // Role
    if (state.role || state.domain || state.experienceLevel) {
      parts.push(`You are a ${state.experienceLevel || "knowledgeable"} ${state.domain || "general"} ${state.role || "assistant"}.`);
    }

    // Reasoning preamble
    if (state.chainOfThought) parts.push("Think step by step before answering.");
    if (state.showReasoning) parts.push("Show your full reasoning process, including how you arrived at each conclusion.");

    // Task
    if (state.taskType || state.topic) {
      parts.push(`${state.taskType || "Discuss"}: ${state.topic || "the topic at hand"}.`);
    }
    if (state.context) parts.push(state.context);
    if (state.mustInclude) parts.push(`Must include: ${state.mustInclude}.`);
    if (state.mustAvoid) parts.push(`Must avoid: ${state.mustAvoid}.`);

    // Critical reasoning
    const logicChecks: string[] = [];
    if (state.steelMan) logicChecks.push("Before presenting your position, steel-man the strongest opposing view fairly and charitably.");
    if (state.challengeAssumptions) logicChecks.push("Explicitly identify and challenge your own assumptions before drawing conclusions.");
    if (state.logicalFallacies) logicChecks.push("Identify any logical fallacies present in the argument or reasoning, naming the fallacy type.");
    if (state.internalConsistency) logicChecks.push("Check for internal consistency throughout your response and flag any contradictions.");
    if (state.strongestCounter) logicChecks.push("After your conclusion, state the single strongest counterargument to your own position.");
    if (state.correlationCausation) logicChecks.push("Explicitly distinguish between correlation and causation wherever data is discussed.");
    if (state.occamsRazor) logicChecks.push("Apply Occam's Razor: prefer the simplest explanation that fits the evidence.");
    if (state.factOpinion) logicChecks.push("Clearly separate facts from opinions throughout, labeling each.");
    if (state.argumentStrength) logicChecks.push("Rate the strength of each argument as Weak, Moderate, or Strong, with a one-line justification.");
    if (state.flagUnverified) logicChecks.push("Flag any claim that you cannot verify with high confidence, marking it clearly as 'Unverified'.");
    if (logicChecks.length > 0) parts.push(logicChecks.join(" "));

    // Source integrity
    const sourceRules: string[] = [];
    if (state.noFabrication) sourceRules.push("CRITICAL: Never invent, guess, or fabricate sources, citations, authors, titles, URLs, publication dates, or any bibliographic details. If you are not certain a source exists exactly as described, do not cite it.");
    if (state.admitUncertainty) sourceRules.push("If you cannot recall or verify a source with certainty, say explicitly: 'I cannot verify a specific source for this claim' rather than guessing or omitting the caveat.");
    if (state.verifyCitation) sourceRules.push("Before finalizing each citation, re-check that the author name, publication title, year, and journal/publisher are internally consistent and plausible — flag any that seem uncertain.");
    if (state.preferPrimary) sourceRules.push(`Prefer ${state.sourceType || "peer-reviewed or authoritative primary"} sources over secondary or opinion-based sources.`);
    if (state.flagUncited) sourceRules.push("Flag every factual claim that lacks a citable source with a note: '[No verified source available]'.");
    if (state.noParaphrasedFacts) sourceRules.push("Do not present paraphrased statistics or data as established facts unless you can attribute them to a specific, verifiable source.");
    if (state.explainSourceChoice) sourceRules.push("Briefly explain why each cited source is considered credible for this topic.");
    if (sourceRules.length > 0) parts.push(sourceRules.join(" "));

    // Citation format
    if (state.citationFormat && state.citationFormat !== "No citations needed") {
      parts.push(`Format all citations using ${state.citationFormat}.`);
    }

    // Perspectives & confidence
    if (state.multiplePerspectives) parts.push("Provide at least 3 distinct perspectives on the topic.");
    if (state.requestConfidence) parts.push("State your confidence level (High / Medium / Low) for each major claim.");

    // Output format
    if (state.audience) parts.push(`Target audience: ${state.audience}.`);
    if (state.format || state.length) {
      parts.push(`Output format: ${state.format || "Standard"}, ${state.length || "standard length"}.`);
    }
    if (state.style) parts.push(`Style: ${state.style}.`);
    if (state.wordLimit && state.wordLimit !== "No limit") parts.push(`Length constraint: ${state.wordLimit}.`);
    if (state.customInstruction) parts.push(`Additional instruction: ${state.customInstruction}`);
    if (state.formatReminder) parts.push("Remind yourself of the output format before responding.");

    return parts.join(" ").trim();
  };

  const update = (key: string, value: any) => setState((s: any) => ({ ...s, [key]: value }));

  const SwitchRow = ({ field, label, description }: { field: string; label: string; description?: string }) => (
    <div className="flex items-start justify-between gap-4 py-1">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium leading-snug">{label}</p>
        {description && <p className="text-xs text-muted-foreground mt-0.5 leading-snug">{description}</p>}
      </div>
      <Switch
        data-testid={`toggle-${field}`}
        checked={!!state[field]}
        onCheckedChange={(v) => update(field, v)}
        className="shrink-0 mt-0.5"
      />
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-[1600px] mx-auto p-4 lg:p-8">
      <div className="lg:col-span-7 flex flex-col gap-6">

        <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
          {chatTemplates.map(t => (
            <Card
              key={t.id}
              className="p-4 cursor-pointer hover:border-primary shrink-0 transition-colors bg-card"
              onClick={() => setState(t.config)}
              data-testid={`template-${t.id}`}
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

            {/* Role & Persona */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Role & Persona</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Select value={state.role || ""} onValueChange={(v) => update("role", v)}>
                    <SelectTrigger data-testid="select-role"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {roles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Domain</Label>
                  <Select value={state.domain || ""} onValueChange={(v) => update("domain", v)}>
                    <SelectTrigger data-testid="select-domain"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {domains.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Experience Level</Label>
                  <Select value={state.experienceLevel || ""} onValueChange={(v) => update("experienceLevel", v)}>
                    <SelectTrigger data-testid="select-experience"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {experienceLevels.map(e => <SelectItem key={e} value={e}>{e}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Task */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Task</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Task Type</Label>
                  <Select value={state.taskType || ""} onValueChange={(v) => update("taskType", v)}>
                    <SelectTrigger data-testid="select-task-type"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {taskTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Topic / Subject</Label>
                  <Input
                    data-testid="input-topic"
                    placeholder="e.g., quantum entanglement, market segmentation strategies..."
                    value={state.topic || ""}
                    onChange={e => update('topic', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Context / Background</Label>
                  <Textarea
                    data-testid="input-context"
                    placeholder="Provide any relevant background info, constraints, or existing work..."
                    value={state.context || ""}
                    onChange={e => update('context', e.target.value)}
                  />
                </div>
              </div>
            </section>

            {/* Critical Reasoning */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Critical Reasoning</h3>
              <p className="text-sm text-muted-foreground -mt-1">
                These directives instruct the AI to rigorously examine its own arguments before responding.
              </p>
              <div className="space-y-3 divide-y divide-border">
                <div className="pt-1 space-y-3">
                  <SwitchRow
                    field="chainOfThought"
                    label="Think step by step before answering"
                    description="Forces deliberate reasoning before the final response is formed"
                  />
                  <SwitchRow
                    field="showReasoning"
                    label="Show full reasoning process"
                    description="Surfaces how each conclusion was reached, not just the conclusion itself"
                  />
                  <SwitchRow
                    field="challengeAssumptions"
                    label="Challenge own assumptions first"
                    description="Identify and explicitly question any assumptions baked into the response before concluding"
                  />
                  <SwitchRow
                    field="steelMan"
                    label="Steel-man the opposing view"
                    description="Present the strongest, most charitable version of the counterargument before taking a position"
                  />
                  <SwitchRow
                    field="logicalFallacies"
                    label="Identify logical fallacies"
                    description="Name any fallacies in the argument (ad hominem, straw man, false dichotomy, etc.) and explain why"
                  />
                  <SwitchRow
                    field="internalConsistency"
                    label="Check for internal contradictions"
                    description="Scan the entire response for conflicting claims and flag any inconsistencies found"
                  />
                  <SwitchRow
                    field="strongestCounter"
                    label="State the strongest counterargument"
                    description="After concluding, explicitly name the single most compelling objection to your own position"
                  />
                  <SwitchRow
                    field="correlationCausation"
                    label="Distinguish correlation from causation"
                    description="Wherever data or statistics appear, explicitly clarify the causal relationship (or lack thereof)"
                  />
                  <SwitchRow
                    field="occamsRazor"
                    label="Apply Occam's Razor"
                    description="If multiple explanations fit, prefer the simplest one and explain why more complex ones were rejected"
                  />
                  <SwitchRow
                    field="factOpinion"
                    label="Separate facts from opinions"
                    description="Label each statement clearly as a verified fact, an inference, or a personal/editorial opinion"
                  />
                  <SwitchRow
                    field="argumentStrength"
                    label="Rate each argument's strength"
                    description="Mark every argument as Weak, Moderate, or Strong with a one-sentence justification"
                  />
                  <SwitchRow
                    field="flagUnverified"
                    label="Flag unverified claims"
                    description="Any claim you cannot verify with high confidence must be marked [Unverified] inline"
                  />
                </div>
              </div>
            </section>

            {/* Sources & Citations */}
            <section className="space-y-5 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Sources & Citations</h3>
              <p className="text-sm text-muted-foreground -mt-1">
                Control exactly how the AI handles citations, source verification, and intellectual honesty about what it does and does not know.
              </p>

              <div className="space-y-3 divide-y divide-border">
                <div className="pt-1 space-y-3">
                  <SwitchRow
                    field="noFabrication"
                    label="Never fabricate sources"
                    description="If a source cannot be verified with certainty, it must not appear in the response — no invented authors, titles, DOIs, or URLs"
                  />
                  <SwitchRow
                    field="admitUncertainty"
                    label="Explicitly admit source uncertainty"
                    description="When a source cannot be recalled or verified, say 'I cannot verify a specific source for this claim' — never omit the caveat silently"
                  />
                  <SwitchRow
                    field="verifyCitation"
                    label="Self-verify each citation before including it"
                    description="Re-check author, title, year, and publisher for internal consistency before finalizing — flag any citation that seems uncertain"
                  />
                  <SwitchRow
                    field="noParaphrasedFacts"
                    label="No unattributed statistics or data"
                    description="Never present paraphrased numbers, percentages, or statistics as established facts without a specific, verifiable source"
                  />
                  <SwitchRow
                    field="flagUncited"
                    label="Flag every uncited factual claim"
                    description="Append '[No verified source available]' to any factual claim that lacks a citable reference"
                  />
                  <SwitchRow
                    field="preferPrimary"
                    label="Prefer primary / authoritative sources"
                    description="Prioritize original research, official documents, and institutional sources over secondary summaries or opinion pieces"
                  />
                  <SwitchRow
                    field="explainSourceChoice"
                    label="Justify source credibility"
                    description="Briefly explain why each cited source is considered credible for this specific topic"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <Label>Preferred Source Type</Label>
                  <Select value={state.sourceType || ""} onValueChange={(v) => update("sourceType", v)}>
                    <SelectTrigger data-testid="select-source-type"><SelectValue placeholder="Any reliable source" /></SelectTrigger>
                    <SelectContent>
                      {sourceTypes.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Citation Format</Label>
                  <Select value={state.citationFormat || ""} onValueChange={(v) => update("citationFormat", v)}>
                    <SelectTrigger data-testid="select-citation-format"><SelectValue placeholder="No citations needed" /></SelectTrigger>
                    <SelectContent>
                      {citationFormats.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Output Format */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Output Format</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Format</Label>
                  <Select value={state.format || ""} onValueChange={(v) => update("format", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {formats.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Length</Label>
                  <Select value={state.length || ""} onValueChange={(v) => update("length", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {lengths.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Language / Style</Label>
                  <Select value={state.style || ""} onValueChange={(v) => update("style", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {styles.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Audience & Constraints */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Audience & Constraints</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Target Audience</Label>
                    <Select value={state.audience || ""} onValueChange={(v) => update("audience", v)}>
                      <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                      <SelectContent>
                        {audiences.map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Word / Token Limit</Label>
                    <Select value={state.wordLimit || ""} onValueChange={(v) => update("wordLimit", v)}>
                      <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                      <SelectContent>
                        {wordLimits.map(w => <SelectItem key={w} value={w}>{w}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Must Include</Label>
                  <Input
                    placeholder="e.g., real-world examples, citations, pros and cons..."
                    value={state.mustInclude || ""}
                    onChange={e => update('mustInclude', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Must Avoid</Label>
                  <Input
                    placeholder="e.g., jargon, passive voice, hedging language..."
                    value={state.mustAvoid || ""}
                    onChange={e => update('mustAvoid', e.target.value)}
                  />
                </div>
              </div>
            </section>

            {/* Additional Modifiers */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Additional Modifiers</h3>
              <div className="space-y-3">
                <SwitchRow
                  field="multiplePerspectives"
                  label="Provide at least 3 distinct perspectives"
                />
                <SwitchRow
                  field="requestConfidence"
                  label="State confidence level for each major claim"
                  description="High / Medium / Low with a brief rationale"
                />
                <SwitchRow
                  field="formatReminder"
                  label="Remind yourself of the output format before responding"
                />
              </div>
              <div className="space-y-2 mt-4">
                <Label>Custom Instruction</Label>
                <Textarea
                  data-testid="input-custom-instruction"
                  placeholder="Any additional instruction or constraint..."
                  value={state.customInstruction || ""}
                  onChange={e => update('customInstruction', e.target.value)}
                />
              </div>
            </section>

          </div>
        </ScrollArea>
      </div>
      <div className="lg:col-span-5">
        <PromptPreview prompt={generatePrompt()} onReset={() => setState({})} />
      </div>
    </div>
  );
}
