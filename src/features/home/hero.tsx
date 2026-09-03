import { Link } from "@tanstack/react-router";

export function Hero({ activeMapping }: { activeMapping: string | null }) {
  return (
    <>
      <section className="relative border-b hairline">
        <HeroArchitectureBackground activeMapping={activeMapping} />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-8 pb-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 lg:pt-6">
            <div className="flex items-center gap-4 opacity-0 animate-reveal [animation-delay:50ms]">
              <span className="mono-meta text-muted-foreground">01 / Design · Build · Scale</span>
              <span className="h-px w-20 bg-foreground" />
            </div>

            <h1 className="mt-10 display-xl">
              <span className="inline-block opacity-0 animate-reveal [animation-delay:150ms]">
                Designing
              </span>
              <br />
              <span className="inline-block opacity-0 animate-reveal [animation-delay:250ms]">
                Intelligent
              </span>
              <br />
              <span className="inline-block opacity-0 animate-reveal [animation-delay:350ms] italic font-normal">
                Systems.
              </span>
            </h1>

            <div className="mt-10 flex items-center gap-4 opacity-0 animate-reveal [animation-delay:450ms]">
              <span className="h-px w-12 bg-foreground" />
              <span className="mono-caps">Abinesh U — AI Engineer</span>
            </div>

            <p className="mt-10 body-lead opacity-0 animate-reveal [animation-delay:550ms]">
              I design and document agentic AI, multi-agent architectures and the infrastructure
              that takes them into production.
            </p>

            <div className="mt-12 flex flex-wrap gap-3 opacity-0 animate-reveal [animation-delay:650ms]">
              <Link
                to="/systems"
                className="group text-xs font-mono uppercase tracking-widest bg-foreground text-background px-5 py-3 hover:opacity-90 transition-all duration-300"
              >
                <span>Explore Systems</span>{" "}
                <span className="inline-block transition-transform duration-300 ease-expo group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
              <Link
                to="/about"
                className="group text-xs font-mono uppercase tracking-widest border border-foreground px-5 py-3 hover:bg-foreground hover:text-background transition-colors duration-300"
              >
                <span>About Abinesh</span>{" "}
                <span className="inline-block transition-transform duration-300 ease-expo group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[30rem] lg:min-h-[38rem] mt-12 lg:mt-0 flex items-center justify-center opacity-0 animate-reveal">
            {/* Portrait transparent SVG sticker (unwrapped, bleeding freely) */}
            <img
              src="/assets/home/abinesh-portrait.svg"
              alt="Portrait of Abinesh U, AI engineer"
              className="absolute bottom-[-20px] lg:bottom-[-55px] right-0 h-[115%] lg:h-[135%] w-auto max-w-none object-contain z-10 pointer-events-none transition-transform duration-700 hover:scale-[1.015]"
            />
          </div>
        </div>
      </section>

      {/* Bottom marquee strip: Architectural Blueprint Flow */}
      <section className="relative border-b hairline bg-background py-16 overflow-hidden">
        {/* Subtle grid background to match the hero */}
        <div className="absolute inset-0 dot-bg opacity-[0.06] pointer-events-none select-none" />

        <style>{`
          @keyframes blueprint-flow-horizontal {
            from { stroke-dashoffset: 0; }
            to { stroke-dashoffset: -20; }
          }
          .blueprint-connector-path {
            stroke-dasharray: 4 4;
            animation: blueprint-flow-horizontal 16s linear infinite;
          }
        `}</style>

        {/* Global SVG Definitions for this section */}
        <svg className="absolute w-0 h-0" aria-hidden="true">
          <defs>
            <marker
              id="bp-arrow-horizontal"
              viewBox="0 0 10 10"
              refX="6"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 2 L 5 5 L 0 8 z" fill="currentColor" opacity="0.45" />
            </marker>
          </defs>
        </svg>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-4 relative">
            {/* Step 1: SYSTEMS */}
            <div className="relative z-10 w-full md:max-w-[15rem] flex-1 p-4 border border-foreground/10 dark:border-foreground/5 bg-background/60 backdrop-blur-[2px] rounded hover:border-foreground/25 dark:hover:border-foreground/20 hover:bg-background/80 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-foreground/35 select-none">
                  SYS_NODE_01
                </span>
                <span className="w-1.5 h-1.5 border border-foreground/20 bg-background group-hover:bg-foreground/45 transition-colors" />
              </div>
              <div className="space-y-1">
                <span className="block font-mono text-[9px] font-bold tracking-[0.2em] text-foreground/45 uppercase select-none">
                  SYSTEMS
                </span>
                <span className="block text-sm font-medium tracking-tight text-foreground/80">
                  Growing<span className="animate-blink text-muted-foreground/80">_</span>
                </span>
              </div>
              <div className="mt-3 pt-2 border-t border-foreground/5 flex items-center justify-between text-[8px] font-mono text-foreground/35 select-none">
                <span>METRIC_01</span>
                <span className="flex items-center gap-1.5 text-foreground/50">
                  <span className="status-indicator h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>ACTIVE</span>
                </span>
              </div>
            </div>

            {/* Connector 1 */}
            <div className="hidden md:block flex-1 min-w-[2rem] h-8 relative">
              <svg className="w-full h-full text-foreground" fill="none">
                <line
                  x1="6"
                  y1="16"
                  x2="100%"
                  y2="16"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.3"
                  className="blueprint-connector-path"
                  markerEnd="url(#bp-arrow-horizontal)"
                />
                <rect x="0" y="14" width="4" height="4" fill="currentColor" fillOpacity="0.4" />
              </svg>
            </div>
            {/* Mobile Connector 1 */}
            <div className="md:hidden h-8 w-8 relative">
              <svg className="w-full h-full text-foreground" fill="none">
                <line
                  x1="16"
                  y1="6"
                  x2="16"
                  y2="100%"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.3"
                  className="blueprint-connector-path"
                  markerEnd="url(#bp-arrow-horizontal)"
                />
                <rect x="14" y="0" width="4" height="4" fill="currentColor" fillOpacity="0.4" />
              </svg>
            </div>

            {/* Step 2: KNOWLEDGE */}
            <div className="relative z-10 w-full md:max-w-[15rem] flex-1 p-4 border border-foreground/10 dark:border-foreground/5 bg-background/60 backdrop-blur-[2px] rounded hover:border-foreground/25 dark:hover:border-foreground/20 hover:bg-background/80 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-foreground/35 select-none">
                  KNL_NODE_02
                </span>
                <span className="w-1.5 h-1.5 border border-foreground/20 bg-background group-hover:bg-foreground/45 transition-colors" />
              </div>
              <div className="space-y-1">
                <span className="block font-mono text-[9px] font-bold tracking-[0.2em] text-foreground/45 uppercase select-none">
                  KNOWLEDGE
                </span>
                <span className="block text-sm font-medium tracking-tight text-foreground/80">
                  Compounding<span className="animate-blink text-muted-foreground/80">_</span>
                </span>
              </div>
              <div className="mt-3 pt-2 border-t border-foreground/5 flex items-center justify-between text-[8px] font-mono text-foreground/35 select-none">
                <span>METRIC_02</span>
                <span className="flex items-center gap-1.5 text-foreground/50">
                  <span className="status-indicator h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>INDEXED</span>
                </span>
              </div>
            </div>

            {/* Connector 2 */}
            <div className="hidden md:block flex-1 min-w-[2rem] h-8 relative">
              <svg className="w-full h-full text-foreground" fill="none">
                <line
                  x1="6"
                  y1="16"
                  x2="100%"
                  y2="16"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.3"
                  className="blueprint-connector-path"
                  markerEnd="url(#bp-arrow-horizontal)"
                />
                <rect x="0" y="14" width="4" height="4" fill="currentColor" fillOpacity="0.4" />
              </svg>
            </div>
            {/* Mobile Connector 2 */}
            <div className="md:hidden h-8 w-8 relative">
              <svg className="w-full h-full text-foreground" fill="none">
                <line
                  x1="16"
                  y1="6"
                  x2="16"
                  y2="100%"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.3"
                  className="blueprint-connector-path"
                  markerEnd="url(#bp-arrow-horizontal)"
                />
                <rect x="14" y="0" width="4" height="4" fill="currentColor" fillOpacity="0.4" />
              </svg>
            </div>

            {/* Step 3: PROJECTS */}
            <div className="relative z-10 w-full md:max-w-[15rem] flex-1 p-4 border border-foreground/10 dark:border-foreground/5 bg-background/60 backdrop-blur-[2px] rounded hover:border-foreground/25 dark:hover:border-foreground/20 hover:bg-background/80 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-foreground/35 select-none">
                  PRJ_NODE_03
                </span>
                <span className="w-1.5 h-1.5 border border-foreground/20 bg-background group-hover:bg-foreground/45 transition-colors" />
              </div>
              <div className="space-y-1">
                <span className="block font-mono text-[9px] font-bold tracking-[0.2em] text-foreground/45 uppercase select-none">
                  PROJECTS
                </span>
                <span className="block text-sm font-medium tracking-tight text-foreground/80">
                  Shipping<span className="animate-blink text-muted-foreground/80">_</span>
                </span>
              </div>
              <div className="mt-3 pt-2 border-t border-foreground/5 flex items-center justify-between text-[8px] font-mono text-foreground/35 select-none">
                <span>METRIC_03</span>
                <span className="flex items-center gap-1.5 text-foreground/50">
                  <span className="status-indicator h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>DEPLOYED</span>
                </span>
              </div>
            </div>

            {/* Connector 3 */}
            <div className="hidden md:block flex-1 min-w-[2rem] h-8 relative">
              <svg className="w-full h-full text-foreground" fill="none">
                <line
                  x1="6"
                  y1="16"
                  x2="100%"
                  y2="16"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.3"
                  className="blueprint-connector-path"
                  markerEnd="url(#bp-arrow-horizontal)"
                />
                <rect x="0" y="14" width="4" height="4" fill="currentColor" fillOpacity="0.4" />
              </svg>
            </div>
            {/* Mobile Connector 3 */}
            <div className="md:hidden h-8 w-8 relative">
              <svg className="w-full h-full text-foreground" fill="none">
                <line
                  x1="16"
                  y1="6"
                  x2="16"
                  y2="100%"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.3"
                  className="blueprint-connector-path"
                  markerEnd="url(#bp-arrow-horizontal)"
                />
                <rect x="14" y="0" width="4" height="4" fill="currentColor" fillOpacity="0.4" />
              </svg>
            </div>

            {/* Step 4: LEARNING */}
            <div className="relative z-10 w-full md:max-w-[15rem] flex-1 p-4 border border-foreground/10 dark:border-foreground/5 bg-background/60 backdrop-blur-[2px] rounded hover:border-foreground/25 dark:hover:border-foreground/20 hover:bg-background/80 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-foreground/35 select-none">
                  LRN_NODE_04
                </span>
                <span className="w-1.5 h-1.5 border border-foreground/20 bg-background group-hover:bg-foreground/45 transition-colors" />
              </div>
              <div className="space-y-1">
                <span className="block font-mono text-[9px] font-bold tracking-[0.2em] text-foreground/45 uppercase select-none">
                  LEARNING
                </span>
                <span className="block text-sm font-medium tracking-tight text-foreground/80">
                  Never Stops<span className="animate-blink text-muted-foreground/80">_</span>
                </span>
              </div>
              <div className="mt-3 pt-2 border-t border-foreground/5 flex items-center justify-between text-[8px] font-mono text-foreground/35 select-none">
                <span>METRIC_04</span>
                <span className="flex items-center gap-1.5 text-foreground/50">
                  <span className="status-indicator h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>ETERNAL</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function HeroArchitectureBackground({ activeMapping }: { activeMapping: string | null }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      <div className="absolute inset-y-0 right-0 w-[58%] bg-gradient-to-l from-background/0 via-background/10 to-background md:to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent md:via-background/62" />
      <div className="absolute inset-0 grid-bg opacity-[0.06] md:hidden" />
      <div className="absolute top-[20px] bottom-0 right-0 hidden w-[58%] md:block">
        <div className="absolute inset-0 dot-bg opacity-[0.16]" />
        <GridBackground activeMapping={activeMapping} />
      </div>
    </div>
  );
}

