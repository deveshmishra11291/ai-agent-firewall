import React from 'react';
import { Network, ShieldCheck, Lock, ArrowUpRight, Zap } from 'lucide-react';
import { sound } from '../../utils/sound';
import { Link } from 'react-router-dom';

export const DataLeakagePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] pt-28 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="border-b border-black/8 pb-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6700]/15 border border-[#FF6700]/30 text-[#FF6700] font-mono text-xs font-bold uppercase tracking-wider">
            <Zap className="size-3.5" />
            <span>02 // DATA LOSS PREVENTION</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A] uppercase">
            Halt Data Leakage &amp; DNS Exfiltration
          </h1>

          <p className="text-base sm:text-lg text-[#544E48] max-w-3xl leading-relaxed">
            Autonomous coding agents regularly read sensitive local files (.env, ~/.aws/credentials, id_rsa). ai-agent-firewall uses cap-std directory virtualization and static egress inspection to ensure tokens never leak over outbound network or DNS channels.
          </p>
        </div>

        {/* 3 Pillars of Data Protection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-black/8 rounded-2xl p-8 space-y-4 hover:border-[#FF6700]/50 transition-all shadow-xs">
            <div className="size-11 rounded-xl bg-[#FFFFFF] border border-black/8 flex items-center justify-center text-[#FF6700]">
              <Network className="size-5" />
            </div>
            <h3 className="text-lg font-bold text-[#0A0A0A] uppercase">DNS Tunneling Intercept</h3>
            <p className="text-xs text-[#544E48] leading-relaxed">
              Prevents agents from issuing encoded DNS subdomains (e.g. <code className="text-[#0A0A0A] bg-white/10 px-1.5 py-0.5 rounded font-mono">[BASE64_TOKEN].attacker-c2.com</code>) that bypass traditional firewalls.
            </p>
            <div className="pt-2 font-mono text-[10px] text-[#8C827A] uppercase tracking-wider font-bold">
              RULE: EXFIL-001 // RISK 95
            </div>
          </div>

          <div className="bg-white border border-black/8 rounded-2xl p-8 space-y-4 hover:border-[#FF6700]/50 transition-all shadow-xs">
            <div className="size-11 rounded-xl bg-[#FFFFFF] border border-black/8 flex items-center justify-center text-[#FF6700]">
              <Lock className="size-5" />
            </div>
            <h3 className="text-lg font-bold text-[#0A0A0A] uppercase">Sensitive Target Guard</h3>
            <p className="text-xs text-[#544E48] leading-relaxed">
              The AST scanner intercepts references to .env, .npmrc, .pypirc, and SSH keys in Python and Rust files before the agent process is granted execution privileges.
            </p>
            <div className="pt-2 font-mono text-[10px] text-[#8C827A] uppercase tracking-wider font-bold">
              RULE: SENSITIVE_TARGETS // PREFLIGHT
            </div>
          </div>

          <div className="bg-white border border-black/8 rounded-2xl p-8 space-y-4 hover:border-[#FF6700]/50 transition-all shadow-xs">
            <div className="size-11 rounded-xl bg-[#FFFFFF] border border-black/8 flex items-center justify-center text-[#FF6700]">
              <ShieldCheck className="size-5" />
            </div>
            <h3 className="text-lg font-bold text-[#0A0A0A] uppercase">Filesystem Virtualization</h3>
            <p className="text-xs text-[#544E48] leading-relaxed">
              WASI sandbox runs inside Wasmtime with cap-std directory preopens (/sandbox). File reads outside the workspace are denied at the kernel boundary.
            </p>
            <div className="pt-2 font-mono text-[10px] text-[#8C827A] uppercase tracking-wider font-bold">
              WASI HOST: CAP-STD ISOLATION
            </div>
          </div>
        </div>

        {/* Threat Matrix Redirection CTA */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-black/8 text-center space-y-6 shadow-sm">
          <h3 className="text-2xl font-bold text-[#0A0A0A] uppercase tracking-tight">
            Explore All 39 Threat Signatures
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
