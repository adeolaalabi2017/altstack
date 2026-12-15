export interface LabDetailMeta {
  founded: string;
  valuation: string;
  overview: string[];
}

export const LAB_DETAILS: Record<string, LabDetailMeta> = {
  anthropic: {
    founded: "2021",
    valuation: "$61.5B+",
    overview: [
      "Anthropic was founded in 2021 in San Francisco by former OpenAI research leaders Dario and Daniela Amodei to focus on frontier AI safety, interpretability, and reliable alignment.",
      "Its flagship Claude family (Opus, Sonnet, Haiku) and Claude Code terminal agent are widely used for complex software engineering, long-context reasoning, and enterprise tool use. On the open-source front, Anthropic authored the Model Context Protocol (MCP) and maintains reference MCP servers.",
    ],
  },
  "google-deepmind": {
    founded: "2010 (merged 2023)",
    valuation: "Alphabet subsidiary",
    overview: [
      "Formed from the 2023 merger of DeepMind (founded 2010 in London) and Google Brain, Google DeepMind leads Alphabet's frontier AI research across reasoning, multimodal generation, and scientific discovery.",
      "Its flagship proprietary models include Gemini, Veo, Imagen, and AlphaFold, while its open-source contributions include the Gemma open-weight model family and Gemini CLI terminal coding agent.",
    ],
  },
  meta: {
    founded: "2013 (FAIR)",
    valuation: "Public (NASDAQ: META)",
    overview: [
      "Meta's Fundamental AI Research (FAIR) and GenAI groups have anchored the open-weight AI ecosystem since releasing Llama in 2023, enabling teams worldwide to run frontier-class models on their own hardware.",
      "Beyond the Llama language and multimodal model family, Meta has open-sourced Segment Anything (SAM), PyTorch, and SeamlessM4T—powering local Ollama, vLLM, and llama.cpp deployments.",
    ],
  },
  mistral: {
    founded: "2023",
    valuation: "$6.2B",
    overview: [
      "Founded in Paris in April 2023 by former DeepMind and Meta researchers, Mistral AI is Europe's leading frontier model lab, balancing permissive Apache-2.0 open-weight releases with commercial enterprise APIs.",
      "Its best-known releases include Mistral 7B, Mixtral Mixture-of-Experts models, Codestral for code completion, and Devstral for autonomous software engineering.",
    ],
  },
  "alibaba-qwen": {
    founded: "2023 (Qwen)",
    valuation: "Alibaba Group subsidiary",
    overview: [
      "Alibaba's Qwen team has become one of the most prolific contributors to open-weight AI, releasing Apache-2.0 models across reasoning, coding, vision-language, and audio.",
      "Standout releases include the Qwen3 and Qwen2.5-Coder families, the Qwen Code terminal agent, and the Wan2.1 open-source video generation suite.",
    ],
  },
  nvidia: {
    founded: "1993",
    valuation: "Public (NASDAQ: NVDA)",
    overview: [
      "NVIDIA powers the vast majority of AI training and inference clusters globally while also shipping critical open-source serving, guardrail, and security software.",
      "Its top AI software and model releases include TensorRT-LLM for high-throughput GPU inference, NeMo Guardrails, the Garak LLM red-teaming scanner, and open Nemotron weights.",
    ],
  },
  xai: {
    founded: "2023",
    valuation: "$50B+",
    overview: [
      "Founded by Elon Musk in 2023, xAI builds the Grok family of reasoning and multimodal models trained on massive Colossus GPU clusters with real-time web and X grounding.",
      "xAI also released Grok-1, a 314B-parameter Mixture-of-Experts base model under Apache-2.0, contributing one of the largest open-weight MoE checkpoints.",
    ],
  },
  zai: {
    founded: "2019",
    valuation: "$3B+",
    overview: [
      "Originally spun out of Tsinghua University as Zhipu AI and later rebranded to Z.ai, the lab builds bilingual foundation models, autonomous agents, and multimodal video systems.",
      "Its flagship open-weight releases include the GLM-4 / ChatGLM language family and CogVideoX for text-to-video generation.",
    ],
  },
  "tencent-hunyuan": {
    founded: "2023 (Hunyuan)",
    valuation: "Tencent subsidiary",
    overview: [
      "Tencent's Hunyuan foundation model lab develops large-scale Mixture-of-Experts language models alongside state-of-the-art open-weight video and 3D generation systems.",
      "Its most popular open-weight releases—HunyuanVideo and Hunyuan3D—are widely adopted inside ComfyUI and local creative pipelines.",
    ],
  },
  "black-forest-labs": {
    founded: "2024",
    valuation: "$1B+",
    overview: [
      "Founded in Freiburg by key creators of Stable Diffusion, Black Forest Labs specializes in frontier generative image and video architectures.",
      "Its FLUX.1 ([schnell], [dev], [pro]) and FLUX.2 models quickly became the open-weight standard for photorealistic image generation and typography rendering.",
    ],
  },
  cohere: {
    founded: "2019",
    valuation: "$5.5B",
    overview: [
      "Founded in Toronto by Aidan Gomez, Nick Frosst, and Ivan Zhang, Cohere builds enterprise-grade language, embedding, and reranking models tailored for private cloud and VPC deployments.",
      "Its best-known models include the open-weight Command R / Aya multilingual series and Cohere Embed / Rerank for production RAG.",
    ],
  },
  databricks: {
    founded: "2013",
    valuation: "$62B",
    overview: [
      "Databricks builds the unified Lakehouse data and AI platform, combining Apache Spark, Delta Lake, and Mosaic AI for enterprise model training and serving.",
      "Its key open contributions include MLflow for experiment tracking and LLM evaluation, alongside the 132B-parameter open-weight DBRX Mixture-of-Experts model.",
    ],
  },
  minimax: {
    founded: "2021",
    valuation: "$2.5B+",
    overview: [
      "Founded in Shanghai in 2021, MiniMax builds multimodal foundation models spanning long-context text reasoning, Hailuo video generation, and expressive speech synthesis.",
      "Its open-weight MiniMax-01 and M1 releases introduced lightning attention for million-token context windows.",
    ],
  },
  moonshot: {
    founded: "2023",
    valuation: "$3.3B+",
    overview: [
      "Founded in 2023 by Yang Zhilin, Moonshot AI built the Kimi assistant—known for pioneering ultra-long context windows—and later expanded into agentic coding.",
      "Its open-weight Kimi K2 trillion-parameter Mixture-of-Experts release is widely used for coding and multi-step tool-calling benchmarks.",
    ],
  },
  stepfun: {
    founded: "2023",
    valuation: "$2B+",
    overview: [
      "Founded in 2023 by former Microsoft Research Asia chief scientist Jiang Daxin, StepFun focuses on multimodal foundation models across text, audio, and video.",
      "Its open-weight Step-Audio and Step-Video-T2V releases provide strong end-to-end speech and 30B video generation capabilities.",
    ],
  },
  "sakana-ai": {
    founded: "2023",
    valuation: "$1.5B+",
    overview: [
      "Founded in Tokyo by former Google researchers David Ha and Llion Jones, Sakana AI applies nature-inspired collective intelligence and evolutionary algorithms to AI.",
      "Its notable open-source releases include The AI Scientist for automated research and Evolutionary Model Merge for combining weights without gradient training.",
    ],
  },
  xiaomi: {
    founded: "2010 (LLM 2023)",
    valuation: "Public (HKEX: 1810)",
    overview: [
      "Xiaomi's AI and LLM division develops compact, high-efficiency reasoning and multimodal models designed to run across smartphones, vehicles, and smart home devices.",
      "Its open-weight MiMo-7B release demonstrated strong math and coding reasoning at a 7B parameter footprint.",
    ],
  },
  meituan: {
    founded: "2010 (LongCat 2025)",
    valuation: "Public (HKEX: 3690)",
    overview: [
      "Meituan's AI research team builds large-scale Mixture-of-Experts models and agentic infrastructure powering real-time logistics, search, and customer assistants.",
      "Its open-weight LongCat-Flash series focuses on low-latency, high-throughput agentic inference.",
    ],
  },
  "together-ai": {
    founded: "2022",
    valuation: "$3.3B",
    overview: [
      "Together AI operates a high-speed cloud platform for running, fine-tuning, and scaling open-weight models, backed by FlashAttention and custom GPU kernels.",
      "Alongside serverless inference for Llama, Qwen, and FLUX, Together AI open-sourced the RedPajama pretraining dataset.",
    ],
  },
  baseten: {
    founded: "2019",
    valuation: "$825M+",
    overview: [
      "Baseten provides dedicated GPU inference infrastructure for production AI teams running custom, fine-tuned, and open-weight models at low latency.",
      "It also maintains Truss, an open-source Python framework for packaging and serving ML models in Docker.",
    ],
  },
  cognition: {
    founded: "2023",
    valuation: "$4B+",
    overview: [
      "Cognition is an applied AI lab building autonomous software engineering agents, best known for launching Devin.",
      "Devin pairs a persistent shell, code editor, and browser to plan and execute multi-file engineering tasks, PRs, and migrations.",
    ],
  },
  replit: {
    founded: "2016",
    valuation: "$1.16B+",
    overview: [
      "Replit operates a browser-based collaborative IDE and cloud deployment platform used by millions of developers and builders.",
      "Its Replit Agent turns natural-language prompts into full-stack applications with managed databases, authentication, and one-click hosting.",
    ],
  },
  runway: {
    founded: "2018",
    valuation: "$4B+",
    overview: [
      "Runway is an applied AI media company that helped pioneer latent diffusion and now leads commercial AI video generation.",
      "Its Gen-3 Alpha and Gen-4 models offer fine-grained camera control, consistent characters, and Act-One performance capture.",
    ],
  },
  kling: {
    founded: "2024 (Kuaishou)",
    valuation: "Kuaishou subsidiary",
    overview: [
      "Developed by Kuaishou's AI team, Kling is a high-motion video and image generation platform known for strong physical realism.",
      "Kling 1.6 and 2.0 support 1080p text-to-video, image-to-video, motion brushes, and lip-sync generation.",
    ],
  },
  elevenlabs: {
    founded: "2022",
    valuation: "$3.3B",
    overview: [
      "ElevenLabs is a voice AI research company building ultra-realistic speech synthesis, zero-shot voice cloning, and automated video dubbing.",
      "Its low-latency Flash and Multilingual v2 models power conversational voice agents, audiobooks, and localization workflows.",
    ],
  },
  heygen: {
    founded: "2020",
    valuation: "$500M+",
    overview: [
      "HeyGen builds AI video avatar and localization software for marketing, sales, and training teams.",
      "Its flagship features include photorealistic talking avatars, real-time interactive streaming avatars, and multilingual lip-sync translation.",
    ],
  },
  synthesia: {
    founded: "2017",
    valuation: "$2.1B",
    overview: [
      "Founded in London in 2017, Synthesia is an enterprise AI video communications platform used to turn scripts and slides into presenter-led training videos.",
      "It supports 140+ languages, custom digital twins, and enterprise governance controls.",
    ],
  },
  krea: {
    founded: "2022",
    valuation: "$500M+",
    overview: [
      "Krea builds a real-time generative AI canvas for designers, illustrators, and creative directors.",
      "Its flagship tools include sub-second interactive canvas drawing, high-resolution image/video upscaling, and custom LoRA style training.",
    ],
  },
  gamma: {
    founded: "2020",
    valuation: "$2.1B+",
    overview: [
      "Gamma (often searched as Gama) is an AI-native workspace for generating presentations, documents, and webpages from short outlines.",
      "It replaces manual slide formatting with responsive card layouts, themes, and one-click web publishing.",
    ],
  },
  genspark: {
    founded: "2023",
    valuation: "$530M+",
    overview: [
      "Genspark.ai builds a multi-agent AI search and synthesis workspace that compiles live web research into structured Sparkpages.",
      "Its Super Agent orchestrates parallel research, slide creation, and fact-checked summaries.",
    ],
  },
  "world-labs": {
    founded: "2024",
    valuation: "$1B+",
    overview: [
      "Founded by AI pioneer Fei-Fei Li and colleagues in 2024, World Labs focuses on spatial intelligence and Large World Models (LWMs).",
      "Its Marble system generates interactive, physics-consistent 3D scenes from single images or text prompts.",
    ],
  },
  "physical-intelligence": {
    founded: "2024",
    valuation: "$2.4B",
    overview: [
      "Physical Intelligence (Pi) builds general-purpose vision-language-action (VLA) foundation models for robots.",
      "Its flagship π0 (Pi-Zero) model and open-source OpenPI release enable robots to perform dexterous manipulation across diverse tasks.",
    ],
  },
  "skild-ai": {
    founded: "2023",
    valuation: "$4.5B+",
    overview: [
      "Founded by CMU roboticists Deepak Pathak and Abhinav Gupta, Skild AI trains scalable omni-bodied foundation models for robotics.",
      "The Skild Brain generalizes manipulation and locomotion policies across quadrupeds, humanoids, and industrial arms.",
    ],
  },
  "applied-intuition": {
    founded: "2017",
    valuation: "$6B+",
    overview: [
      "Applied Intuition provides physics-based simulation, synthetic data, and vehicle OS software for autonomous vehicles, trucking, and defense.",
      "Its Simian platform validates perception and planning stacks at scale before real-world deployment.",
    ],
  },
  ssi: {
    founded: "2024",
    valuation: "$32B",
    overview: [
      "Safe Superintelligence (SSI) was co-founded in 2024 by Ilya Sutskever, Daniel Gross, and Daniel Levy as a pure-research lab with a single goal: safe superintelligence.",
      "Unlike commercial product labs, SSI operates without near-term consumer or enterprise product cycles.",
    ],
  },
  "thinking-machines": {
    founded: "2025",
    valuation: "$10B+",
    overview: [
      "Founded by former OpenAI CTO Mira Murati, Thinking Machines Lab focuses on building customizable, understandable, and widely usable multimodal AI.",
      "Its Tinker platform provides flexible fine-tuning and post-training infrastructure for frontier models.",
    ],
  },
  reflection: {
    founded: "2024",
    valuation: "$555M+",
    overview: [
      "Founded by former DeepMind researchers Misha Laskin and Ioannis Antonoglou, Reflection builds autonomous coding and superintelligent agent systems.",
      "Its Asimov agent focuses on deep codebase understanding and end-to-end software engineering.",
    ],
  },
  sierra: {
    founded: "2023",
    valuation: "$4.5B",
    overview: [
      "Co-founded by Bret Taylor and Clay Bavor, Sierra builds enterprise conversational AI agents for customer experience.",
      "Sierra's Agent OS connects to backend CRMs and order systems with strict brand-safety and policy guardrails.",
    ],
  },
  decagon: {
    founded: "2023",
    valuation: "$1.5B+",
    overview: [
      "Decagon builds AI customer support agents powered by Agent Operating Procedures (AOPs)—turning plain-English policies into auditable workflows.",
      "Enterprise teams use Decagon to resolve chat, email, and voice support tickets with deterministic guardrails.",
    ],
  },
  abridge: {
    founded: "2018",
    valuation: "$2.75B+",
    overview: [
      "Abridge builds clinical ambient AI that converts doctor-patient conversations into structured Electronic Health Record (EHR) notes in real time.",
      "Its linked-evidence architecture ties every clinical summary directly back to the underlying audio transcript.",
    ],
  },
  eliseai: {
    founded: "2017",
    valuation: "$1B+",
    overview: [
      "EliseAI builds vertical conversational AI agents for housing operations and healthcare scheduling.",
      "Its voice, SMS, and email agents automate leasing inquiries, resident support, and patient appointment workflows.",
    ],
  },
  "surge-ai": {
    founded: "2020",
    valuation: "$1B+ (bootstrapped)",
    overview: [
      "Surge AI provides high-signal human preference data, coding benchmarks, and adversarial red-teaming for frontier AI labs.",
      "Its RLHF and evaluation pipelines power post-training alignment for leading commercial and open-weight models.",
    ],
  },
};
