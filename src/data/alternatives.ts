import type { ProprietaryTool } from "./types";

export const PROPRIETARY_TOOLS: ProprietaryTool[] = [
  {
    slug: "claude",
    name: "Claude",
    tagline: "Frontier AI chat & reasoning assistant by Anthropic",
    description:
      "A next-generation AI assistant built for writing, analysis, coding, and document reasoning with artifacts.",
    editorialIntro: [
      "Claude is widely used for long-context analysis, technical writing, and interactive artifact generation, but teams handling sensitive codebases or regulated documents often prefer self-hosted chat workspaces where prompts never leave their VPC.",
      "Open-source alternatives let you pair frontier or local open-weight models (DeepSeek, Qwen, Llama, Mistral) with artifact previews, team RBAC, web search, and MCP tool integrations.",
    ],
    websiteUrl: "https://claude.ai",
    accentColor: "#d97757",
    iconKey: "claude",
    featured: true,
    updatedAt: "December 10, 2026",
  },
  {
    slug: "claude-code",
    name: "Claude Code",
    tagline: "Agentic coding CLI that edits codebases from your terminal",
    description:
      "An agentic coding tool that lives in your terminal, reads your codebase, runs commands, and ships multi-file edits.",
    editorialIntro: [
      "Terminal coding agents have transformed how engineers refactor repositories, debug test failures, and open pull requests without leaving the shell.",
      "Open-source coding agents give you full control over which model provider or local inference server executes each step, zero telemetry, and transparent tool-calling loops you can customize.",
    ],
    websiteUrl: "https://www.anthropic.com/claude-code",
    accentColor: "#d97757",
    iconKey: "claude-code",
    featured: true,
    updatedAt: "December 12, 2026",
  },
  {
    slug: "chatgpt",
    name: "ChatGPT",
    tagline: "Consumer & team conversational AI workspace by OpenAI",
    description:
      "The flagship conversational AI platform with memory, file uploads, voice mode, and custom GPT workspaces.",
    editorialIntro: [
      "While ChatGPT popularized multi-modal chat, relying on a single vendor limits model choice and locks conversation history inside a closed SaaS.",
      "Modern open-source chat UIs match ChatGPT's polish—supporting multi-provider APIs, local Ollama models, RAG over local files, and shared team presets.",
    ],
    websiteUrl: "https://chatgpt.com",
    accentColor: "#10a37f",
    iconKey: "chatgpt",
    featured: true,
    updatedAt: "December 9, 2026",
  },
  {
    slug: "cursor",
    name: "Cursor",
    tagline: "Proprietary AI-first code editor forked from VS Code",
    description:
      "An AI code editor featuring tab autocomplete, multi-file composer edits, and codebase indexing.",
    editorialIntro: [
      "Cursor showed how deeply integrated codebase indexing and inline diffing speed up daily engineering, but its closed extension ecosystem and subscription caps push many developers toward open alternatives.",
      "Open-source IDE extensions and editors offer BYOK (bring your own key) pricing, local autocomplete models via Ollama, and inspectable context retrieval.",
    ],
    websiteUrl: "https://cursor.com",
    accentColor: "#7c8cff",
    iconKey: "cursor",
    featured: true,
    updatedAt: "December 11, 2026",
  },
  {
    slug: "perplexity",
    name: "Perplexity",
    tagline: "AI answer engine with real-time web citations",
    description:
      "An AI-powered research and search engine that synthesizes web sources into cited answers.",
    editorialIntro: [
      "Perplexity replaces multi-tab search sessions with direct synthesized answers and inline citations.",
      "Self-hosted open-source search engines combine SearXNG, local embeddings, and any LLM so you can research private intranets or the live web without search tracking.",
    ],
    websiteUrl: "https://www.perplexity.ai",
    accentColor: "#20b8cd",
    iconKey: "perplexity",
    featured: true,
    updatedAt: "December 6, 2026",
  },
  {
    slug: "n8n",
    name: "n8n",
    tagline: "Fair-code workflow automation platform with AI agent nodes",
    description:
      "A visual workflow automation platform connecting APIs, webhooks, and AI agents across 400+ integrations.",
    editorialIntro: [
      "Teams building AI-powered automations often outgrow proprietary triggers or hit fair-code licensing restrictions when embedding workflows into commercial SaaS products.",
      "Permissively licensed open-source workflow builders and visual AI canvases offer full MIT/Apache-2.0 freedom, TypeScript extensibility, and native LLM chaining.",
    ],
    websiteUrl: "https://n8n.io",
    accentColor: "#ea4b71",
    iconKey: "n8n",
    featured: true,
    updatedAt: "December 8, 2026",
  },
  {
    slug: "apify",
    name: "Apify",
    tagline: "Cloud web scraping and browser actor platform",
    description:
      "A managed platform for running web scrapers, crawlers, and data extraction actors at scale.",
    editorialIntro: [
      "AI agents and RAG pipelines depend on clean, structured web data rather than raw HTML boilerplate.",
      "Open-source AI crawlers turn URLs directly into LLM-ready Markdown, JSON schemas, and sitemaps—deployable on your own Kubernetes or Docker cluster.",
    ],
    websiteUrl: "https://apify.com",
    accentColor: "#ff9013",
    iconKey: "apify",
    featured: false,
    updatedAt: "December 4, 2026",
  },
  {
    slug: "browserbase",
    name: "Browserbase",
    tagline: "Managed headless browser infrastructure for AI agents",
    description:
      "Serverless Chromium sessions, session replay, and stealth scraping APIs designed for autonomous web agents.",
    editorialIntro: [
      "Agents that click, fill forms, and inspect dynamic SPAs require reliable headless browser automation with anti-bot resilience and Markdown extraction.",
      "Open-source browser automation and crawling stacks run locally or inside private containers with zero per-session markup.",
          "Why switch? The open-source stack gives you the same agent-grade browsing — [browser-use](/browser-use/) for scripted vision+DOM flows, [Stagehand](/stagehand/) for code-first Playwright control, [Skyvern](/skyvern/) for prompt-driven form filling — on infrastructure you own, with zero per-session markup and no page data leaving your network.",
    ],
        comparison: {
      headers: ["", "Browserbase (proprietary)", "Open-source stack"],
      rows: [
        ["What it is", "Managed headless Chromium fleet with session replay and stealth scraping APIs", "Browser-use, Stagehand, or Skyvern driving your own Chromium/Playwright"],
        ["Where it runs", "Browserbase's cloud", "Your own containers, VPS, or CI runners"],
        ["Pricing", "Per-session cloud markup on top of compute", "Free software; you pay only for your own infrastructure"],
        ["Data exposure", "Pages, logins, and credentials transit a third-party cloud", "Stays inside your network"],
      ],
    },
websiteUrl: "https://www.browserbase.com",
    accentColor: "#f03e3e",
    iconKey: "browserbase",
    featured: false,
    updatedAt: "December 2, 2026",
  },
  {
    slug: "pinecone",
    name: "Pinecone",
    tagline: "Managed serverless vector database for semantic search",
    description:
      "A cloud-native vector database for storing, indexing, and querying high-dimensional embeddings.",
    editorialIntro: [
      "Hosted vector databases add network latency and lock-in once your embedding index scales into tens of millions of vectors.",
      "Open-source vector engines written in Rust, Go, and C++ deliver sub-10ms HNSW search, rich metadata filtering, hybrid sparse+dense retrieval, and easy Docker or Kubernetes hosting.",
    ],
    websiteUrl: "https://www.pinecone.io",
    accentColor: "#14b8a6",
    iconKey: "pinecone",
    featured: false,
    updatedAt: "December 5, 2026",
  },
  {
    slug: "langsmith",
    name: "LangSmith",
    tagline: "Proprietary LLM tracing, prompt hub, and evaluation SaaS",
    description:
      "An observability and testing platform for debugging LLM chains, tracking token spend, and running evals.",
    editorialIntro: [
      "Production AI apps fail silently through hallucinations, prompt drift, and runaway agent loops—making full trace visibility mandatory.",
      "Open-source LLM observability platforms provide OpenTelemetry ingestion, prompt management, and LLM-as-a-judge evaluations you can host next to your database.",
          "Why switch? [Langfuse](/langfuse/) (MIT), [Arize Phoenix](/arize-phoenix/) (Elastic-2.0), and [Opik](/opik/) (Apache-2.0) all cover traces, evals, and prompt management while you keep full ownership of trace data and hosting costs.",
    ],
        comparison: {
      headers: ["", "LangSmith", "Langfuse", "Arize Phoenix", "Opik"],
      rows: [
        ["License", "Proprietary SaaS", "MIT", "Elastic-2.0", "Apache-2.0"],
        ["Self-hosting", "Hosted service", "Full Docker self-host", "Self-hostable server", "Self-hostable"],
        ["Traces + evals", "Core strength", "Traces, evals, prompt management", "OpenTelemetry-native traces, eval notebooks", "Traces, evals, monitoring"],
        ["Best fit", "Deep LangChain integration", "Full data ownership on your stack", "OpenTelemetry pipelines", "Lightweight Comet-native setup"],
      ],
    },
websiteUrl: "https://www.langchain.com/langsmith",
    accentColor: "#1c3c3c",
    iconKey: "langsmith",
    featured: false,
    updatedAt: "December 7, 2026",
  },
  {
    slug: "openai-api",
    name: "OpenAI API",
    tagline: "Proprietary hosted LLM inference & model routing API",
    description:
      "Managed REST endpoints for chat completions, embeddings, structured outputs, and speech models.",
    editorialIntro: [
      "Standardizing on the OpenAI Chat Completions format makes swapping backends trivial.",
      "Open-source inference servers and LLM gateways expose identical OpenAI-compatible endpoints backed by local GPUs, vLLM clusters, or multi-provider fallback routing.",
    ],
    websiteUrl: "https://platform.openai.com",
    accentColor: "#10a37f",
    iconKey: "openai-api",
    featured: false,
    updatedAt: "December 3, 2026",
  },
  {
    slug: "v0",
    name: "v0",
    tagline: "AI-powered UI and full-stack Next.js app generator",
    description:
      "A generative UI workspace that turns natural language prompts and screenshots into React & Tailwind apps.",
    editorialIntro: [
      "Prompt-to-UI generators accelerate prototyping, yet proprietary credit limits and closed model routing restrict how far engineers can push them.",
      "Open-source AI app builders run directly in your browser with WebContainers, letting you plug in any coding model and export clean Git repositories.",
    ],
    websiteUrl: "https://v0.dev",
    accentColor: "#e5e5e5",
    iconKey: "v0",
    featured: false,
    updatedAt: "November 29, 2026",
  },
  {
    slug: "lovable",
    name: "Lovable",
    tagline: "Prompt-to-production full-stack web application builder",
    description:
      "An AI software engineer in the browser that scaffolds frontends, auth, and databases from chat prompts.",
    editorialIntro: [
      "Full-stack AI builders empower solo founders and product teams to go from spec to live preview in minutes.",
      "Open-source alternatives give you local file ownership, unlimited iterations using your own API keys, and zero platform lock-in.",
    ],
    websiteUrl: "https://lovable.dev",
    accentColor: "#ff5c8a",
    iconKey: "lovable",
    featured: false,
    updatedAt: "November 27, 2026",
  },
  {
    slug: "github-copilot",
    name: "GitHub Copilot",
    tagline: "Cloud AI pair programmer inside your IDE and GitHub PRs",
    description:
      "Inline code completion, chat, and automated agent pull requests integrated into GitHub and major IDEs.",
    editorialIntro: [
      "Code completion and inline chat are now table stakes across engineering teams, though sending proprietary source code to third-party clouds isn't always allowed.",
      "Open-source IDE copilots let you run local FIM autocomplete models on your laptop or route chat requests through enterprise gateways.",
    ],
    websiteUrl: "https://github.com/features/copilot",
    accentColor: "#8b5cf6",
    iconKey: "github-copilot",
    featured: false,
    updatedAt: "December 1, 2026",
  },
  {
    slug: "midjourney",
    name: "Midjourney",
    tagline: "Closed Discord & web image generation model",
    description:
      "A proprietary generative image platform prized for artistic coherence and stylistic control.",
    editorialIntro: [
      "Closed image APIs restrict LoRA training, custom ControlNet conditioning, and deterministic pipeline automation.",
      "Open-source node-based diffusion studios powered by Flux and SDXL give artists and pipelines pixel-level reproducibility on local GPUs.",
    ],
    websiteUrl: "https://www.midjourney.com",
    accentColor: "#6366f1",
    iconKey: "midjourney",
    featured: false,
    updatedAt: "November 25, 2026",
  },
  {
    slug: "elevenlabs",
    name: "ElevenLabs",
    tagline: "Commercial neural text-to-speech and voice cloning API",
    description:
      "High-realism cloud voice synthesis, dubbing, and conversational audio APIs.",
    editorialIntro: [
      "Voice agents, audiobooks, and accessibility tools often suffer from steep per-character cloud TTS bills.",
      "Compact open-weight neural TTS models now deliver expressive, low-latency speech synthesis locally on consumer hardware.",
    ],
    websiteUrl: "https://elevenlabs.io",
    accentColor: "#f59e0b",
    iconKey: "elevenlabs",
    featured: false,
    updatedAt: "November 24, 2026",
  },
  {
    slug: "wispr-flow",
    name: "Wispr Flow",
    tagline: "AI voice-to-text dictation app across macOS and Windows",
    description:
      "System-wide speech dictation that cleans up filler words and formats text inside any app.",
    editorialIntro: [
      "Speaking prompts to coding agents or drafting notes by voice can triple input speed—if your audio stays private.",
      "Open-source offline dictation apps built on Whisper and local LLMs run 100% on-device with push-to-talk shortcuts and zero cloud subscriptions.",
    ],
    websiteUrl: "https://wisprflow.ai",
    accentColor: "#a855f7",
    iconKey: "wispr-flow",
    featured: false,
    updatedAt: "December 5, 2026",
  },
  {
    slug: "notebooklm",
    name: "NotebookLM",
    tagline: "Google's AI-grounded research notebook and source synthesizer",
    description:
      "Upload PDFs, web links, and notes to ask cited questions and generate structured summaries.",
    editorialIntro: [
      "Source-grounded AI notebooks keep answers anchored to your documents instead of generic pretraining data.",
      "Open-source personal knowledge workspaces combine local OCR, hybrid vector search, and citation linking so sensitive research remains on your own machine.",
    ],
    websiteUrl: "https://notebooklm.google",
    accentColor: "#3b82f6",
    iconKey: "notebooklm",
    featured: false,
    updatedAt: "November 30, 2026",
  },
  {
    slug: "grok-bot",
    name: "Grok Bot",
    tagline: "Closed AI assistant and autonomous personal agent by xAI",
    description:
      "Proprietary personal AI bot designed for real-time research, messaging integrations, and autonomous task handling.",
    editorialIntro: [
      "Personal AI bots are moving beyond chat tabs into always-on workspaces connected to messaging, files, and browser actions.",
      "Open-source alternatives let you run persistent AI teammates on your own machine with full audit trails, approvals, and model choice.",
    ],
    websiteUrl: "https://x.ai",
    accentColor: "#18181b",
    iconKey: "grok-bot",
    featured: false,
    updatedAt: "December 25, 2026",
  },
  {
    slug: "claude-design",
    name: "Claude Design",
    tagline: "Proprietary AI workspace for prototypes, slides, and visual artifacts",
    description:
      "Anthropic's closed visual design workspace for generating interactive React prototypes, pitch decks, and layouts from prompts.",
    editorialIntro: [
      "AI design workspaces let teams jump directly from a brief to interactive React UIs, decks, and marketing pages without manual wireframing.",
      "Open-source design agents bring the same prompt-to-prototype loop locally with BYOK model freedom and versioned code you own.",
    ],
    websiteUrl: "https://claude.ai",
    accentColor: "#d97757",
    iconKey: "claude",
    featured: false,
    updatedAt: "December 25, 2026",
  },
  {
    slug: "devin",
    name: "Devin",
    tagline: "Proprietary autonomous AI software engineer by Cognition",
    description:
      "Cloud-hosted autonomous coding agent with its own sandbox, terminal, editor, and browser for shipping pull requests.",
    editorialIntro: [
      "Autonomous software engineering agents combine sandboxed execution, shell tools, and multi-step planning to resolve real repository issues.",
      "Open-source alternatives give engineering teams inspectable agent loops, self-hosted sandboxes, and full flexibility over model providers.",
    ],
    websiteUrl: "https://devin.ai",
    accentColor: "#0ea5e9",
    iconKey: "devin",
    featured: false,
    updatedAt: "December 25, 2026",
  },
  {
    slug: "granola",
    name: "Granola",
    tagline: "Commercial AI meeting notepad for Zoom, Meet, and Teams calls",
    description:
      "Bot-free desktop meeting assistant that captures call audio and generates structured notes in the cloud.",
    editorialIntro: [
      "Bot-free meeting recorders eliminate the awkward virtual guest in calls, but most still upload sensitive conversations to proprietary servers.",
      "Local-first open-source meeting assistants transcribe on-device with Whisper.cpp and summarize offline via Ollama so transcripts never leave your disk.",
    ],
    websiteUrl: "https://www.granola.ai",
    accentColor: "#65a30d",
    iconKey: "granola",
    featured: false,
    updatedAt: "December 25, 2026",
  },
  {
    slug: "viktor",
    name: "Viktor",
    tagline: "Closed AI coworker and team agent platform for workplace chat",
    description:
      "Proprietary AI employee operating inside team communication channels to triage requests and automate knowledge work.",
    editorialIntro: [
      "Channel-native AI coworkers live directly inside Slack and team chat threads where engineering and ops decisions already happen.",
      "Open-source agent gateways let organizations connect local or cloud coding agents with explicit permissions, approvals, and audit logs.",
    ],
    websiteUrl: "https://viktor.ai",
    accentColor: "#6366f1",
    iconKey: "viktor",
    featured: false,
    updatedAt: "December 25, 2026",
  },
  {
    slug: "khoj",
    name: "Khoj",
    tagline: "Self-hostable AI second brain for your notes and research",
    description:
      "Open-source personal AI that indexes Obsidian, Notion, PDFs, and the web into a chat assistant with scheduled research tasks.",
    editorialIntro: [
      "Khoj itself is open source (AGPL-3.0), but searchers still look for alternatives: some teams need a more permissive license, others want lighter self-hosting, different editor integrations, or a personal-agent model that goes beyond a notes second brain.",
      "The open-source picks below cover the same ground from different angles: document-chat workspaces, local chat UIs with retrieval, and autonomous personal agents with persistent memory.",
    ],
    websiteUrl: "https://khoj.dev",
    accentColor: "#fb923c",
    iconKey: "khoj",
    featured: false,
    updatedAt: "December 26, 2026",
  },
  {
    slug: "gemini",
    name: "Gemini",
    tagline: "Google's closed frontier chat assistant and multimodal model API",
    description:
      "Google's flagship AI assistant and model family, woven into Search, Workspace, and Android with cloud-only hosting.",
    editorialIntro: [
      "Gemini is Google's flagship assistant and model family, embedded across Search, Workspace, and Android. The Gemini app and API are closed and cloud-hosted — and while Google separately publishes some open-weight Gemma models, the Gemini product itself isn't self-hostable.",
      "Open-source chat workspaces close the gap on product ground: multi-model chat, retrieval over your own files, and bring-your-own-key pricing. Run them against Gemini's API if you like its answers, or swap in local open-weight models and keep every prompt on your own machine.",
    ],
    websiteUrl: "https://gemini.google.com",
    accentColor: "#1a73e8",
    iconKey: "gemini",
    featured: true,
    updatedAt: "December 28, 2026",
  },
  {
    slug: "manus",
    name: "Manus",
    tagline: "Closed cloud AI agent that plans and executes multi-step tasks",
    description:
      "A general autonomous agent that browses, writes code, and delivers finished work inside its hosted cloud sandbox.",
    editorialIntro: [
      "Manus made autonomous agents a mainstream product: hand it a task and it plans, browses, and executes end-to-end in its own cloud sandbox. The agent loop isn't inspectable, and every task runs on Manus's servers.",
      "Open-source agent frameworks and computer-use stacks replicate the same plan-browse-execute pattern on your own infrastructure: inspectable loops, your own sandbox, and your choice of model — no per-task cloud metering.",
    ],
    websiteUrl: "https://manus.im",
    accentColor: "#6d28d9",
    iconKey: "manus",
    featured: false,
    updatedAt: "December 28, 2026",
  },
  {
    slug: "windsurf",
    name: "Windsurf",
    tagline: "Proprietary AI-native code editor by the Codeium team",
    description:
      "A closed-source AI code editor combining agentic flows, inline edits, and codebase-wide context behind a subscription.",
    editorialIntro: [
      "Windsurf (formerly Codeium) bundles editor, agent, and codebase indexing into one polished closed product, metered through subscription credits.",
      "Open-source editors and coding agents cover the same loop — inline edits, agentic multi-file changes, whole-repo retrieval — while letting you pick the model, keep your API keys, and read every line of the source.",
    ],
    websiteUrl: "https://windsurf.com",
    accentColor: "#0d9488",
    iconKey: "windsurf",
    featured: false,
    updatedAt: "December 28, 2026",
  },
  {
    slug: "dots",
    name: "Dots",
    tagline: "OpenAI's closed personal AI agent for your tasks and messages",
    description:
      "A proprietary personal agent that plans your day, handles messages, and acts across apps entirely in OpenAI's cloud.",
    editorialIntro: [
      "Dots is OpenAI's push into personal agents: a closed assistant that sits over your tasks, calendar, and messages and acts for you — with everything it learns about you kept on OpenAI's servers.",
      "The open-source scene answers with self-hostable personal agents — persistent memory, messenger integrations, desktop workspaces — that keep your context on hardware you own. The picks below range from a 272k-star heavyweight to a single-person weekend project.",
    ],
    websiteUrl: "https://openai.com",
    accentColor: "#059669",
    iconKey: "dots",
    featured: false,
    updatedAt: "December 28, 2026",
  },
];

export function getProprietaryBySlug(slug: string): ProprietaryTool | undefined {
  return PROPRIETARY_TOOLS.find((p) => p.slug === slug);
}
