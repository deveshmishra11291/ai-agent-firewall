import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-black/[0.08] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between font-sans">
          
          {/* Left: Logo with Clean Typography */}
          <Link
            to="/"
            className="flex items-center gap-3 text-[#0A0A0A] group cursor-pointer"
          >
            {/* Sentinel Aperture Eye Logo with Corner Targeting Brackets */}
            <div className="shrink-0 transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
              <img
                src="/images/brand/sentinel-icon.png"
                alt="ai-agent-firewall Logo"
                className="size-9 object-contain drop-shadow-xs"
              />
            </div>

            {/* Brand Typography */}
            <div className="flex flex-col text-left select-none">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-extrabold text-sm sm:text-lg tracking-wide text-[#0A0A0A] font-display whitespace-nowrap">
                  ai-agent-firewall
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#FF6700]/10 text-[#FF6700] font-mono font-bold tracking-wider">
                  v1.0
                </span>
              </div>
              <span className="text-[8.5px] sm:text-[9.5px] text-black/50 tracking-[0.2em] uppercase font-mono font-medium mt-0.5">
                ZERO-TRUST BEHAVIORAL RUNTIME
              </span>
            </div>
          </Link>

          {/* Center: Floating Pill Navigation Capsule */}
          <nav className="hidden md:flex items-center p-1 rounded-full bg-black/[0.03] border border-black/[0.08] gap-1 font-sans text-[13px]">
            <Link
              to="/"
              className={`px-4 py-1.5 rounded-full transition-all duration-150 ${
                isActive('/')
                  ? 'bg-white text-[#0A0A0A] font-semibold shadow-xs border border-black/5'
                  : 'text-black/60 hover:text-black font-medium hover:bg-black/[0.04]'
              }`}
            >
              Home
            </Link>

            <Link
              to="/product"
              className={`px-4 py-1.5 rounded-full transition-all duration-150 ${
                isActive('/product')
                  ? 'bg-white text-[#0A0A0A] font-semibold shadow-xs border border-black/5'
                  : 'text-black/60 hover:text-black font-medium hover:bg-black/[0.04]'
              }`}
            >
              Architecture
            </Link>

            <Link
              to="/solutions/prompt-injection"
              className={`px-4 py-1.5 rounded-full transition-all duration-150 ${
                location.pathname.startsWith('/solutions')
                  ? 'bg-white text-[#0A0A0A] font-semibold shadow-xs border border-black/5'
                  : 'text-black/60 hover:text-black font-medium hover:bg-black/[0.04]'
              }`}
            >
              Threat Matrix
            </Link>

            <Link
              to="/docs"
              className={`px-4 py-1.5 rounded-full transition-all duration-150 ${
                isActive('/docs') || isActive('/blog')
                  ? 'bg-white text-[#0A0A0A] font-semibold shadow-xs border border-black/5'
                  : 'text-black/60 hover:text-black font-medium hover:bg-black/[0.04]'
              }`}
            >
              CLI &amp; Docs
            </Link>
          </nav>

          {/* Right: TinyFish-Style Glow CTA Button */}
          <div className="flex items-center gap-3">
            <span className="tf-glow-wrap">
              <a
                href="https://github.com/deveshmishra11291/ai-agent-firewall"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold tracking-wide hover:bg-neutral-800 transition-all cursor-pointer"
              >
                <svg className="size-3.5 fill-white shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>GitHub Repo</span>
                <ArrowUpRight className="size-3 text-zinc-400" />
              </a>
            </span>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-[#0A0A0A] hover:text-[#FF6700] p-1.5 rounded-full hover:bg-black/5 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {menuOpen ? <X className="size-6 text-[#FF6700]" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#FAF8F5]/98 backdrop-blur-2xl flex flex-col justify-between p-8 pt-24 font-mono-code text-sm text-[#141210]">
          <div className="space-y-6">
            <div className="text-[10px] text-[#A3988E] uppercase tracking-widest font-semibold">
              NAVIGATION
            </div>
            <div className="flex flex-col space-y-4 text-lg">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="text-[#141210] hover:text-[#FF7235] flex items-center font-medium"
              >
                <span className="font-mono text-sm font-semibold text-[#FF7235] tabular-nums mr-3">01</span>
                <span>HOME</span>
              </Link>
              <Link
                to="/product"
                onClick={() => setMenuOpen(false)}
                className="text-[#141210] hover:text-[#FF7235] flex items-center font-medium"
              >
                <span className="font-mono text-sm font-semibold text-[#FF7235] tabular-nums mr-3">02</span>
                <span>PLATFORM ARCHITECTURE</span>
              </Link>
              <Link
                to="/solutions/prompt-injection"
                onClick={() => setMenuOpen(false)}
                className="text-[#141210] hover:text-[#FF7235] flex items-center font-medium"
              >
                <span className="font-mono text-sm font-semibold text-[#FF7235] tabular-nums mr-3">03</span>
                <span>PROMPT INJECTION (DERAIL)</span>
              </Link>
              <Link
                to="/solutions/data-leakage"
                onClick={() => setMenuOpen(false)}
                className="text-[#141210] hover:text-[#FF7235] flex items-center font-medium"
              >
                <span className="font-mono text-sm font-semibold text-[#FF7235] tabular-nums mr-3">04</span>
                <span>DATA LOSS &amp; DNS EXFIL</span>
              </Link>
              <Link
                to="/solutions/mcp-runtime"
                onClick={() => setMenuOpen(false)}
                className="text-[#141210] hover:text-[#FF7235] flex items-center font-medium"
              >
                <span className="font-mono text-sm font-semibold text-[#FF7235] tabular-nums mr-3">05</span>
                <span>MCP RUNTIME DEFENSE</span>
              </Link>
              <Link
                to="/solutions/excessive-agency"
                onClick={() => setMenuOpen(false)}
                className="text-[#141210] hover:text-[#FF7235] flex items-center font-medium"
              >
                <span className="font-mono text-sm font-semibold text-[#FF7235] tabular-nums mr-3">06</span>
                <span>EXCESSIVE AGENCY (JIT)</span>
              </Link>
              <Link
                to="/docs"
                onClick={() => setMenuOpen(false)}
                className="text-[#141210] hover:text-[#FF7235] flex items-center font-medium"
              >
                <span className="font-mono text-sm font-semibold text-[#FF7235] tabular-nums mr-3">07</span>
                <span>CLI &amp; TERMINAL DOCS</span>
              </Link>
            </div>
          </div>

          <div className="pt-8 border-t border-black/10 flex items-center justify-between text-xs text-[#6E6660]">
            <div className="flex items-center gap-2">
              <img src="/images/brand/sentinel-icon.png" alt="ai-agent-firewall" className="size-5 object-contain" />
              <span className="font-bold text-[#141210]">ai-agent-firewall</span>
            </div>
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="text-[#FF7235] font-bold"
            >
              REQUEST DEMO →
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
