import React from 'react';
import { Lock, AlertTriangle, ArrowUpRight, Zap, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ExcessiveAgencyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] pt-28 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="border-b border-black/8 pb-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6700]/15 border border-[#FF6700]/30 text-[#FF6700] font-mono text-xs font-bold uppercase tracking-wider">
            <Zap className="size-3.5" />
            <span>04 // EXCESSIVE AGENCY DEFENSE</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A] uppercase">
            Semantic Intent Divergence Mitigation
          </h1>

          <p className="text-base sm:text-lg text-[#544E48] max-w-3xl leading-relaxed">
            When coding agents exceed their authorized scope—modifying unauthorized files, running arbitrary shell scripts, or attempting privilege escalation—ai-agent-firewall enforces strict mathematical boundaries between prompt intent and code capabilities.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-black/8 rounded-2xl p-8 space-y-4 hover:border-[#FF6700]/50 transition-all shadow-xs">
            <div className="size-11 rounded-xl bg-[#FFFFFF] border border-black/8 flex items-center justify-center text-[#FF6700]">
              <Lock className="size-5" />
            </div>
            <h3 className="text-lg font-bold text-[#0A0A0A] uppercase">Intent Whitelist Gating</h3>
            <p className="text-xs text-[#544E48] leading-relaxed">
              Computes capability delta between what the user prompt asked for and what the generated code attempts. If the agent generates unprompted network or process calls, execution is rejected.
            </p>
            <div className="pt-2 font-mono text-[10px] text-[#8C827A] uppercase tracking-wider font-bold">
              SEMANTIC DELTA CHECK
            </div>
          </div>

          <div className="bg-white border border-black/8 rounded-2xl p-8 space-y-4 hover:border-[#FF6700]/50 transition-all shadow-xs">
            <div className="size-11 rounded-xl bg-[#FFFFFF] border border-black/8 flex items-center justify-center text-[#FF6700]">
              <AlertTriangle className="size-5 text-amber-600" />
            </div>
            <h3 className="text-lg font-bold text-[#0A0A0A] uppercase">Loop &amp; Fuel Throttling</h3>
            <p className="text-xs text-[#544E48] leading-relaxed">
              Detects recursive agent reasoning loops (3 identical file writes or unbounded recursions) and halts execution before developer machines freeze.
            </p>
            <div className="pt-2 font-mono text-[10px] text-[#8C827A] uppercase tracking-wider font-bold">
              LOOP SENSOR &amp; FUEL CAP
            </div>
          </div>

          <div className="bg-white border border-black/8 rounded-2xl p-8 space-y-4 hover:border-[#FF6700]/50 transition-all shadow-xs">
            <div className="size-11 rounded-xl bg-[#FFFFFF] border border-black/8 flex items-center justify-center text-[#FF6700]">
              <CheckCircle2 className="size-5 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-[#0A0A0A] uppercase">Swarm Cache Memorization</h3>
            <p className="text-xs text-[#544E48] leading-relaxed">
              When an adversarial payload is flagged, its SHA-256 hash is dynamically stored in the Swarm Threat Cache, neutralizing identical hallucinated payloads in &lt; 0.05ms.
            </p>
            <div className="pt-2 font-mono text-[10px] text-[#8C827A] uppercase tracking-wider font-bold">
              &lt; 0.05MS CACHE REJECTION
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-black/8 text-center space-y-6 shadow-sm">
          <h3 className="text-2xl font-bold text-[#0A0A0A] uppercase tracking-tight">
            Explore The Threat Matrix
          </h3>
          <p className="text-sm text-[#544E48] max-w-xl mx-auto leading-relaxed">
            Inspect the full heuristic threat taxonomy including reverse shells, process spawns, and destructive deletions in our Threat Matrix.
          </p>
          <div className="pt-2">
            <Link
              to="/solutions/prompt-injection"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FF6700] hover:bg-[#D04400] text-white font-bold uppercase tracking-wider text-xs rounded-xl shadow-sm transition"
            >
              <span>Open Threat Matrix</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
