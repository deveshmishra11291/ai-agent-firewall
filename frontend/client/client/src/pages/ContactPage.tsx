import React, { useState } from 'react';
import { CheckCircle2, ArrowUpRight, MessageSquare, Send } from 'lucide-react';
import { sound } from '../utils/sound';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playVerified();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] pt-28 pb-24 font-sans">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="border-b border-black/8 pb-8 space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6700]/15 border border-[#FF6700]/30 text-[#FF6700] font-mono text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="size-3.5" />
            <span>COMMUNITY FEEDBACK &amp; INQUIRIES</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A] uppercase">
            Connect With The Maintainers
          </h1>

          <p className="text-sm sm:text-base text-[#544E48] max-w-xl mx-auto leading-relaxed">
            Have questions about the AST preflight scanner, Wasmtime WASI sandbox, or integrating the Corsair PR bot into your repo? Send us a message or join our developer channels.
          </p>
        </div>

        {/* Card Form */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-black/8 space-y-6">
          {submitted ? (
            <div className="p-8 text-center space-y-4">
              <div className="size-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto">
                <CheckCircle2 className="size-8" />
              </div>
              <h3 className="text-2xl font-bold text-[#0A0A0A]">
                Message Received!
              </h3>
              <p className="text-sm text-[#544E48] max-w-md mx-auto">
                Thank you for reaching out. We will get back to you at <span className="font-mono font-bold text-[#0A0A0A]">{email}</span> shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-xs font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 font-sans">
                  <label className="block text-[11px] font-bold text-[#544E48] uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ada Lovelace"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#FFFFFF] border border-black/10 rounded-xl px-4 py-3 text-[#0A0A0A] placeholder-[#8C827A] focus:outline-none focus:border-[#FF6700] text-xs transition"
                  />
                </div>

                <div className="space-y-1.5 font-sans">
                  <label className="block text-[11px] font-bold text-[#544E48] uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="developer@workstation.io"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#FFFFFF] border border-black/10 rounded-xl px-4 py-3 text-[#0A0A0A] placeholder-[#8C827A] focus:outline-none focus:border-[#FF6700] text-xs transition"
                  />
                </div>
              </div>

              <div className="space-y-1.5 font-sans">
                <label className="block text-[11px] font-bold text-[#544E48] uppercase tracking-wider">
                  Active Coding Agents / Use Case
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-[#544E48] font-mono">
                  <label className="flex items-center gap-2 p-2.5 bg-[#FFFFFF] border border-black/8 rounded-xl cursor-pointer hover:border-[#FF6700]/40 transition">
                    <input type="checkbox" defaultChecked className="accent-[#FF6700]" />
                    <span>Claude Code</span>
                  </label>
                  <label className="flex items-center gap-2 p-2.5 bg-[#FFFFFF] border border-black/8 rounded-xl cursor-pointer hover:border-[#FF6700]/40 transition">
                    <input type="checkbox" defaultChecked className="accent-[#FF6700]" />
                    <span>Cursor IDE</span>
                  </label>
                  <label className="flex items-center gap-2 p-2.5 bg-[#FFFFFF] border border-black/8 rounded-xl cursor-pointer hover:border-[#FF6700]/40 transition">
                    <input type="checkbox" className="accent-[#FF6700]" />
                    <span>Windsurf</span>
                  </label>
                  <label className="flex items-center gap-2 p-2.5 bg-[#FFFFFF] border border-black/8 rounded-xl cursor-pointer hover:border-[#FF6700]/40 transition">
                    <input type="checkbox" defaultChecked className="accent-[#FF6700]" />
                    <span>GitHub Bot</span>
                  </label>
                </div>
              </div>

              <div className="space-y-1.5 font-sans">
                <label className="block text-[11px] font-bold text-[#544E48] uppercase tracking-wider">
                  Feedback or Question
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Share your thoughts, feature requests, or questions regarding the zero-trust runtime..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-black/10 rounded-xl px-4 py-3 text-[#0A0A0A] placeholder-[#8C827A] focus:outline-none focus:border-[#FF6700] text-xs transition font-sans"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#FF6700] hover:bg-[#D04400] text-white font-bold uppercase tracking-wider text-xs rounded-xl shadow-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Submit Feedback</span>
                <Send className="size-3.5" />
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
