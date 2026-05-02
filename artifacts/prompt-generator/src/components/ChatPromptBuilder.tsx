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

export function ChatPromptBuilder() {
  const [state, setState] = useState<any>({});

  const generatePrompt = () => {
    const parts = [];
    if (state.role || state.domain || state.experienceLevel) {
      parts.push(`You are a ${state.experienceLevel || "knowledgeable"} ${state.domain || "general"} ${state.role || "assistant"}.`);
    }
    if (state.chainOfThought) parts.push("Think step by step before answering.");
    if (state.showReasoning) parts.push("Show your reasoning process.");
    
    if (state.taskType || state.topic) {
      parts.push(`${state.taskType || "Discuss"}: ${state.topic || "the topic at hand"}.`);
    }
    
    if (state.context) parts.push(`${state.context}`);
    if (state.mustInclude) parts.push(`Must include: ${state.mustInclude}.`);
    if (state.mustAvoid) parts.push(`Must avoid: ${state.mustAvoid}.`);
    
    if (state.multiplePerspectives) parts.push("Provide at least 3 different perspectives.");
    if (state.requestConfidence) parts.push("State your confidence level for each claim.");
    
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-[1600px] mx-auto p-4 lg:p-8">
      <div className="lg:col-span-7 flex flex-col gap-6">
        
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
          {chatTemplates.map(t => (
            <Card 
              key={t.id} 
              className="p-4 cursor-pointer hover:border-primary shrink-0 transition-colors bg-card"
              onClick={() => setState(t.config)}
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
              <h3 className="text-lg font-semibold border-b border-border pb-2">Role & Persona</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Select value={state.role || ""} onValueChange={(v) => update("role", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {roles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Domain</Label>
                  <Select value={state.domain || ""} onValueChange={(v) => update("domain", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {domains.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Experience Level</Label>
                  <Select value={state.experienceLevel || ""} onValueChange={(v) => update("experienceLevel", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {experienceLevels.map(e => <SelectItem key={e} value={e}>{e}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>
            
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Task</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Task Type</Label>
                  <Select value={state.taskType || ""} onValueChange={(v) => update("taskType", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {taskTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Topic / Subject</Label>
                  <Input placeholder="e.g., quantum entanglement, market segmentation strategies..." value={state.topic || ""} onChange={e => update('topic', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Context / Background</Label>
                  <Textarea placeholder="Provide any relevant background info, constraints, or existing work..." value={state.context || ""} onChange={e => update('context', e.target.value)} />
                </div>
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Output Format</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Format</Label>
                  <Select value={state.format || ""} onValueChange={(v) => update("format", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {formats.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Length</Label>
                  <Select value={state.length || ""} onValueChange={(v) => update("length", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {lengths.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Language / Style</Label>
                  <Select value={state.style || ""} onValueChange={(v) => update("style", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {styles.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Audience & Constraints</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Target Audience</Label>
                    <Select value={state.audience || ""} onValueChange={(v) => update("audience", v)}>
                      <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                      <SelectContent>
                        {audiences.map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Word / Token Limit</Label>
                    <Select value={state.wordLimit || ""} onValueChange={(v) => update("wordLimit", v)}>
                      <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                      <SelectContent>
                        {wordLimits.map(w => <SelectItem key={w} value={w}>{w}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Must Include</Label>
                  <Input placeholder="e.g., real-world examples, citations, pros and cons..." value={state.mustInclude || ""} onChange={e => update('mustInclude', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Must Avoid</Label>
                  <Input placeholder="e.g., jargon, passive voice, hedging language..." value={state.mustAvoid || ""} onChange={e => update('mustAvoid', e.target.value)} />
                </div>
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Advanced Modifiers</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Switch checked={!!state.chainOfThought} onCheckedChange={(v) => update("chainOfThought", v)} />
                    <Label>Think step by step before answering</Label>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch checked={!!state.showReasoning} onCheckedChange={(v) => update("showReasoning", v)} />
                    <Label>Show your reasoning process</Label>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch checked={!!state.multiplePerspectives} onCheckedChange={(v) => update("multiplePerspectives", v)} />
                    <Label>Provide at least 3 different perspectives</Label>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch checked={!!state.requestConfidence} onCheckedChange={(v) => update("requestConfidence", v)} />
                    <Label>State confidence level for each claim</Label>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch checked={!!state.formatReminder} onCheckedChange={(v) => update("formatReminder", v)} />
                    <Label>Remind yourself of format before responding</Label>
                  </div>
                </div>
                <div className="space-y-2 mt-4">
                  <Label>Custom Instruction</Label>
                  <Textarea placeholder="Any additional instruction or constraint..." value={state.customInstruction || ""} onChange={e => update('customInstruction', e.target.value)} />
                </div>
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