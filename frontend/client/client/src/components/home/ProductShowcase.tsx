import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, GitPullRequest, ShieldAlert, Cpu, CheckCircle2, Zap, Lock, Maximize2, X, Sparkles } from 'lucide-react';

export const ProductShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cli' | 'github'>('cli');
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  return (
    <section id="cli-showcase" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 font-sans scroll-mt-24">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/[0.08] pb-8">
        <div className="space-y-3 max-w-2xl text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF6700]/10 border border-[#FF6700]/25 text-[#FF6700] font-mono text-xs font-bold uppercase tracking-wider">
            <Zap className="size-3.5 text-[#FF6700]" />
            <span>Product Architecture &amp; Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0A0A0A] uppercase font-display leading-[1.05]">
            <span className="xm-line" style={{ ['--d' as any]: '50ms' }}>
              <span className="block">How <span className="normal-case">ai-agent-firewall</span></span>
            </span>
            <span className="xm-line" style={{ ['--d' as any]: '120ms' }}>
              <span className="block text-[#FF6700]">Defends Your Pipeline</span>
            </span>
          </h2>
          <p className="text-base text-black/60 font-sans font-normal leading-relaxed">
            From local developer terminals to automated CI/CD merges, see how our zero-trust runtime intercepts rogue agent payloads in real time.
          </p>
        </div>

        {/* Tab Switcher with TinyFish Pill Styling */}
        <div className="flex items-center p-1 rounded-full bg-black/[0.04] border border-black/[0.08] font-sans text-xs gap-1 shrink-0">
          <button
            onClick={() => setActiveTab('cli')}
            className={`px-4 py-2 rounded-full transition-all duration-200 flex items-center gap-2 cursor-pointer font-medium ${
              activeTab === 'cli'
                ? 'bg-white text-[#0A0A0A] font-semibold shadow-xs border border-black/5'
                : 'text-black/60 hover:text-black hover:bg-black/[0.04]'
            }`}
          >
            <Terminal className="size-3.5 text-[#FF6700]" />
            <span>01 / ai-agent-firewall CLI Guard</span>
          </button>
          <button
            onClick={() => setActiveTab('github')}
            className={`px-4 py-2 rounded-full transition-all duration-200 flex items-center gap-2 cursor-pointer font-medium ${
              activeTab === 'github'
                ? 'bg-white text-[#0A0A0A] font-semibold shadow-xs border border-black/5'
                : 'text-black/60 hover:text-black hover:bg-black/[0.04]'
            }`}
          >
            <GitPullRequest className="size-3.5 text-[#FF6700]" />
            <span>02 / GitHub PR Bot</span>
          </button>
        </div>
      </div>

      {/* Main Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'cli' ? (
          <motion.div
            key="cli-tab"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left: Product Explanation (4 cols on lg) */}
            <div className="lg:col-span-4 space-y-6 text-left">
              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-[#FF6700] tracking-widest uppercase">
                  HOST PERIMETER DEFENSE
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] tracking-tight uppercase font-display leading-tight">
                  <span className="normal-case">ai-agent-firewall</span> Terminal &amp; Harness Guard
                </h3>
              </div>

              <p className="text-sm text-black/60 leading-relaxed font-sans">
                Choose any autonomous coding agent to run inside ai-agent-firewall's zero-trust perimeter. Whether launching <strong className="text-[#0A0A0A]">Hermes Agent, TinyFish Web Agent, Claude Code, Aider, Codex, or Antigravity</strong>, ai-agent-firewall inspects AST writes and tool executions in under 0.42ms.
              </p>

              {/* Feature Checklist */}
              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8F8F7] border border-black/[0.08] shadow-xs">
                  <div className="p-1 rounded-md bg-[#FF6700]/15 text-[#FF6700] mt-0.5">
                    <ShieldAlert className="size-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0A0A0A] uppercase font-mono">
                      Sub-5ms AST Threat Gating
                    </h4>
                    <p className="text-xs text-black/60 mt-0.5 font-sans">
                      39 zero-latency heuristic rules scan file writes before disk persistence, intercepting reverse shells cold.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8F8F7] border border-black/[0.08] shadow-xs">
                  <div className="p-1 rounded-md bg-black/5 text-[#0A0A0A] mt-0.5">
                    <Lock className="size-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0A0A0A] uppercase font-mono">
                      10+ One-Terminal Agents
                    </h4>
                    <p className="text-xs text-black/60 mt-0.5 font-sans">
                      Select Hermes, TinyFish, Claude, Aider, Codex, Ollama, or Antigravity directly from the interactive selector.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8F8F7] border border-black/[0.08] shadow-xs">
                  <div className="p-1 rounded-md bg-emerald-500/15 text-emerald-600 mt-0.5">
                    <Cpu className="size-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0A0A0A] uppercase font-mono">
                      Hardware WASI Isolation
                    </h4>
                    <p className="text-xs text-black/60 mt-0.5 font-sans">
                      1,000,000 instruction fuel ceiling and 32MB linear memory cap stop runaway DoS loops.
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick CLI command */}
              <div className="p-3.5 rounded-2xl bg-[#0A0A0A] text-white font-mono text-xs flex items-center justify-between shadow-md">
                <span className="text-zinc-300">
                  $ <span className="text-white font-bold">sentinel watch</span>
                </span>
                <span className="text-[10px] text-[#FF8533] font-semibold uppercase tracking-wider">
                  ACTIVE &amp; ENFORCING
                </span>
              </div>
            </div>

            {/* Right: Enlarged, High-Impact Sentinel Terminal Screenshot (8 cols on lg) */}
            <div className="lg:col-span-8">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-black/15 shadow-2xl bg-[#0C1017] group transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
                
                {/* macOS Style Window Header Bar */}
                <div className="px-5 py-3.5 bg-[#141A23] border-b border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-[#FF5F56]" />
                    <div className="size-3 rounded-full bg-[#FFBD2E]" />
                    <div className="size-3 rounded-full bg-[#27C93F]" />
                    <span className="ml-2.5 text-white font-medium text-[12px]">
                      terminal — sentinel watch (1-terminal mode)
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold text-[10px] uppercase tracking-wider">
                      <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Status: Active
                    </span>

                    <button
                      onClick={() => setFullscreenImage('/images/sentinel-terminal-guard.jpg')}
                      className="p-1 rounded-md bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white transition cursor-pointer flex items-center gap-1 text-[11px]"
                      title="Expand to Fullscreen"
                    >
                      <Maximize2 className="size-3.5" />
                      <span className="hidden md:inline">Expand</span>
                    </button>
                  </div>
                </div>

                {/* Enlarged Screenshot Image Viewport */}
                <div 
                  onClick={() => setFullscreenImage('/images/sentinel-terminal-guard.jpg')}
                  className="relative overflow-hidden bg-[#0A0E14] cursor-pointer group/img min-h-[380px] sm:min-h-[520px] flex items-center justify-center"
                >
                  <img
                    src="/images/sentinel-terminal-guard.jpg"
                    alt="ai-agent-firewall Terminal Interactive Coding Agent Firewall"
                    className="w-full h-auto max-h-[720px] object-contain object-top transition-transform duration-500 group-hover/img:scale-[1.015]"
                    loading="eager"
                  />
                  
                  {/* Floating click-to-zoom indicator */}
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/80 text-white font-mono text-[11px] font-bold tracking-wider backdrop-blur-md shadow-lg border border-white/20 uppercase flex items-center gap-1.5 group-hover/img:bg-[#FF6700] transition-colors">
                    <Maximize2 className="size-3" />
                    <span>Click to Zoom HD</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="github-tab"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left: Product Explanation */}
            <div className="lg:col-span-4 space-y-6 text-left">
              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-[#FF6700] tracking-widest uppercase">
                  CI/CD &amp; REPOSITORY FIREWALL
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] tracking-tight uppercase font-display leading-tight">
                  Automated Pull Request Security Gate
                </h3>
              </div>

              <p className="text-sm text-black/60 leading-relaxed font-sans">
                When coding agents submit Pull Requests, manual code review cannot catch obfuscated payload executions. Our <strong className="text-[#0A0A0A]">Corsair GitHub Bot</strong> runs automated AST security verification on every incoming PR before code can be merged into production.
              </p>

              {/* Feature Checklist */}
              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8F8F7] border border-black/[0.08] shadow-xs">
                  <div className="p-1 rounded-md bg-red-600/15 text-red-600 mt-0.5">
                    <ShieldAlert className="size-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0A0A0A] uppercase font-mono">
                      Automated PR Gating: BLOCKED or PASSED
                    </h4>
                    <p className="text-xs text-black/60 mt-0.5 font-sans">
                      Directly blocks PRs containing unapproved system capabilities like <span className="font-mono text-red-600 font-semibold">Process Execution (Critical)</span>.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8F8F7] border border-black/[0.08] shadow-xs">
                  <div className="p-1 rounded-md bg-black/5 text-[#0A0A0A] mt-0.5">
                    <CheckCircle2 className="size-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0A0A0A] uppercase font-mono">
                      Transparent Risk Score Telemetry
                    </h4>
                    <p className="text-xs text-black/60 mt-0.5 font-sans">
                      Assigns an objective 0–100 risk score and posts comprehensive audit telemetry as an automated GitHub comment.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8F8F7] border border-black/[0.08] shadow-xs">
                  <div className="p-1 rounded-md bg-[#FF6700]/15 text-[#FF6700] mt-0.5">
                    <GitPullRequest className="size-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0A0A0A] uppercase font-mono">
                      Non-Bypassable Merge Barrier
                    </h4>
                    <p className="text-xs text-black/60 mt-0.5 font-sans">
                      Enforces security rules at GitHub branch protection level, preventing rogue AI code from reaching main branches.
                    </p>
                  </div>
                </div>
              </div>

              {/* PR Status Badge */}
              <div className="p-3.5 rounded-2xl bg-[#0A0A0A] text-white font-mono text-xs flex items-center justify-between shadow-md">
                <span className="text-zinc-200 font-semibold">
                  Status: <span className="text-red-400 font-bold">DECISION: DENY</span>
                </span>
                <span className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider">
                  RISK SCORE: 100
                </span>
              </div>
            </div>

            {/* Right: Actual Product Screenshot (8 cols on lg) */}
            <div className="lg:col-span-8">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-black/15 shadow-2xl bg-[#0C1017] group transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
                
                {/* Browser bar */}
                <div className="px-5 py-3.5 bg-[#141A23] border-b border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-[#FF5F56]" />
                    <div className="size-3 rounded-full bg-[#FFBD2E]" />
                    <div className="size-3 rounded-full bg-[#27C93F]" />
                    <span className="ml-2.5 text-white font-medium text-[12px]">GitHub — Pull Request Check #3</span>
                  </div>
                  <span className="text-red-400 font-bold text-[11px] uppercase tracking-wider">
                    ai-agent-firewall: BLOCKED
                  </span>
                </div>

                {/* Screenshot Image Viewport */}
                <div 
                  onClick={() => setFullscreenImage('/images/github-pr-firewall.jpg')}
                  className="relative overflow-hidden bg-black/90 cursor-pointer min-h-[380px] sm:min-h-[520px] flex items-center justify-center"
                >
                  <img
                    src="/images/github-pr-firewall.jpg"
                    alt="ai-agent-firewall GitHub Pull Request Defense Screenshot"
                    className="w-full h-auto max-h-[720px] object-contain object-top transition-transform duration-500 group-hover:scale-[1.015]"
                    loading="lazy"
                  />
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-red-600 text-white font-mono text-[11px] font-bold tracking-wider backdrop-blur-md shadow-lg uppercase">
                    Risk Score: 100 // Blocked
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Two Mini Feature Cards below */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-left">
        <div className="p-7 rounded-2xl bg-[#F8F8F7] border border-black/[0.08] flex flex-col justify-between space-y-4 shadow-xs hover:border-[#FF6700]/50 transition duration-300">
          <div className="space-y-2">
            <span className="font-mono text-[10px] text-[#FF6700] font-bold uppercase tracking-wider">
              ENDPOINT INTELLIGENCE
            </span>
            <h4 className="text-xl font-bold text-[#0A0A0A] font-display">
              How it protects Claude Code &amp; Cursor
            </h4>
            <p className="text-xs text-black/65 leading-relaxed font-sans">
              When an agent generates a script like <code className="text-[#FF6700] bg-white px-1.5 py-0.5 rounded font-mono border border-black/10">backdoor.py</code> requesting interactive socket access or filesystem deletion, the firewall isolates the workspace before the Python process even starts.
            </p>
          </div>
          <div className="pt-3 border-t border-black/[0.08] font-mono text-[11px] text-[#0A0A0A] font-semibold flex items-center justify-between">
            <span className="text-black/50">Latency Penalty:</span>
            <span className="text-emerald-600 font-bold">&lt; 4.2ms (Zero Perceptible Lag)</span>
          </div>
        </div>

        <div className="p-7 rounded-2xl bg-[#F8F8F7] border border-black/[0.08] flex flex-col justify-between space-y-4 shadow-xs hover:border-[#FF6700]/50 transition duration-300">
          <div className="space-y-2">
            <span className="font-mono text-[10px] text-[#FF6700] font-bold uppercase tracking-wider">
              ENTERPRISE COMPLIANCE
            </span>
            <h4 className="text-xl font-bold text-[#0A0A0A] font-display">
              How it protects GitHub &amp; Production Branches
            </h4>
            <p className="text-xs text-black/65 leading-relaxed font-sans">
              Automated PR webhooks reject pull requests with unapproved outbound ports, arbitrary subprocess executions, or credential exfiltration attempts with signed cryptographic proofs.
            </p>
          </div>
          <div className="pt-3 border-t border-black/[0.08] font-mono text-[11px] text-[#0A0A0A] font-semibold flex items-center justify-between">
            <span className="text-black/50">Audit Proof:</span>
            <span className="text-[#FF6700] font-bold">100% Cryptographic Verification</span>
          </div>
        </div>
      </div>

      {/* Lightbox / Zoom Modal for Terminal Screenshot */}
      <AnimatePresence>
        {fullscreenImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenImage(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          >
            <div className="relative max-w-6xl w-full max-h-[92vh] flex flex-col items-center">
              <button
                onClick={() => setFullscreenImage(null)}
                className="absolute -top-12 right-0 p-2 text-white hover:text-[#FF6700] transition cursor-pointer flex items-center gap-1.5 font-mono text-xs font-bold"
              >
                <span>Close [Esc]</span>
                <X className="size-5" />
              </button>
              <img
                src={fullscreenImage}
                alt="Fullscreen ai-agent-firewall Terminal Preview"
                className="w-full h-auto max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-white/20"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
