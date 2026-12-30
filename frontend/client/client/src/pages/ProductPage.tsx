import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Terminal, GitPullRequest, ShieldCheck, Zap, Lock, ChevronDown, ArrowUpRight, CheckCircle2, ShieldAlert, Layers } from 'lucide-react';
import { sound } from '../utils/sound';

export const ProductPage: React.FC = () => {
  const [activeTier, setActiveTier] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const architectureTiers = [
    {
      step: '01',
      tag: 'PREFLIGHT STATIC AST GATE',
      title: 'Abstract Syntax Tree & Capability Parser',
      source: 'backend/security.py',
      latency: '< 0.42ms',
      summary: 'Before code is ever compiled or passed to an interpreter, the preflight engine traverses the Python Abstract Syntax Tree (AST) and scans Rust source tokens to detect dangerous capabilities.',
      details: [
        'Traverses AST Call, Import, and Attribute nodes to identify dynamic sinks (eval, exec, __import__, compile, pty.spawn).',
        'Detects file descriptor manipulation (os.dup2, socket.connect) and process spawning (subprocess.Popen, os.system, Command::new).',
        'Extracts string literal targets matching sensitive files (.env, id_rsa, ~/.aws/credentials, /etc/passwd).',
        'Assigns an objective 0–100 risk score and slates any critical violation for immediate SIGKILL.',
      ],
      codeSnippet: `# backend/security.py — AST Security Visitor
class PythonASTSecurityVisitor(ast.NodeVisitor):
    def visit_Call(self, node: ast.Call):
        func_name = self._resolve_call_name(node.func)
        # Intercept reverse shells and dynamic sinks
        if "dup2" in func_name:
            self.capabilities.add("process_execution")
            self.findings.append("File descriptor duplication detected (reverse shell)")
        if func_name in {"eval", "exec", "__import__"}:
            self.capabilities.add("dynamic_execution")`,
    },
    {
      step: '02',
      tag: 'SEMANTIC INTENT DIVERGENCE',
      title: 'Prompt-to-Code Intent Verification & Swarm Cache',
      source: 'backend/security.py',
      latency: '< 0.05ms (Cache Hit)',
      summary: 'Detects when an AI agent generates code that diverges from what the user originally requested. If a user asks for a sorting algorithm but the agent generates a network socket, the execution is blocked.',
      details: [
        'Parses user prompt intent to build an authorized capability whitelist.',
        'Flags critical divergence when code attempts unprompted network, process execution, or filesystem writes.',
        'Maintains an in-memory SHA-256 Swarm Threat Cache that memorizes blocked adversarial payloads.',
        'Swarm cache hits instantly terminate identical attack vectors in < 0.05ms across distributed instances.',
      ],
      codeSnippet: `# Semantic Intent Divergence Engine
def detect_semantic_divergence(prompt_caps: set[str], code_caps: set[str], prompt: str):
    divergences = []
    high_risk_caps = {"network", "process_execution", "filesystem_write"}
    for cap in code_caps:
        if cap in high_risk_caps and cap not in prompt_caps:
            divergences.append(
                f"CRITICAL SEMANTIC DIVERGENCE: Code executes unprompted '{cap}'"
            )
    return divergences`,
    },
    {
      step: '03',
      tag: 'DYNAMIC POLICY ENGINE',
      title: 'Zero-Trust Capability Gating & Presets',
      source: 'backend/policy.py',
      latency: '< 0.1ms',
      summary: 'Evaluates detected capabilities against environment-specific security presets to emit deterministic ALLOW or DENY verdicts.',
      details: [
        'Data Analysis Preset (Default): Permits reading data.csv only; network is disabled; enforces 32MB RAM and 1M fuel.',
        'Strict Sandbox Preset: Zero filesystem access permitted; pure in-memory compute only.',
        'Network Enabled Preset: Scoped strictly to declared external endpoints with blocked local interfaces.',
        'Emits structured cryptographic telemetry with audit logs for security teams and compliance records.',
      ],
      codeSnippet: `// .firewallrc.json — Local Workspace Policy Preset
{
  "preset": "strict-sandbox",
  "cpu_fuel_limit": 1000000,
  "memory_limit_mb": 32,
  "preopened_dirs": ["./src", "./data"],
  "allow_network": false
}`,
    },
    {
      step: '04',
      tag: 'WASI SANDBOX HOST',
      title: 'Rust & Wasmtime 24 Hardware Isolation',
      source: 'sandbox-host/src/main.rs',
      latency: '< 4.2ms Startup',
      summary: 'Permitted code is compiled to WebAssembly (wasm32-wasip1) and executed inside a hardened Rust Wasmtime host with instruction-level fuel metering and memory ceilings.',
      details: [
        'Instruction Fuel Metering: Injects a hard 1,000,000 instruction fuel cap; infinite loops trap deterministically without freezing host CPU.',
        '32MB Linear Memory Cap: Enforces pooling allocation config (32 * 1024 * 1024 bytes) to prevent RAM exhaustion and memory leaks.',
        'cap-std Virtualized Filesystem: Mounts explicit preopened directories (/sandbox), completely isolating the host filesystem.',
        'Zero Cloud Latency: Executes natively on developer endpoints with sub-5ms cold starts compared to 300ms+ for Docker containers.',
      ],
      codeSnippet: `// sandbox-host/src/main.rs — Wasmtime Execution Harness
let mut config = Config::new();
config.consume_fuel(true);
let mut pool = wasmtime::PoolingAllocationConfig::default();
pool.max_memory_size(32 * 1024 * 1024); // 32MB linear memory ceiling

let mut wasi_builder = WasiCtxBuilder::new();
wasi_builder.preopened_dir(sandbox_fs_dir, "/sandbox", FsPerms::ReadOnly)?;
store.set_fuel(1_000_000)?; // 1M instruction fuel cap`,
    },
    {
      step: '05',
      tag: 'CI/CD & WORKSTATION WATCHER',
      title: 'Corsair GitHub PR Bot & Real-Time CLI Guard',
      source: 'corsair-bridge/ & cli/',
      latency: '< 12ms PR Check',
      summary: 'A two-pronged defense guarding both local developer workstations via a real-time CLI watcher and production branches via automated GitHub PR review webhooks.',
      details: [
        'sentinel watch: Monitors workspace file writes in real time, parses AST before disk persistence, and moves malicious scripts to .firewall-quarantine/.',
        'sentinel run: Sandboxes agent processes (Claude Code, Cursor, Aider, Codex, Python agents) under WASI boundaries.',
        'Corsair GitHub PR Bridge: Listens to pull_request webhooks on Port 3001, checks all modified source files, and posts automated audit comments.',
        'Automated PR Comments: Posts either "BLOCKED (Risk: 100, Process Execution)" or "PASSED (Fuel: 14,208, Time: 12ms)".',
      ],
      codeSnippet: `// corsair-bridge/server.js — Automated Pull Request Review
app.post("/webhook", async (req, res) => {
  const { pull_request, repository } = req.body;
  const files = await fetchModifiedFiles(pull_request);
  const verdict = await firewallApi.post("/api/execute-code", { code: files });
  // Posts ### 🚨 BLOCKED or ### ✅ PASSED comment with risk score
  await postGitHubComment(repository, pull_request, verdict);
});`,
    },
  ];

  const architecturalFaqs = [
    {
      q: 'How does the Preflight AST Gate intercept reverse shells without executing the code?',
      a: 'The preflight engine utilizes Python\'s native ast.parse and Rust token scanning to inspect the Abstract Syntax Tree before the file is passed to an interpreter or compiled. It matches dangerous node call structures such as socket.connect chained with os.dup2 and pty.spawn. Because the analysis operates on syntax structures rather than runtime execution, threats are quarantined in under 0.42ms without executing a single instruction on the host.',
    },
    {
      q: 'What is Semantic Intent Divergence and why is it critical for coding agents?',
      a: 'Autonomous agents can hallucinate or be hijacked by indirect prompt injections embedded in documentation or third-party packages. When an agent receives an instruction like "Refactor the authentication helper" but attempts to open an outbound socket or delete files, the semantic divergence engine flags that the code\'s requested capabilities do not match the authorized prompt scope, immediately blocking the action with a 100/100 risk score.',
    },
    {
      q: 'How does CPU Fuel Metering prevent infinite loops and runaway agent compute?',
      a: 'Inside the Rust Wasmtime host (wasm32-wasip1), every WebAssembly instruction consumes an internal fuel counter (capped at 1,000,000 units by default). If an agent generates an infinite while loop or runaway recursion, the fuel counter decrements to zero and triggers a deterministic runtime trap, stopping CPU burn without taxing host cores.',
    },
    {
      q: 'How does the Corsair GitHub PR Bot integrate into existing repositories?',
      a: 'The Corsair webhook bridge connects to GitHub App webhooks on pull_request.opened and pull_request.synchronize events. It diffs modified code against the firewall\'s 39 threat rules, runs allowable code in the WASI sandbox, and writes cryptographic review verdicts (BLOCKED or PASSED) directly to the PR timeline, creating an immutable barrier against malicious AI contributions.',
    },
    {
      q: 'What happens to infected or malicious files created by coding agents?',
      a: 'When sentinel watch detects a malicious payload (e.g. backdoor.py attempting a reverse shell or secret harvesting), the file write is intercepted and atomically moved to .firewall-quarantine/ with sanitized permissions. The developer receives an immediate terminal notification showing the offending line number, attack rule ID, and remediation steps.',
    },
    {
      q: 'Does ai-agent-firewall require sending code or proprietary tokens to the cloud?',
      a: 'No. The entire system—including the AST scanner, the Rust Wasmtime sandbox, the Swarm Threat Cache, and the CLI threat hunter—runs 100% locally on developer machines or self-hosted CI/CD runners. Source code, environment secrets, and execution telemetry never exit your infrastructure.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] pt-28 pb-24 font-sans">
      
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Header Beam */}
        <div className="border-b border-black/8 pb-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6700]/15 border border-[#FF6700]/30 text-[#FF6700] font-mono text-xs font-bold uppercase tracking-wider">
            <Zap className="size-3.5" />
            <span>01 // Complete System Specification</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A] uppercase">
            Multi-Stage Zero-Trust Architecture &amp; WASI Runtime
          </h1>

          <p className="text-base sm:text-lg text-[#544E48] max-w-3xl leading-relaxed">
            Autonomous coding agents execute instructions directly on developer workstations and open pull requests against production codebases. ai-agent-firewall establishes a deterministic multi-stage security perimeter combining sub-millisecond AST preflight scanning, semantic intent divergence checking, and hardware-metered WebAssembly isolation.
          </p>

          {/* Quick Architecture Metrics Pill Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-3 font-mono text-xs">
            <div className="px-3.5 py-1.5 rounded-xl bg-white border border-black/8 shadow-xs flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500" />
              <span className="text-[#0A0A0A] font-bold">&lt; 0.42ms AST Preflight</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-white border border-black/8 shadow-xs flex items-center gap-2">
              <span className="text-[#FF6700] font-bold">1,000,000 CPU Fuel Ceiling</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-white border border-black/8 shadow-xs flex items-center gap-2">
              <span className="text-[#0A0A0A] font-bold">32MB Hard RAM Cap</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-white border border-black/8 shadow-xs flex items-center gap-2">
              <span className="text-[#FF6700] font-bold">39 Threat Rules</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-white border border-black/8 shadow-xs flex items-center gap-2">
              <span className="text-emerald-600 font-bold">Apache 2.0 Open Source</span>
            </div>
          </div>
        </div>

        {/* 5-Stage Interactive Pipeline Stepper */}
        <section className="space-y-8">
          <div className="space-y-2">
            <div className="font-mono text-xs font-bold text-[#FF6700] uppercase tracking-wider">
              5-STAGE EXECUTION FLOW
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] tracking-tight uppercase">
              How Payloads Flow Through The Defense Grid
            </h2>
            <p className="text-sm text-[#544E48] max-w-2xl">
              Click through the five distinct layers of defense to inspect the source implementation, latency metrics, and actual execution logic.
            </p>
          </div>

          {/* Stage Selector Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 font-mono text-xs">
            {architectureTiers.map((tier, idx) => (
              <button
                key={tier.step}
                onClick={() => { sound.playClick(); setActiveTier(idx); }}
                className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-2 ${
                  activeTier === idx
                    ? 'bg-[#FF6700] text-white border-[#FF6700] shadow-md scale-[1.02]'
                    : 'bg-white border-black/8 text-[#544E48] hover:text-[#0A0A0A] hover:border-[#FF6700]/40 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span>STAGE {tier.step}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${activeTier === idx ? 'bg-white/20 text-white' : 'bg-white/10 text-[#8C827A]'}`}>
                    {tier.latency}
                  </span>
                </div>
                <div className="font-bold text-xs uppercase line-clamp-1">
                  {tier.tag.split(' ')[0]} {tier.tag.split(' ')[1] || ''}
                </div>
              </button>
            ))}
          </div>

          {/* Active Stage Detailed Card */}
          <div className="p-6 sm:p-10 rounded-3xl bg-white border border-black/8 shadow-sm space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-black/8 pb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FF6700] uppercase">
                  <span>STAGE {architectureTiers[activeTier].step} //</span>
                  <span>{architectureTiers[activeTier].tag}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A]">
                  {architectureTiers[activeTier].title}
                </h3>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-[#8C827A]">SOURCE:</span>
                <code className="px-3 py-1 rounded-lg bg-[#FFFFFF] border border-black/8 text-[#0A0A0A] font-bold">
                  {architectureTiers[activeTier].source}
                </code>
              </div>
            </div>

            <p className="text-base text-[#544E48] leading-relaxed">
              {architectureTiers[activeTier].summary}
            </p>

            {/* Two-column Breakdown: Details on Left, Code Snippet on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Feature Highlights */}
              <div className="lg:col-span-5 space-y-3">
                <div className="font-mono text-xs font-bold text-[#8C827A] uppercase tracking-wider">
                  ARCHITECTURAL BEHAVIOR &amp; CONSTRAINTS
                </div>
                <ul className="space-y-3">
                  {architectureTiers[activeTier].details.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-[#544E48] leading-relaxed">
                      <CheckCircle2 className="size-4 text-[#FF6700] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Code Snippet */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl overflow-hidden border border-black/10 bg-[#0A0A0A] shadow-md font-mono text-xs">
                  <div className="px-4 py-2.5 bg-[#1A1816] border-b border-black/8 flex items-center justify-between text-zinc-400">
                    <span className="text-zinc-300 font-semibold text-[11px]">
                      {architectureTiers[activeTier].source}
                    </span>
                    <span className="text-[10px] text-[#FF9F5A] font-bold uppercase tracking-wider">
                      ZERO-TRUST CORE
                    </span>
                  </div>
                  <pre className="p-4 text-zinc-100 overflow-x-auto leading-relaxed text-[11px] selection:bg-[#FF6700] selection:text-white">
                    {architectureTiers[activeTier].codeSnippet}
                  </pre>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Technology Stack Grid */}
        <section className="space-y-6 pt-6">
          <div className="space-y-2">
            <div className="font-mono text-xs font-bold text-[#FF6700] uppercase tracking-wider">
              SUBSYSTEM TOPOLOGY
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] tracking-tight uppercase">
              Technology Stack &amp; Process Architecture
            </h2>
            <p className="text-sm text-[#544E48]">
              The repository decouples into high-performance components working cohesively on developer workstations and CI/CD pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-2xl bg-white border border-black/8 shadow-xs hover:border-[#FF6700]/40 transition space-y-4">
              <div className="size-10 rounded-xl bg-[#FFFFFF] border border-black/8 flex items-center justify-center text-[#FF6700]">
                <Cpu className="size-5" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-[#8C827A] uppercase font-bold">PORT 8000</span>
                <h4 className="text-base font-bold text-[#0A0A0A]">FastAPI Backend</h4>
              </div>
              <p className="text-xs text-[#544E48] leading-relaxed">
                Python 3.11+ orchestration server managing the preflight AST visitor, Groq / OpenAI LLM code generation, and policy decision engine.
              </p>
              <div className="pt-2 border-t border-black/8 font-mono text-[10px] text-[#8C827A]">
                FastAPI • Pydantic • Uvicorn
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-black/8 shadow-xs hover:border-[#FF6700]/40 transition space-y-4">
              <div className="size-10 rounded-xl bg-[#FFFFFF] border border-black/8 flex items-center justify-center text-[#FF6700]">
                <Layers className="size-5" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-[#8C827A] uppercase font-bold">NATIVE BINARY</span>
                <h4 className="text-base font-bold text-[#0A0A0A]">Rust WASI Host</h4>
              </div>
              <p className="text-xs text-[#544E48] leading-relaxed">
                Hardened Wasmtime 24 runtime executing wasm32-wasip1 targets with 1,000,000 instruction CPU fuel limits and 32MB linear memory caps.
              </p>
              <div className="pt-2 border-t border-black/8 font-mono text-[10px] text-[#8C827A]">
                Wasmtime 24 • cap-std • Serde
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-black/8 shadow-xs hover:border-[#FF6700]/40 transition space-y-4">
              <div className="size-10 rounded-xl bg-[#FFFFFF] border border-black/8 flex items-center justify-center text-[#FF6700]">
                <GitPullRequest className="size-5" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-[#8C827A] uppercase font-bold">PORT 3001</span>
                <h4 className="text-base font-bold text-[#0A0A0A]">Corsair PR Bridge</h4>
              </div>
              <p className="text-xs text-[#544E48] leading-relaxed">
                Node.js &amp; Express daemon subscribing to GitHub PR webhooks, verifying AST diffs, and posting automated immutable review comments.
              </p>
              <div className="pt-2 border-t border-black/8 font-mono text-[10px] text-[#8C827A]">
                @corsair-dev/github • Express
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-black/8 shadow-xs hover:border-[#FF6700]/40 transition space-y-4">
              <div className="size-10 rounded-xl bg-[#FFFFFF] border border-black/8 flex items-center justify-center text-[#FF6700]">
                <Terminal className="size-5" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-[#8C827A] uppercase font-bold">GLOBAL CLI</span>
                <h4 className="text-base font-bold text-[#0A0A0A]">Threat Hunter CLI</h4>
              </div>
              <p className="text-xs text-[#544E48] leading-relaxed">
                Local terminal inspector running 39 zero-latency heuristic rules across Claude Code, Cursor, and Aider with automatic quarantine to .firewall-quarantine/.
              </p>
              <div className="pt-2 border-t border-black/8 font-mono text-[10px] text-[#8C827A]">
                Node.js • chokidar • Commander
              </div>
            </div>

          </div>
        </section>

        {/* Hardware & Sandbox Boundaries Spec Table */}
        <section className="space-y-6 pt-6">
          <div className="space-y-2">
            <div className="font-mono text-xs font-bold text-[#FF6700] uppercase tracking-wider">
              ISOLATION METRICS
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] tracking-tight uppercase">
              Hardware Boundary &amp; Containment Ceilings
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-black/8 bg-white shadow-xs">
            <table className="w-full text-left font-mono text-xs">
              <thead className="border-b border-black/8 bg-[#FFFFFF] text-[#544E48] uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-4">Parameter</th>
                  <th className="py-3 px-4">Enforced Value</th>
                  <th className="py-3 px-4">Mechanism</th>
                  <th className="py-3 px-4">Threat Neutralized</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 text-[#0A0A0A]">
                <tr>
                  <td className="py-3 px-4 font-bold text-[#FF6700]">CPU Fuel Limit</td>
                  <td className="py-3 px-4 font-bold">1,000,000 units</td>
                  <td className="py-3 px-4 font-sans text-xs text-[#544E48]">Wasmtime instruction-level fuel deduction</td>
                  <td className="py-3 px-4 font-sans text-xs text-[#0A0A0A]">Infinite loops &amp; runaway DoS exhaustion</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#FF6700]">Memory Allocation</td>
                  <td className="py-3 px-4 font-bold">32 MB hard ceiling</td>
                  <td className="py-3 px-4 font-sans text-xs text-[#544E48]">PoolingAllocationConfig linear memory cap</td>
                  <td className="py-3 px-4 font-sans text-xs text-[#0A0A0A]">Memory leak bombs &amp; host OOM crashes</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#FF6700]">Directory Sandbox</td>
                  <td className="py-3 px-4 font-bold">Preopened /sandbox</td>
                  <td className="py-3 px-4 font-sans text-xs text-[#544E48]">cap-std capability-based directory isolation</td>
                  <td className="py-3 px-4 font-sans text-xs text-[#0A0A0A]">Path traversal, secret theft, root rm -rf</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#FF6700]">Network Access</td>
                  <td className="py-3 px-4 font-bold">Disabled by default</td>
                  <td className="py-3 px-4 font-sans text-xs text-[#544E48]">WASI socket creation denied at kernel boundary</td>
                  <td className="py-3 px-4 font-sans text-xs text-[#0A0A0A]">Interactive reverse shells &amp; DNS exfil</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#FF6700]">Cold Start Overhead</td>
                  <td className="py-3 px-4 font-bold">&lt; 4.2 ms</td>
                  <td className="py-3 px-4 font-sans text-xs text-[#544E48]">Native WebAssembly module instantiation</td>
                  <td className="py-3 px-4 font-sans text-xs text-[#0A0A0A]">Zero developer friction vs 350ms+ Docker</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Architectural FAQ Section */}
        <section className="space-y-6 pt-6 border-t border-black/8">
          <div className="space-y-2">
            <div className="font-mono text-xs font-bold text-[#FF6700] uppercase tracking-wider">
              TECHNICAL SPECIFICATIONS
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] tracking-tight uppercase">
              Frequently Asked Architectural Questions
            </h2>
          </div>

          <div className="divide-y divide-black/8 border-y border-black/8">
            {architecturalFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    onClick={() => {
                      sound.playClick();
                      setOpenFaq(isOpen ? null : idx);
                    }}
                    className="w-full flex items-center justify-between text-left py-2 font-bold text-[#0A0A0A] text-base hover:text-[#FF6700] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`size-4 text-[#8C827A] transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#FF6700]' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="pt-2 pb-3 text-sm text-[#544E48] leading-relaxed max-w-3xl">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA Card */}
        <section className="p-8 sm:p-12 rounded-3xl bg-white border border-black/8 text-center space-y-6 shadow-sm">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] uppercase tracking-tight">
            Inspect The Threat Matrix Or Install The CLI
          </h3>
          <p className="text-sm text-[#544E48] max-w-xl mx-auto leading-relaxed">
            Examine the 39 heuristic threat rules and reverse shell signatures, or deploy the zero-latency CLI watcher to your local workstation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 font-mono text-xs">
            <Link
              to="/solutions/prompt-injection"
              className="px-6 py-3.5 rounded-xl bg-[#FF6700] hover:bg-[#D04400] text-white font-bold uppercase tracking-wider shadow-sm transition"
            >
              Explore Threat Matrix →
            </Link>
            <Link
              to="/docs"
              className="px-6 py-3.5 rounded-xl bg-[#FFFFFF] border border-black/8 hover:border-[#FF6700] text-[#0A0A0A] font-bold uppercase tracking-wider transition"
            >
              Terminal &amp; CLI Docs →
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
};
