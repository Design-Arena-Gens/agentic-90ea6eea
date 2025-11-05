"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Share2,
  Sparkles,
  Database,
  ArrowRight,
  Workflow,
  Lock,
  Layers,
  MessageSquareText,
  CloudLightning,
  Orbit,
  ShieldCheck,
  PlugZap,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";

const providers = [
  {
    name: "OpenAI",
    description: "Hyper-personal chat completions for frontline teams.",
    latency: "120ms avg latency",
    capability: "GPT-4o + custom tools",
    icon: CloudLightning,
    accent: "from-neon-blue/80 via-white/10 to-surface-800",
  },
  {
    name: "Anthropic",
    description: "Long-form reasoning and compliance-first workflows.",
    latency: "Guided guardrails",
    capability: "Claude 3.5 Sonnet",
    icon: Brain,
    accent: "from-neon-pink/80 via-white/10 to-surface-800",
  },
  {
    name: "Gemini",
    description: "Realtime, multi-modal multimodal experiences.",
    latency: "Realtime streaming",
    capability: "Gemini 1.5 Pro",
    icon: Orbit,
    accent: "from-neon-cyan/80 via-white/10 to-surface-800",
  },
  {
    name: "Self-hosted Agent",
    description: "Internal orchestration with Airflow & custom tools.",
    latency: "Linked to internal APIs",
    capability: "Agent kit + Retrieval",
    icon: PlugZap,
    accent: "from-white/30 via-white/10 to-surface-800",
  },
];

const knowledgeMoments = [
  {
    title: "Policy exception granted",
    source: "SuccessOps channel",
    impact: "Available to every assistant with regulated customers flag.",
    timestamp: "08:24 UTC",
    focus: "Compliance",
  },
  {
    title: "New onboarding flow launched",
    source: "Product huddle recap",
    impact: "Playbooks updated for onboarding conversations within 90s.",
    timestamp: "10:42 UTC",
    focus: "Enablement",
  },
  {
    title: "Breakthrough prompt for voice handoff",
    source: "Gemini realtime cockpit",
    impact: "Synced to VoiceOps + field agents instantly.",
    timestamp: "12:05 UTC",
    focus: "Automation",
  },
  {
    title: "API degradation alert",
    source: "Monitoring agent",
    impact: "All assistants pause bookings & surface fallback path.",
    timestamp: "14:11 UTC",
    focus: "Reliability",
  },
];

const pulseStreams = [
  "Context Mirror™",
  "Unified Memory Layer",
  "Compliance Snapshots",
  "Realtime Sync Mesh",
  "Vector Federation",
  "Conversation Trails",
];

const loops = [
  {
    label: "Handshake",
    description: "New insight captured inside any LLM chat.",
  },
  {
    label: "Enrichment",
    description: "Structured + vectorized with entity awareness.",
  },
  {
    label: "Broadcast",
    description: "Synced to knowledge mesh & subscribed agents.",
  },
  {
    label: "Recall",
    description: "Immediate reuse across every provider.",
  },
];

const benefits = [
  {
    title: "One Memory Graph",
    description:
      "Every agent writes to the same real-time graph so context and outcomes never fragment across vendors.",
    icon: Layers,
  },
  {
    title: "Enforced Guardrails",
    description:
      "Granular access lanes and human-reviewed checkpoints keep captured knowledge safe yet discoverable.",
    icon: ShieldCheck,
  },
  {
    title: "Live Transcript Sync",
    description:
      "Streaming transcripts create live annotations that flow into your automations within seconds.",
    icon: MessageSquareText,
  },
  {
    title: "Auto-Routing Insights",
    description:
      "Route breakthroughs to squads, platforms, or custom webhooks without writing a single integration.",
    icon: Workflow,
  },
];

