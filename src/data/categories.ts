import type { Category } from "./types";

export const CATEGORIES: Category[] = [
  {
    slug: "ai-interfaces",
    name: "AI Interfaces & Chat",
    description:
      "Self-hosted web UIs, desktop clients, and AI-powered search interfaces for interacting with open and frontier models.",
    growthPercent: 34,
    isTrending: true,
    subcategories: [
      {
        slug: "ai-chat-interfaces",
        name: "AI Chat Interfaces",
        description:
          "Multi-model web and desktop chat workspaces replacing ChatGPT and Claude web apps.",
        isTrending: true,
      },
      {
        slug: "ai-search-tools",
        name: "AI Search Tools",
        description:
          "Answer engines with real-time web grounding, citations, and local RAG search.",
      },
      {
        slug: "ai-personal-assistants",
        name: "AI Personal Assistants",
        description:
          "Private research notebooks, document workspaces, and personal knowledge copilots.",
      },
    ],
  },
  {
    slug: "coding-agents",
    name: "Coding Agents & IDEs",
    description:
      "Terminal coding agents, IDE extensions, and full-stack AI app builders replacing proprietary coding copilots.",
    growthPercent: 48,
    isTrending: true,
    subcategories: [
      {
        slug: "terminal-coding-agents",
        name: "Terminal Coding Agents",
        description:
          "Autonomous CLI coding agents for multi-file edits, git commits, and codebase refactoring.",
        isTrending: true,
      },
      {
        slug: "ai-code-editors",
        name: "AI Code Editors & Extensions",
        description:
          "Open-source IDE assistants and agentic extensions for VS Code and JetBrains.",
      },
      {
        slug: "ai-app-builders",
        name: "AI App Builders",
        description:
          "Prompt-to-full-stack web app generators with live browser sandboxes.",
      },
    ],
  },
  {
    slug: "model-inference",
    name: "Model Inference & Serving",
    description:
      "High-throughput LLM serving engines, local model runners, and unified multi-provider gateways.",
    growthPercent: 29,
    isTrending: true,
    subcategories: [
      {
        slug: "local-llm-runners",
        name: "Local LLM Runners",
        description:
          "Run quantized open-weight models locally on Apple Silicon, CUDA, and CPU.",
      },
      {
        slug: "inference-engines",
        name: "Inference Engines",
        description:
          "Production PagedAttention and continuous-batching GPU serving runtimes.",
        isTrending: true,
      },
      {
        slug: "ai-gateways",
        name: "AI Gateways & Proxies",
        description:
          "OpenAI-compatible proxies with routing, fallbacks, caching, and spend tracking.",
      },
    ],
  },
  {
    slug: "agent-frameworks",
    name: "Agent Frameworks & Workflows",
    description:
      "Visual LLM workflow builders, TypeScript/Python multi-agent SDKs, and AI automation platforms.",
    growthPercent: 31,
    isTrending: true,
    subcategories: [
      {
        slug: "agent-sdks",
        name: "Multi-Agent Frameworks",
        description:
          "Code-first frameworks for orchestrating stateful agents, tool calls, and memory.",
      },
      {
        slug: "visual-ai-builders",
        name: "Visual AI Builders",
        description:
          "Drag-and-drop canvases for prototyping RAG pipelines and agentic apps.",
        isTrending: true,
      },
      {
        slug: "workflow-automation",
        name: "AI Workflow Automation",
        description:
          "Self-hosted trigger-action automation platforms with native AI nodes.",
      },
    ],
  },
  {
    slug: "vector-rag",
    name: "Vector Databases & RAG",
    description:
      "High-speed vector similarity engines and end-to-end retrieval-augmented generation platforms.",
    growthPercent: 24,
    isTrending: false,
    subcategories: [
      {
        slug: "vector-databases",
        name: "Vector Databases",
        description:
          "Distributed and embedded vector indexes with hybrid dense/sparse search.",
      },
      {
        slug: "rag-engines",
        name: "RAG Engines & Knowledge Bases",
        description:
          "Document parsing, chunking, citation extraction, and workspace indexing engines.",
        isTrending: true,
      },
    ],
  },
  {
    slug: "observability-evals",
    name: "AI Observability & Evals",
    description:
      "Open-source tracing, prompt versioning, latency monitoring, and automated LLM evaluation suites.",
    growthPercent: 27,
    isTrending: true,
    subcategories: [
      {
        slug: "llm-observability",
        name: "LLM Observability",
        description:
          "OpenTelemetry tracing, token cost analytics, and production debugging for agents.",
        isTrending: true,
      },
      {
        slug: "prompt-evaluation",
        name: "Prompt & Agent Evals",
        description:
          "Dataset management, LLM-as-a-judge scoring, and regression testing.",
      },
    ],
  },
  {
    slug: "web-data-scraping",
    name: "Web Data & Scraping for AI",
    description:
      "LLM-ready web crawlers, Markdown extractors, and headless browser infrastructure for AI agents.",
    growthPercent: 38,
    isTrending: true,
    subcategories: [
      {
        slug: "ai-web-scrapers",
        name: "AI Web Scrapers",
        description:
          "Convert websites into clean Markdown and structured JSON for RAG and agents.",
        isTrending: true,
      },
      {
        slug: "browser-automation",
        name: "Agent Browser Infrastructure",
        description:
          "Self-hosted headless browser fleets for interactive agent web tasks.",
      },
    ],
  },
  {
    slug: "voice-media-gen",
    name: "Voice, Image & Media Gen",
    description:
      "Node-based image/video pipelines, neural TTS engines, and local speech-to-text dictation tools.",
    growthPercent: 22,
    isTrending: false,
    subcategories: [
      {
        slug: "image-generation",
        name: "Image & Video Pipelines",
        description:
          "Modular diffusion and video generation graphs for Flux, SDXL, and Wan.",
      },
      {
        slug: "voice-tts-stt",
        name: "Speech, TTS & Dictation",
        description:
          "Local neural text-to-speech synthesis and ultra-fast Whisper voice dictation.",
      },
    ],
  },
  {
    slug: "fine-tuning-rl",
    name: "Fine-Tuning & Post-Training",
    description:
      "Memory-efficient LoRA/QLoRA fine-tuning, supervised alignment, and scalable RLHF/GRPO post-training frameworks.",
    growthPercent: 41,
    isTrending: true,
    subcategories: [
      {
        slug: "llm-fine-tuning",
        name: "LoRA & SFT Frameworks",
        description:
          "Single-GPU and multi-node fine-tuning toolkits with Web UIs, YAML pipelines, and FSDP/DeepSpeed support.",
        isTrending: true,
      },
      {
        slug: "rl-post-training",
        name: "RLHF & Reasoning RL",
        description:
          "Reinforcement learning post-training engines for GRPO, PPO, DPO, and reasoning models.",
        isTrending: true,
      },
    ],
  },
  {
    slug: "ai-security-sandboxes",
    name: "AI Security & Sandboxes",
    description:
      "MicroVM and container execution sandboxes alongside runtime guardrails and automated red-teaming scanners.",
    growthPercent: 45,
    isTrending: true,
    subcategories: [
      {
        slug: "agent-sandboxes",
        name: "Agent Code Sandboxes",
        description:
          "Isolated Firecracker microVMs and container runtimes for executing untrusted AI-generated code.",
        isTrending: true,
      },
      {
        slug: "ai-guardrails",
        name: "Guardrails & Red-Teaming",
        description:
          "Input/output firewalls, programmable dialog rails, and automated LLM vulnerability scanners.",
        isTrending: true,
      },
    ],
  },
];

export function getAllSubcategories() {
  return CATEGORIES.flatMap((cat) =>
    cat.subcategories.map((sub) => ({
      ...sub,
      parentSlug: cat.slug,
      parentName: cat.name,
    }))
  );
}

export function findCategoryByPath(slugParts: string[]) {
  if (slugParts.length === 1) {
    const parent = CATEGORIES.find((c) => c.slug === slugParts[0]);
    if (parent) return { type: "parent" as const, parent };
    const subMatch = getAllSubcategories().find((s) => s.slug === slugParts[0]);
    if (subMatch) {
      const parentObj = CATEGORIES.find((c) => c.slug === subMatch.parentSlug)!;
      return { type: "sub" as const, parent: parentObj, sub: subMatch };
    }
  }
  if (slugParts.length === 2) {
    const parent = CATEGORIES.find((c) => c.slug === slugParts[0]);
    const sub = parent?.subcategories.find((s) => s.slug === slugParts[1]);
    if (parent && sub) {
      return { type: "sub" as const, parent, sub };
    }
  }
  return null;
}