export function GridBackground({ activeMapping }: { activeMapping: string | null }) {
  const getOpacity = (nodeId: string) => {
    if (!activeMapping) return 1.0;

    // Check which nodes are active for each map
    if (
      activeMapping === "memory" &&
      ["shared-memory", "vector-db", "knowledge-base"].includes(nodeId)
    ) {
      return 1.0;
    }
    if (
      activeMapping === "eval" &&
      ["response-engine", "user", "analysis-agent"].includes(nodeId)
    ) {
      return 1.0;
    }
    if (
      activeMapping === "context" &&
      ["orchestrator", "shared-memory", "tools", "knowledge-base"].includes(nodeId)
    ) {
      return 1.0;
    }

    return 0.15;
  };

  const getLineOpacity = (fromId: string, toId: string) => {
    if (!activeMapping) return 0.45;
    const fromActive = getOpacity(fromId) === 1.0;
    const toActive = getOpacity(toId) === 1.0;
    return fromActive && toActive ? 0.8 : 0.08;
  };

  const getBorderColor = (nodeId: string) => {
    if (!activeMapping) return "stroke-foreground/15 dark:stroke-foreground/10";
    return getOpacity(nodeId) === 1.0
      ? "stroke-foreground/45 dark:stroke-foreground/35 drop-shadow-[0_0_4px_rgba(0,0,0,0.1)]"
      : "stroke-foreground/5 dark:stroke-foreground/[0.03]";
  };

  return (
    <svg
      className="absolute inset-0 h-full w-full text-foreground opacity-70"
      viewBox="80 15 760 456"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <style>{`
          @keyframes blueprint-flow {
            from { stroke-dashoffset: 0; }
            to { stroke-dashoffset: -20; }
          }
          .blueprint-path {
            stroke-dasharray: 4 4;
            animation: blueprint-flow 16s linear infinite;
          }
          @keyframes blueprint-pulse {
            0%, 100% { opacity: 0.65; }
            50% { opacity: 0.95; }
          }
          .blueprint-animated {
            animation: blueprint-pulse 4s ease-in-out infinite;
          }
          rect, text, line, path, g, circle {
            transition: opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.5s cubic-bezier(0.22, 1, 0.36, 1), fill 0.5s cubic-bezier(0.22, 1, 0.36, 1), filter 0.5s cubic-bezier(0.22, 1, 0.36, 1);
          }
          @keyframes packet-y-1 {
            0% { cy: 60; opacity: 0; }
            10% { opacity: 1; }
            40% { cy: 100; opacity: 1; }
            50%, 100% { cy: 100; opacity: 0; }
          }
          @keyframes packet-y-2 {
            0% { cy: 142; opacity: 0; }
            10% { opacity: 1; }
            45% { cy: 195; opacity: 1; }
            55%, 100% { cy: 195; opacity: 0; }
          }
          @keyframes packet-y-3 {
            0% { cy: 339; opacity: 0; }
            10% { opacity: 1; }
            45% { cy: 400; opacity: 1; }
            55%, 100% { cy: 400; opacity: 0; }
          }
          .packet-1 { animation: packet-y-1 7s infinite ease-in-out; }
          .packet-2 { animation: packet-y-2 9s infinite ease-in-out 2s; }
          .packet-3 { animation: packet-y-3 8s infinite ease-in-out 1s; }
        `}</style>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 2 L 5 5 L 0 8 z" fill="currentColor" />
        </marker>
      </defs>

      {/* 3. Dotted/Dashed Connector Paths with Subtle Flow Animation */}
      <g stroke="currentColor" strokeWidth="1">
        {/* USER -> ORCHESTRATOR */}
        <line
          x1="600"
          y1="60"
          x2="600"
          y2="100"
          markerEnd="url(#arrow)"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("user", "orchestrator")}
        />

        {/* ORCHESTRATOR -> 3 AGENTS */}
        <line
          x1="600"
          y1="142"
          x2="600"
          y2="165"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("orchestrator", "coding-agent")}
        />
        {/* Horizontal Split */}
        <line
          x1="430"
          y1="165"
          x2="770"
          y2="165"
          className="blueprint-path"
          strokeOpacity={activeMapping ? 0.08 : 0.45}
        />
        {/* Down to RESEARCH */}
        <line
          x1="430"
          y1="165"
          x2="430"
          y2="195"
          markerEnd="url(#arrow)"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("orchestrator", "research-agent")}
        />
        {/* Down to CODING */}
        <line
          x1="600"
          y1="165"
          x2="600"
          y2="195"
          markerEnd="url(#arrow)"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("orchestrator", "coding-agent")}
        />
        {/* Down to ANALYSIS */}
        <line
          x1="770"
          y1="165"
          x2="770"
          y2="195"
          markerEnd="url(#arrow)"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("orchestrator", "analysis-agent")}
        />

        {/* 3 AGENTS -> SHARED MEMORY */}
        <line
          x1="430"
          y1="235"
          x2="430"
          y2="265"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("research-agent", "shared-memory")}
        />
        <line
          x1="600"
          y1="235"
          x2="600"
          y2="265"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("coding-agent", "shared-memory")}
        />
        <line
          x1="770"
          y1="235"
          x2="770"
          y2="265"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("analysis-agent", "shared-memory")}
        />
        {/* Horizontal Merge */}
        <line
          x1="430"
          y1="265"
          x2="770"
          y2="265"
          className="blueprint-path"
          strokeOpacity={activeMapping ? 0.08 : 0.45}
        />
        {/* Down to SHARED MEMORY */}
        <line
          x1="600"
          y1="265"
          x2="600"
          y2="295"
          markerEnd="url(#arrow)"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("coding-agent", "shared-memory")}
        />

        {/* SHARED MEMORY -> EXTERNAL RESOURCES */}
        <line
          x1="600"
          y1="339"
          x2="600"
          y2="370"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("shared-memory", "tools")}
        />
        {/* Horizontal Split */}
        <line
          x1="430"
          y1="370"
          x2="770"
          y2="370"
          className="blueprint-path"
          strokeOpacity={activeMapping ? 0.08 : 0.45}
        />
        {/* Down to VECTOR DB */}
        <line
          x1="430"
          y1="370"
          x2="430"
          y2="400"
          markerEnd="url(#arrow)"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("shared-memory", "vector-db")}
        />
        {/* Down to TOOLS */}
        <line
          x1="600"
          y1="370"
          x2="600"
          y2="400"
          markerEnd="url(#arrow)"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("shared-memory", "tools")}
        />
        {/* Down to KNOWLEDGE */}
        <line
          x1="770"
          y1="370"
          x2="770"
          y2="400"
          markerEnd="url(#arrow)"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("shared-memory", "knowledge-base")}
        />

        {/* EXTERNAL RESOURCES -> RESPONSE ENGINE */}
        <line
          x1="430"
          y1="440"
          x2="430"
          y2="470"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("vector-db", "response-engine")}
        />
        <line
          x1="600"
          y1="440"
          x2="600"
          y2="470"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("tools", "response-engine")}
        />
        <line
          x1="770"
          y1="440"
          x2="770"
          y2="470"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("knowledge-base", "response-engine")}
        />
        {/* Horizontal Merge */}
        <line
          x1="430"
          y1="470"
          x2="770"
          y2="470"
          className="blueprint-path"
          strokeOpacity={activeMapping ? 0.08 : 0.45}
        />
        {/* Down to RESPONSE ENGINE */}
        <line
          x1="600"
          y1="470"
          x2="600"
          y2="500"
          markerEnd="url(#arrow)"
          className="blueprint-path"
          strokeOpacity={getLineOpacity("tools", "response-engine")}
        />
      </g>

      {/* Animated Data Packets traveling along lines */}
      <g fill="currentColor" fillOpacity="0.8">
        <circle className="packet-1" cx="600" cy="60" r="2" />
        <circle className="packet-2" cx="600" cy="142" r="2" />
        <circle className="packet-3" cx="600" cy="339" r="2" />
      </g>

      {/* 4. Small Square Junction Nodes (at all line intersection splits/merges) */}
      <g fill="currentColor" fillOpacity={activeMapping ? 0.15 : 0.5}>
        <rect x="598" y="163" width="4" height="4" />
        <rect x="428" y="163" width="4" height="4" />
        <rect x="768" y="163" width="4" height="4" />

        <rect x="598" y="263" width="4" height="4" />
        <rect x="428" y="263" width="4" height="4" />
        <rect x="768" y="263" width="4" height="4" />

        <rect x="598" y="368" width="4" height="4" />
        <rect x="428" y="368" width="4" height="4" />
        <rect x="768" y="368" width="4" height="4" />

        <rect x="598" y="468" width="4" height="4" />
        <rect x="428" y="468" width="4" height="4" />
        <rect x="768" y="468" width="4" height="4" />
      </g>

      {/* 5. Minimalist Outlined Rounded Boxes with Subdued Text Labels */}
      <g className="blueprint-animated">
        {/* Node: USER */}
        <g opacity={getOpacity("user")}>
          <rect
            x="555"
            y="30"
            width="90"
            height="30"
            rx="4"
            className={`fill-background/60 ${getBorderColor("user")}`}
            strokeWidth="1"
          />
          <text
            x="600"
            y="48"
            textAnchor="middle"
            className="font-mono text-[8px] font-semibold fill-foreground/45 tracking-widest"
          >
            USER
          </text>
        </g>

        {/* Node: ORCHESTRATOR */}
        <g opacity={getOpacity("orchestrator")}>
          <rect
            x="520"
            y="100"
            width="160"
            height="42"
            rx="4"
            className={`fill-background/60 ${getBorderColor("orchestrator")}`}
            strokeWidth="1"
          />
          <text
            x="600"
            y="119"
            textAnchor="middle"
            className="font-mono text-[9px] font-bold fill-foreground/50 tracking-widest"
          >
            ORCHESTRATOR
          </text>
          <text
            x="600"
            y="131"
            textAnchor="middle"
            className="font-mono text-[6px] fill-muted-foreground/35 tracking-wider"
          >
            TASK PLANNING
          </text>
        </g>

        {/* Node: RESEARCH AGENT */}
        <g opacity={getOpacity("research-agent")}>
          <rect
            x="375"
            y="195"
            width="110"
            height="40"
            rx="4"
            className={`fill-background/60 ${getBorderColor("research-agent")}`}
            strokeWidth="1"
          />
          <text
            x="430"
            y="214"
            textAnchor="middle"
            className="font-mono text-[8px] font-semibold fill-foreground/45 tracking-widest"
          >
            RESEARCH
          </text>
          <text
            x="430"
            y="224"
            textAnchor="middle"
            className="font-mono text-[6px] fill-muted-foreground/35 tracking-wider"
          >
            AGENT
          </text>
        </g>

        {/* Node: CODING AGENT */}
        <g opacity={getOpacity("coding-agent")}>
          <rect
            x="545"
            y="195"
            width="110"
            height="40"
            rx="4"
            className={`fill-background/60 ${getBorderColor("coding-agent")}`}
            strokeWidth="1"
          />
          <text
            x="600"
            y="214"
            textAnchor="middle"
            className="font-mono text-[8px] font-semibold fill-foreground/45 tracking-widest"
          >
            CODING
          </text>
          <text
            x="600"
            y="224"
            textAnchor="middle"
            className="font-mono text-[6px] fill-muted-foreground/35 tracking-wider"
          >
            AGENT
          </text>
        </g>

        {/* Node: ANALYSIS AGENT */}
        <g opacity={getOpacity("analysis-agent")}>
          <rect
            x="715"
            y="195"
            width="110"
            height="40"
            rx="4"
            className={`fill-background/60 ${getBorderColor("analysis-agent")}`}
            strokeWidth="1"
          />
          <text
            x="770"
            y="214"
            textAnchor="middle"
            className="font-mono text-[8px] font-semibold fill-foreground/45 tracking-widest"
          >
            ANALYSIS
          </text>
          <text
            x="770"
            y="224"
            textAnchor="middle"
            className="font-mono text-[6px] fill-muted-foreground/35 tracking-wider"
          >
            AGENT
          </text>
        </g>

        {/* Node: SHARED MEMORY */}
        <g opacity={getOpacity("shared-memory")}>
          <rect
            x="515"
            y="295"
            width="170"
            height="44"
            rx="4"
            className={`fill-background/60 ${getBorderColor("shared-memory")}`}
            strokeWidth="1"
          />
          <text
            x="600"
            y="314"
            textAnchor="middle"
            className="font-mono text-[9px] font-bold fill-foreground/50 tracking-widest"
          >
            SHARED MEMORY
          </text>
          <text
            x="600"
            y="326"
            textAnchor="middle"
            className="font-mono text-[6px] fill-muted-foreground/35 tracking-wider"
          >
            SEMANTIC + EPISODIC
          </text>
        </g>

        {/* Node: VECTOR DB INDEX */}
        <g opacity={getOpacity("vector-db")}>
          <rect
            x="375"
            y="400"
            width="110"
            height="40"
            rx="4"
            className={`fill-background/60 ${getBorderColor("vector-db")}`}
            strokeWidth="1"
          />
          <text
            x="430"
            y="419"
            textAnchor="middle"
            className="font-mono text-[8px] font-semibold fill-foreground/45 tracking-widest"
          >
            VECTOR DB
          </text>
          <text
            x="430"
            y="429"
            textAnchor="middle"
            className="font-mono text-[6px] fill-muted-foreground/35 tracking-wider"
          >
            INDEX
          </text>
        </g>

        {/* Node: TOOLS MCP/API */}
        <g opacity={getOpacity("tools")}>
          <rect
            x="545"
            y="400"
            width="110"
            height="40"
            rx="4"
            className={`fill-background/60 ${getBorderColor("tools")}`}
            strokeWidth="1"
          />
          <text
            x="600"
            y="419"
            textAnchor="middle"
            className="font-mono text-[8px] font-semibold fill-foreground/45 tracking-widest"
          >
            TOOLS
          </text>
          <text
            x="600"
            y="429"
            textAnchor="middle"
            className="font-mono text-[6px] fill-muted-foreground/35 tracking-wider"
          >
            MCP / API
          </text>
        </g>

        {/* Node: KNOWLEDGE BASE */}
        <g opacity={getOpacity("knowledge-base")}>
          <rect
            x="715"
            y="400"
            width="110"
            height="40"
            rx="4"
            className={`fill-background/60 ${getBorderColor("knowledge-base")}`}
            strokeWidth="1"
          />
          <text
            x="770"
            y="419"
            textAnchor="middle"
            className="font-mono text-[8px] font-semibold fill-foreground/75 tracking-widest"
          >
            KNOWLEDGE
          </text>
          <text
            x="770"
            y="429"
            textAnchor="middle"
            className="font-mono text-[6px] fill-muted-foreground/35 tracking-wider"
          >
            BASE
          </text>
        </g>

        {/* Node: RESPONSE ENGINE */}
        <g opacity={getOpacity("response-engine")}>
          <rect
            x="520"
            y="500"
            width="160"
            height="36"
            rx="4"
            className={`fill-background/60 ${getBorderColor("response-engine")}`}
            strokeWidth="1"
          />
          <text
            x="600"
            y="521"
            textAnchor="middle"
            className="font-mono text-[9px] font-bold fill-foreground/50 tracking-widest"
          >
            RESPONSE ENGINE
          </text>
        </g>
      </g>
    </svg>
  );
}
