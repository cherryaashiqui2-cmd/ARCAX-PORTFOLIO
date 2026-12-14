/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  X, ArrowRight, Shield, Cpu, Activity, Box, Terminal, 
  Lock, CheckCircle2, Send, ExternalLink, Sparkles, Code2, Layers, Globe, Play, TrendingUp, Zap, BarChart3, Mail, MapPin, Clock, Phone, MessageSquare, Bot
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // --- REAL AI CUSTOMER CARE CHATBOT STATE ---
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string; time: string }>>([
    { role: 'assistant', content: 'Hello! I am NEXUS, ARCAX Technologies official customer care assistant powered by Gemini AI. How can I assist you with our AI Chatbots, AI Agents, or 3D Web Development services today?', time: '21:47' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Global 3D spatial canvas ref for entire website background
  const global3dCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollTop = chatBottomRef.current.scrollHeight;
    }
  }, [messages, isGenerating, chatOpen]);

  // Global immersive 3D spatial background renderer
  useEffect(() => {
    const canvas = global3dCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let angle = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const render = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);

      ctx.strokeStyle = 'rgba(0, 240, 255, 0.18)';
      ctx.lineWidth = 1;

      const size = 180;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.rotate((Math.PI * 2) / 6);
        ctx.rect(-size / 2, -size / 2, size, size);
        ctx.stroke();
      }

      ctx.restore();
      angle += 0.003;
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  // Handle Real AI Chatbot message submit
  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || inputMessage;
    if (!textToSend.trim() || isGenerating) return;

    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { role: 'user' as const, content: textToSend, time: timeNow };
    
    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInputMessage('');
    setIsGenerating(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: messages
        })
      });

      const data = await res.json();
      const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply, time: replyTime }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'I apologize for the temporary connection glitch. You can reach our support hotline directly at +91 9059591693 or email contact@arcax.tech.', 
        time: timeNow 
      }]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-black text-white min-h-screen selection:bg-white/25 selection:text-white relative overflow-x-hidden font-display">
      {/* Global 3D Spatial Canvas Background */}
      <canvas ref={global3dCanvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-40" />

      {/* HERO SECTION */}
      <div className="hero relative z-10">
        <div 
          className="hero__media"
          style={prefersReducedMotion ? { backgroundImage: `url(https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_132328_5f9029c8-218f-4489-82b6-29ff2849920e.png)` } : undefined}
        >
          {!prefersReducedMotion && (
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_132328_5f9029c8-218f-4489-82b6-29ff2849920e.png"
            >
              <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_133255_956f653f-5d80-4b06-abd5-0f46c98b60fa.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}
        </div>

        <div className="scrim-desktop" aria-hidden="true" />
        <div className="scrim-mobile" aria-hidden="true" />

        {/* NAVBAR */}
        <header className="flex justify-between items-center relative z-20" style={{ padding: 'clamp(20px, 2.4vw, 34px) var(--gutter)' }}>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="font-display font-light text-white tracking-[0.16em] no-underline leading-none"
            style={{ fontSize: 'clamp(20px, 1.75vw, 30px)' }}
          >
            ARCAX
          </a>

          <div className="flex items-center" style={{ gap: 'clamp(24px, 3.2vw, 62px)' }}>
            <nav className="hidden md:flex items-center" style={{ gap: 'clamp(20px, 2.8vw, 56px)' }}>
              <a href="#services" onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }} className="font-mono text-xs uppercase text-white hover:text-[var(--text-dim)] tracking-[0.18em]">Services</a>
              <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }} className="font-mono text-xs uppercase text-white hover:text-[var(--text-dim)] tracking-[0.18em]">Projects</a>
              <a href="#vision" onClick={(e) => { e.preventDefault(); document.getElementById('vision')?.scrollIntoView({ behavior: 'smooth' }); }} className="font-mono text-xs uppercase text-white hover:text-[var(--text-dim)] tracking-[0.18em]">Vision</a>
              <a href="#architecture" onClick={(e) => { e.preventDefault(); document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' }); }} className="font-mono text-xs uppercase text-white hover:text-[var(--text-dim)] tracking-[0.18em]">Architecture</a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="font-mono text-xs uppercase text-white hover:text-[var(--text-dim)] tracking-[0.18em]">Contact</a>
            </nav>

            <button 
              onClick={() => setChatOpen(true)}
              className="hidden md:inline-flex items-center gap-2 font-mono text-xs uppercase text-white tracking-[0.18em] border border-[var(--line-strong)] hover:bg-[var(--fill-ghost)] cursor-pointer bg-white/10"
              style={{ padding: 'clamp(12px, 1vw, 17px) clamp(20px, 1.8vw, 32px)', fontSize: 'clamp(11px, 0.78vw, 14px)' }}
            >
              <Bot size={16} />
              <span>AI Support Bot</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              className="md:hidden relative w-11 h-11 flex items-center justify-center bg-transparent border-none cursor-pointer"
            >
              <div className="relative w-[22px] h-[22px]">
                <span className={`absolute left-1/2 w-[22px] h-[1px] bg-white transition-all ${mobileMenuOpen ? 'top-[11px] rotate-45' : 'top-[4px]'}`} />
                <span className={`absolute left-1/2 top-[11px] w-[22px] h-[1px] bg-white ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
                <span className={`absolute left-1/2 w-[22px] h-[1px] bg-white transition-all ${mobileMenuOpen ? 'top-[11px] -rotate-45' : 'top-[18px]'}`} />
              </div>
            </button>
          </div>
        </header>

        {/* MOBILE MENU */}
        <div 
          id="mobileMenu"
          role="dialog"
          aria-hidden={!mobileMenuOpen}
          inert={!mobileMenuOpen ? true : undefined}
          className={`mobile-menu-overlay md:hidden ${mobileMenuOpen ? 'mobile-menu-open' : 'mobile-menu-closed'}`}
        >
          <div className="flex flex-col items-center text-center gap-6 px-6">
            {['services', 'projects', 'vision', 'architecture', 'contact'].map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="font-mono uppercase text-white text-xl tracking-[0.14em]"
              >
                {id.toUpperCase()}
              </a>
            ))}
            <button
              onClick={() => { setMobileMenuOpen(false); setChatOpen(true); }}
              className="font-mono uppercase text-white text-base tracking-[0.18em] border border-white/30 px-6 py-3 bg-white/10"
            >
              Open AI Customer Care Bot
            </button>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <main className="flex items-center justify-end relative z-20" style={{ padding: '0 var(--gutter)', minHeight: 0, overflowY: 'auto' }}>
          <div className="w-full flex flex-col items-start py-6" style={{ width: 'min(34vw, 620px)', minWidth: window.innerWidth <= 720 ? '100%' : '380px' }}>
            <div className="font-mono uppercase text-[clamp(11px,0.72vw,14px)] tracking-[0.2em] bg-white/10 px-4 py-2 text-white border border-white/20">
              [ Powered by Gemini AI ]
            </div>

            <h1 className="font-display font-light text-white tracking-[0.03em] leading-[0.95]" style={{ fontSize: 'clamp(54px, 6.2vw, 118px)', marginTop: 'clamp(28px, 3vw, 52px)' }}>
              ARCAX
            </h1>

            <p className="font-mono uppercase tracking-[0.14em] text-[var(--text-dim)] leading-[1.4]" style={{ fontSize: 'clamp(11px, 0.94vw, 17px)', marginTop: 'clamp(14px, 1.4vw, 24px)' }}>
              AI Chatbots &bull; AI Agents &bull; 3D Web Development
            </p>

            <div className="w-full flex flex-col" style={{ marginTop: 'clamp(38px, 4.6vw, 82px)', gap: '16px' }}>
              <button
                onClick={() => setChatOpen(true)}
                className="w-full border-0 rounded-none cursor-pointer font-mono uppercase tracking-[0.22em] text-white bg-[var(--fill-solid)] hover:bg-white/20 transition-all text-center py-4 text-xs flex items-center justify-center gap-3"
              >
                <Bot size={16} />
                <span>Chat with AI Customer Care</span>
              </button>
            </div>

            <a
              href="#services"
              onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="font-mono uppercase tracking-[0.18em] text-xs text-white/80 hover:text-white hover:underline underline-offset-4 transition-all self-center text-center mt-8"
            >
              Explore our three core services &darr;
            </a>
          </div>
        </main>

        <footer className="border-t border-[var(--line)] text-center font-light leading-[1.5] relative z-20" style={{ padding: '20px var(--gutter)', fontSize: '14px' }}>
          <p className="text-[var(--text-dim)] m-0">ARCAX Technologies &bull; Next-Generation Digital Solutions &bull; Hotline: +91 9059591693</p>
        </footer>
      </div>

      {/* SERVICES SECTION */}
      <section id="services" className="py-32 px-[var(--gutter)] bg-black/90 relative z-10 border-t border-[var(--line)]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-dim)] mb-3">
              [ OUR CORE SERVICES ]
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-light tracking-wide mb-6">
              Three Pillars of Advanced Technology
            </h2>
            <p className="text-[var(--text-dim)] font-light max-w-2xl text-base md:text-lg leading-relaxed">
              ARCAX Technologies delivers uncompromising engineering across intelligent AI chatbots, autonomous enterprise AI agents, and immersive 3D web development.
            </p>
          </div>

          <div className="space-y-24">
            {/* Service 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border border-[var(--line-strong)] bg-white/[0.01] p-8 md:p-12 backdrop-blur-md">
              <div className="lg:col-span-6 space-y-6">
                <div className="font-mono text-xs uppercase tracking-widest text-[var(--text-dim)] flex items-center gap-2">
                  <MessageSquare size={16} className="text-white" />
                  <span>01 / AI Chatbots</span>
                </div>
                <h3 className="font-display text-3xl md:text-4xl font-light">
                  Intelligent AI Chatbots & Automated Support
                </h3>
                <p className="text-[var(--text-dim)] leading-relaxed font-light">
                  We engineer custom AI chatbots for websites, customer care, and business operations—delivering instant, context-aware replies, guided suggestions, and seamless 24/7 automation across web and messaging channels.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 font-mono text-xs">
                  <div className="border border-white/10 p-4 bg-black/40">
                    <span className="text-white block font-bold mb-1">24/7 Instant Replies</span>
                    <span className="text-[var(--text-dim)]">Always-on customer care automation</span>
                  </div>
                  <div className="border border-white/10 p-4 bg-black/40">
                    <span className="text-white block font-bold mb-1">Context-Aware</span>
                    <span className="text-[var(--text-dim)]">Tailored to your business knowledge</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6 border border-white/15 bg-black p-8 font-mono text-xs space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-white/10 text-[var(--text-dim)]">
                  <span>ARCAX CHATBOT SPECIFICATIONS</span>
                  <span>ACTIVE</span>
                </div>
                <ul className="space-y-3 text-white/90">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-white" />
                    <span>Natural, human-like conversational AI for websites</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-white" />
                    <span>Custom knowledge bases for accurate business answers</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-white" />
                    <span>Smart follow-up suggestions and lead capture flows</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-white" />
                    <span>Easy deployment on Cloudflare Workers and web stacks</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Service 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border border-[var(--line-strong)] bg-white/[0.01] p-8 md:p-12 backdrop-blur-md">
              <div className="lg:col-span-6 space-y-6 lg:order-2">
                <div className="font-mono text-xs uppercase tracking-widest text-[var(--text-dim)] flex items-center gap-2">
                  <Cpu size={16} className="text-white" />
                  <span>02 / AI Agents</span>
                </div>
                <h3 className="font-display text-3xl md:text-4xl font-light">
                  Smart Autonomous AI Agents for Enterprises
                </h3>
                <p className="text-[var(--text-dim)] leading-relaxed font-light">
                  We build custom autonomous AI agents embedded directly into enterprise websites, customer support portals, and internal company workflows. These agents handle multi-step reasoning, lead qualification, and CRM orchestration with zero human latency.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 font-mono text-xs">
                  <div className="border border-white/10 p-4 bg-black/40">
                    <span className="text-white block font-bold mb-1">94% Deflection</span>
                    <span className="text-[var(--text-dim)]">Automated customer care resolution</span>
                  </div>
                  <div className="border border-white/10 p-4 bg-black/40">
                    <span className="text-white block font-bold mb-1">CRM Integration</span>
                    <span className="text-[var(--text-dim)]">Salesforce, HubSpot & custom REST APIs</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6 border border-white/15 bg-black p-8 font-mono text-xs space-y-4 lg:order-1">
                <div className="flex justify-between items-center pb-3 border-b border-white/10 text-[var(--text-dim)]">
                  <span>NEXUS AGENT SUITE™</span>
                  <span>AUTONOMOUS</span>
                </div>
                <ul className="space-y-3 text-white/90">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-white" />
                    <span>Multimodal natural language processing & memory</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-white" />
                    <span>Autonomous lead qualification & pipeline routing</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-white" />
                    <span>Secure vector database knowledge retrieval (RAG)</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-white" />
                    <span>Enterprise role-based security & guardrails</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Service 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border border-[var(--line-strong)] bg-white/[0.01] p-8 md:p-12 backdrop-blur-md">
              <div className="lg:col-span-6 space-y-6">
                <div className="font-mono text-xs uppercase tracking-widest text-[var(--text-dim)] flex items-center gap-2">
                  <Box size={16} className="text-white" />
                  <span>03 / 3D Web Development</span>
                </div>
                <h3 className="font-display text-3xl md:text-4xl font-light">
                  Premium, Interactive & Futuristic 3D Website Designs
                </h3>
                <p className="text-[var(--text-dim)] leading-relaxed font-light">
                  We craft high-performance WebGL, Three.js, and spatial 3D website experiences that redefine digital storytelling. Tailored for high-ticket tech startups, luxury brands, and visionary enterprises seeking immersive differentiation.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 font-mono text-xs">
                  <div className="border border-white/10 p-4 bg-black/40">
                    <span className="text-white block font-bold mb-1">60 FPS Render</span>
                    <span className="text-[var(--text-dim)]">Butter-smooth GPU shader performance</span>
                  </div>
                  <div className="border border-white/10 p-4 bg-black/40">
                    <span className="text-white block font-bold mb-1">Spatial Storytelling</span>
                    <span className="text-[var(--text-dim)]">Procedural geometry & real-time lighting</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6 border border-white/15 bg-black p-8 font-mono text-xs space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-white/10 text-[var(--text-dim)]">
                  <span>SPATIAL WEB ENGINE™</span>
                  <span>WEBGL / GPU</span>
                </div>
                <ul className="space-y-3 text-white/90">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-white" />
                    <span>Custom GLSL procedural shaders & particle systems</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-white" />
                    <span>Interactive 3D product showrooms and showrooms</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-white" />
                    <span>Optimized cross-platform mobile and desktop rendering</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-white" />
                    <span>Seamless integration with modern React & Vite stacks</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION SECTION */}
      <section id="vision" className="py-28 px-[var(--gutter)] bg-black/95 relative z-10 border-t border-[var(--line)]">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-dim)]">
            [ OUR VISION & PHILOSOPHY ]
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-light tracking-wide leading-tight">
            To combine AI, automation, algorithmic intelligence and immersive web technology to build next-generation digital solutions.
          </h2>
          <p className="text-[var(--text-dim)] font-light max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            ARCAX Technologies rejects conventional design boundaries. We forge systems where intelligence operates beyond limits, empowering elite organizations to dominate their industries.
          </p>
        </div>
      </section>

      {/* ARCHITECTURE SECTION */}
      <section id="architecture" className="py-28 px-[var(--gutter)] bg-black/90 relative z-10 border-t border-[var(--line)]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-dim)] mb-3">
              [ TECHNICAL ARCHITECTURE ]
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-light tracking-wide">
              Zero-Compromise Engineering Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border border-[var(--line-strong)] bg-white/[0.02] p-8 space-y-4">
              <Terminal className="text-white mb-2" size={24} />
              <h3 className="font-mono uppercase text-sm tracking-wider">Conversational AI Infrastructure</h3>
              <p className="text-xs text-[var(--text-dim)] leading-relaxed">
                Built on low-latency serverless runtimes and modern LLM APIs for fast, reliable customer care and automated chatbot experiences.
              </p>
            </div>
            <div className="border border-[var(--line-strong)] bg-white/[0.02] p-8 space-y-4">
              <Cpu className="text-white mb-2" size={24} />
              <h3 className="font-mono uppercase text-sm tracking-wider">Autonomous AI Core</h3>
              <p className="text-xs text-[var(--text-dim)] leading-relaxed">
                Powered by state-of-the-art LLM architectures, vector databases, and secure enterprise guardrails for robust multi-turn reasoning.
              </p>
            </div>
            <div className="border border-[var(--line-strong)] bg-white/[0.02] p-8 space-y-4">
              <Globe className="text-white mb-2" size={24} />
              <h3 className="font-mono uppercase text-sm tracking-wider">Spatial WebGL Shaders</h3>
              <p className="text-xs text-[var(--text-dim)] leading-relaxed">
                Engineered with Three.js, WebGL, and custom GLSL shaders to deliver jaw-dropping 3D visual experiences at locked 60 FPS.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-28 px-[var(--gutter)] bg-black/95 relative z-10 border-t border-[var(--line)]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-dim)] mb-3">
              [ SELECTED PROJECTS ]
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-light tracking-wide mb-6">
              Deployed Work
            </h2>
            <p className="text-[var(--text-dim)] font-light max-w-2xl text-base md:text-lg leading-relaxed">
              Live AI and web systems built and deployed under ARCAX Technologies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-12 border border-[var(--line-strong)] bg-white/[0.02] p-8 md:p-12 backdrop-blur-md flex flex-col md:flex-row justify-between items-start md:items-center gap-8 hover:border-white/40 transition-colors">
              <div className="space-y-4 max-w-2xl">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-dim)] flex items-center gap-2">
                  <MessageSquare size={15} className="text-white" />
                  <span>01 / AI Agents &amp; Chatbot</span>
                </div>
                <h3 className="font-display text-3xl md:text-4xl font-light text-white">
                  XPLNR AI CHATBOT
                </h3>
                <p className="text-[var(--text-dim)] font-light leading-relaxed text-sm md:text-base">
                  A live conversational AI chatbot built for automated responses and real-time assistance, deployed on Cloudflare Workers.
                </p>
                <a
                  href="https://arcax-chatbot.cherryaashiqui2.workers.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-white/70 hover:text-white underline underline-offset-4 break-all inline-block"
                >
                  https://arcax-chatbot.cherryaashiqui2.workers.dev
                </a>
              </div>

              <a
                href="https://arcax-chatbot.cherryaashiqui2.workers.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-white border border-[var(--line-strong)] bg-white/10 hover:bg-white/20 hover:border-white/50 transition-all px-7 py-4 whitespace-nowrap"
              >
                <span>Open Live Project</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT INFO SECTION */}
      <section id="contact" className="py-28 px-[var(--gutter)] bg-black/95 relative z-10 border-t border-[var(--line)]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-dim)] mb-3">
                [ OFFICIAL CONTACT INFORMATION ]
              </div>
              <h2 className="font-display text-4xl md:text-6xl font-light tracking-wide">
                Get in Touch with ARCAX
              </h2>
            </div>
            <button
              onClick={() => setChatOpen(true)}
              className="px-6 py-3 bg-white/10 border border-white/30 font-mono uppercase text-xs tracking-widest text-white hover:bg-white/20 transition-all cursor-pointer flex items-center gap-2"
            >
              <Bot size={16} />
              <span>Launch AI Customer Care Bot</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="border border-[var(--line-strong)] bg-white/[0.02] p-6 space-y-3">
              <Phone className="text-white mb-2" size={22} />
              <h3 className="font-mono uppercase text-xs tracking-wider text-[var(--text-dim)]">Direct Phone Contact</h3>
              <a href="tel:+919059591693" className="font-mono text-sm text-white font-medium hover:underline block">
                +91 9059591693
              </a>
            </div>

            <div className="border border-[var(--line-strong)] bg-white/[0.02] p-6 space-y-3">
              <Mail className="text-white mb-2" size={22} />
              <h3 className="font-mono uppercase text-xs tracking-wider text-[var(--text-dim)]">Corporate Email</h3>
              <a href="mailto:contact@arcax.tech" className="font-mono text-sm text-white font-medium hover:underline block">
                contact@arcax.tech
              </a>
            </div>

            <div className="border border-[var(--line-strong)] bg-white/[0.02] p-6 space-y-3">
              <Shield className="text-white mb-2" size={22} />
              <h3 className="font-mono uppercase text-xs tracking-wider text-[var(--text-dim)]">Secure PGP Channel</h3>
              <a href="mailto:sec@arcax.tech" className="font-mono text-sm text-white font-medium hover:underline block">
                sec@arcax.tech
              </a>
            </div>

            <div className="border border-[var(--line-strong)] bg-white/[0.02] p-6 space-y-3">
              <MapPin className="text-white mb-2" size={22} />
              <h3 className="font-mono uppercase text-xs tracking-wider text-[var(--text-dim)]">Headquarters</h3>
              <span className="font-mono text-xs text-white block">
                Silicon Valley & Singapore
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-[var(--gutter)] border-t border-[var(--line)] bg-black text-center font-mono text-xs text-[var(--text-dim)] relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="tracking-[0.2em] uppercase text-white font-light text-sm">
            ARCAX Technologies &mdash; Intelligence Beyond Limits
          </div>
          <div className="text-[var(--text-dim)]">
            Phone: +91 9059591693 &bull; contact@arcax.tech
          </div>
        </div>
      </footer>

      {/* REAL AI CUSTOMER CARE CHATBOT MODAL / DRAWER */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/75 backdrop-blur-sm p-0 md:p-6" onClick={() => setChatOpen(false)}>
          <div 
            className="w-full md:w-[480px] h-full md:h-[650px] bg-[#08080c] border border-white/20 flex flex-col shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <Bot size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="font-mono uppercase text-xs tracking-widest text-white">NEXUS &bull; AI Customer Care</h3>
                  <span className="text-[10px] text-emerald-400 font-mono">&#9679; Powered by Gemini AI</span>
                </div>
              </div>
              <button 
                onClick={() => setChatOpen(false)}
                className="w-8 h-8 flex items-center justify-center bg-white/5 border border-white/20 text-white hover:bg-white/20 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Messages */}
            <div ref={chatBottomRef} className="flex-1 p-4 overflow-y-auto space-y-4 font-mono text-xs">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3.5 leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-white text-black' 
                      : 'bg-[#121217] text-white/95 border border-white/15'
                  }`}>
                    <div className="flex justify-between text-[10px] opacity-60 mb-1">
                      <span>{msg.role === 'user' ? 'YOU' : 'NEXUS AI ASSISTANT'}</span>
                      <span>{msg.time}</span>
                    </div>
                    <p className="m-0 whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}
              {isGenerating && (
                <div className="flex justify-start">
                  <div className="bg-[#121217] p-3 border border-white/15 font-mono text-xs text-white/70 flex items-center gap-2">
                    <Sparkles size={14} className="animate-spin text-cyan-400" />
                    <span>NEXUS AI is generating response...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Suggestion Chips */}
            <div className="px-4 py-2 border-t border-white/10 bg-black/50 flex gap-2 overflow-x-auto no-scrollbar">
              {[
                "What are your pricing tiers?",
                "How do your AI chatbots work?",
                "Contact phone number",
                "Tell me about your live chatbot project"
              ].map((chip, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(undefined, chip)}
                  className="whitespace-nowrap px-3 py-1.5 bg-white/5 hover:bg-white/15 border border-white/15 font-mono text-[10px] uppercase text-white/80 cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-white/10 bg-black flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask ARCAX customer care anything..."
                className="flex-1 bg-[#121217] border border-white/20 px-3 py-2.5 font-mono text-xs text-white focus:outline-none focus:border-white"
              />
              <button
                type="submit"
                disabled={isGenerating}
                className="px-4 bg-white text-black font-mono uppercase text-xs tracking-wider hover:bg-white/90 cursor-pointer disabled:opacity-50"
              >
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