export default function Home() {
  const [activeProvider, setActiveProvider] = useState(0);

  return (
    <main className="relative min-h-screen overflow-hidden pb-24">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-24 top-12 h-[520px] w-[520px] rounded-full bg-neon-blue/20 blur-3xl" />
        <div className="absolute bottom-0 right-12 h-[420px] w-[420px] rounded-full bg-neon-pink/20 blur-3xl" />
        <div className="absolute left-1/2 top-[40%] h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-neon-cyan/15 blur-3xl" />
      </div>

      <section className="relative mx-auto flex max-w-7xl flex-col gap-16 px-6 pt-28 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface-800/60 p-10 shadow-glow-md backdrop-blur-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-60" />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80">
                <Sparkles className="h-4 w-4 text-neon-cyan" />
                Synchronize every agent you run
              </div>
              <h1 className="text-balance text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
                The command center for living AI knowledge.
              </h1>
              <p className="text-lg text-white/70 sm:text-xl">
                Connect your favorite LLM providers to a singular mesh that
                shares context instantly. What gets solved in one conversation is
                stored, tagged, and ready to deploy in every other interaction.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-blue to-neon-cyan px-6 py-3 text-sm font-semibold text-surface-900 shadow-glow-sm transition hover:shadow-glow-md">
                  Launch Control Surface
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70 sm:text-sm">
                  <Share2 className="h-4 w-4 text-neon-pink" />
                  Two-way knowledge sync across every model
                </div>
              </div>
            </div>
            <div className="relative flex items-center justify-center">
              <motion.div
                className="relative aspect-square w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-surface-900/60 shadow-glow-md"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 via-transparent to-neon-pink/10" />
                <div className="relative flex h-full flex-col justify-between p-8">
                  <div className="flex items-center justify-between text-white/70">
                    <span className="text-xs uppercase tracking-[0.2em] text-white/60">
                      Live Knowledge Mesh
                    </span>
                    <RefreshCw className="h-4 w-4 animate-spin-slow text-neon-cyan/80" />
                  </div>
                  <div className="space-y-6">
                    <motion.div
                      className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md"
                      animate={{ opacity: [0.75, 1, 0.75] }}
                      transition={{ duration: 5, repeat: Infinity }}
                    >
                      <div className="flex items-center justify-between text-xs text-white/60">
                        <span>Shared Memory Feed</span>
                        <span>{pulseStreams[activeProvider]}</span>
                      </div>
                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          className="h-full w-1/2 rounded-full bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-pink"
                          animate={{ x: ["-20%", "70%", "-20%"] }}
                          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        />
                      </div>
                    </motion.div>
                    <div className="grid gap-3 text-sm">
                      {knowledgeMoments.slice(0, 3).map((moment, idx) => (
                        <motion.div
                          key={moment.title}
                          className="rounded-2xl border border-white/10 bg-white/5 p-4"
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 + 0.2 }}
                        >
                          <div className="flex items-center justify-between text-xs text-white/50">
                            <span>{moment.timestamp}</span>
                            <span>{moment.focus}</span>
                          </div>
                          <p className="mt-2 text-sm font-medium text-white">
                            {moment.title}
                          </p>
                          <p className="text-xs text-white/60">
                            {moment.impact}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface-800/80 p-8 shadow-xl shadow-neon-blue/10 backdrop-blur-2xl">
            <div className="absolute inset-0 opacity-25">
              <motion.div
                className="absolute -left-1/3 top-1/2 h-64 w-64 rounded-full bg-neon-blue/40 blur-3xl"
                animate={{ y: ["-20%", "20%", "-20%"] }}
                transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -right-1/4 top-12 h-52 w-52 rounded-full bg-neon-pink/25 blur-3xl"
                animate={{ y: ["10%", "-15%", "10%"] }}
                transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
              />
            </div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-white/40">
                  CONNECT ANY STACK
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-white">
                  Providers, orchestrators, or internal agents — unified.
                </h2>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs text-white/50">
                Instant backfill memory
              </div>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {providers.map((provider, index) => (
                <motion.button
                  key={provider.name}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border p-6 text-left transition-all",
                    index === activeProvider
                      ? "border-neon-blue/80 bg-white/[0.08] shadow-glow-sm"
                      : "border-white/10 bg-white/[0.03] hover:border-white/40 hover:bg-white/[0.06]"
                  )}
                  onClick={() => setActiveProvider(index)}
                  whileHover={{ translateY: -4 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  <div
                    className={cn(
                      "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300",
                      index === activeProvider && "opacity-100"
                    )}
                  >
                    <div className={cn("absolute inset-0 bg-gradient-to-br", provider.accent)} />
                  </div>
                  <div className="relative z-10 flex items-start justify-between">
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
                        <provider.icon className="h-4 w-4" />
                        {provider.capability}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white">
                          {provider.name}
                        </h3>
                        <p className="mt-2 text-sm text-white/70">
                          {provider.description}
                        </p>
                      </div>
                    </div>
                    <div className="text-xs uppercase tracking-[0.18em] text-white/50">
                      {provider.latency}
                    </div>
                  </div>
                  {index === activeProvider && (
                    <motion.div
                      className="absolute -bottom-12 right-6 grid w-24 grid-cols-2 gap-2 text-[10px] uppercase tracking-[0.2em] text-white/60"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1 text-center">
                        Sync
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1 text-center">
                        Replay
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1 text-center">
                        Tools
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1 text-center">
                        Memory
                      </span>
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="relative flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-surface-800/80 p-8 shadow-xl backdrop-blur-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/40">
                  STREAMED KNOWLEDGE
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-white">
                  Everything your org learns, accessible in seconds.
                </h2>
              </div>
              <Database className="h-8 w-8 text-neon-cyan" />
            </div>
            <div className="relative mt-6 flex-1 overflow-hidden rounded-2xl border border-white/10 bg-black/40">
              <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-neon-blue via-neon-cyan to-neon-pink" />
              <div className="relative h-full overflow-y-auto p-6">
                <AnimatePresence initial={false} mode="wait">
                  {knowledgeMoments.map((moment, index) => (
                    <motion.div
                      key={`${moment.title}-${index}`}
                      className="group relative mb-6 grid gap-3 rounded-2xl border border-white/5 bg-white/5 p-5 last:mb-0"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="flex items-center justify-between text-xs text-white/50">
                        <span>{moment.timestamp}</span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-1 uppercase tracking-[0.2em] text-[10px] text-white/60">
                          {moment.focus}
                        </span>
                      </div>
                      <p className="text-lg font-semibold text-white">
                        {moment.title}
                      </p>
                      <p className="text-sm text-white/70">{moment.source}</p>
                      <p className="text-sm text-white/60">{moment.impact}</p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        <section className="relative grid gap-8 rounded-3xl border border-white/10 bg-surface-800/60 p-8 shadow-glow-md backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-center gap-6">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
              <Lock className="h-4 w-4 text-neon-blue" />
              Two-way knowledge mesh
            </div>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Stop repeating yourself. Breakthroughs anywhere become superpowers
              everywhere.
            </h2>
            <p className="text-white/70">
              Every conversation, transcript, and agent handoff feeds a unified
              ledger. The Control Center tags entities, applies security, and
              broadcasts insights to subscribed automations across providers.
            </p>
            <div className="flex flex-col gap-3 text-sm text-white/60">
              {loops.map((loop) => (
                <div
                  key={loop.label}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-surface-700 text-xs font-semibold uppercase tracking-widest text-white/70">
                    {loop.label.slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {loop.label}
                    </p>
                    <p className="text-xs text-white/60">{loop.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-center overflow-hidden rounded-3xl border border-white/5 bg-black/40 p-10">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 via-transparent to-neon-pink/10" />
            <motion.div
              className="relative flex h-full w-full max-w-2xl flex-col justify-between rounded-[36px] border border-white/10 bg-surface-900/80 p-8 shadow-glow-md"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ amount: 0.3, once: true }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                    SHARED MEMORY GRID
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">
                    Context Mirror
                  </h3>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                  <Brain className="h-4 w-4" />
                  Continuous recall
                </div>
              </div>
              <div className="relative mt-8 flex flex-1 flex-col gap-6">
                <div className="grid h-full grid-cols-3 gap-4 text-sm text-white/60">
                  {providers.map((provider, idx) => (
                    <motion.div
                      key={`mesh-${provider.name}`}
                      className={cn(
                        "relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur",
                        idx === activeProvider && "border-neon-blue/80 shadow-glow-sm"
                      )}
                      animate={{
                        scale: idx === activeProvider ? 1.02 : 1,
                        opacity: idx === activeProvider ? 1 : 0.9,
                      }}
                    >
                      <div className="flex items-center justify-between text-xs text-white/50">
                        <span className="font-medium text-white">
                          {provider.name}
                        </span>
                        <span>↔</span>
                      </div>
                      <div className="space-y-2 text-xs">
                        <p className="text-white/70">Shared Memory</p>
                        <ul className="space-y-1">
                          <li>· Intent graph aligned</li>
                          <li>· Tool traces stored</li>
                          <li>· Permissioned playback</li>
                        </ul>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <motion.div
                  className="rounded-2xl border border-white/10 bg-gradient-to-r from-neon-cyan/20 via-white/5 to-neon-pink/20 p-6 text-sm text-white/70"
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 6, repeat: Infinity }}
                >
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-white/60">
                    <Share2 className="h-4 w-4" />
                    MULTI-AGENT LOOP
                  </div>
                  <p className="mt-3 text-sm text-white/80">
                    Position your assistant mesh as a single brain. Any insight
                    from the {providers[activeProvider].name} channel syncs to
                    every other provider in under 90 seconds.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/10 bg-surface-800/60 p-8 shadow-xl backdrop-blur-xl md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.title}
              className="relative flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
                <benefit.icon className="h-4 w-4 text-neon-cyan" />
                Memory first
              </div>
              <h3 className="text-xl font-semibold text-white">
                {benefit.title}
              </h3>
              <p className="text-sm text-white/70">{benefit.description}</p>
              <div className="mt-auto flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/50">
                Explore Loop
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </motion.div>
          ))}
        </section>

        <footer className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-white/10 bg-black/40 px-6 py-8 text-xs text-white/50 sm:flex-row">
          <div className="flex items-center gap-3 text-sm text-white/70">
            <Share2 className="h-4 w-4 text-neon-cyan" />
            Agentic Control Center · Unified context streaming for AI teams
          </div>
          <div className="flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-white/40">
            <span>Realtime auditability</span>
            <span>Bring your own vector store</span>
            <span>Deploy on Vercel</span>
          </div>
        </footer>
      </section>
    </main>
  );
}
