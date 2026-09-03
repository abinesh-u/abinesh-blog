import { useState, useEffect, useRef } from "react";
import { siteMetadata } from "@/lib/metadata";

interface TerminalLine {
  type: "input" | "output" | "system";
  text: string;
}

const commands = [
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
  "sudo hire"
];

export function TerminalConsoleWidget() {
  const [history, setHistory] = useState<TerminalLine[]>(() => [
    { type: "system", text: "Initializing Runtime v2.0.6..." },
    { type: "system", text: "Loading Agent Registry..." },
    { type: "system", text: "████████████████████ 100%" },
    { type: "system", text: "Connecting Memory Layer..." },
    { type: "system", text: "Loading Knowledge Graph..." },
    { type: "system", text: "Registering MCP Tools..." },
    { type: "system", text: "Initializing Communication Gateway..." },
    { type: "system", text: "System Ready." },
    { type: "system", text: 'Type "help" to begin.' }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);
  const [bootComplete, setBootComplete] = useState(false);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyPointer, setHistoryPointer] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Client-side boot flow & periodic background logs
  useEffect(() => {
    const isBooted = typeof window !== "undefined" && window.sessionStorage.getItem("agent-runtime-booted") === "true";
    if (isBooted) {
      setHistory([
        { type: "system", text: "Abinesh U AI Agent [Version 2.0.6]" },
        { type: "system", text: "System Ready. Type 'help' to begin." }
      ]);
      setBootComplete(true);
      return;
    }

    setHistory([]); // clear SSR items for staggered client side animation
    const sequence = [
      { text: "Initializing Runtime v2.0.6...", delay: 100 },
      { text: "Loading Agent Registry...", delay: 350 },
      { text: "████████████████████ 100%", delay: 700 },
      { text: "Connecting Memory Layer...", delay: 950 },
      { text: "Loading Knowledge Graph...", delay: 1150 },
      { text: "Registering MCP Tools...", delay: 1350 },
      { text: "Initializing Communication Gateway...", delay: 1550 },
      { text: "System Ready.", delay: 1750 },
      { text: 'Type "help" to begin.', delay: 1950 }
    ];

    sequence.forEach((step) => {
      setTimeout(() => {
        setHistory((prev) => [...prev, { type: "system", text: step.text }]);
      }, step.delay);
    });

    setTimeout(() => {
      setBootComplete(true);
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem("agent-runtime-booted", "true");
      }
    }, 2150);
  }, []);

  // Scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history, loading]);

  // Periodic background system logs
  useEffect(() => {
    if (!bootComplete) return;

    const logMessages = [
      "Memory synchronization complete.",
      "Agent registry healthy.",
      "Knowledge graph updated.",
      "MCP Tool Servers connection stable.",
      "Context compression pipeline executed.",
      "Decision engine metrics calibrated."
    ];

    const interval = setInterval(() => {
      const timeString = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      const randomMsg = logMessages[Math.floor(Math.random() * logMessages.length)];
      setHistory((prev) => [
        ...prev,
        { type: "system", text: `[${timeString}] ${randomMsg}` }
      ]);
    }, 30000); // every 30s

    return () => clearInterval(interval);
  }, [bootComplete]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    // Track command history
    const updatedHistory = [...cmdHistory, trimmed];
    setCmdHistory(updatedHistory);
    setHistoryPointer(updatedHistory.length);

    setHistory((prev) => [...prev, { type: "input", text: `agent@abinesh.blog:~$ ${trimmed}` }]);
    setLoading(true);

    const cmdLower = trimmed.toLowerCase();
    const args = cmdLower.split(/\s+/);
    const baseCmd = args[0];

    setTimeout(() => {
      let outputLines: TerminalLine[] = [];
      switch (baseCmd) {
        case "help":
          outputLines = [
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
            { type: "system", text: "--------------------------------" }
          ];
          break;
        case "status":
          outputLines = [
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
            { type: "system", text: "--------------------------------" }
          ];
          break;
        case "stack":
          outputLines = [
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
            { type: "output", text: "GPU Runtime" }
          ];
          break;
        case "architecture":
          outputLines = [
            { type: "output", text: "SPECIALIZATIONS" },
            { type: "output", text: "✓ Agent Orchestration" },
            { type: "output", text: "✓ Memory Systems" },
            { type: "output", text: "✓ RAG Pipelines" },
            { type: "output", text: "✓ MCP Integrations" },
            { type: "output", text: "✓ Evaluation Frameworks" },
            { type: "output", text: "✓ Production Deployment" }
          ];
          break;
        case "whoami":
          outputLines = [
            { type: "output", text: "Abinesh U" },
            { type: "output", text: "AI Engineer" },
            { type: "output", text: "Designing intelligent systems that think before they act." }
          ];
          break;
        case "coffee":
          outputLines = [
            { type: "output", text: "ERROR" },
            { type: "output", text: "Coffee module unavailable." },
            { type: "output", text: "Engineer recharge required." }
          ];
          break;
        case "sudo hire":
          outputLines = [
            { type: "output", text: "Permission Granted." },
            { type: "output", text: "Opening communication channel..." }
          ];
          setTimeout(() => {
            document.getElementById("channels")?.scrollIntoView({ behavior: "smooth" });
          }, 500);
          break;
        case "clear":
          setHistory([]);
          setLoading(false);
          return;
        case "about":
          outputLines = [
            { type: "output", text: "Abinesh U is an AI Engineer and Systems Architect." },
            { type: "output", text: "Focused on agentic loops, custom context routing, and MLOps." }
          ];
          break;
        case "projects":
          outputLines = [
            { type: "output", text: "PRJ-01 : Hermes - Voice Intelligence" },
            { type: "output", text: "PRJ-02 : Athena - Enterprise Retrieval" },
            { type: "output", text: "PRJ-03 : Aegis  - Decision Governance" }
          ];
          break;
        case "systems":
          outputLines = [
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
            { type: "system", text: 'Type "open <name>" (e.g. open hermes) to inspect.' }
          ];
          break;
        case "open":
          const target = args[1];
          if (!target) {
            outputLines = [
              { type: "output", text: "Usage: open <module>" },
              { type: "output", text: "Available modules: hermes, athena, aegis" }
            ];
          } else if (target === "hermes" || target === "athena" || target === "aegis") {
            const capitalize = target.charAt(0).toUpperCase() + target.slice(1);
            outputLines = [
              { type: "output", text: `Opening ${capitalize}...` },
              { type: "output", text: "Redirecting..." }
            ];
            setTimeout(() => {
              if (typeof window !== "undefined") {
                window.location.href = `/projects#${target}`;
              }
            }, 800);
          } else {
            outputLines = [
              { type: "output", text: `Module not detected: ${target}` },
              { type: "output", text: "Available modules: hermes, athena, aegis" }
            ];
          }
          break;
        case "blog":
          outputLines = [
            { type: "output", text: "ART-08 : The Shape of Agentic Systems" },
            { type: "output", text: "ART-07 : Memory Is the System" },
            { type: "output", text: "ART-06 : RAG Is a Retrieval Problem" },
            { type: "output", text: "ART-05 : Evals as Product Engineering" }
          ];
          break;
        case "contact":
          outputLines = [
            { type: "output", text: "EMAIL    : abinesh.ai.ml@gmail.com" },
            { type: "output", text: "LINKEDIN : /in/abineshu" },
            { type: "output", text: "GITHUB   : @abinesh-u" }
          ];
          break;
        case "availability":
          outputLines = [
            { type: "output", text: "AVAILABILITY : ACCEPTING SELECT ADVISORY" }
          ];
          break;
        case "location":
          outputLines = [
            { type: "output", text: "BENGALURU, IN" }
          ];
          break;
        case "resume":
          outputLines = [
            { type: "output", text: "RESUME LINK" },
            { type: "output", text: "Request resume via email: abinesh.ai.ml@gmail.com" }
          ];
          break;
        case "github":
          outputLines = [
            { type: "output", text: "https://github.com/abinesh-u" }
          ];
          break;
        case "linkedin":
          outputLines = [
            { type: "output", text: "https://linkedin.com/in/abineshu" }
          ];
          break;
        case "vision":
          outputLines = [
            { type: "output", text: "Designing intelligent systems that think before they act." }
          ];
          break;
        case "fortune":
          const quotes = [
            "Simple systems scale farther.",
            "Every agent deserves good memory.",
            "Architecture is communication.",
            "Design for orchestration, not automation."
          ];
          const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
          outputLines = [
            { type: "output", text: `"${randomQuote}"` }
          ];
          break;
        default:
          outputLines = [
            { type: "output", text: "Command not found." },
            { type: "output", text: "Type \"help\" for available commands." }
          ];
      }

      // Write lines staggered with a 50ms interval to feel premium & dynamic
      outputLines.forEach((line, index) => {
        setTimeout(() => {
          setHistory((prev) => [...prev, line]);
          if (index === outputLines.length - 1) {
            setLoading(false);
          }
        }, (index + 1) * 50);
      });
    }, 80);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      executeCommand(inputVal);
      setInputVal("");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = inputVal.trim().toLowerCase();
      if (!val) return;
      const matches = commands.filter((c) => c.startsWith(val));
      if (matches.length === 1) {
        setInputVal(matches[0]);
      } else if (matches.length > 1) {
        setHistory((prev) => [
          ...prev,
          { type: "input", text: `agent@abinesh.blog:~$ ${inputVal}` },
          { type: "output", text: matches.join("    ") }
        ]);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length > 0 && historyPointer > 0) {
        const nextPointer = historyPointer - 1;
        setHistoryPointer(nextPointer);
        setInputVal(cmdHistory[nextPointer]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cmdHistory.length > 0 && historyPointer < cmdHistory.length - 1) {
        const nextPointer = historyPointer + 1;
        setHistoryPointer(nextPointer);
        setInputVal(cmdHistory[nextPointer]);
      } else if (historyPointer === cmdHistory.length - 1) {
        setHistoryPointer(cmdHistory.length);
        setInputVal("");
      }
    }
  };

  const handleSuggestion = (cmd: string) => {
    if (loading || !bootComplete) return;
    executeCommand(cmd);
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div
      onClick={focusInput}
      className="relative border border-hairline/80 bg-background/40 backdrop-blur-[2px] p-4 rounded overflow-hidden h-[340px] flex flex-col justify-between font-mono text-[11px] shadow-sm cursor-text"
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between pb-2 border-b border-foreground/5 shrink-0 select-none">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-foreground/15" />
          <div className="w-1.5 h-1.5 rounded-full bg-foreground/15" />
          <div className="w-1.5 h-1.5 rounded-full bg-foreground/15" />
        </div>
        <span className="text-[9px] text-foreground/45 tracking-wider">agent@abinesh.blog:~</span>
        <Terminal className="w-3 h-3 text-foreground/40" />
      </div>

      {/* Terminal Output */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto my-3 space-y-1.5 pr-2 scrollbar-thin scrollbar-thumb-foreground/10"
      >
        {history.map((line, idx) => (
          <div
            key={idx}
            className={
              line.type === "input"
                ? "text-foreground font-semibold"
                : line.type === "system"
                  ? "text-foreground/35"
                  : "text-foreground/75"
            }
          >
            {line.text}
          </div>
        ))}
        {loading && (
          <div className="text-foreground/40 animate-pulse">
            &gt; Executing pipeline...
          </div>
        )}
      </div>

      {/* Dynamic Suggestions Chips */}
      <div className="shrink-0 pt-2 border-t border-foreground/5 space-y-2">
        <div className="flex flex-wrap gap-1.5 select-none">
          {["help", "projects", "architecture", "availability", "resume"].map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleSuggestion(cmd)}
              disabled={loading || !bootComplete}
              className="px-2 py-1 border border-foreground/10 hover:border-foreground/25 bg-background/50 hover:bg-secondary/40 rounded text-[9px] text-foreground/60 hover:text-foreground transition-colors uppercase tracking-wider cursor-pointer disabled:opacity-40"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Input area */}
        <div className="flex items-center gap-2 pt-1">
          {bootComplete ? (
            <span className="text-foreground/50 font-semibold">agent@abinesh.blog:~$</span>
          ) : (
            <span className="text-foreground/30 font-semibold">$</span>
          )}
          <div className="relative flex-1 flex items-center">
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading || !bootComplete}
              placeholder={inputVal ? "" : "Type help..."}
              className="absolute inset-0 bg-transparent border-none outline-none font-mono text-[11px] w-full text-transparent caret-transparent z-10 selection:bg-foreground/20 selection:text-foreground"
              aria-label="Terminal input"
              autoFocus
            />
            <div className="flex-1 font-mono text-[11px] text-foreground select-none pointer-events-none flex items-center">
              <span>{inputVal || (loading || !bootComplete ? "" : "Type help...")}</span>
              {(!loading && bootComplete) && <span className="inline-block w-1.5 h-3.5 bg-foreground/75 ml-0.5 animate-blink" />}
            </div>
          </div>
          <button
            onClick={() => {
              executeCommand(inputVal);
              setInputVal("");
            }}
            disabled={loading || !bootComplete}
            className="p-1 text-foreground/40 hover:text-foreground transition-colors cursor-pointer disabled:opacity-40"
            title="Execute command"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}