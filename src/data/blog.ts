export interface BlogCodeBlock {
  label: string;
  lang: string;
  content: string;
}

export interface BlogTable {
  headers: string[];
  rows: string[][];
}

export interface BlogCallout {
  title: string;
  tone?: "note" | "warning";
  body: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  code?: BlogCodeBlock;
  table?: BlogTable;
  callout?: BlogCallout;
  image?: { src: string; alt: string; width?: number; height?: number };
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  tldr: string;
  category:
    | "Guides"
    | "Comparisons"
    | "Infrastructure"
    | "Observability"
    | "Tutorials"
    | "Local-First";
  publishedAt: string;
  readingTime: string;
  author: string;
  compareUrl?: string;
  stackBuilderUrl?: string;
  relatedToolSlugs: string[];
  sections: BlogSection[];
}

export const BLOG_CATEGORIES = [
  "All",
  "Guides",
  "Comparisons",
  "Infrastructure",
  "Observability",
  "Tutorials",
  "Local-First",
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "open-source-personal-ai-agents-dots-duet-muse",
    title: "Open-source personal AI agents: your alternatives to Dots, Duet and Muse",
    excerpt:
      "Ten self-hostable answers to the Q4 2026 personal-agent wave, from a 272k-star heavyweight to an 846-star Mac notch app — with a plain-words license decoder and a data-residency table.",
    tldr:
      "Q4 2026's closed personal agents (OpenAI's Dots, Anthropic's Claude Duet, Meta's Muse, xAI's Grok Bot) each have an open-source counterpart. The strongest all-round pick is [Hermes Agent](/hermes-agent) (MIT, 272,717 stars); messenger people should look at [OpenClaw](/openclaw), desktop people at [Eigent](/eigent) or [Linger](/linger), server tinkerers at [ZeroClaw](/zeroclaw), note-keepers at [Khoj](/khoj), and privacy-first chatters at [Jan](/jan). Check the license and where the memory lives before you commit — tables below.",
    category: "Guides",
    publishedAt: "December 27, 2026",
    readingTime: "6 min read",
    author: "AltStack Engineering",
    relatedToolSlugs: [
      "hermes-agent",
      "openclaw",
      "openbot-desktop",
      "openbot",
      "zeroclaw",
      "eigent",
      "khoj",
      "jan",
      "linger",
      "sentient-os",
    ],
    sections: [
      {
        id: "the-ten",
        heading: "The ten, side by side",
        image: {
          src: "/blog-images/personal-agents-stars.png",
          alt: "Bar chart comparing GitHub stars of ten open-source personal AI agents as of December 27, 2026; Hermes Agent leads with 272,717 stars.",
          width: 1200,
          height: 675,
        },
        paragraphs: [
          "Q4 2026 was the quarter personal AI agents became a real product category. OpenAI shipped [Dots](/alternatives/dots/), Anthropic came back with Claude Duet, Meta launched Muse, xAI added Grok Bot. All closed. All cloud-hosted. Your tasks, your files, and — more importantly — everything the agent learns about you, sit on someone else's servers.",
          "The open-source world didn't sit that one out. There's a self-hostable counterpart to each of these products, some of them enormous, some of them a single Rust binary. We pulled together ten worth a look, checked their sites are live, and linked each to its own AltStack page.",
        ],
        table: {
          headers: ["Agent", "What it is", "License", "GitHub stars (late Dec 2026)"],
          rows: [
            ["[Hermes Agent](/hermes-agent)", "Self-improving personal agent with persistent memory and skills, by Nous Research", "MIT", "272,717"],
            ["[OpenClaw](/openclaw)", "Personal AI assistant that answers in WhatsApp, Telegram, Slack, iMessage", "MIT", "68,900"],
            ["[OpenBot Desktop](/openbot-desktop)", "Desktop workspace where a team of persistent AI agents works for you", "PolyForm Noncommercial", "18,057"],
            ["[OpenBot](/openbot)", "Self-hostable agent workspace by CopilotKit (open.bot)", "MIT", "16,417"],
            ["[ZeroClaw](/zeroclaw)", "Tiny Rust assistant that runs anywhere — VPS, NAS, laptop", "Apache-2.0", "33,821"],
            ["[Eigent](/eigent)", "Desktop Cowork that builds you a multi-agent workforce", "Apache-2.0", "16,034"],
            ["[Khoj](/khoj)", "AI second brain over your Obsidian, Notion and PDFs", "AGPL-3.0", "30,100"],
            ["[Jan](/jan)", "Local, on-device assistant with zero telemetry", "AGPL-3.0", "31,200"],
            ["[Linger](/linger)", "Fully-local personal agent for consumer PCs", "Apache-2.0 (modified)", "7,010"],
            ["[Sentient OS](/sentient-os)", "Mac notch AI that learns your context and hands off tasks", "AGPL-3.0", "846"],
          ],
        },
      },
      {
        id: "what-the-chart-says",
        heading: "What the chart says",
        paragraphs: [
          "Two things jump out. One: Hermes Agent isn't the leader by a margin, it's the leader by a chasm — 272k stars against 68k for second place. Two: even the smallest project here (Sentient OS, 846 stars, a November newcomer) already does something no closed product will: it runs on your Mac, learning your context, with no cloud copy of any of it.",
        ],
      },
      {
        id: "licenses",
        heading: "Licenses, in plain words",
        paragraphs: [
          "The license split here matters more than usual, and it's the one thing people skim past. Quick decoder:",
        ],
        table: {
          headers: ["License", "Agents", "What it means for you"],
          rows: [
            ["MIT", "Hermes Agent, OpenClaw, OpenBot", "Do basically anything, commercial use included. Keep the copyright notice."],
            ["Apache-2.0", "ZeroClaw, Eigent", "Same freedom as MIT, plus an explicit patent grant."],
            ["AGPL-3.0", "Khoj, Jan, Sentient OS", "Self-host and modify freely. But if you offer a modified version as a network service, you have to publish your source."],
            ["Apache-2.0 (modified)", "Linger", "Extra conditions on commercial use — read the LICENSE file before selling anything on top of it."],
            ["PolyForm Noncommercial", "OpenBot Desktop", "Personal and noncommercial use only. Not open source in the OSI sense, despite the public code."],
          ],
        },
        callout: {
          title: "Company note",
          body: "If you're a company evaluating these, AGPL is usually fine when you self-host internally — the trap is only when you offer a modified version to others as a service. PolyForm is the hard line.",
        },
      },
      {
        id: "data-residency",
        heading: "Where your data actually lives",
        paragraphs: [
          "Cloud agents keep your memory on their servers, which is half the reason people leave them. Here's where each of these keeps yours:",
        ],
        table: {
          headers: ["Agent", "Where it runs", "Where it keeps your data"],
          rows: [
            ["Hermes Agent", "Your own hardware", "Persistent memory and learned skills, on your machine"],
            ["OpenClaw", "Your computer", "On your machine; you talk to it through your messengers"],
            ["ZeroClaw", "Anywhere — VPS, NAS, laptop", "On whatever box it runs on; every layer is swappable"],
            ["Eigent", "Your desktop", "Locally, organized as a multi-agent workforce"],
            ["Linger", "Your PC (incl. Apple Silicon)", "Fully local"],
            ["Jan", "Your device", "Fully on-device, zero telemetry"],
            ["Khoj", "Your server or laptop", "Your own vault: Obsidian, Notion, PDFs"],
            ["OpenBot", "Self-hosted", "Your own instance"],
            ["OpenBot Desktop", "Your desktop", "Locally, with persistent agents"],
            ["Sentient OS", "Your Mac", "On the Mac; learns your context there"],
          ],
        },
      },
      {
        id: "so-which-one",
        heading: "So which one?",
        paragraphs: [
          "Honestly? Depends on where you live digitally. A few honest pointers instead of a ranked list:",
        ],
        bullets: [
          "**One agent that gets better the longer it knows you:** Hermes Agent is the heavyweight and the obvious first stop.",
          "**Your life already happens in WhatsApp or Telegram:** OpenClaw meets you there — no new inbox to check.",
          "**Desktop people:** Eigent (work organized as an agent team) or Linger (small, stubbornly local).",
          "**You have a home server and opinions about it:** ZeroClaw.",
          "**What you actually want is an assistant over your own notes:** [Khoj](/khoj) — and if you're comparing second brains, we keep a dedicated [open-source Khoj alternatives](/alternatives/khoj/) page.",
          "**The material is sensitive:** Jan is the zero-telemetry default.",
        ],
        callout: {
          title: "A note on the two OpenBots",
          body: "The names collide: the CopilotKit one ([open.bot](https://open.bot)) is MIT and server-side; the desktop one ([openbot.run](https://openbot.run)) has a bigger agent-team vision but a noncommercial license. Pick by license if you'd ever use it at work.",
        },
      },
      {
        id: "before-you-commit",
        heading: "Before you commit",
        bullets: [
          "The license against your use case — table above.",
          "Where the memory lives — also above.",
          "Whether it accepts local weights or your own API keys. Most here do both, but confirm for the one you pick.",
        ],
        callout: {
          title: "Editorial note",
          body: "The closed products (Dots, Duet, Muse, Grok Bot) are the category markers, and we've described them in broad strokes on purpose — their feature sets change weekly and this article tracks the open-source side. Star counts come from the AltStack GitHub sync of December 27, 2026 and move daily. All ten official sites were verified live before publishing.",
        },
      },
    ],
  },
  {
    slug: "december-2026-open-source-ai-tools-drop",
    title: "The December drop: 13 open-source AI tools added this week",
    excerpt:
      "Thirteen new open-source tools joined AltStack between December 19 and 25 — from self-hosted personal agents and agent platforms to local voice studios, meeting assistants, and an AI design workspace.",
    tldr:
      "The personal-agent wave keeps growing: [Eigent](/eigent/), [Linger](/linger/), [OpenBot](/openbot/), [OpenBot Desktop](/openbot-desktop/), [ZeroClaw](/zeroclaw/), [Orca](/orca/), and [Sentient OS](/sentient-os/) all landed this week, alongside the agent platforms [Agenta](/agenta/) and [OpenTag](/opentag/) and the local-first media tools [Voicebox](/voicebox/), [OpenWhispr](/openwhispr/), [Meetily](/meetily/), and [OpenDesign](/opendesign/).",
    category: "Guides",
    publishedAt: "December 26, 2026",
    readingTime: "4 min read",
    author: "AltStack Engineering",
    relatedToolSlugs: [
      "eigent",
      "linger",
      "openbot",
      "openbot-desktop",
      "zeroclaw",
      "orca",
      "sentient-os",
      "agenta",
      "opentag",
      "voicebox",
      "openwhispr",
      "meetily",
      "opendesign",
    ],
    sections: [
      {
        id: "personal-agent-wave",
        heading: "The personal-agent wave kept building",
        paragraphs: [
          "Q4 2026's closed personal agents (OpenAI's Dots, Anthropic's Claude Duet, Meta's Muse) have open-source counterparts shipping just as fast, and seven of them joined the directory this week.",
          "[Eigent](/eigent/) is a desktop \u201cCowork\u201d that builds you a multi-agent workforce; [Linger](/linger/) is a personal agent that runs fully on your PC; [OpenBot](/openbot/) from CopilotKit is a self-hostable agent workspace, while [OpenBot Desktop](/openbot-desktop/) puts a team of persistent local agents on your desktop. [ZeroClaw](/zeroclaw/) is a tiny Rust personal assistant that runs anywhere from a VPS to a NAS, [Orca](/orca/) runs a fleet of AI bots on the coding-agent subscription you already have, and [Sentient OS](/sentient-os/) is the Mac notch AI that learns your context and hands off everyday tasks.",
        ],
      },
      {
        id: "agent-platforms",
        heading: "Platforms to run agents like a team, not a chat window",
        paragraphs: [
          "Two additions target teams who want agents wired into daily workflows rather than isolated chat tabs.",
          "[Agenta](/agenta/) is the open-source agent platform you build by chatting — agents get skills, schedules, triggers, shared workspaces, per-agent analytics, and deployment to Slack, Teams, Discord, WhatsApp, Telegram, or a website widget, self-hosted or in the cloud. [OpenTag](/opentag/) takes the channel-native route: an open-source AI coworker and agent gateway that lives inside Slack. And if you want a full visual LLM-app platform rather than an agent workspace, the long-standing pick in the directory is [Dify](/dify/) — with [Flowise](/flowise/) and [Langflow](/langflow/) as the lighter-weight options.",
        ],
      },
      {
        id: "local-voice-design",
        heading: "Local-first voice, meetings, and design",
        paragraphs: [
          "The rest of the drop pushes more creative and meeting work off the cloud.",
          "[Voicebox](/voicebox/) is a local-first AI voice studio covering cloning, TTS, dictation, and MCP; [OpenWhispr](/openwhispr/) is cross-platform local-first voice dictation and meeting transcription; [Meetily](/meetily/) is a bot-free meeting assistant that transcribes with Whisper.cpp and summarizes with Ollama, so nothing about your meetings ever leaves your machine; and [OpenDesign](/opendesign/) is a collaborative local-first AI design workspace positioned as an open alternative to Claude Design.",
        ],
      },
    ],
  },
  {
    slug: "open-source-coding-agent-stack",
    title: "Replacing Claude Code and Cursor with an Open-Source Coding Stack",
    excerpt:
      "How to split autocomplete, interactive IDE diffs, and autonomous terminal sessions across OpenCode, Cline, Continue, and Aider without paying a single vendor for all three.",
    tldr: "Keep three distinct tools rather than chasing one silver-bullet fork: run [Continue](/continue/) with a small local model for instant tab completion, keep [Cline](/cline/) inside VS Code for reviewed multi-file edits, and drop into [OpenCode](/opencode/) or [Aider](/aider/) in the terminal for test-driven refactors and clean git commits.",
    category: "Guides",
    publishedAt: "December 12, 2026",
    readingTime: "8 min read",
    author: "AltStack Engineering",
    compareUrl: "/compare/?tools=opencode,aider,cline,continue",
    stackBuilderUrl: "/stack-builder/?code=opencode&inference=ollama",
    relatedToolSlugs: [
      "opencode",
      "aider",
      "cline",
      "continue",
      "goose",
      "void",
      "tabby",
      "litellm",
    ],
    sections: [
      {
        id: "the-three-jobs",
        heading: "Split the three jobs before picking tools",
        paragraphs: [
          "Managed coding subscriptions like [Claude Code](/alternatives/claude-code/) and [Cursor](/alternatives/cursor/) bundle three completely different workloads under one monthly seat: keystroke-level tab completion (<150 ms latency), inline editor diffs with workspace context, and autonomous terminal sessions that run tests and edit ten files at once.",
          "Trying to force one heavyweight frontier model to handle all three breaks down quickly. You burn rate limits on trivial boilerplate completions, wait four seconds for single-line edits, and lose visibility into what gets pruned from your prompt window.",
          "Unbundling those jobs gives each task the cheapest, fastest runtime that fits. Local weights on a laptop GPU handle autocomplete all day for free, while flagship cloud or VPC-hosted models reserve their context budget for multi-file planning.",
        ],
        table: {
          headers: ["Workload", "Latency Target", "Recommended OSS Tool", "Model Tier"],
          rows: [
            [
              "Inline tab autocomplete",
              "Under 150 ms",
              "[Continue](/continue/) or [Tabby](/tabby/)",
              "3B–7B FIM model on [Ollama](/ollama/)",
            ],
            [
              "Interactive IDE refactoring",
              "2–6 s per step",
              "[Cline](/cline/) or [Void](/void/)",
              "Frontier API or [LiteLLM](/litellm/) routed 32B+",
            ],
            [
              "Autonomous CLI & test loops",
              "Async / multi-turn",
              "[OpenCode](/opencode/), [Aider](/aider/), or [Goose](/goose/)",
              "Reasoning model via [LiteLLM](/litellm/)",
            ],
            [
              "Untrusted execution sandbox",
              "Under 1 s boot",
              "[E2B](/e2b/) or [OpenSandbox](/opensandbox/)",
              "Applies to any automated agent",
            ],
          ],
        },
      },
      {
        id: "terminal-agents",
        heading: "In the terminal: OpenCode vs. Aider vs. Gemini CLI",
        paragraphs: [
          "Once you leave the GUI, three terminal agents behave very differently on real repositories. [OpenCode](/opencode/) runs a persistent terminal UI with side-by-side diffs and built-in Language Server Protocol (LSP) wiring, so compiler and type errors come back to the model right after an edit without waiting for you to run `tsc` or `cargo check` manually.",
          "[Aider](/aider/) remains hard to beat when working inside legacy monoliths where context tokens run tight. Its tree-sitter repository map builds a compressed index of class signatures and call sites across the repo, and every accepted patch produces a clean git commit you can revert with one `git reset`.",
          "If your team already leans heavily on Model Context Protocol servers for internal docs, Postgres schemas, or issue trackers, check out [Goose](/goose/), [Gemini CLI](/gemini-cli/), or [Qwen Code](/qwen-code/). All three treat MCP servers as native toolbelt extensions rather than afterthoughts.",
        ],
        bullets: [
          "Use [OpenCode](/opencode/) when switching between parallel sessions in the same repo with LSP diagnostics enabled.",
          "Use [Aider](/aider/) with `--watch-files` if you prefer writing `# AI?` comments in your own editor and letting the terminal runner apply patches cleanly to git.",
          "Isolate risky automated test runs inside [E2B](/e2b/) or Docker so an enthusiastic agent never drops a local database volume or runs `rm` outside the worktree.",
        ],
      },
      {
        id: "ide-layer-and-continue",
        heading: "Inside the editor: pairing Cline with Continue",
        paragraphs: [
          "Inside VS Code, teams rarely need a brand-new editor fork right away. Installing [Continue](/continue/) strictly for fill-in-the-middle (FIM) tab autocomplete and pairing it with [Cline](/cline/) for plan-and-act agent tasks covers roughly 90% of what [Cursor](/alternatives/cursor/) and [GitHub Copilot](/alternatives/github-copilot/) sell.",
          "For orgs that cannot install proprietary VS Code marketplaces cleanly or want zero Microsoft telemetry in the editor shell itself, [Void](/void/) packages the full editor fork cleanly under MIT with direct local provider settings.",
        ],
        code: {
          label: "~/.continue/config.yaml",
          lang: "yaml",
          content: `name: Local + Cloud Stack
version: 1.0.0
schema: v1

models:
  - name: Local Tab Autocomplete
    provider: ollama
    model: qwen2.5-coder:7b-base-q4_K_M
    roles:
      - autocomplete
    autocompleteOptions:
      debounceDelay: 120
      maxPromptTokens: 1024

  - name: Primary Reasoning Chat
    provider: openai
    apiBase: http://localhost:4000/v1
    apiKey: \${LITELLM_MASTER_KEY}
    model: claude-sonnet-or-local-qwen
    roles:
      - chat
      - edit`,
        },
        callout: {
          title: "Where this setup breaks",
          tone: "warning",
          body: "Do not point [Continue](/continue/) autocomplete at a 32B chat model. Chat-tuned weights lack proper FIM middle tokens and 32B checkpoints stall above 400 ms per keystroke on laptop GPUs, making typing feel sluggish. Stick to a 1.5B–7B `-base` or `-instruct` coder checkpoint.",
        },
      },
      {
        id: "routing-through-litellm",
        heading: "Route every editor through one LiteLLM gateway",
        paragraphs: [
          "The real operational trap with open coding agents is credential sprawl: one developer puts an Anthropic key in [Cline](/cline/), someone else puts a Gemini key in [OpenCode](/opencode/), and nobody tracks token spend per repo. Put [LiteLLM](/litellm/) on localhost (or a shared team host) from day one and give every editor one virtual key pointing at `http://localhost:4000/v1`.",
          "Running [LiteLLM](/litellm/) in front lets you swap OpenAI, Anthropic, Bedrock, and self-hosted [vLLM](/vllm/) weights behind stable model aliases (`fast-coder`, `deep-planner`), cap per-engineer budgets, and mirror every tool call straight into [Langfuse](/langfuse/) for debugging bad agent loops.",
        ],
      },
    ],
  },
  {
    slug: "self-hosted-rag-vector-databases-2026",
    title: "Self-Hosted RAG in 2026: Qdrant vs. Milvus vs. RAGFlow",
    excerpt:
      "Most RAG deployments fail at PDF layout parsing and metadata filtering, not cosine similarity. A practical breakdown of parsers, vector indexes, and graph retrieval.",
    tldr: "Spend 70% of your effort on layout-aware parsing ([Docling](/docling/), [MinerU](/mineru/), or [RAGFlow](/ragflow/)) before worrying about HNSW tuning. Pick [Qdrant](/qdrant/) for single-cluster Rust speed and strict payload filtering, [pgvector](/pgvector/) when you already live in Postgres under ~5M chunks, or [Milvus](/milvus/) for billion-vector sharding.",
    category: "Comparisons",
    publishedAt: "December 9, 2026",
    readingTime: "8 min read",
    author: "AltStack Engineering",
    compareUrl: "/compare/?tools=qdrant,milvus,pgvector,lancedb",
    stackBuilderUrl: "/stack-builder/?rag=qdrant&inference=vllm",
    relatedToolSlugs: [
      "qdrant",
      "milvus",
      "ragflow",
      "docling",
      "mineru",
      "marker",
      "pgvector",
      "lancedb",
    ],
    sections: [
      {
        id: "parsing-before-vectors",
        heading: "PDF parsing decides 80% of retrieval quality",
        paragraphs: [
          "Teams switching off managed stores like [Pinecone](/alternatives/pinecone/) frequently spend two weeks benchmarking embedding models while feeding their index raw `pypdf` dumps. When a two-column financial filing gets read straight across rows, or a Markdown pricing table loses its column headers across a 512-token chunk boundary, no embedding model can reconstruct what the page meant.",
          "Modern open parsers recover reading order, reconstruct tables into clean Markdown or HTML, and preserve section breadcrumbs before chunking starts. [Docling](/docling/) excels on mixed corporate DOCX, PPTX, and PDF corpora in Python pipelines, [MinerU](/mineru/) handles dense academic layouts and LaTeX math, and [Marker](/marker/) burns through thousands of standard PDFs quickly on Apple Silicon or single CUDA cards.",
        ],
        callout: {
          title: "Practical chunking rule",
          tone: "note",
          body: "Stop splitting Markdown on blind character counts. Parse headings structurally with [Docling](/docling/) or [MinerU](/mineru/), keep tables whole inside single parent chunks, and store heading paths (`Section > Subsection`) in vector payload metadata so your prompt carries context automatically.",
        },
      },
      {
        id: "qdrant-milvus-pgvector",
        heading: "Choosing the vector engine: Qdrant vs. Milvus vs. pgvector",
        paragraphs: [
          "Once documents are cleanly parsed, vector storage choices narrow down fast around operational team size, filter complexity, and corpus scale. Do not deploy Kubernetes-heavy distributed search if a single PostgreSQL extension or single-binary Rust server satisfies your p99 budget.",
        ],
        table: {
          headers: ["Engine", "Sweet Spot Scale", "Multi-Tenant Filtering", "Ops Complexity", "Pick When"],
          rows: [
            [
              "[pgvector](/pgvector/)",
              "Under 5M vectors",
              "Native SQL joins & Row-Level Security",
              "Lowest (uses existing Postgres)",
              "Strict transactional joins & ACLs matter more than raw QPS",
            ],
            [
              "[LanceDB](/lancedb/)",
              "Local / 10M+ multimodal",
              "DuckDB / DataFusion SQL predicates",
              "Very low (embedded on disk or S3)",
              "Building local desktop apps or zero-daemon batch pipelines",
            ],
            [
              "[Qdrant](/qdrant/)",
              "1M–150M vectors",
              "Pre-filtered HNSW with payload indexes & binary quantization",
              "Low (single Rust container)",
              "Need fast hybrid dense+sparse BM25 search with rich JSON filters",
            ],
            [
              "[Milvus](/milvus/)",
              "50M–1B+ vectors",
              "Partition keys + separated query/index compute nodes",
              "High (S3/MinIO, etcd, Pulsar/Woodpecker)",
              "Operating multi-team search clusters with GPU CAGRA indexing",
            ],
          ],
        },
      },
      {
        id: "all-in-one-ragflow-and-graphs",
        heading: "When to use RAGFlow or GraphRAG instead of DIY",
        paragraphs: [
          "Scraping the source corpus is the step before all of this — [Firecrawl](/firecrawl/) turns whole documentation sites into the Markdown these engines index. Building ingestion queues, chunk previewers, citation bounding-box highlights, and hybrid reranking from scratch then easily absorbs an engineering quarter. [RAGFlow](/ragflow/) packages all of those pieces behind a multi-user workbench with visual chunk inspection so domain experts can actually open a failed PDF citation and inspect where OCR misread a cell.",
          "For multi-hop questions across disconnected policies—or long-lived agent memory where facts supersede older facts—plain chunk similarity misses links between entities. [LightRAG](/lightrag/) pairs a lightweight entity graph with vector lookup for cross-document questions at a fraction of Microsoft GraphRAG's indexing token bill, while [Graphiti](/graphiti/) tracks temporal validity timestamps so agents stop quoting expired docs.",
        ],
        code: {
          label: "qdrant-hybrid-setup.py",
          lang: "python",
          content: `from qdrant_client import QdrantClient, models

client = QdrantClient(url="http://localhost:6333")

client.create_collection(
    collection_name="engineering_docs",
    vectors_config={
        "dense": models.VectorParams(
            size=1024,
            distance=models.Distance.COSINE,
            quantization_config=models.BinaryQuantization(
                binary=models.BinaryQuantizationConfig(always_ram=True)
            ),
        )
    },
    sparse_vectors_config={
        "bm25": models.SparseVectorParams(modifier=models.Modifier.IDF)
    },
)`,
        },
        bullets: [
          "Enable binary quantization in [Qdrant](/qdrant/) with oversampling when storing 1024+ dimension embeddings—it typically trims RAM ~30x while keeping recall intact after rescoring.",
          "Measure retrieval independently from generation using [Ragas](/ragas/) before shipping: track Context Precision and Context Recall on 50 real support tickets first.",
        ],
      },
    ],
  },
  {
    slug: "local-llm-inference-ollama-vllm-llamacpp",
    title: "Local LLM Inference Explained: Ollama vs. vLLM vs. llama.cpp",
    excerpt:
      "Why the engine that flies on a MacBook stalls under five concurrent users—and exact memory math for picking GGUF runners vs. PagedAttention clusters.",
    tldr: "Run [llama.cpp](/llama-cpp/) or [Ollama](/ollama/) (or [MLX LM](/mlx-lm/) on Apple Silicon) for 1–2 concurrent users and mixed CPU/GPU offloading. Switch cleanly to [vLLM](/vllm/) or [SGLang](/sglang/) the moment 5+ users or parallel agent loops share one Linux GPU box.",
    category: "Infrastructure",
    publishedAt: "December 6, 2026",
    readingTime: "7 min read",
    author: "AltStack Engineering",
    compareUrl: "/compare/?tools=ollama,vllm,llama-cpp,sglang",
    stackBuilderUrl: "/stack-builder/?inference=vllm",
    relatedToolSlugs: [
      "ollama",
      "vllm",
      "llama-cpp",
      "sglang",
      "mlx-lm",
      "exo",
      "tensorrt-llm",
      "litellm",
    ],
    sections: [
      {
        id: "workstation-vs-server",
        heading: "Single-stream speed vs. batched cluster throughput",
        paragraphs: [
          "Evaluating local inference on tokens-per-second for a single curl prompt leads teams straight into bad architecture choices. Autoregressive LLM decoding on a single stream is almost entirely memory-bandwidth bound: reading 18 GB of 4-bit weights out of VRAM for every generated token limits throughput to your GPU's GB/s ceiling.",
          "Once ten developers or an automated RAG pipeline fire requests at once, single-stream tools serialize queues or duplicate system-prompt KV caches across requests. Multi-tenant GPU engines like [vLLM](/vllm/) and [SGLang](/sglang/) eliminate those stalls through continuous batching and paged KV-cache sharing across requests, multiplying aggregate tokens/sec by 8x–20x on the exact same GPU.",
        ],
        table: {
          headers: ["Engine", "Weight Format", "Key Advantage", "Best Hardware Fit"],
          rows: [
            [
              "[llama.cpp](/llama-cpp/)",
              "GGUF (Q4_K_M, Q5_K_M, Q8)",
              "Splits layers smoothly across GPU VRAM + system RAM + CPU",
              "Consumer GPUs (8–24 GB VRAM), edge boxes, Linux/Windows/Mac",
            ],
            [
              "[Ollama](/ollama/)",
              "GGUF + OCI model registry",
              "`ollama pull` UX, auto keep-alive memory unloading, clean REST API",
              "Developer laptops and single-team internal tools",
            ],
            [
              "[MLX LM](/mlx-lm/) & [Exo](/exo/)",
              "MLX safetensors (4-bit / 8-bit)",
              "Zero-copy Apple unified memory + multi-Mac Thunderbolt sharding via [Exo](/exo/)",
              "M-series MacBook Pro / Mac Studio setups (32–512 GB unified RAM)",
            ],
            [
              "[vLLM](/vllm/)",
              "FP16, AWQ, GPTQ, FP8",
              "PagedAttention continuous batching, tensor parallelism, tool-call parsers",
              "Multi-user Linux CUDA / ROCm production servers",
            ],
            [
              "[SGLang](/sglang/)",
              "FP16, FP8, AWQ",
              "RadixAttention prefix caching & zero-overhead constrained JSON decoding",
              "Agent loops repeating long system prompts or structured schemas",
            ],
          ],
        },
      },
      {
        id: "vram-sizing-math",
        heading: "Rough VRAM sizing math that keeps you out of OOM",
        paragraphs: [
          "Weight size alone tells only half the story; KV cache grows linearly with context window and concurrent batch size. A 32B model at 4-bit quantization sits at roughly ~18–20 GB on disk, leaving almost zero room for long 32k context prompts on a single 24 GB RTX 4090 unless you shrink context length or quantize the KV cache.",
        ],
        bullets: [
          "Weights rule of thumb: `parameters_in_B * (bits / 8) * 1.1` GB overhead (e.g., 70B at 4-bit = ~42 GB just to load weights).",
          "In [llama.cpp](/llama-cpp/) and [Ollama](/ollama/), passing Q8_0 KV-cache quantization cuts context VRAM roughly in half with negligible quality drop on long coding prompts.",
          "Wait before compiling [TensorRT-LLM](/tensorrt-llm/): only invest in TensorRT engine builds once your model family is frozen and p99 latency on [vLLM](/vllm/) or [SGLang](/sglang/) is genuinely saturated.",
        ],
        code: {
          label: "vllm-production-serve.sh",
          lang: "bash",
          content: `# Serve Qwen2.5-32B-Instruct-AWQ on 2x 24GB GPUs with prefix caching
vllm serve Qwen/Qwen2.5-32B-Instruct-AWQ \\
  --tensor-parallel-size 2 \\
  --max-model-len 32768 \\
  --gpu-memory-utilization 0.92 \\
  --enable-prefix-caching \\
  --enable-auto-tool-choice \\
  --tool-call-parser hermes`,
        },
      },
      {
        id: "agent-workloads-radicache",
        heading: "Why agent pipelines favor SGLang or vLLM prefix caching",
        paragraphs: [
          "Coding agents and multi-step evaluators resend the same 4,000-token system instructions, MCP schemas, and conversation prefix on every tool turn. Without prefix caching, your GPU recomputes attention over those 4,000 tokens over and over.",
          "[SGLang](/sglang/) keeps computed KV blocks in a radix tree across requests so repeated prefixes resolve almost instantaneously. Pair it behind [LiteLLM](/litellm/) as a drop-in [OpenAI API](/alternatives/openai-api/) backend so your local cluster automatically fails back to cloud models only when self-hosted queues spike.",
        ],
      },
    ],
  },
  {
    slug: "migrating-from-langsmith-to-langfuse",
    title: "Open-Source LLM Observability: Migrating from LangSmith to Langfuse",
    excerpt:
      "How to decouple tracing from proprietary SDK decorators using OpenTelemetry, route via LiteLLM, and turn production failures into CI regression gates.",
    tldr: "Never trade one vendor decorator for another. Emit standard OpenTelemetry spans (via OpenLLMetry/OTel or [LiteLLM](/litellm/) callbacks) into self-hosted [Langfuse](/langfuse/) or [Arize Phoenix](/arize-phoenix/), pair with [Promptfoo](/promptfoo/) or [DeepEval](/deepeval/) in CI, and scan endpoints pre-release with [Garak](/garak/).",
    category: "Observability",
    publishedAt: "December 3, 2026",
    readingTime: "6 min read",
    author: "AltStack Engineering",
    compareUrl: "/compare/?tools=langfuse,arize-phoenix,opik,helicone",
    stackBuilderUrl: "/stack-builder/?obs=langfuse&inference=litellm",
    relatedToolSlugs: [
      "langfuse",
      "arize-phoenix",
      "opik",
      "helicone",
      "tensorzero",
      "litellm",
      "promptfoo",
      "garak",
    ],
    sections: [
      {
        id: "why-traces-stay-in-vpc",
        heading: "Keep prompt payloads inside your security boundary",
        paragraphs: [
          "APM spans for standard HTTP APIs mostly hold route names, SQL timings, and status codes. LLM traces hold raw customer PII, private source repositories, retrieved internal Confluence pages, and proprietary reasoning steps.",
          "Migrating off [LangSmith](/alternatives/langsmith/) stops billing shocks on high-volume multi-agent traces and keeps trace storage inside your own ClickHouse or Postgres instances under your VPC network controls.",
        ],
      },
      {
        id: "otel-over-sdk-lockin",
        heading: "Use OpenTelemetry and proxy logging instead of proprietary wrappers",
        paragraphs: [
          "The cleanest migration pattern removes proprietary SDK wrappers entirely rather than rewriting `@traceable` calls into a new vendor's decorator. Instrument your Python or TypeScript service once with OpenTelemetry OTLP export, or route outbound model traffic through [LiteLLM](/litellm/), [Helicone](/helicone/), or [TensorZero](/tensorzero/).",
          "Because [Langfuse](/langfuse/), [Arize Phoenix](/arize-phoenix/), and [Opik](/opik/) all ingest OpenTelemetry traces cleanly, your observability vendor becomes a replaceable sink configured in two environment variables.",
        ],
        table: {
          headers: ["Tool", "Primary Strength", "Storage Backend", "Best Team Fit"],
          rows: [
            [
              "[Langfuse](/langfuse/)",
              "Trace UI + versioned prompt registry + datasets",
              "Postgres + ClickHouse + S3",
              "Product teams managing prompts, cost dashboards, and eval datasets together",
            ],
            [
              "[Arize Phoenix](/arize-phoenix/)",
              "Embedding UMAP drift analysis & OTel trace inspection",
              "Local SQLite or PostgreSQL",
              "RAG & ML engineers debugging retrieval clusters and chunk quality",
            ],
            [
              "[Opik](/opik/)",
              "High-throughput experiment comparison & CI pytest hooks",
              "ClickHouse + MySQL",
              "Teams running rapid prompt/model sweep matrices on golden datasets",
            ],
            [
              "[TensorZero](/tensorzero/)",
              "Rust inference gateway + logging + online A/B experimentation",
              "ClickHouse",
              "Infra teams unifying gateway routing, feedback collection, and fine-tune exports",
            ],
          ],
        },
        code: {
          label: "otel-to-langfuse.env",
          lang: "bash",
          content: `# Point standard OTLP/HTTP trace exporters at self-hosted Langfuse
OTEL_EXPORTER_OTLP_ENDPOINT="https://langfuse.internal.company/api/public/otel"
OTEL_EXPORTER_OTLP_HEADERS="Authorization=Basic $(printf 'pk-lf-...:sk-lf-...' | base64 -w0)"`,
        },
      },
      {
        id: "traces-to-ci-gates",
        heading: "Turn broken production traces into CI pull-request gates",
        paragraphs: [
          "Dashboards nobody opens until an incident occurs do not ship better agents. Once production failures hit [Langfuse](/langfuse/), filter for thumbs-down user signals, empty tool arguments, or schema validation retries, and promote 25–100 bad turns straight into a versioned dataset.",
          "Wire [Promptfoo](/promptfoo/) or [DeepEval](/deepeval/) into GitHub Actions so prompt edits run against those real regressions before merging. Before shipping customer-facing bots, run [Garak](/garak/) against your staging endpoint to surface jailbreak and prompt-leak regressions automatically.",
        ],
        callout: {
          title: "Watch payload sizes early",
          tone: "warning",
          body: "Logging base64 images or 100 KB retrieved PDF blobs directly inside every span will fill small Postgres disks quickly. Configure S3/MinIO blob offloading cleanly on [Langfuse](/langfuse/) v3+ so ClickHouse and Postgres store metadata while raw blobs sit in object storage.",
        },
      },
    ],
  },
  {
    slug: "private-ai-search-perplexica-searxng",
    title: "Building a Private Perplexity Alternative with Perplexica and SearXNG",
    excerpt:
      "Wire meta-search, deep Markdown scraping, and local LLM synthesis on one Docker network—plus where SearXNG IP throttling bites and how to fix it.",
    tldr: "Pair [SearXNG](/searxng/) (for zero-tracking search across 70+ engines) with [Perplexica](/perplexica/) for a private [Perplexity](/alternatives/perplexity/) UI, and attach [Crawl4AI](/crawl4ai/) or [Firecrawl](/firecrawl/) when snippets alone cut off code examples and pricing tables.",
    category: "Tutorials",
    publishedAt: "November 29, 2026",
    readingTime: "6 min read",
    author: "AltStack Engineering",
    compareUrl: "/compare/?tools=perplexica,searxng,firecrawl,crawl4ai",
    stackBuilderUrl: "/stack-builder/?chat=perplexica&inference=ollama",
    relatedToolSlugs: [
      "perplexica",
      "searxng",
      "firecrawl",
      "crawl4ai",
      "jina-reader",
      "agentset",
      "open-webui",
      "ollama",
    ],
    sections: [
      {
        id: "two-layer-search-architecture",
        heading: "Why separating search from synthesis keeps search private",
        paragraphs: [
          "Answer engines feel magical mostly because they run two ordinary stages well: rewriting a conversational question into targeted keyword queries, then fetching and summarizing top sources with inline citations. By hosting [SearXNG](/searxng/) internally alongside [Perplexica](/perplexica/), neither upstream search engines nor cloud model SaaS logs your research queries.",
          "Better yet, the exact same [SearXNG](/searxng/) container can double as live web grounding inside [Open WebUI](/open-webui/) and coding agents like [OpenCode](/opencode/) over MCP.",
        ],
      },
      {
        id: "docker-compose-setup",
        heading: "Working Docker Compose blueprint (with JSON search enabled)",
        paragraphs: [
          "By default, [SearXNG](/searxng/) disables `format=json` to prevent public abuse—which causes [Perplexica](/perplexica/) and [Open WebUI](/open-webui/) queries to fail with `403 Forbidden` right after startup. Always mount a `settings.yml` enabling both `html` and `json` under `search.formats`.",
        ],
        code: {
          label: "docker-compose.yml",
          lang: "yaml",
          content: `services:
  searxng:
    image: searxng/searxng:latest
    container_name: searxng
    ports:
      - "8080:8080"
    volumes:
      - ./searxng:/etc/searxng:rw
    environment:
      - SEARXNG_BASE_URL=http://searxng:8080/
    restart: unless-stopped

  perplexica:
    image: itzcrazykns1337/perplexica:latest
    container_name: perplexica
    depends_on:
      - searxng
    ports:
      - "3000:3000"
    environment:
      - SEARXNG_API_URL=http://searxng:8080
      - OLLAMA_API_URL=http://host.docker.internal:11434
    restart: unless-stopped`,
        },
        callout: {
          title: "Watch out for cloud VPS IP blocks",
          tone: "warning",
          body: "Running [SearXNG](/searxng/) on a shared Hetzner, AWS, or DigitalOcean IP triggers CAPTCHAs from Google and Bing within hours. Disable rate-limited engines in `settings.yml`, prefer DuckDuckGo/Brave/Wikipedia/arXiv/GitHub engines for dev queries, or run [SearXNG](/searxng/) over your residential home server.",
        },
      },
      {
        id: "deep-page-fetching",
        heading: "Going beyond shallow snippets with Crawl4AI and Firecrawl",
        paragraphs: [
          "Search engine snippets are only 25–40 words long. When an agent researches library release notes, pricing matrices, or API docs rendered by client-side React, snippet-only synthesis hallucinates missing parameters.",
          "Wire [Crawl4AI](/crawl4ai/), [Firecrawl](/firecrawl/), or [Jina Reader](/jina-reader/) to fetch the top 3–5 search hits cleanly as Markdown before passing context to your [Ollama](/ollama/) model. For internal company PDFs combined with web results, layer in [Agentset](/agentset/) or [SurfSense](/surfsense/) as dedicated research notebooks.",
        ],
        bullets: [
          "Choose [Firecrawl](/firecrawl/) when you need full subpage crawling and Pydantic/Zod JSON extraction queues replacing [Apify](/alternatives/apify/).",
          "Choose [Crawl4AI](/crawl4ai/) for lightweight Python Playwright scraping with built-in BM25 Markdown pruning that strips navbars and footers before counting tokens.",
        ],
      },
    ],
  },
  {
    slug: "offline-voice-ai-stack-kokoro-handy",
    title: "The 100% Offline Voice AI Stack: Kokoro, Chatterbox, and Handy",
    excerpt:
      "Dictate straight into any app with whisper.cpp, transcribe multi-speaker meetings with WhisperX, and synthesize natural speech via Kokoro, Orpheus TTS, and LiveKit Agents.",
    tldr: "Install [Handy](/handy/) (backed by [whisper.cpp](/whisper-cpp/)) for push-to-talk local dictation replacing [Wispr Flow](/alternatives/wispr-flow/), use [WhisperX](/whisperx/) for timestamped meeting transcripts, and serve [Kokoro FastAPI](/kokoro-fastapi/) (CPU/light GPU) or [Orpheus TTS](/orpheus-tts/) + [Chatterbox](/chatterbox/) locally to replace [ElevenLabs](/alternatives/elevenlabs/).",
    category: "Local-First",
    publishedAt: "November 24, 2026",
    readingTime: "7 min read",
    author: "AltStack Engineering",
    compareUrl: "/compare/?tools=kokoro-fastapi,chatterbox,orpheus-tts,piper",
    stackBuilderUrl: "/stack-builder/?chat=open-webui&inference=ollama",
    relatedToolSlugs: [
      "handy",
      "whisper-cpp",
      "whisperx",
      "faster-whisper",
      "kokoro-fastapi",
      "chatterbox",
      "orpheus-tts",
      "livekit-agents",
    ],
    sections: [
      {
        id: "offline-dictation",
        heading: "Push-to-talk dictation without streaming microphones to the cloud",
        paragraphs: [
          "Voice dictation replaces tedious typing inside AI coding terminals faster than any keyboard shortcut, yet most desktop dictation apps upload every spoken thought—including credentials read aloud and sensitive customer notes—to third-party audio APIs.",
          "[Handy](/handy/) solves that cleanly with a tiny cross-platform Rust/Tauri app powered by [whisper.cpp](/whisper-cpp/) and NVIDIA Parakeet weights. Press a global hotkey, speak naturally into any terminal, editor, or Slack window, and transcribed text pastes locally in under half a second with zero network sockets opened.",
        ],
        bullets: [
          "Run `large-v3-turbo` quantized on Apple Metal or CUDA when dictating technical code symbols and mixed languages.",
          "For batch meeting recordings, switch to [WhisperX](/whisperx/) or [Faster Whisper](/faster-whisper/): [WhisperX](/whisperx/) aligns word timestamps with wav2vec2 phonemes and attaches speaker diarization tags (`SPEAKER_00`, `SPEAKER_01`).",
        ],
      },
      {
        id: "choosing-tts-engine",
        heading: "Local TTS tradeoffs: Kokoro vs. Piper vs. Chatterbox vs. Orpheus",
        paragraphs: [
          "Open-weights speech synthesis caught up dramatically to [ElevenLabs](/alternatives/elevenlabs/) in natural prosody, though each engine makes sharp tradeoffs between CPU footprint, voice cloning, and emotional expression.",
        ],
        table: {
          headers: ["Engine", "Parameters / Footprint", "Voice Cloning", "Latency / Hardware", "Best Fit"],
          rows: [
            [
              "[Piper TTS](/piper/)",
              "VITS ONNX (~60 MB)",
              "Pre-trained speakers",
              "Faster than real-time on Raspberry Pi CPU",
              "Ultra-light IoT, Home Assistant, low-power embedded boxes",
            ],
            [
              "[Kokoro FastAPI](/kokoro-fastapi/)",
              "82M params",
              "Voice blending presets",
              "Real-time on CPU; >10x real-time on any GPU",
              "Drop-in `/v1/audio/speech` backend for [Open WebUI](/open-webui/)",
            ],
            [
              "[Chatterbox](/chatterbox/)",
              "500M params (MIT)",
              "Zero-shot from 5s clip + emotion exaggeration",
              "Sub-second on 8 GB consumer GPU",
              "MIT-licensed expressive dubbing and custom brand voices",
            ],
            [
              "[Orpheus TTS](/orpheus-tts/)",
              "Llama-3B backbone",
              "Zero-shot + `<laugh>` / `<sigh>` tags",
              "~100–200 ms streaming via [vLLM](/vllm/) / [llama.cpp](/llama-cpp/)",
              "Interactive real-time conversational voice agents",
            ],
          ],
        },
        code: {
          label: "kokoro-tts-test.sh",
          lang: "bash",
          content: `# Run Kokoro FastAPI cleanly with OpenAI-compatible audio endpoint
docker run -d --gpus all -p 8880:8880 ghcr.io/remsky/kokoro-fastapi-gpu:latest

curl -s http://localhost:8880/v1/audio/speech \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "kokoro",
    "input": "Deploying local voice tools keeps audio off external APIs.",
    "voice": "af_sky",
    "response_format": "mp3"
  }' --output sample.mp3`,
        },
      },
      {
        id: "realtime-voice-agents",
        heading: "Wiring full duplex voice agents with LiveKit or Pipecat",
        paragraphs: [
          "Chaining REST STT -> LLM -> TTS by hand sounds trivial until a user interrupts the bot mid-sentence and your pipeline keeps talking over stale audio buffers. Full-duplex conversation requires Voice Activity Detection (VAD), acoustic echo cancellation, turn-end prediction, and instant stream cancellation.",
          "If you are shipping web or SIP telephony voice bots, build the transport layer on [LiveKit Agents](/livekit-agents/) or [Pipecat](/pipecat/). Both stream audio frames over WebRTC and plug directly into local [Faster Whisper](/faster-whisper/), [Ollama](/ollama/), and [Kokoro FastAPI](/kokoro-fastapi/) / [Orpheus TTS](/orpheus-tts/) without routing audio through cloud speech vendors.",
        ],
        callout: {
          title: "Latency budget tip",
          tone: "note",
          body: "In real-time WebRTC agents, wait for the first comma or sentence boundary from the LLM stream before calling [Kokoro FastAPI](/kokoro-fastapi/) or [Orpheus TTS](/orpheus-tts/). Streaming sentence-by-sentence keeps voice-to-voice response latency under 700 ms on local hardware.",
        },
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
