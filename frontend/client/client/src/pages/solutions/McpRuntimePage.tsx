import React from 'react';
import { Cpu, ShieldAlert, ArrowUpRight, Zap, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const McpRuntimePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] pt-28 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="border-b border-black/8 pb-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6700]/15 border border-[#FF6700]/30 text-[#FF6700] font-mono text-xs font-bold uppercase tracking-wider">
            <Zap className="size-3.5" />
            <span>03 // MCP RUNTIME PROTECTION</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A] uppercase">
            Model Context Protocol Runtime Defense
          </h1>

          <p className="text-base sm:text-lg text-[#544E48] max-w-3xl leading-relaxed">
            MCP servers expand an agent's capabilities into database connections, operating system tools, and local servers. ai-agent-firewall wraps MCP tool invocations in zero-trust capability envelopes.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-black/8 rounded-2xl p-8 space-y-4 hover:border-[#FF6700]/50 transition-all shadow-xs">
            <div className="size-11 rounded-xl bg-[#FFFFFF] border border-black/8 flex items-center justify-center text-[#FF6700]">
              <Cpu className="size-5" />
            </div>
            <h3 className="text-lg font-bold text-[#0A0A0A] uppercase">Tool Argument AST Gating</h3>
            <p className="text-xs text-[#544E48] leading-relaxed">
              When an agent invokes an MCP tool with arbitrary Python or Bash code, the AST parser analyzes the code payload in under 0.42ms before tool execution.
            </p>
            <div className="pt-2 font-mono text-[10px] text-[#8C827A] uppercase tracking-wider font-bold">
              SUB-0.4MS INTERCEPTION
            </div>
          </div>

          <div className="bg-white border border-black/8 rounded-2xl p-8 space-y-4 hover:border-[#FF6700]/50 transition-all shadow-xs">
            <div className="size-11 rounded-xl bg-[#FFFFFF] border border-black/8 flex items-center justify-center text-[#FF6700]">
              <ShieldAlert className="size-5" />
            </div>
            <h3 className="text-lg font-bold text-[#0A0A0A] uppercase">Shadow Tool Discovery</h3>
            <p className="text-xs text-[#544E48] leading-relaxed">
              Discovers all MCP endpoints and local servers registered to Claude Code, Cursor, or Aider, preventing unvetted local socket binding.
            </p>
            <div className="pt-2 font-mono text-[10px] text-[#8C827A] uppercase tracking-wider font-bold">
              PORT 3001 &amp; LOCAL SOCKETS
            </div>
          </div>

          <div className="bg-white border border-black/8 rounded-2xl p-8 space-y-4 hover:border-[#FF6700]/50 transition-all shadow-xs">
            <div className="size-11 rounded-xl bg-[#FFFFFF] border border-black/8 flex items-center justify-center text-[#FF6700]">
              <CheckCircle2 className="size-5 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-[#0A0A0A] uppercase">Hardware Fuel Limits</h3>
            <p className="text-xs text-[#544E48] leading-relaxed">
              Enforces a 1,000,000 instruction fuel ceiling on MCP tool compute, terminating runaway recursive iterations deterministically.
            </p>
            <div className="pt-2 font-mono text-[10px] text-[#8C827A] uppercase tracking-wider font-bold">
              WASMTIME 1M FUEL CAP
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-black/8 text-center space-y-6 shadow-sm">
          <h3 className="text-2xl font-bold text-[#0A0A0A] uppercase tracking-tight">
            Explore The Threat Taxonomy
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
