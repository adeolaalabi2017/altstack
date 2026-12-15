import { LAB_DETAILS } from "./labs-details";

export type LabOpenness = "Open-Weight & OSS" | "Hybrid (OSS + API)" | "Proprietary";

export interface LabModelOrTool {
  name: string;
  type: "Open-Weight" | "Open-Source" | "Proprietary";
  description: string;
  toolSlug?: string;
  alternativeSlug?: string;
  repoUrl?: string;
}

export interface AILab {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  founded: string;
  valuation: string;
  overview: string[];
  websiteUrl: string;
  githubOrg?: string;
  openness: LabOpenness;
  focus: string[];
  popularModelsAndTools: LabModelOrTool[];
  accentColor: string;
  iconKey: string;
}

const RAW_AI_LABS: Omit<AILab, "founded" | "valuation" | "overview">[] = [
  {
    slug: "anthropic",
    name: "Anthropic",
    tagline: "AI safety & frontier reasoning lab behind Claude and MCP.",
    description:
      "Frontier AI research lab building Claude models, Claude Code, and the open-source Model Context Protocol (MCP) standard.",
    websiteUrl: "https://www.anthropic.com",
    githubOrg: "anthropics",
    openness: "Hybrid (OSS + API)",
    focus: ["Foundation Models", "Coding Agents", "Safety", "MCP"],
    popularModelsAndTools: [
      {
        name: "Claude",
        type: "Proprietary",
        description: "Frontier reasoning and coding assistant family (Opus, Sonnet, Haiku).",
        alternativeSlug: "claude",
      },
      {
        name: "Claude Code",
        type: "Proprietary",
        description: "Agentic terminal coding harness for multi-file edits and git workflows.",
        alternativeSlug: "claude-code",
      },
      {
        name: "MCP Reference Servers",
        type: "Open-Source",
        description: "Open standard & reference servers connecting AI models to local tools and data.",
        toolSlug: "mcp-servers",
      },
    ],
    accentColor: "#d97757",
    iconKey: "claude",
  },
  {
    slug: "google-deepmind",
    name: "Google DeepMind",
    tagline: "Frontier multimodal research lab behind Gemini and open Gemma weights.",
    description:
      "Google's AI research lab building Gemini, Veo, Imagen, AlphaFold, and the open-weight Gemma model family.",
    websiteUrl: "https://deepmind.google",
    githubOrg: "google-gemini",
    openness: "Hybrid (OSS + API)",
    focus: ["Foundation Models", "Multimodal", "Science", "Coding Agents"],
    popularModelsAndTools: [
      {
        name: "Gemini CLI",
        type: "Open-Source",
        description: "Open-source terminal coding agent with native MCP and codebase context.",
        toolSlug: "gemini-cli",
      },
      {
        name: "Gemma",
        type: "Open-Weight",
        description: "Lightweight open-weight models runnable locally via Ollama and llama.cpp.",
        repoUrl: "https://github.com/google-deepmind/gemma",
      },
      {
        name: "NotebookLM",
        type: "Proprietary",
        description: "Source-grounded AI research notebook with audio overviews.",
        alternativeSlug: "notebooklm",
      },
    ],
    accentColor: "#4285f4",
    iconKey: "lab-google-deepmind",
  },
  {
    slug: "meta",
    name: "Meta",
    tagline: "FAIR & GenAI research behind Llama open-weight models.",
    description:
      "Pioneer of open-weight frontier language and vision models including Llama, Code Llama, and Segment Anything (SAM).",
    websiteUrl: "https://ai.meta.com",
    githubOrg: "meta-llama",
    openness: "Open-Weight & OSS",
    focus: ["Foundation Models", "Open-Weight", "Vision", "Speech"],
    popularModelsAndTools: [
      {
        name: "Llama",
        type: "Open-Weight",
        description: "Flagship open-weight LLM family powering local Ollama and vLLM deployments.",
        repoUrl: "https://github.com/meta-llama/llama-models",
      },
      {
        name: "Segment Anything (SAM)",
        type: "Open-Source",
        description: "Zero-shot image and video segmentation foundation model.",
        repoUrl: "https://github.com/facebookresearch/sam2",
      },
    ],
    accentColor: "#0668e1",
    iconKey: "lab-meta",
  },
  {
    slug: "mistral",
    name: "Mistral",
    tagline: "European frontier lab known for Mistral, Mixtral, and Codestral.",
    description:
      "Paris-based AI lab shipping both Apache-2.0 open-weight models and enterprise APIs for code, reasoning, and edge inference.",
    websiteUrl: "https://mistral.ai",
    githubOrg: "mistralai",
    openness: "Hybrid (OSS + API)",
    focus: ["Foundation Models", "Open-Weight", "Coding"],
    popularModelsAndTools: [
      {
        name: "Mistral & Mixtral",
        type: "Open-Weight",
        description: "Dense and Mixture-of-Experts open-weight models for local and vLLM serving.",
        repoUrl: "https://github.com/mistralai/mistral-inference",
      },
      {
        name: "Codestral & Devstral",
        type: "Open-Weight",
        description: "Specialized open coding and software-engineering agent models.",
        repoUrl: "https://github.com/mistralai/mistral-vibe",
      },
    ],
    accentColor: "#f97316",
    iconKey: "lab-mistral",
  },
  {
    slug: "alibaba-qwen",
    name: "Alibaba (Qwen)",
    tagline: "Creators of the Qwen, Qwen-Coder, and Wan2.1 open-weight ecosystems.",
    description:
      "Alibaba's AI research team behind the Qwen language/coding/VL model family and Wan2.1 video generation.",
    websiteUrl: "https://qwenlm.github.io",
    githubOrg: "QwenLM",
    openness: "Open-Weight & OSS",
    focus: ["Foundation Models", "Coding Agents", "Video", "Open-Weight"],
    popularModelsAndTools: [
      {
        name: "Qwen Code",
        type: "Open-Source",
        description: "Terminal coding agent optimized for Qwen-Coder and multi-provider APIs.",
        toolSlug: "qwen-code",
      },
      {
        name: "Wan2.1",
        type: "Open-Source",
        description: "Open-source text-to-video and image-to-video foundation model suite.",
        toolSlug: "wan2-1",
      },
      {
        name: "Qwen3 / Qwen2.5-Coder",
        type: "Open-Weight",
        description: "Top-performing Apache-2.0 open-weight reasoning and coding models.",
        repoUrl: "https://github.com/QwenLM/Qwen3",
      },
    ],
    accentColor: "#615ced",
    iconKey: "qwen-code",
  },
  {
    slug: "nvidia",
    name: "NVIDIA",
    tagline: "AI compute, TensorRT-LLM, NeMo Guardrails, and Nemotron models.",
    description:
      "Hardware and software leader providing TensorRT-LLM, NeMo Guardrails, Garak, and open Nemotron weights.",
    websiteUrl: "https://www.nvidia.com/en-us/ai/",
    githubOrg: "NVIDIA",
    openness: "Hybrid (OSS + API)",
    focus: ["Inference", "Guardrails", "Robotics", "Open-Weight"],
    popularModelsAndTools: [
      {
        name: "TensorRT-LLM",
        type: "Open-Source",
        description: "High-throughput NVIDIA GPU inference compiler and serving runtime.",
        toolSlug: "tensorrt-llm",
      },
      {
        name: "NeMo Guardrails",
        type: "Open-Source",
        description: "Programmable topical, safety, and tool-execution rails for LLM agents.",
        toolSlug: "nemo-guardrails",
      },
      {
        name: "Garak",
        type: "Open-Source",
        description: "Automated LLM vulnerability and red-teaming scanner.",
        toolSlug: "garak",
      },
    ],
    accentColor: "#76b900",
    iconKey: "nemo-guardrails",
  },
  {
    slug: "xai",
    name: "xAI",
    tagline: "Frontier AI lab behind Grok and open-weight Grok-1.",
    description:
      "AI research company building the Grok family of reasoning and real-time models, plus the open-weight Grok-1 release.",
    websiteUrl: "https://x.ai",
    githubOrg: "xai-org",
    openness: "Hybrid (OSS + API)",
    focus: ["Foundation Models", "Reasoning", "Real-Time"],
    popularModelsAndTools: [
      {
        name: "Grok",
        type: "Proprietary",
        description: "Frontier reasoning and multimodal model family with live web/X grounding.",
      },
      {
        name: "Grok-1",
        type: "Open-Weight",
        description: "314B parameter Mixture-of-Experts open-weight base model.",
        repoUrl: "https://github.com/xai-org/grok-1",
      },
    ],
    accentColor: "#e5e5e5",
    iconKey: "lab-xai",
  },
  {
    slug: "zai",
    name: "Z.ai (formerly Zhipu AI)",
    tagline: "Creators of GLM open-weight models and ChatGLM.",
    description:
      "AI lab building the GLM-4 / GLM-4.5 open-weight reasoning, coding, and multimodal model series.",
    websiteUrl: "https://z.ai",
    githubOrg: "zai-org",
    openness: "Hybrid (OSS + API)",
    focus: ["Foundation Models", "Open-Weight", "Agents"],
    popularModelsAndTools: [
      {
        name: "GLM-4 / ChatGLM",
        type: "Open-Weight",
        description: "Bilingual open-weight foundation and tool-calling model family.",
        repoUrl: "https://github.com/zai-org/GLM-4",
      },
      {
        name: "CogVideoX",
        type: "Open-Weight",
        description: "Open-weight text-to-video diffusion transformer.",
        repoUrl: "https://github.com/zai-org/CogVideo",
      },
    ],
    accentColor: "#3b82f6",
    iconKey: "lab-zai",
  },
  {
    slug: "tencent-hunyuan",
    name: "Tencent (Hunyuan)",
    tagline: "Open-weight HunyuanVideo, Hunyuan3D, and Hunyuan-Large models.",
    description:
      "Tencent's foundation model lab shipping open-weight video, 3D mesh, and Mixture-of-Experts language models.",
    websiteUrl: "https://hunyuan.tencent.com",
    githubOrg: "Tencent",
    openness: "Hybrid (OSS + API)",
    focus: ["Video", "3D Generation", "Foundation Models", "Open-Weight"],
    popularModelsAndTools: [
      {
        name: "HunyuanVideo",
        type: "Open-Weight",
        description: "High-fidelity open-weight video generation model integrated into ComfyUI.",
        repoUrl: "https://github.com/Tencent-Hunyuan/HunyuanVideo",
      },
      {
        name: "Hunyuan3D",
        type: "Open-Weight",
        description: "Open-weight image-to-3D and text-to-3D textured asset generator.",
        repoUrl: "https://github.com/Tencent-Hunyuan/Hunyuan3D-2",
      },
    ],
    accentColor: "#0ea5e9",
    iconKey: "lab-tencent-hunyuan",
  },
  {
    slug: "black-forest-labs",
    name: "Black Forest Labs",
    tagline: "Creators of FLUX open-weight image generation models.",
    description:
      "Generative media lab founded by Stable Diffusion architects, building the FLUX.1 and FLUX.2 image model family.",
    websiteUrl: "https://bfl.ai",
    githubOrg: "black-forest-labs",
    openness: "Hybrid (OSS + API)",
    focus: ["Image Generation", "Open-Weight", "Diffusion"],
    popularModelsAndTools: [
      {
        name: "FLUX.1 [schnell] / [dev]",
        type: "Open-Weight",
        description: "Industry-standard open-weight image generation models for ComfyUI and Forge.",
        repoUrl: "https://github.com/black-forest-labs/flux",
      },
    ],
    accentColor: "#f59e0b",
    iconKey: "lab-black-forest-labs",
  },
  {
    slug: "cohere",
    name: "Cohere",
    tagline: "Enterprise LLMs, Command R, Embed, and Rerank.",
    description:
      "Enterprise AI lab focused on RAG, multilingual embeddings, reranking, and open-weight Command R / Aya models.",
    websiteUrl: "https://cohere.com",
    githubOrg: "cohere-ai",
    openness: "Hybrid (OSS + API)",
    focus: ["Enterprise", "RAG", "Embeddings", "Open-Weight"],
    popularModelsAndTools: [
      {
        name: "Command R / Aya",
        type: "Open-Weight",
        description: "Open-weight multilingual and tool-use models for enterprise RAG.",
        repoUrl: "https://github.com/cohere-ai/cohere-toolkit",
      },
      {
        name: "Cohere Rerank",
        type: "Proprietary",
        description: "Cross-encoder reranking API for hybrid search pipelines.",
      },
    ],
    accentColor: "#39594d",
    iconKey: "lab-cohere",
  },
  {
    slug: "databricks",
    name: "Databricks",
    tagline: "Data + AI platform behind DBRX, MLflow, and Unity Catalog.",
    description:
      "Enterprise data intelligence platform behind the open-weight DBRX MoE model and open-source MLflow.",
    websiteUrl: "https://www.databricks.com",
    githubOrg: "databricks",
    openness: "Hybrid (OSS + API)",
    focus: ["Enterprise", "Data", "Observability", "Open-Weight"],
    popularModelsAndTools: [
      {
        name: "MLflow",
        type: "Open-Source",
        description: "Open-source experiment tracking, model registry, and LLM evaluation.",
        repoUrl: "https://github.com/mlflow/mlflow",
      },
      {
        name: "DBRX",
        type: "Open-Weight",
        description: "132B parameter open-weight Mixture-of-Experts foundation model.",
        repoUrl: "https://github.com/databricks/dbrx",
      },
    ],
    accentColor: "#ff3621",
    iconKey: "lab-databricks",
  },
  {
    slug: "minimax",
    name: "MiniMax",
    tagline: "Multimodal lab behind MiniMax-M1/M2, Hailuo Video, and Speech.",
    description:
      "AI lab building long-context open-weight reasoning models alongside Hailuo video and voice synthesis.",
    websiteUrl: "https://www.minimax.io",
    githubOrg: "MiniMax-AI",
    openness: "Hybrid (OSS + API)",
    focus: ["Foundation Models", "Video", "Voice", "Open-Weight"],
    popularModelsAndTools: [
      {
        name: "MiniMax-01 / M1",
        type: "Open-Weight",
        description: "Open-weight lightning-attention models with million-token context.",
        repoUrl: "https://github.com/MiniMax-AI/MiniMax-01",
      },
      {
        name: "Hailuo Video & Speech",
        type: "Proprietary",
        description: "High-motion video generation and multilingual voice synthesis.",
      },
    ],
    accentColor: "#ec4899",
    iconKey: "lab-minimax",
  },
  {
    slug: "moonshot",
    name: "Moonshot",
    tagline: "Creators of Kimi, Kimi K2 open-weight MoE, and Moonlight.",
    description:
      "AI lab behind the Kimi assistant and open-weight Kimi K2 agentic Mixture-of-Experts models.",
    websiteUrl: "https://www.moonshot.cn",
    githubOrg: "MoonshotAI",
    openness: "Hybrid (OSS + API)",
    focus: ["Foundation Models", "Agents", "Open-Weight"],
    popularModelsAndTools: [
      {
        name: "Kimi K2",
        type: "Open-Weight",
        description: "Trillion-parameter open-weight MoE model tuned for coding and tool use.",
        repoUrl: "https://github.com/MoonshotAI/Kimi-K2",
      },
    ],
    accentColor: "#6366f1",
    iconKey: "lab-moonshot",
  },
  {
    slug: "stepfun",
    name: "StepFun",
    tagline: "Multimodal lab behind Step-Audio, Step-Video, and Step-1/2.",
    description:
      "AI research lab releasing open-weight Step-Audio and Step-Video multimodal foundation models.",
    websiteUrl: "https://www.stepfun.com",
    githubOrg: "stepfun-ai",
    openness: "Hybrid (OSS + API)",
    focus: ["Multimodal", "Audio", "Video", "Open-Weight"],
    popularModelsAndTools: [
      {
        name: "Step-Audio",
        type: "Open-Weight",
        description: "Open-weight end-to-end speech understanding and generation model.",
        repoUrl: "https://github.com/stepfun-ai/Step-Audio",
      },
      {
        name: "Step-Video-T2V",
        type: "Open-Weight",
        description: "30B open-weight text-to-video generation model.",
        repoUrl: "https://github.com/stepfun-ai/Step-Video-T2V",
      },
    ],
    accentColor: "#14b8a6",
    iconKey: "lab-stepfun",
  },
  {
    slug: "sakana-ai",
    name: "Sakana AI",
    tagline: "Tokyo-based lab pioneering evolutionary model merging & AI Scientist.",
    description:
      "Nature-inspired AI research lab known for The AI Scientist, Darwin Gödel Machine, and evolutionary model merging.",
    websiteUrl: "https://sakana.ai",
    githubOrg: "SakanaAI",
    openness: "Open-Weight & OSS",
    focus: ["Research", "Autonomous Science", "Model Merging"],
    popularModelsAndTools: [
      {
        name: "The AI Scientist",
        type: "Open-Source",
        description: "Automated scientific discovery, experimentation, and paper-writing pipeline.",
        repoUrl: "https://github.com/SakanaAI/AI-Scientist",
      },
      {
        name: "Evolutionary Model Merge",
        type: "Open-Source",
        description: "Open toolkit for combining weights across domains without gradient training.",
        repoUrl: "https://github.com/SakanaAI/evolutionary-model-merge",
      },
    ],
    accentColor: "#ef4444",
    iconKey: "lab-sakana-ai",
  },
  {
    slug: "xiaomi",
    name: "Xiaomi",
    tagline: "Consumer tech & AI lab behind MiMo open-weight reasoning models.",
    description:
      "Xiaomi's LLM team releasing open-weight MiMo reasoning, audio, and edge-device models.",
    websiteUrl: "https://www.mi.com",
    githubOrg: "XiaomiMiMo",
    openness: "Hybrid (OSS + API)",
    focus: ["Edge AI", "Reasoning", "Open-Weight"],
    popularModelsAndTools: [
      {
        name: "MiMo-7B",
        type: "Open-Weight",
        description: "Open-weight 7B reasoning model trained for math and code.",
        repoUrl: "https://github.com/XiaomiMiMo/MiMo",
      },
    ],
    accentColor: "#ff6900",
    iconKey: "lab-xiaomi",
  },
  {
    slug: "meituan",
    name: "Meituan",
    tagline: "Applied AI lab behind LongCat open-weight models.",
    description:
      "Meituan's AI research group building LongCat-Flash open-weight MoE models and agentic infrastructure.",
    websiteUrl: "https://www.meituan.com",
    githubOrg: "meituan-longcat",
    openness: "Hybrid (OSS + API)",
    focus: ["Foundation Models", "Agents", "Open-Weight"],
    popularModelsAndTools: [
      {
        name: "LongCat-Flash",
        type: "Open-Weight",
        description: "Open-weight Mixture-of-Experts model optimized for fast agentic inference.",
        repoUrl: "https://github.com/meituan-longcat/LongCat-Flash-Chat",
      },
    ],
    accentColor: "#ffc300",
    iconKey: "lab-meituan",
  },
  {
    slug: "together-ai",
    name: "Together AI",
    tagline: "Open-source AI cloud, FlashAttention, and RedPajama.",
    description:
      "Cloud platform for running and fine-tuning open-weight models, plus open datasets like RedPajama.",
    websiteUrl: "https://www.together.ai",
    githubOrg: "togethercomputer",
    openness: "Hybrid (OSS + API)",
    focus: ["Inference Cloud", "Fine-Tuning", "Open Datasets"],
    popularModelsAndTools: [
      {
        name: "RedPajama",
        type: "Open-Source",
        description: "Open-source pretraining dataset recipes for reproducible LLMs.",
        repoUrl: "https://github.com/togethercomputer/RedPajama-Data",
      },
      {
        name: "Together Inference",
        type: "Proprietary",
        description: "High-speed serverless API for Llama, Qwen, and FLUX.",
      },
    ],
    accentColor: "#2563eb",
    iconKey: "lab-together-ai",
  },
  {
    slug: "baseten",
    name: "Baseten",
    tagline: "GPU inference infrastructure and open-source Truss model packaging.",
    description:
      "Production ML inference platform and creators of the open-source Truss model deployment framework.",
    websiteUrl: "https://www.baseten.co",
    githubOrg: "basetenlabs",
    openness: "Hybrid (OSS + API)",
    focus: ["Inference", "MLOps", "Model Packaging"],
    popularModelsAndTools: [
      {
        name: "Truss",
        type: "Open-Source",
        description: "Open-source Python framework for packaging and serving ML models in Docker.",
        repoUrl: "https://github.com/basetenlabs/truss",
      },
    ],
    accentColor: "#10b981",
    iconKey: "lab-baseten",
  },
  {
    slug: "cognition",
    name: "Cognition",
    tagline: "Applied AI lab behind Devin and Windsurf.",
    description:
      "Autonomous software engineering lab building Devin, the AI software engineer.",
    websiteUrl: "https://cognition.ai",
    openness: "Proprietary",
    focus: ["Coding Agents", "Autonomous Software"],
    popularModelsAndTools: [
      {
        name: "Devin",
        type: "Proprietary",
        description: "Autonomous cloud software engineering agent with shell, editor, and browser.",
        alternativeSlug: "claude-code",
      },
    ],
    accentColor: "#14b8a6",
    iconKey: "lab-cognition",
  },
  {
    slug: "replit",
    name: "Replit",
    tagline: "Browser IDE & Replit Agent for full-stack app generation.",
    description:
      "Cloud development platform and Replit Agent turning natural language prompts into deployed web apps.",
    websiteUrl: "https://replit.com",
    githubOrg: "replit",
    openness: "Proprietary",
    focus: ["App Builders", "Coding Agents", "Cloud IDE"],
    popularModelsAndTools: [
      {
        name: "Replit Agent",
        type: "Proprietary",
        description: "Full-stack app builder with managed database, auth, and instant deploy.",
        alternativeSlug: "lovable",
      },
    ],
    accentColor: "#f26207",
    iconKey: "lab-replit",
  },
  {
    slug: "runway",
    name: "Runway",
    tagline: "Generative video & world-model research lab (Gen-3 / Gen-4).",
    description:
      "Applied AI media company behind Gen-3 Alpha, Gen-4 video generation, and Act-One character performance.",
    websiteUrl: "https://runwayml.com",
    openness: "Proprietary",
    focus: ["Video Generation", "World Models", "Creative"],
    popularModelsAndTools: [
      {
        name: "Gen-4 / Gen-3 Alpha",
        type: "Proprietary",
        description: "Consistent character and camera-controlled AI video generation.",
        alternativeSlug: "midjourney",
      },
    ],
    accentColor: "#8b5cf6",
    iconKey: "lab-runway",
  },
  {
    slug: "kling",
    name: "Kling",
    tagline: "Kuaishou's high-motion AI video & image generation platform.",
    description:
      "Video generation lab producing Kling 1.6/2.0 text-to-video, image-to-video, and lip-sync models.",
    websiteUrl: "https://klingai.com",
    openness: "Proprietary",
    focus: ["Video Generation", "Image Generation"],
    popularModelsAndTools: [
      {
        name: "Kling Video",
        type: "Proprietary",
        description: "Physics-aware 1080p video synthesis with motion brush and camera control.",
        alternativeSlug: "midjourney",
      },
    ],
    accentColor: "#22c55e",
    iconKey: "lab-kling",
  },
  {
    slug: "elevenlabs",
    name: "ElevenLabs",
    tagline: "Voice AI research lab for speech synthesis, cloning, and dubbing.",
    description:
      "Leading proprietary voice AI platform for expressive TTS, zero-shot voice cloning, and conversational agents.",
    websiteUrl: "https://elevenlabs.io",
    openness: "Proprietary",
    focus: ["Voice", "TTS", "Dubbing"],
    popularModelsAndTools: [
      {
        name: "ElevenLabs Speech & Dubbing",
        type: "Proprietary",
        description: "Low-latency multilingual voice synthesis and video dubbing API.",
        alternativeSlug: "elevenlabs",
      },
    ],
    accentColor: "#f4f3ee",
    iconKey: "elevenlabs",
  },
  {
    slug: "heygen",
    name: "HeyGen",
    tagline: "AI avatar video generation and multilingual lip-sync translation.",
    description:
      "Video platform creating photorealistic talking avatars and localized video dubbing.",
    websiteUrl: "https://www.heygen.com",
    openness: "Proprietary",
    focus: ["Video Avatars", "Dubbing", "Enterprise"],
    popularModelsAndTools: [
      {
        name: "HeyGen Studio & Interactive Avatar",
        type: "Proprietary",
        description: "Real-time streaming avatars and automated video translation.",
      },
    ],
    accentColor: "#6366f1",
    iconKey: "lab-heygen",
  },
  {
    slug: "synthesia",
    name: "Synthesia",
    tagline: "Enterprise AI video communications and training avatars.",
    description:
      "AI video platform turning scripts and slide decks into presenter-led training videos.",
    websiteUrl: "https://www.synthesia.io",
    openness: "Proprietary",
    focus: ["Video Avatars", "Enterprise"],
    popularModelsAndTools: [
      {
        name: "Synthesia Express",
        type: "Proprietary",
        description: "Browser-based AI avatar studio with 140+ languages.",
      },
    ],
    accentColor: "#3b82f6",
    iconKey: "lab-synthesia",
  },
  {
    slug: "krea",
    name: "Krea",
    tagline: "Real-time AI image, video, and 3D creative canvas.",
    description:
      "Interactive creative suite offering real-time canvas generation, upscaling, and model training.",
    websiteUrl: "https://www.krea.ai",
    openness: "Proprietary",
    focus: ["Image Generation", "Video", "Creative"],
    popularModelsAndTools: [
      {
        name: "Krea Realtime & Enhancer",
        type: "Proprietary",
        description: "Sub-second interactive canvas drawing and high-res upscaling.",
        alternativeSlug: "midjourney",
      },
    ],
    accentColor: "#a855f7",
    iconKey: "lab-krea",
  },
  {
    slug: "gamma",
    name: "Gamma (Gama)",
    tagline: "AI-native workspace for presentations, docs, and webpages.",
    description:
      "Generative presentation and document design platform turning outlines into formatted decks.",
    websiteUrl: "https://gamma.app",
    openness: "Proprietary",
    focus: ["Productivity", "Presentations", "Design"],
    popularModelsAndTools: [
      {
        name: "Gamma",
        type: "Proprietary",
        description: "One-click deck, document, and landing-page generator.",
      },
    ],
    accentColor: "#8b5cf6",
    iconKey: "lab-gamma",
  },
  {
    slug: "genspark",
    name: "Genspark.ai",
    tagline: "AI search & Sparkpage synthesis workspace.",
    description:
      "Multi-agent search and research workspace generating structured Sparkpages and autonomous tasks.",
    websiteUrl: "https://www.genspark.ai",
    openness: "Proprietary",
    focus: ["AI Search", "Agents", "Research"],
    popularModelsAndTools: [
      {
        name: "Genspark Super Agent",
        type: "Proprietary",
        description: "Multi-agent research, slide generation, and fact-checked Sparkpages.",
        alternativeSlug: "perplexity",
      },
    ],
    accentColor: "#0ea5e9",
    iconKey: "lab-genspark",
  },
  {
    slug: "world-labs",
    name: "World Labs",
    tagline: "Spatial intelligence lab founded by Fei-Fei Li.",
    description:
      "Spatial AI lab building Large World Models (LWMs) that generate interactive 3D scenes from single images.",
    websiteUrl: "https://www.worldlabs.ai",
    openness: "Proprietary",
    focus: ["Spatial AI", "3D Worlds", "Research"],
    popularModelsAndTools: [
      {
        name: "Marble / Large World Models",
        type: "Proprietary",
        description: "Interactive, physics-consistent 3D world generation from prompts or photos.",
      },
    ],
    accentColor: "#f59e0b",
    iconKey: "lab-world-labs",
  },
  {
    slug: "physical-intelligence",
    name: "Physical Intelligence",
    tagline: "General-purpose robot foundation models (π0).",
    description:
      "Robotics AI lab building generalist vision-language-action (VLA) models for physical manipulation.",
    websiteUrl: "https://www.physicalintelligence.company",
    githubOrg: "Physical-Intelligence",
    openness: "Hybrid (OSS + API)",
    focus: ["Robotics", "VLA Models", "Embodied AI"],
    popularModelsAndTools: [
      {
        name: "π0 (Pi-Zero) / OpenPI",
        type: "Open-Weight",
        description: "Open-source vision-language-action model checkpoints and training code.",
        repoUrl: "https://github.com/Physical-Intelligence/openpi",
      },
    ],
    accentColor: "#ef4444",
    iconKey: "lab-physical-intelligence",
  },
  {
    slug: "skild-ai",
    name: "Skild AI",
    tagline: "Scalable general-purpose robotics brain across embodiments.",
    description:
      "Robotics foundation model company training shared omni-bodied control policies.",
    websiteUrl: "https://www.skild.ai",
    openness: "Proprietary",
    focus: ["Robotics", "Embodied AI"],
    popularModelsAndTools: [
      {
        name: "Skild Brain",
        type: "Proprietary",
        description: "Cross-embodiment manipulation and locomotion foundation model.",
      },
    ],
    accentColor: "#6366f1",
    iconKey: "lab-skild-ai",
  },
  {
    slug: "applied-intuition",
    name: "Applied Intuition",
    tagline: "Simulation & AI software for autonomous vehicles and defense.",
    description:
      "Autonomous systems platform providing synthetic simulation, perception, and vehicle OS tooling.",
    websiteUrl: "https://www.appliedintuition.com",
    openness: "Proprietary",
    focus: ["Autonomous Vehicles", "Simulation", "Robotics"],
    popularModelsAndTools: [
      {
        name: "Simian & Vehicle OS",
        type: "Proprietary",
        description: "Physics-based simulation and ADAS/AV validation suite.",
      },
    ],
    accentColor: "#3b82f6",
    iconKey: "lab-applied-intuition",
  },
  {
    slug: "ssi",
    name: "Safe Superintelligence (SSI)",
    tagline: "Pure-research lab dedicated to safe superintelligence.",
    description:
      "Research-only AI lab co-founded by Ilya Sutskever focused solely on building safe superintelligence.",
    websiteUrl: "https://ssi.inc",
    openness: "Proprietary",
    focus: ["Safety", "Frontier Research"],
    popularModelsAndTools: [
      {
        name: "SSI Research",
        type: "Proprietary",
        description: "Long-horizon frontier safety and capability research program.",
      },
    ],
    accentColor: "#e5e5e5",
    iconKey: "lab-ssi",
  },
  {
    slug: "thinking-machines",
    name: "Thinking Machines",
    tagline: "AI research & product lab founded by Mira Murati.",
    description:
      "Research lab focused on customizable, understandable, and widely usable multimodal AI systems.",
    websiteUrl: "https://thinkingmachines.ai",
    openness: "Proprietary",
    focus: ["Foundation Models", "Research", "Alignment"],
    popularModelsAndTools: [
      {
        name: "Tinker",
        type: "Proprietary",
        description: "Flexible fine-tuning and customization platform for frontier models.",
      },
    ],
    accentColor: "#14b8a6",
    iconKey: "lab-thinking-machines",
  },
  {
    slug: "reflection",
    name: "Reflection",
    tagline: "Autonomous coding & superintelligent agent research lab.",
    description:
      "AI lab founded by former DeepMind researchers building autonomous software-engineering agents.",
    websiteUrl: "https://reflection.ai",
    openness: "Proprietary",
    focus: ["Coding Agents", "RL", "Reasoning"],
    popularModelsAndTools: [
      {
        name: "Asimov",
        type: "Proprietary",
        description: "Codebase-understanding and autonomous engineering agent.",
      },
    ],
    accentColor: "#8b5cf6",
    iconKey: "lab-reflection",
  },
  {
    slug: "sierra",
    name: "Sierra",
    tagline: "Enterprise conversational AI agents for customer experience.",
    description:
      "Platform for building brand-safe, action-taking customer service AI agents.",
    websiteUrl: "https://sierra.ai",
    openness: "Proprietary",
    focus: ["Enterprise", "Customer Agents"],
    popularModelsAndTools: [
      {
        name: "Sierra Agent OS",
        type: "Proprietary",
        description: "Goal-oriented enterprise customer experience agent platform.",
      },
    ],
    accentColor: "#10b981",
    iconKey: "lab-sierra",
  },
  {
    slug: "decagon",
    name: "Decagon",
    tagline: "AI customer support agents with Agent Operating Procedures.",
    description:
      "Enterprise support automation platform turning plain-English policies into auditable AI workflows.",
    websiteUrl: "https://decagon.ai",
    openness: "Proprietary",
    focus: ["Enterprise", "Customer Agents"],
    popularModelsAndTools: [
      {
        name: "Agent Operating Procedures (AOPs)",
        type: "Proprietary",
        description: "Deterministic guardrails and workflow engine for support agents.",
      },
    ],
    accentColor: "#3b82f6",
    iconKey: "lab-decagon",
  },
  {
    slug: "abridge",
    name: "Abridge",
    tagline: "Clinical AI platform for real-time medical documentation.",
    description:
      "Healthcare AI lab converting clinician-patient conversations into structured EHR notes.",
    websiteUrl: "https://www.abridge.com",
    openness: "Proprietary",
    focus: ["Healthcare", "Speech", "Enterprise"],
    popularModelsAndTools: [
      {
        name: "Abridge Clinical Ambient AI",
        type: "Proprietary",
        description: "Real-time medical transcription and linked-evidence clinical notes.",
      },
    ],
    accentColor: "#0ea5e9",
    iconKey: "lab-abridge",
  },
  {
    slug: "eliseai",
    name: "EliseAI",
    tagline: "Vertical AI agents for housing and healthcare operations.",
    description:
      "Applied AI company automating leasing, resident communications, and healthcare scheduling.",
    websiteUrl: "https://www.eliseai.com",
    openness: "Proprietary",
    focus: ["Enterprise", "Voice", "Vertical AI"],
    popularModelsAndTools: [
      {
        name: "EliseAI Voice & Messaging Agents",
        type: "Proprietary",
        description: "Multichannel voice, SMS, and email automation for property and care ops.",
      },
    ],
    accentColor: "#6366f1",
    iconKey: "lab-eliseai",
  },
  {
    slug: "surge-ai",
    name: "Surge AI",
    tagline: "High-signal RLHF, red-teaming, and frontier evaluation data.",
    description:
      "Data & RLHF platform powering post-training, coding benchmarks, and safety evaluations for frontier labs.",
    websiteUrl: "https://www.surgehq.ai",
    openness: "Proprietary",
    focus: ["RLHF", "Evaluations", "Data"],
    popularModelsAndTools: [
      {
        name: "Surge RLHF & Eval Platform",
        type: "Proprietary",
        description: "Expert human preference, coding, and adversarial red-teaming data.",
      },
    ],
    accentColor: "#f97316",
    iconKey: "lab-surge-ai",
  },
];

export const AI_LABS: AILab[] = RAW_AI_LABS.map((lab) => {
  const details = LAB_DETAILS[lab.slug];
  return {
    ...lab,
    founded: details?.founded ?? "—",
    valuation: details?.valuation ?? "—",
    overview: details?.overview ?? [lab.description],
  };
});

export function getLabBySlug(slug: string): AILab | undefined {
  return AI_LABS.find((l) => l.slug === slug);
}
