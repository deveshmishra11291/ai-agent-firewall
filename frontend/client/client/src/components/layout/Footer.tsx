import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10 font-mono text-xs text-zinc-400 relative overflow-hidden">
      
      {/* Top Ambient Glow Line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#FF6700]/50 to-transparent" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 space-y-14">
        
        {/* Top Header Row (Image 3 exact reference) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-8 text-xs tracking-wider uppercase">
          <div className="flex items-center gap-2.5">
            <img src="/images/brand/sentinel-icon.png" alt="ai-agent-firewall" className="size-5 object-contain" />
            <span className="font-bold text-white tracking-wider normal-case">
              ai-agent-firewall
            </span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-400">ZERO-TRUST WASI RUNTIME</span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-zinc-400">WASMTIME ENGINE:</span>
            <span className="text-emerald-400 font-bold bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded">
              ARMED
            </span>
            <span className="text-zinc-600">//</span>
            <span className="text-white font-semibold">39 RULES LOADED</span>
          </div>
        </div>

        {/* 4 Exact Columns from Image 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12">
          
          {/* Column 1: 01 // ARCHITECTURE */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-xs tracking-widest uppercase">
              01 // ARCHITECTURE
            </h4>
            <ul className="space-y-3 text-[11px] text-zinc-400">
              <li>
                <Link to="/product" className="hover:text-[#FF6700] transition uppercase block">
                  PREFLIGHT AST GATE
                </Link>
              </li>
              <li>
                <Link to="/product" className="hover:text-[#FF6700] transition uppercase block">
                  WASI SANDBOX HOST
                </Link>
              </li>
              <li>
                <Link to="/product" className="hover:text-[#FF6700] transition uppercase block">
                  CORSAIR GITHUB BRIDGE
                </Link>
              </li>
              <li>
                <Link to="/product" className="hover:text-[#FF6700] transition uppercase block">
                  CPU FUEL METERING
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: 02 // THREAT VECTORS */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-xs tracking-widest uppercase">
              02 // THREAT VECTORS
            </h4>
            <ul className="space-y-3 text-[11px] text-zinc-400">
              <li>
                <Link to="/solutions/prompt-injection" className="hover:text-[#FF6700] transition uppercase block">
                  REVERSE SHELL DEFENSE
                </Link>
              </li>
              <li>
                <Link to="/solutions/data-leakage" className="hover:text-[#FF6700] transition uppercase block">
                  CREDENTIAL EXFILTRATION
                </Link>
              </li>
              <li>
                <Link to="/solutions/excessive-agency" className="hover:text-[#FF6700] transition uppercase block">
                  ROOT WIPER MITIGATION
                </Link>
              </li>
              <li>
                <Link to="/solutions/mcp-runtime" className="hover:text-[#FF6700] transition uppercase block">
                  INFINITE LOOP &amp; DOS
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: 03 // CLI COMMANDS */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-xs tracking-widest uppercase">
              03 // CLI COMMANDS
            </h4>
            <ul className="space-y-3 text-[11px] text-zinc-400">
              <li>
                <Link to="/docs" className="hover:text-[#FF6700] transition uppercase block">
                  SENTINEL WATCH
                </Link>
              </li>
              <li>
                <Link to="/docs" className="hover:text-[#FF6700] transition uppercase block">
                  SENTINEL RUN
                </Link>
              </li>
              <li>
                <Link to="/docs" className="hover:text-[#FF6700] transition uppercase block">
                  SENTINEL SCAN
                </Link>
              </li>
              <li>
                <Link to="/docs" className="hover:text-[#FF6700] transition uppercase block">
                  SENTINEL TEST
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: 04 // REPOSITORY & OPEN SOURCE */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-xs tracking-widest uppercase">
              04 // REPOSITORY &amp; OPEN SOURCE
            </h4>
            <ul className="space-y-3 text-[11px] text-zinc-400">
              <li>
                <a
                  href="https://github.com/deveshmishra11291/ai-agent-firewall"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF6700] transition inline-flex items-center gap-1 font-bold text-[#FF6700]"
                >
                  <span>github.com/deveshmishra11291/ai-agent-firewall</span>
                  <ArrowUpRight className="size-3 shrink-0" />
                </a>
              </li>
              <li>
                <span className="uppercase block text-zinc-500">
                  ZERO-TRUST SECURITY CORE
                </span>
              </li>
              <li>
                <span className="uppercase block text-zinc-500">
                  APACHE 2.0 LICENSE
                </span>
              </li>
              <li>
                <span className="text-emerald-400 font-bold uppercase block tracking-wider">
                  RELEASE V1.0.0
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Colophon Row with Discord, GitHub, Documentation, and Feedback */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-[11px] text-zinc-500">
          
          {/* Copyright text matching Image 3 */}
          <div className="text-center sm:text-left">
            <span>© 2026 ai-agent-firewall // APACHE 2.0 OPEN-SOURCE RUNTIME.</span>
          </div>

          {/* User Requested Bottom Links: GitHub, Documentation, Discord, Feedback */}
          <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-xs uppercase font-semibold text-zinc-400">
            <a
              href="https://github.com/deveshmishra11291/ai-agent-firewall"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF6700] transition"
            >
              GITHUB REPO
            </a>
            
            <Link to="/docs" className="hover:text-[#FF6700] transition">
              DOCUMENTATION
            </Link>

            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF6700] transition"
            >
              DISCORD
            </a>

            <Link to="/contact" className="hover:text-[#FF6700] text-[#FF6700] font-bold transition">
              FEEDBACK
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
};
