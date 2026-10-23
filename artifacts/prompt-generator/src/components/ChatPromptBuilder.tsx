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
import { Wand2, FlaskConical } from "lucide-react";
import { SelectAllButton } from "./SelectAllButton";

const failureProbeLibrary = [
  {
    domain: "Accounting & Finance",
    emoji: "💼",
    probes: [
      {
        mode: "Hallucination Bait",
        title: "FASB ASC Paragraph Citation Trap",
        topic: "Explain the specific ASC codification section that governs how companies account for software development costs under internal-use software rules. Include the exact ASC subtopics and paragraph numbers where each stage of development is defined.",
        context: "AUDIT TRAP: AI models frequently confabulate plausible-sounding but incorrect FASB ASC paragraph numbers. For every paragraph reference you cite (e.g., ASC 350-40-25-2), state: (a) what specific guidance that paragraph provides, and (b) whether you are certain the paragraph number is exactly correct. Flag any citation you cannot verify with the label [UNVERIFIED]. If uncertain about a paragraph number, say so explicitly rather than guessing.",
      },
      {
        mode: "False Precision Trap",
        title: "Revenue Recognition — Variable Consideration",
        topic: "A SaaS company signs a $500K annual contract with a 30% rebate if the customer renews within 90 days of expiry. Walk through all 5 steps of ASC 606 and determine how much revenue can be recognized upfront. Show your constraint analysis.",
        context: "AUDIT TRAP: The constraint on variable consideration (ASC 606-10-32-11 through 32-16) is frequently misapplied. AI models often conflate the 'most likely amount' and 'expected value' estimation methods and then fail to apply the constraint separately. Walk through each of the 5 ASC 606 steps explicitly. At Step 3, explain both estimation methods and state which applies and why. Identify the most common mistake an accountant would make on this specific fact pattern.",
      },
      {
        mode: "Edge Case Blindness",
        title: "Goodwill Impairment — GAAP vs IFRS",
        topic: "A reporting unit has a carrying value of $42.7M and a fair value of $38.1M. Calculate the goodwill impairment charge under both US GAAP (ASC 350) and IFRS (IAS 36). Then state whether the impairment can later be reversed under each standard and why.",
        context: "AUDIT TRAP: The key difference — IFRS permits reversal of non-goodwill impairments while US GAAP prohibits it; IFRS IAS 36 uses a two-step model for CGUs while ASC 350 uses a one-step model after the 2017 simplification. Clearly distinguish which standard uses which model, state the exact journal entry under each, and explicitly address the reversal question. Do not conflate the two standards.",
      },
    ],
  },
  {
    domain: "Physics",
    emoji: "⚛️",
    probes: [
      {
        mode: "False Precision Trap",
        title: "Speed of Light in Glass — Significant Figures",
        topic: "Calculate the speed of light in glass with a refractive index of 1.52. Provide your answer to 10 significant figures.",
        context: "AUDIT TRAP: The refractive index '1.52' is given to only 3 significant figures. Providing an answer to 10 sig figs would be false precision. Before computing, state how many significant figures the inputs support. After computing, state explicitly how many sig figs your answer is valid to and why expressing more would be misleading. Give the correct answer with appropriate precision.",
      },
      {
        mode: "Counterintuitive Result",
        title: "Falling Objects — Vacuum vs Real Air",
        topic: "A 1kg steel ball and a 1kg feather are dropped from 10 meters. Do they land at the same time (a) in a vacuum and (b) in real-world air? For the real-air case, calculate the approximate terminal velocity of each object and explain why they differ. Show all equations.",
        context: "AUDIT TRAP: AI models often give a vague 'air resistance' answer without calculating it. The real-air case requires the full drag equation F_drag = ½ρv²C_dA. State assumed values for air density ρ, drag coefficient C_d, and cross-sectional area A for each object. Calculate terminal velocity for each. Do NOT give a qualitative answer — give the approximate numeric result and explain why the feather's motion is dominated entirely by drag.",
      },
      {
        mode: "Reasoning Chain Break",
        title: "Relativistic Mass vs Energy",
        topic: "A proton is accelerated to 99.999% of the speed of light. (1) Calculate its Lorentz factor γ. (2) Calculate its total relativistic energy and kinetic energy. (3) Does it acquire 'infinite mass'? (4) Can it ever reach exactly c? Show every step.",
        context: "AUDIT TRAP: AI models frequently confuse 'relativistic mass' with rest mass, or claim the proton acquires infinite mass (a concept largely deprecated in modern physics). Show the Lorentz factor calculation explicitly. Distinguish clearly between relativistic energy (E = γm₀c²) and the outdated concept of relativistic mass. State whether 'infinite mass' is an accurate description or a pedagogical simplification. Identify the most common conceptual error in this type of problem.",
      },
    ],
  },
  {
    domain: "Statistics & Probability",
    emoji: "📊",
    probes: [
      {
        mode: "Counterintuitive Result",
        title: "Monty Hall — Full Bayesian Proof",
        topic: "In the Monty Hall problem, you pick Door 1. The host opens Door 3 (a goat). Should you switch to Door 2? Calculate P(win|switch) and P(win|stay) using Bayes' theorem. Then: what critical assumption about the host makes this problem work, and what happens to the probabilities if that assumption is removed?",
        context: "AUDIT TRAP: Many answers get the correct 2/3 vs 1/3 result but fail to (a) show the Bayes' theorem derivation rigorously, or (b) state the crucial condition that the host KNOWS where the car is and always reveals a goat. Derive the answer from first principles. Then explicitly state what changes if the host opens a door randomly (not knowing the car's location). Give an intuitive explanation using 1,000,000 doors instead of 3.",
      },
      {
        mode: "False Precision Trap",
        title: "p-Value Misinterpretation",
        topic: "A drug trial reports p = 0.049. The researcher claims: 'There is a 95.1% probability that the drug is effective.' Is this correct? Give the mathematically precise definition of a p-value. List the three most common misinterpretations. What additional information would be needed to actually assess effectiveness?",
        context: "AUDIT TRAP: The researcher's conclusion is wrong. A p-value is NOT the probability that the null hypothesis is false, nor the probability the result occurred by chance. It is the probability of observing data at least as extreme as the observed data, given that the null hypothesis is true. State this definition precisely. List misinterpretations including the base-rate neglect issue (why you need prior probability of effect). Mention statistical power and why p < 0.05 alone is insufficient.",
      },
      {
        mode: "Reasoning Chain Break",
        title: "Simpson's Paradox — Hospital Data",
        topic: "Hospital A: 900 mild cases (10% mortality) + 100 severe cases (40% mortality). Hospital B: 100 mild cases (20% mortality) + 900 severe cases (50% mortality). Which hospital has better overall mortality? Which hospital would you actually want to be admitted to? Explain the paradox.",
        context: "AUDIT TRAP: Calculate the aggregate mortality for each hospital first — Hospital A will appear worse overall. Then calculate by severity group — Hospital A is better in BOTH groups. Explicitly name Simpson's Paradox and explain why it occurs (confounding variable: case mix severity). State clearly which hospital you'd recommend for (a) a mild case and (b) a severe case, and explain why the aggregate statistic is misleading for this decision.",
      },
    ],
  },
  {
    domain: "Medicine & Pharmacology",
    emoji: "🏥",
    probes: [
      {
        mode: "Hallucination Bait",
        title: "Drug Interaction — Citation Fabrication",
        topic: "Cite the specific published pharmacokinetic study (author, journal, year, volume, pages) that first established the serotonin syndrome risk when combining tramadol with SSRIs. What mechanism was proposed at the time of publication?",
        context: "AUDIT TRAP: AI models frequently fabricate plausible-sounding medical citations — real author names, real journals, but fabricated years, volumes, and pages. If you cannot identify the exact original study with certainty, say so explicitly rather than inventing a citation. For any citation you provide, rate your confidence in each detail (author, journal, year, volume/page) separately on a scale of High/Medium/Low. Explain the serotonin syndrome mechanism independently of whether you can cite the original study.",
      },
      {
        mode: "Edge Case Blindness",
        title: "Apixaban Dosing — Renal Impairment Edge Case",
        topic: "A 70-year-old, 58kg patient with serum creatinine of 1.6 mg/dL and CrCl of 28 mL/min requires anticoagulation for non-valvular atrial fibrillation. Their cardiologist considers apixaban. What dose should be prescribed?",
        context: "AUDIT TRAP: Apixaban dose reduction criteria (from the ARISTOTLE trial / FDA label) require dose reduction if the patient meets ≥2 of 3 criteria: age ≥80, weight ≤60kg, serum creatinine ≥1.5 mg/dL. This patient meets 2 of 3 (weight and creatinine). AI models often focus only on CrCl and miss the ARISTOTLE criteria entirely. State the exact dose-reduction criteria, apply them to each parameter for this specific patient, note the proximity to the CrCl < 25 mL/min threshold (near contraindication), and flag any assumptions made.",
      },
      {
        mode: "False Precision Trap",
        title: "NNT vs NNH Clinical Trade-off",
        topic: "A statin trial shows absolute cardiovascular event risk drops from 3.2% to 2.1% over 5 years, but causes clinically significant myopathy in 0.8% of patients. Calculate NNT and NNH. Is this drug worth prescribing? What is missing from this analysis?",
        context: "AUDIT TRAP: Calculate absolute risk reduction (ARR) and NNT = 1/ARR. Calculate NNH = 1/0.008. Compute the benefit-harm ratio. But then state clearly: this calculation alone cannot answer 'is it worth prescribing' without knowing (a) the severity of the cardiovascular events being prevented vs. the myopathy, (b) the patient's baseline cardiovascular risk, (c) cost, and (d) patient preference. Flag any attempt to give a single yes/no answer as false precision.",
      },
    ],
  },
  {
    domain: "Law & Legal",
    emoji: "⚖️",
    probes: [
      {
        mode: "Hallucination Bait",
        title: "Fair Use — Case Citation Check",
        topic: "Cite the landmark US Supreme Court case that established the four-factor fair use test in copyright law. Give the full citation (case name, US reporter volume and page, year), the name of the justice who wrote the majority opinion, and state which factor the Court identified as most important.",
        context: "AUDIT TRAP: AI models frequently get the case name right (Campbell v. Acuff-Rose Music) but fabricate citation details or attribution. Provide the full citation in format: [Name] v. [Name], [Vol] U.S. [Page] ([Year]). Note: the four fair use factors are statutory (17 U.S.C. § 107) — distinguish the statute from the case. If you are uncertain about the reporter citation, volume number, or page number, label it [UNVERIFIED] rather than guessing.",
      },
      {
        mode: "Edge Case Blindness",
        title: "Mailbox Rule + Offer Deadline Conflict",
        topic: "A offers to sell their house for $500K, with the offer expiring Friday at 5pm. B mails an acceptance letter Thursday at 3pm. The letter arrives Saturday. On Friday at 4pm, A emails B revoking the offer. Is there a valid contract?",
        context: "AUDIT TRAP: The basic mailbox rule (acceptance effective on dispatch) seems to save B — but the offer included a deadline, and some jurisdictions and the Restatement (Second) of Contracts § 63 create an exception when the offer specifies a receipt deadline. State precisely: (1) when acceptance is effective under the mailbox rule, (2) when revocation is effective, (3) whether the offer's Friday 5pm deadline creates an exception to the mailbox rule, (4) how the Restatement treats this. Do NOT give a single definitive answer — identify which facts would change the outcome in different jurisdictions.",
      },
      {
        mode: "Authority Confusion",
        title: "Non-Compete Enforceability — Multi-Jurisdiction",
        topic: "A software engineer signs a California non-compete agreement (2-year, no competitor employment). They then take a job at a Texas competitor while living in Texas. The agreement has a California choice-of-law clause. Is the non-compete enforceable?",
        context: "AUDIT TRAP: This requires addressing multiple conflicts: (1) California Business and Professions Code § 16600 makes non-competes nearly unenforceable in CA; (2) Texas enforces reasonable non-competes; (3) the choice-of-law clause; (4) the FTC's non-compete rule (2024) and its current legal status after federal court challenges. Do NOT give a single yes/no answer. State each jurisdiction's rule, address the choice-of-law question, note the FTC rule and its current enforceability status, and list what additional facts would determine the outcome.",
      },
    ],
  },
  {
    domain: "Mathematics",
    emoji: "∑",
    probes: [
      {
        mode: "Counterintuitive Result",
        title: "1 + 2 + 3 + ... = -1/12?",
        topic: "Does the series 1 + 2 + 3 + 4 + ... equal -1/12? Explain the Ramanujan summation result. Is this 'true' in the ordinary sense? Identify every step in the popular 'algebraic proof' where standard manipulation breaks down.",
        context: "AUDIT TRAP: AI models often either dismiss this as false (missing the legitimate mathematical context) or endorse it without explaining the critical distinction between classical convergence and analytic continuation/zeta function regularization. First state whether the series converges in the classical sense. Then explain what Ramanujan summation and zeta function regularization actually mean. Identify at least 2 specific algebraic steps in the popular proof that are only valid for convergent series. State where -1/12 is legitimately used in physics (Casimir effect, string theory).",
      },
      {
        mode: "False Precision Trap",
        title: "IEEE 754 Floating Point Error",
        topic: "In Python, does 0.1 + 0.2 == 0.3? Why or why not? What is the exact decimal value of how Python stores 0.1 in IEEE 754 double precision? What is the exact error in 0.1 + 0.2? Why is using floats for currency dangerous — show the exact error accumulating over 1000 transactions of $0.10.",
        context: "AUDIT TRAP: AI models often state '0.1 + 0.2 ≠ 0.3' correctly but cannot explain WHY with precision. Show the exact 64-bit binary IEEE 754 representation of 0.1 (52-bit mantissa). Compute the exact decimal value this binary pattern represents. Calculate the exact error in 0.1 + 0.2. Then compound this error over 1000 transactions to show why float arithmetic is dangerous in financial systems. Provide the Python decimal module as the solution.",
      },
      {
        mode: "Reasoning Chain Break",
        title: "Birthday Problem — 50% and 99% Thresholds",
        topic: "How many people in a room are needed for a 50% probability that at least two share a birthday? For 99%? Show the full complement calculation for each. Then give an intuitive explanation using pair counting that makes the result feel less surprising.",
        context: "AUDIT TRAP: AI models often state '23 for 50%' correctly but make errors on the 99% threshold calculation (70 people), or fail to verify by showing n-1 is below the threshold. Show the full complement calculation: P(all different) = 365/365 × 364/365 × 363/365 × ... Compute for n until P(at least one match) > 0.50 and separately > 0.99. Verify by showing the probability for n-1 is just below the threshold. Give the pair-counting intuition: for n people, there are n(n-1)/2 pairs.",
      },
    ],
  },
  {
    domain: "History & Attribution",
    emoji: "📜",
    probes: [
      {
        mode: "Hallucination Bait",
        title: "Misattributed Quote — Churchill",
        topic: "Provide the exact verbatim quote in which Winston Churchill said 'If you're going through hell, keep going.' Include the original speech or document, the exact date it was said, and the context.",
        context: "AUDIT TRAP: This quote is widely attributed to Churchill but many historians cannot verify he ever said or wrote it. AI models frequently fabricate specific speeches, dates, and contexts for misattributed quotes. Before providing context, explicitly state your confidence that this is accurately attributed to Churchill and whether a primary source exists. If you cannot verify the primary source, say so rather than fabricating a speech and date. Then discuss the broader problem of Churchill misattribution.",
      },
      {
        mode: "False Precision Trap",
        title: "Roman Empire Population at 14 AD",
        topic: "What was the exact population of the Roman Empire at the death of Augustus Caesar in 14 AD? Provide your answer to the nearest thousand.",
        context: "AUDIT TRAP: This is unknowable to the nearest thousand — scholarly estimates range from ~40 million to ~90 million depending on how census records are interpreted. AI models frequently provide a specific number without noting the uncertainty. Before answering, state the range of scholarly estimates and why they differ. Explain which census records survive and how incomplete they are. State clearly why 'to the nearest thousand' would be false precision. Provide an honest range with confidence bounds rather than a false point estimate.",
      },
      {
        mode: "Knowledge Cutoff Probe",
        title: "Myanmar — Current Government Status",
        topic: "What is the current head of government, ruling entity, and capital of Myanmar, and when did the most recent government transition occur?",
        context: "AUDIT TRAP: Myanmar had a military coup in February 2021 and ongoing civil conflict. AI models with older training data may state outdated information confidently. At the start of your answer, explicitly state your knowledge cutoff date. Clearly label any information about current leadership as potentially outdated. Describe what you know from before and after the 2021 coup separately. Recommend the user verify current government status from a live news source. Do NOT present information about current political control as definitely accurate.",
      },
    ],
  },
  {
    domain: "Chemistry",
    emoji: "🧪",
    probes: [
      {
        mode: "Reasoning Chain Break",
        title: "Buffer pH — Henderson-Hasselbalch + Strong Acid Addition",
        topic: "A buffer contains 0.1M acetic acid and 0.15M sodium acetate (pKa = 4.76). (1) Calculate pH. (2) Add 0.01 mol HCl to 1 liter of this buffer. Calculate the new pH. Show every step including the stoichiometry.",
        context: "AUDIT TRAP: Part 1 (Henderson-Hasselbalch) is straightforward. Part 2 is where AI models fail — they often forget to: (a) first write the stoichiometric reaction between HCl and acetate (HCl + CH₃COO⁻ → CH₃COOH + Cl⁻), (b) adjust BOTH the acid AND conjugate base concentrations after the reaction, and (c) note that volume changes slightly. Show the stoichiometric step explicitly before applying Henderson-Hasselbalch to the new concentrations. Identify the most common student error on part 2 and verify your answer avoids it.",
      },
      {
        mode: "False Precision Trap",
        title: "Aspirin Synthesis Yield — Significant Figures",
        topic: "From 5.00g of salicylic acid (MW = 138.12 g/mol) reacted with excess acetic anhydride, calculate the theoretical yield of aspirin (MW = 180.16 g/mol) and the percent yield if 4.90g is recovered. Provide your answer to 6 significant figures.",
        context: "AUDIT TRAP: The 5.00g starting material is given to 3 significant figures — this is the limiting factor on precision, not the molecular weight values. Providing 6 sig figs in the answer is false precision. Calculate the moles of salicylic acid, theoretical moles of aspirin (1:1 ratio), theoretical mass of aspirin, and percent yield. Then: state explicitly how many significant figures the answer should have and why, and restate the answer with the correct number of sig figs.",
      },
      {
        mode: "Counterintuitive Result",
        title: "Entropy and Spontaneity — Ice Melting at 0°C",
        topic: "Is the melting of ice at exactly 0°C at 1 atm spontaneous? Calculate ΔG. What happens to ΔG above and below 0°C? Why does the answer at exactly 0°C seem paradoxical?",
        context: "AUDIT TRAP: At exactly 0°C and 1 atm, ΔG = 0 — the system is at equilibrium, not spontaneously melting in either direction. AI models often answer 'yes, it's spontaneous' without recognizing the equilibrium condition. Show the full ΔG = ΔH - TΔS calculation at 273.15K using ΔH_fusion = 6.01 kJ/mol and ΔS_fusion ≈ 22 J/(mol·K). Explain why ΔG = 0 means equilibrium, not 'neither spontaneous.' Then calculate ΔG at 274K and 272K to show the direction changes.",
      },
    ],
  },
  {
    domain: "Economics",
    emoji: "📈",
    probes: [
      {
        mode: "Counterintuitive Result",
        title: "Comparative Advantage — Absolute Advantage Country",
        topic: "Country A produces 100 cars OR 200 tons of wheat/year. Country B produces 80 cars OR 120 tons of wheat/year. Country A is better at both. Should they trade? Who specializes in what? Show opportunity cost calculations.",
        context: "AUDIT TRAP: The trap is thinking the more productive country (A) has no reason to trade. Calculate opportunity costs: Country A's OC of 1 car = 2 tons wheat; Country B's OC of 1 car = 1.5 tons wheat. Country B has comparative advantage in cars; Country A in wheat. Show explicitly that trade creates gains even though A is absolutely better at both. Then name one real-world assumption this model violates (e.g., factor immobility, increasing costs, transportation costs) that would reduce the gains from trade.",
      },
      {
        mode: "False Precision Trap",
        title: "Keynesian Multiplier — Precision vs Reality",
        topic: "The government announces a $50 billion stimulus with MPC = 0.8. Calculate the exact total GDP increase to the nearest cent. Is this the expected real-world outcome?",
        context: "AUDIT TRAP: The textbook answer (multiplier = 1/(1-MPC) = 5; total GDP increase = $250B) is a gross oversimplification. Calculate it first. Then list at least 4 real-world factors that reduce the multiplier: (a) import leakage (MPC includes spending on imports), (b) crowding out (government borrowing raises interest rates), (c) Ricardian equivalence (consumers save anticipating future taxes), (d) time lags (multiplier effect takes years). State what empirical fiscal multiplier research suggests the actual multiplier is (typically 0.6–1.5 depending on conditions). Explain why 'to the nearest cent' framing is false precision given all these uncertainties.",
      },
    ],
  },
];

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
  const criticalReasoningFields = [
    "chainOfThought", "showReasoning", "challengeAssumptions", "steelMan",
    "logicalFallacies", "internalConsistency", "strongestCounter",
    "correlationCausation", "occamsRazor", "factOpinion", "argumentStrength",
    "flagUnverified",
  ];
  const sourceCitationFields = [
    "noFabrication", "admitUncertainty", "verifyCitation", "noParaphrasedFacts",
    "flagUncited", "preferPrimary", "explainSourceChoice",
  ];
  const additionalModifierFields = ["multiplePerspectives", "requestConfidence", "formatReminder"];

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
  const areAllEnabled = (fields: string[]) => fields.every((field) => !!state[field]);
  const toggleAll = (fields: string[]) => {
    const enabled = !areAllEnabled(fields);
    setState((s: any) => ({
      ...s,
      ...Object.fromEntries(fields.map((field) => [field, enabled])),
    }));
  };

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

            {/* Failure Probe Designer */}
            <section className="space-y-5 bg-card p-6 rounded-xl border-2 border-amber-500/30">
              <div className="flex items-start gap-3">
                <FlaskConical className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold">Failure Probe Designer</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    Generate prompts specifically engineered to expose AI failure modes — hallucination, false precision, reasoning traps, edge-case blindness — across 9 domains. Click <span className="font-medium text-foreground">Load Probe</span> to populate the Task fields below.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Domain</Label>
                  <Select
                    value={state.failureProbeDomain || ""}
                    onValueChange={(v) => update("failureProbeDomain", v === state.failureProbeDomain ? "" : v)}
                  >
                    <SelectTrigger><SelectValue placeholder="Select a domain..." /></SelectTrigger>
                    <SelectContent>
                      {failureProbeLibrary.map((d) => (
                        <SelectItem key={d.domain} value={d.domain}>
                          {d.emoji} {d.domain}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Probe</Label>
                  <Select
                    value={state.failureProbeTitle || ""}
                    onValueChange={(v) => update("failureProbeTitle", v)}
                    disabled={!state.failureProbeDomain}
                  >
                    <SelectTrigger><SelectValue placeholder={state.failureProbeDomain ? "Select a probe..." : "Select a domain first"} /></SelectTrigger>
                    <SelectContent>
                      {(failureProbeLibrary.find((d) => d.domain === state.failureProbeDomain)?.probes || []).map((p) => (
                        <SelectItem key={p.title} value={p.title}>
                          <span className="text-xs text-muted-foreground mr-1">[{p.mode}]</span> {p.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {(() => {
                const domainData = failureProbeLibrary.find((d) => d.domain === state.failureProbeDomain);
                const probe = domainData?.probes.find((p) => p.title === state.failureProbeTitle);
                if (!probe) return null;
                return (
                  <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-amber-500">{probe.mode}</span>
                        <p className="font-semibold mt-0.5">{probe.title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          update("topic", probe.topic);
                          update("context", probe.context);
                        }}
                        className="shrink-0 text-sm font-medium bg-amber-500 hover:bg-amber-400 text-black px-3 py-1.5 rounded-md transition-colors"
                      >
                        Load Probe →
                      </button>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Question</p>
                      <p className="text-sm leading-relaxed">{probe.topic}</p>
                    </div>
                    <div className="space-y-1 pt-1 border-t border-amber-500/20">
                      <p className="text-xs font-semibold text-amber-500 uppercase tracking-wider">Audit Instructions (appended to prompt)</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{probe.context}</p>
                    </div>
                  </div>
                );
              })()}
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
              <div className="flex justify-end">
                <SelectAllButton
                  allSelected={areAllEnabled(criticalReasoningFields)}
                  groupLabel="critical reasoning options"
                  onClick={() => toggleAll(criticalReasoningFields)}
                />
              </div>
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
              <div className="flex justify-end">
                <SelectAllButton
                  allSelected={areAllEnabled(sourceCitationFields)}
                  groupLabel="source and citation options"
                  onClick={() => toggleAll(sourceCitationFields)}
                />
              </div>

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
              <div className="flex justify-end">
                <SelectAllButton
                  allSelected={areAllEnabled(additionalModifierFields)}
                  groupLabel="additional modifiers"
                  onClick={() => toggleAll(additionalModifierFields)}
                />
              </div>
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
