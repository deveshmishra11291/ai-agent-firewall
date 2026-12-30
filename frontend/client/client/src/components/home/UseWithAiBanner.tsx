import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Shield, ArrowUpRight, Sparkles, CheckCircle2 } from 'lucide-react';

export const UseWithAiBanner: React.FC = () => {
  const [activeModel, setActiveModel] = useState<string | null>(null);

  const modelInfo: Record<string, { desc: string; latency: string; rule: string }> = {
    chatgpt: {
      desc: 'Intercepts OpenAI GPT-4o & Codex dynamic evals, socket egress, and token harvesting.',
      latency: '< 0.4ms Preflight',
      rule: 'POL_01_PROCESS_EXECUTION',
    },
    claude: {
      desc: 'Sandboxes Claude Code CLI and tool-use scripts before file writes touch your local disk.',
      latency: '< 0.42ms AST Inspection',
      rule: 'POL_02_CREDENTIAL_EXFIL',
    },
    hermes: {
      desc: 'Hardens Nous Research Hermes Agent running on Groq LPUs with 1M WASI CPU instruction caps.',
      latency: '< 4.2ms WASI Cold Start',
      rule: 'POL_03_CPU_FUEL_LIMIT',
    },
    code: {
      desc: 'Seamlessly embeds into custom Python, Rust, and Node.js agent loops with a single import.',
      latency: 'Zero Cloud Overhead',
      rule: 'LOCAL_EMBEDDED_CORE',
    },
  };

  return (
    <section className="w-full border-t border-b border-black/[0.08] bg-white py-16 sm:py-24 relative overflow-hidden font-sans">
      
      {/* Background subtle mesh grid */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 text-center sm:text-left">
        
        {/* Top Kicker */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/[0.04] border border-black/[0.08] text-[#0A0A0A] font-mono text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="size-3.5 text-[#FF6700]" />
            <span>Universal AI Harness Compatibility</span>
          </div>
          <span className="text-xs font-mono text-black/50">
            100% On-Device • Zero Cloud Dependency
          </span>
        </div>

        {/* The Exact Image 1 Typography & Motion Banner */}
        <div className="pt-2">
          <div className="font-display font-semibold text-3xl sm:text-5xl lg:text-[68px] leading-[1.12] sm:leading-[1.1] tracking-[-0.04em] text-[#0A0A0A] flex flex-wrap items-center gap-x-3.5 sm:gap-x-5 gap-y-3 sm:gap-y-4">
            
            <span>Use with</span>

            {/* 1. ChatGPT Pill */}
            <motion.span
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onMouseEnter={() => setActiveModel('chatgpt')}
              onMouseLeave={() => setActiveModel(null)}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-2xl sm:rounded-3xl border border-black/15 bg-[#F8F8F7] hover:bg-white hover:border-[#FF6700] hover:shadow-md transition-all duration-200 cursor-pointer text-2xl sm:text-4xl lg:text-[54px] select-none align-middle"
            >
              <img src="/images/agents/openai.png" alt="OpenAI" className="size-6 sm:size-9 lg:size-10 object-contain p-0.5" />
              <span className="font-display font-bold">ChatGPT,</span>
            </motion.span>

            {/* 2. Claude Pill */}
            <motion.span
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onMouseEnter={() => setActiveModel('claude')}
              onMouseLeave={() => setActiveModel(null)}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-2xl sm:rounded-3xl border border-black/15 bg-[#F8F8F7] hover:bg-white hover:border-[#FF6700] hover:shadow-md transition-all duration-200 cursor-pointer text-2xl sm:text-4xl lg:text-[54px] select-none align-middle"
            >
              <img src="/images/agents/claude.png" alt="Claude" className="size-6 sm:size-9 lg:size-10 object-cover rounded-full" />
              <span className="font-display font-bold text-[#141210]">Claude,</span>
            </motion.span>

            {/* 3. Hermes Pill */}
            <motion.span
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onMouseEnter={() => setActiveModel('hermes')}
              onMouseLeave={() => setActiveModel(null)}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-2xl sm:rounded-3xl border border-black/15 bg-[#F8F8F7] hover:bg-white hover:border-[#FF6700] hover:shadow-md transition-all duration-200 cursor-pointer text-2xl sm:text-4xl lg:text-[54px] select-none align-middle"
            >
              <img src="/images/agents/hermes.png" alt="Hermes" className="size-6 sm:size-9 lg:size-10 object-cover rounded-full shadow-xs" />
              <span className="font-display font-bold">Hermes</span>
            </motion.span>

            <span>or in your</span>

            {/* 4. {code} Pill */}
            <motion.span
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onMouseEnter={() => setActiveModel('code')}
              onMouseLeave={() => setActiveModel(null)}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-2xl sm:rounded-3xl border border-black/15 bg-[#0A0A0A] text-white hover:border-[#FF6700] hover:shadow-lg transition-all duration-200 cursor-pointer text-2xl sm:text-4xl lg:text-[54px] select-none align-middle"
            >
              <Terminal className="size-5 sm:size-8 text-[#FF6700]" />
              <span className="font-mono font-bold tracking-tight text-[#FF6700]">{`{code}`}</span>
              <span className="text-[#0A0A0A]">.</span>
            </motion.span>

          </div>
        </div>

        {/* Dynamic Model Telemetry Bar (reveals capability protection on hover) */}
        <div className="pt-2">
          <AnimatePresence mode="wait">
            {activeModel ? (
              <motion.div
                key={activeModel}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="p-4 sm:p-5 rounded-2xl bg-[#0A0A0A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg border border-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#FF6700]/20 text-[#FF6700]">
                    <Shield className="size-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF6700]">
                      Active Guardrail Protection // {activeModel.toUpperCase()}
                    </div>
                    <div className="text-sm text-zinc-200 font-sans mt-0.5">
                      {modelInfo[activeModel].desc}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono shrink-0">
                  <span className="px-2.5 py-1 rounded bg-white/10 text-emerald-400 font-semibold">
                    {modelInfo[activeModel].latency}
                  </span>
                  <span className="text-zinc-500 hidden md:inline">
                    {modelInfo[activeModel].rule}
                  </span>
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-black/60 pt-2">
                <span className="font-bold text-[#0A0A0A] uppercase">Supported Runtimes:</span>
                <span className="px-2.5 py-1 rounded-full bg-black/[0.04] border border-black/[0.08]">Claude Code CLI</span>
                <span className="px-2.5 py-1 rounded-full bg-black/[0.04] border border-black/[0.08]">Cursor IDE</span>
                <span className="px-2.5 py-1 rounded-full bg-black/[0.04] border border-black/[0.08]">Aider AI</span>
                <span className="px-2.5 py-1 rounded-full bg-black/[0.04] border border-black/[0.08]">TinyFish Web Agent</span>
                <span className="px-2.5 py-1 rounded-full bg-black/[0.04] border border-black/[0.08]">Hermes Nous</span>
                <span className="px-2.5 py-1 rounded-full bg-black/[0.04] border border-black/[0.08]">Ollama Qwen-Coder</span>
                <span className="px-2.5 py-1 rounded-full bg-black/[0.04] border border-black/[0.08]">Antigravity (Custom)</span>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
