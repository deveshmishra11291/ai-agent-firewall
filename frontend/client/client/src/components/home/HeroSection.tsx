import React, { useState } from 'react';
import { ArrowUpRight, Shield, Terminal, Copy, Check } from 'lucide-react';
import { HeroScrollCards } from './HeroScrollCards';
import { SentinelRadarScanner } from './SentinelRadarScanner';
import { StripeRainbowMotion } from '../canvas/StripeRainbowMotion';
import { sound } from '../../utils/sound';

export const HeroSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyCommand = () => {
    sound.playVerified();
    navigator.clipboard.writeText('curl -fsSL https://raw.githubusercontent.com/deveshmishra11291/ai-agent-firewall/main/install.sh | bash');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="relative w-full overflow-hidden pt-28 pb-20 bg-white">
      
      {/* Background Animated Motion */}
      <StripeRainbowMotion />

      {/* Main Centered Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Kicker Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-black/50 border-b border-black/[0.08] pb-5">
          <div className="flex items-center gap-2.5">
            <span className="text-[#0A0A0A] font-bold tracking-[0.12em]">
              <span className="normal-case">ai-agent-firewall</span> // ZERO-TRUST RUNTIME
            </span>
          </div>
          <div className="flex items-center gap-3 text-black/50 font-semibold">
            <span className="px-2 py-0.5 rounded-full bg-black/[0.04] text-[#0A0A0A] border border-black/[0.08]">APACHE 2.0</span>
            <span>•</span>
            <span className="text-[#FF6700] font-bold">OPEN-SOURCE v1.0</span>
          </div>
        </div>

        {/* Main Content Grid: Left Content + Right Radar Scanner Motion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Value Proposition (7 cols on lg) */}
          <div className="lg:col-span-7 space-y-6 text-left xm-load">
            
            <div className="xm-fade inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF6700]/10 border border-[#FF6700]/25 text-[#FF6700] font-mono text-xs font-bold uppercase tracking-wider" style={{ ['--d' as any]: '0ms' }}>
              <Shield className="size-3.5 text-[#FF6700]" />
              <span>Autonomous Coding Agent Defense</span>
            </div>

            {/* Large Clean Display Headline with TinyFish Text-Up Reveal Motion */}
            <h1 className="font-display font-medium text-4xl sm:text-6xl lg:text-[70px] xl:text-[76px] leading-[0.98] sm:leading-[0.95] tracking-[-0.045em] text-[#0A0A0A]">
              <span className="xm-line" style={{ ['--d' as any]: '60ms' }}>
                <span className="block">The security perimeter</span>
              </span>
              <span className="xm-line" style={{ ['--d' as any]: '150ms' }}>
                <span className="block text-[#FF6700] font-semibold">for AI agents.</span>
              </span>
            </h1>

            <p className="xm-fade text-base sm:text-xl text-black/60 font-sans leading-relaxed max-w-2xl pt-2" style={{ ['--d' as any]: '260ms' }}>
              Deterministic preflight AST parsing, hardware-metered WebAssembly (<span className="text-[#FF6700] font-mono font-bold">WASI</span>) execution sandboxes, and automated GitHub PR gates. Intercept reverse shells, credential exfiltration, and infinite loops before they touch your workstation.
            </p>

            {/* Action Row: TinyFish Glow Button + Interactive Terminal Command Line */}
            <div className="xm-fade flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4" style={{ ['--d' as any]: '340ms' }}>
              
              {/* 1. Primary Glow Wrap Button */}
              <span className="tf-glow-wrap shrink-0">
                <a
                  href="#cli-showcase"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0A0A0A] text-white font-sans text-sm font-semibold tracking-wide hover:bg-neutral-800 transition-all cursor-pointer shadow-sm w-full sm:w-auto"
                >
                  <span>Connect ai-agent-firewall</span>
                  <ArrowUpRight className="size-4 text-zinc-400" />
                </a>
              </span>

              {/* 2. Interactive Terminal Install Line */}
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-full bg-[#F8F8F7] border border-black/10 hover:border-black/25 transition shadow-xs font-mono text-xs min-w-0 flex-1 max-w-full">
                <div className="flex items-center gap-2 min-w-0">
                  <Terminal className="size-4 text-[#FF6700] shrink-0" />
                  <span className="text-[#0A0A0A] font-semibold truncate select-all">
                    $ curl -fsSL https://raw.githubusercontent.com/deveshmishra11291/ai-agent-firewall/main/install.sh | bash
                  </span>
                </div>
                <button
                  onClick={copyCommand}
                  className="shrink-0 p-1.5 rounded-full hover:bg-black/5 text-black/60 hover:text-[#0A0A0A] transition cursor-pointer"
                  title="Copy terminal command"
                >
                  {copied ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
                </button>
              </div>

            </div>

            {/* 3. TinyFish "Works with any AI" Interactive Line with Original Agent Logos */}
            <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-black/[0.06]">
              <div className="flex -space-x-2">
                <span className="xm-pop flex size-9 items-center justify-center rounded-full bg-white border border-black/10 shadow-[0_0_0_2px_#F6F6F6] p-1.5 overflow-hidden" title="OpenAI ChatGPT / Codex" style={{ ['--d' as any]: '440ms' }}>
                  <img src="/images/agents/openai.png" alt="OpenAI Codex" className="size-5 object-contain" />
                </span>
                <span className="xm-pop flex size-9 items-center justify-center rounded-full bg-white border border-black/10 shadow-[0_0_0_2px_#F6F6F6] p-1 overflow-hidden" title="Anthropic Claude Code" style={{ ['--d' as any]: '490ms' }}>
                  <img src="/images/agents/claude.png" alt="Claude Code" className="size-5 object-cover rounded-full" />
                </span>
                <span className="xm-pop flex size-9 items-center justify-center rounded-full bg-white border border-black/10 shadow-[0_0_0_2px_#F6F6F6] p-1.5 overflow-hidden" title="Cursor IDE" style={{ ['--d' as any]: '540ms' }}>
                  <img src="/images/agents/cursor.svg" alt="Cursor" className="size-5 object-contain" />
                </span>
                <span className="xm-pop flex size-9 items-center justify-center rounded-full bg-white border border-black/10 shadow-[0_0_0_2px_#F6F6F6] overflow-hidden" title="Hermes Nous Agent" style={{ ['--d' as any]: '590ms' }}>
                  <img src="/images/agents/hermes.png" alt="Hermes" className="size-8 object-cover rounded-full" />
                </span>
                <span className="xm-pop flex size-9 items-center justify-center rounded-full bg-white border border-black/10 shadow-[0_0_0_2px_#F6F6F6] p-1.5 overflow-hidden" title="Google Antigravity" style={{ ['--d' as any]: '640ms' }}>
                  <img src="/images/agents/antigravity.png" alt="Antigravity" className="size-5 object-contain" />
                </span>
                <span className="xm-pop flex size-9 items-center justify-center rounded-full bg-white border border-black/10 shadow-[0_0_0_2px_#F6F6F6] p-1.5 overflow-hidden" title="TinyFish Web Agent" style={{ ['--d' as any]: '690ms' }}>
                  <img src="/images/agents/tinyfish.svg" alt="TinyFish" className="size-5 object-contain" />
                </span>
                <span className="xm-pop flex size-9 items-center justify-center rounded-full bg-white border border-black/10 shadow-[0_0_0_2px_#F6F6F6] p-1.5 overflow-hidden" title="Aider Coding Agent" style={{ ['--d' as any]: '740ms' }}>
                  <img src="/images/agents/aider.svg" alt="Aider" className="size-5 object-contain" />
                </span>
                <span className="xm-pop flex size-9 items-center justify-center rounded-full bg-white text-[11px] font-bold border border-black/10 shadow-[0_0_0_2px_#F6F6F6] font-mono text-black/70" style={{ ['--d' as any]: '790ms' }}>
                  +10
                </span>
              </div>

              <div className="flex flex-col text-left">
                <span className="text-[14px] font-semibold text-[#0A0A0A] font-sans">
                  Works with any AI agent
                </span>
                <span className="text-[12px] text-black/50 font-sans">
                  Claude Code, Cursor, Hermes, TinyFish, Aider, Codex, Antigravity, or in your terminal
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Sentinel Radar Scanner Motion (5 cols on lg) */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end xm-load">
            <div className="xm-fade w-full flex items-center justify-center" style={{ ['--d' as any]: '200ms' }}>
              <SentinelRadarScanner />
            </div>
          </div>

        </div>

        {/* 4 Animated Metric Cards */}
        <div className="pt-4">
          <HeroScrollCards />
        </div>

      </div>

    </section>
  );
};
