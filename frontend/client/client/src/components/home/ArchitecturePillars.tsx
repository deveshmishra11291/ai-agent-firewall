import React from 'react';
import { Search, Shield, Cpu, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ArchitecturePillars: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Preflight AST Gate',
      subtitle: 'Static Capability Scanner',
      desc: 'Parses Abstract Syntax Trees before code compilation. Flags reverse shells, dynamic evals, and dangerous system calls in 0.4ms.',
      icon: Search,
      tag: 'AST PARSING',
    },
    {
      num: '02',
      title: 'WASI Sandbox',
      subtitle: 'Hardware Wasmtime Isolation',
      desc: 'Safe code runs in a sandboxed WebAssembly environment. Strictly enforces a 1,000,000 CPU instruction fuel ceiling and 32MB memory cap.',
      icon: Cpu,
      tag: 'WASIP1 HOST',
    },
    {
      num: '03',
      title: 'Quarantine & Verdict',
      subtitle: 'Terminal & CI/CD Protection',
      desc: 'Threats are instantly neutralized, quarantined to an isolated directory, and documented with cryptographic audit telemetry on GitHub PRs.',
      icon: Shield,
      tag: 'POLICY VERDICT',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 font-sans bg-white">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/[0.08] pb-6">
        <div className="space-y-2 text-left">
          <span className="font-mono text-xs font-bold text-[#FF6700] tracking-widest uppercase">
            HOW IT WORKS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A0A0A] uppercase tracking-tight font-display">
            <span className="xm-line" style={{ ['--d' as any]: '50ms' }}>
              <span className="block">3-Stage Zero-Trust</span>
            </span>
            <span className="xm-line" style={{ ['--d' as any]: '120ms' }}>
              <span className="block text-[#FF6700]">Execution Flow</span>
            </span>
          </h2>
        </div>
        <Link
          to="/product"
          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0A0A0A] hover:text-[#FF6700] uppercase tracking-wider transition"
        >
          <span>Full Architecture Spec</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="p-8 rounded-2xl bg-[#F8F8F7] border border-black/[0.08] shadow-xs hover:border-[#FF6700]/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-black/[0.08] pb-4">
                  <div className="size-11 rounded-xl bg-white text-[#FF6700] border border-black/[0.08] flex items-center justify-center group-hover:bg-[#FF6700] group-hover:text-white transition-colors shadow-xs">
                    <Icon className="size-5" />
                  </div>
                  <span className="font-mono text-2xl font-black text-black/15 group-hover:text-[#FF6700]/40 transition-colors">
                    {step.num}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-[#0A0A0A] font-display">
                    {step.title}
                  </h3>
                  <div className="text-xs font-mono font-bold text-[#FF6700] uppercase tracking-wider">
                    {step.subtitle}
                  </div>
                </div>

                <p className="text-xs text-black/60 leading-relaxed font-sans">
                  {step.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-black/[0.08] flex items-center justify-between text-[10px] font-mono text-black/50">
                <span className="uppercase font-semibold">STAGE:</span>
                <span className="font-bold text-[#0A0A0A] bg-white border border-black/[0.08] px-2.5 py-1 rounded-full shadow-xs">
                  {step.tag}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
