"use client";

import React, { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import type { Tool } from "@/data/types";

function getQuickstartCommand(tool: Tool): string {
  const known: Record<string, string> = {
    ollama: "curl -fsSL https://ollama.com/install.sh | sh && ollama run qwen3",
    "open-webui":
      "docker run -d -p 3000:8080 -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main",
    opencode: "npm install -g opencode-ai && opencode",
    aider: "pip install aider-install && aider-install",
    cline: "code --install-extension saoudrizwan.claude-dev",
    continue: "code --install-extension Continue.continue",
    vllm: "pip install vllm && vllm serve Qwen/Qwen2.5-32B-Instruct",
    litellm: "pip install 'litellm[proxy]' && litellm --model ollama/qwen3",
    qdrant: "docker run -d -p 6333:6333 qdrant/qdrant",
    langfuse:
      "git clone https://github.com/langfuse/langfuse.git && cd langfuse && docker compose up -d",
    crawl4ai: "pip install -U crawl4ai && crawl4ai-setup",
    firecrawl:
      "git clone https://github.com/firecrawl/firecrawl.git && cd firecrawl && docker compose up -d",
    dify: "git clone https://github.com/langgenius/dify.git && cd dify/docker && docker compose up -d",
    promptfoo: "npx promptfoo@latest init && npx promptfoo@latest eval",
    librechat:
      "git clone https://github.com/danny-avila/LibreChat.git && cd LibreChat && docker compose up -d",
  };
  if (known[tool.slug]) return known[tool.slug];

  if (tool.tags.includes("python")) {
    return `pip install ${tool.slug}  # or: git clone ${tool.repoUrl}.git`;
  }
  if (tool.tags.includes("typescript") && tool.tags.includes("cli")) {
    return `npx ${tool.slug}  # repo: ${tool.repoSlug}`;
  }
  return `git clone ${tool.repoUrl}.git`;
}

export function ToolQuickstart({ tool }: { tool: Tool }) {
  const [copied, setCopied] = useState(false);
  const cmd = getQuickstartCommand(tool);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="rounded-xl border border-border bg-card p-3.5 space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-mono text-muted-foreground">
          <Terminal className="size-3.5 text-primary" />
          <span>Quickstart</span>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 text-xs text-primary hover:underline cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="size-3" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto rounded-lg border border-border/80 bg-background px-3 py-2 font-mono text-xs text-foreground">
        <code>$ {cmd}</code>
      </pre>
    </div>
  );
}
