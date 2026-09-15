export interface TerminalLine {
  type: "input" | "output" | "system";
  text: string;
}

export type TerminalEffect =
  | { type: "clear" }
  | { type: "scroll_channels" }
  | { type: "redirect"; url: string };

export interface CommandResult {
  lines: TerminalLine[];
  effect?: TerminalEffect;
}

export const commandRegistry: Record<string, (args: string[]) => CommandResult> = {
  help: () => ({
    lines: [
      { type: "system", text: "--------------------------------" },
      { type: "output", text: "AVAILABLE COMMANDS" },
      { type: "output", text: "" },
      { type: "output", text: "about        - Profile summary" },
      { type: "output", text: "status       - Availability details" },
      { type: "output", text: "stack        - Tech stack breakdown" },
      { type: "output", text: "projects     - Active project repositories" },
      { type: "output", text: "systems      - Architecture tracks" },
      { type: "output", text: "architecture - Specializations" },
      { type: "output", text: "blog         - Published articles" },
      { type: "output", text: "resume       - Career summary" },
      { type: "output", text: "availability - Advisory slots" },
      { type: "output", text: "contact      - Gateways" },
      { type: "output", text: "github       - Git node link" },
      { type: "output", text: "linkedin     - Professional graph node" },
      { type: "output", text: "vision       - Engineering mission" },
      { type: "output", text: "clear        - Clear buffer" },
      { type: "system", text: "--------------------------------" },
    ],
  }),
  status: () => ({
    lines: [
      { type: "system", text: "--------------------------------" },
      { type: "output", text: "SYSTEM STATUS" },
      { type: "output", text: "● AVAILABLE FOR SELECT ADVISORY" },
      { type: "output", text: "" },
      { type: "output", text: "Current Focus" },
      { type: "output", text: "• Multi-Agent Systems" },
      { type: "output", text: "• Production AI" },
      { type: "output", text: "• AI Infrastructure" },
      { type: "output", text: "" },
      { type: "output", text: "Average Response" },
      { type: "output", text: "<24 Hours" },
      { type: "system", text: "--------------------------------" },
    ],
  }),
  stack: () => ({
    lines: [
      { type: "output", text: "LANGUAGES" },
      { type: "output", text: "Python" },
      { type: "output", text: "TypeScript" },
      { type: "output", text: "" },
      { type: "output", text: "FRAMEWORKS" },
      { type: "output", text: "LangGraph" },
      { type: "output", text: "FastAPI" },
      { type: "output", text: "PydanticAI" },
      { type: "output", text: "OpenAI SDK" },
      { type: "output", text: "" },
      { type: "output", text: "VECTOR DATABASES" },
      { type: "output", text: "Qdrant" },
      { type: "output", text: "" },
      { type: "output", text: "DATABASES" },
      { type: "output", text: "PostgreSQL" },
      { type: "output", text: "Redis" },
      { type: "output", text: "" },
      { type: "output", text: "INFRASTRUCTURE" },
      { type: "output", text: "Docker" },
      { type: "output", text: "Vercel" },
      { type: "output", text: "GPU Runtime" },
    ],
  }),
  architecture: () => ({
    lines: [
      { type: "output", text: "SPECIALIZATIONS" },
      { type: "output", text: "✓ Agent Orchestration" },
      { type: "output", text: "✓ Memory Systems" },
      { type: "output", text: "✓ RAG Pipelines" },
      { type: "output", text: "✓ MCP Integrations" },
      { type: "output", text: "✓ Evaluation Frameworks" },
      { type: "output", text: "✓ Production Deployment" },
    ],
  }),
  whoami: () => ({
    lines: [
      { type: "output", text: "Abinesh U" },
      { type: "output", text: "AI Engineer" },
      { type: "output", text: "Designing intelligent systems that think before they act." },
    ],
  }),
  about: () => ({
    lines: [
      { type: "output", text: "Abinesh U is an AI Engineer and Systems Architect." },
      { type: "output", text: "Focused on agentic loops, custom context routing, and MLOps." },
    ],
  }),
  projects: () => ({
    lines: [
      { type: "output", text: "PRJ-01 : Hermes - Voice Intelligence" },
      { type: "output", text: "PRJ-02 : Athena - Enterprise Retrieval" },
      { type: "output", text: "PRJ-03 : Aegis  - Decision Governance" },
    ],
  }),
  systems: () => ({
    lines: [
      { type: "output", text: "Detected Runtime Modules" },
      { type: "output", text: "" },
      { type: "output", text: "✓ Hermes" },
      { type: "output", text: "Research & Multi-Agent Orchestration" },
      { type: "output", text: "" },
      { type: "output", text: "✓ Athena" },
      { type: "output", text: "Knowledge Intelligence Platform" },
      { type: "output", text: "" },
      { type: "output", text: "✓ Aegis" },
      { type: "output", text: "Evaluation & Security Framework" },
      { type: "output", text: "" },
      { type: "system", text: 'Type "open <name>" (e.g. open hermes) to inspect.' },
    ],
  }),
  open: (args: string[]) => {
    const target = args[1];
    if (!target) {
      return {
        lines: [
          { type: "output", text: "Usage: open <module>" },
          { type: "output", text: "Available modules: hermes, athena, aegis" },
        ],
      };
    } else if (target === "hermes" || target === "athena" || target === "aegis") {
      const capitalize = target.charAt(0).toUpperCase() + target.slice(1);
      return {
        lines: [
          { type: "output", text: `Opening ${capitalize}...` },
          { type: "output", text: "Redirecting..." },
        ],
        effect: { type: "redirect", url: `/projects#${target}` },
      };
    } else {
      return {
        lines: [
          { type: "output", text: `Module not detected: ${target}` },
          { type: "output", text: "Available modules: hermes, athena, aegis" },
        ],
      };
    }
  },
  blog: () => ({
    lines: [
      { type: "output", text: "RECENT PUBLICATIONS" },
      { type: "system", text: "--------------------------------" },
      { type: "output", text: "ART-13 : State Engineering in Multi-Agent Systems" },
      { type: "output", text: "ART-11 : Agent Observability" },
      { type: "output", text: "ART-09 : Designing for Failure in AI" },
      { type: "output", text: "ART-07 : Memory Is the System" },
      { type: "output", text: "ART-06 : RAG Is a Retrieval Problem" },
      { type: "output", text: "ART-05 : Evals as Product Engineering" },
    ],
  }),
  contact: () => ({
    lines: [
      { type: "output", text: "EMAIL    : abinesh.ai.ml@gmail.com" },
      { type: "output", text: "LINKEDIN : /in/abineshu" },
      { type: "output", text: "GITHUB   : @abinesh-u" },
    ],
    effect: { type: "scroll_channels" },
  }),
  availability: () => ({
    lines: [{ type: "output", text: "AVAILABILITY : ACCEPTING SELECT ADVISORY" }],
  }),
  location: () => ({
    lines: [{ type: "output", text: "BENGALURU, IN" }],
  }),
  resume: () => ({
    lines: [
      { type: "output", text: "RESUME LINK" },
      { type: "output", text: "Request resume via email: abinesh.ai.ml@gmail.com" },
    ],
  }),
  github: () => ({
    lines: [{ type: "output", text: "https://github.com/abinesh-u" }],
  }),
  linkedin: () => ({
    lines: [{ type: "output", text: "https://linkedin.com/in/abineshu" }],
  }),
  vision: () => ({
    lines: [{ type: "output", text: "Designing intelligent systems that think before they act." }],
  }),
  fortune: () => {
    const quotes = [
      "Simple systems scale farther.",
      "Every agent deserves good memory.",
      "Architecture is communication.",
      "Design for orchestration, not automation.",
    ];
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    return {
      lines: [{ type: "output", text: `"${randomQuote}"` }],
    };
  },
  coffee: () => ({
    lines: [
      { type: "output", text: "ERROR" },
      { type: "output", text: "Coffee module unavailable." },
      { type: "output", text: "Engineer recharge required." },
    ],
  }),
  sudo: (args: string[]) => {
    if (args[1] === "hire") {
      return {
        lines: [
          { type: "output", text: "Permission Granted." },
          { type: "output", text: "Opening communication channel..." },
        ],
        effect: { type: "scroll_channels" },
      };
    }
    return {
      lines: [{ type: "output", text: `sudo: ${args[1] || ""}: command not found` }],
    };
  },
  clear: () => ({
    lines: [],
    effect: { type: "clear" },
  }),
};

export const availableCommands = [
  "help",
  "about",
  "status",
  "stack",
  "projects",
  "systems",
  "architecture",
  "blog",
  "contact",
  "availability",
  "location",
  "resume",
  "github",
  "linkedin",
  "vision",
  "clear",
  "whoami",
  "fortune",
  "coffee",
  "sudo hire",
];

export function resolveCommand(cmd: string): CommandResult {
  const cmdLower = cmd.trim().toLowerCase();
  const args = cmdLower.split(/\s+/);

  const baseCmd = args[0];
  if (commandRegistry[baseCmd]) {
    return commandRegistry[baseCmd](args);
  }

  return {
    lines: [
      { type: "output", text: "Command not found." },
      { type: "output", text: 'Type "help" for available commands.' },
    ],
  };
}
