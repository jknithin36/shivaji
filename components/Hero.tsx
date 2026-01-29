"use client";
import React from "react";
import Head from "next/head";
import {
  MoveRight,
  Github,
  Linkedin,
  FileDown,
  Globe,
  Fingerprint,
  ShieldCheck,
  Cpu,
  Terminal,
  HardDrive,
  ShieldAlert,
} from "lucide-react";

const UniquePortal = () => {
  return (
    <div
      id="hero-section"
      className="min-h-screen w-full bg-[#F2EFE9] flex flex-col selection:bg-black selection:text-[#F2EFE9] overflow-hidden text-black relative font-mono-tech"
    >
      <Head>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Syne:wght@800&family=JetBrains+Mono:ital,wght@0,400;0,800;1,400&display=swap');
          
          .font-heading { 
            font-family: 'Syne', sans-serif; 
            text-transform: uppercase;
            letter-spacing: -0.04em;
          }
          .font-mono-tech { font-family: 'JetBrains Mono', monospace; }

          /* Unique Stroke Text Effect */
          .text-outline {
            -webkit-text-stroke: 1.5px black;
            color: transparent;
            transition: all 0.5s ease;
          }
          .group:hover .text-outline {
            color: black;
            -webkit-text-stroke: 1.5px transparent;
          }

          /* Corner Scanning Animation */
          @keyframes border-flow {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .animate-flow {
            animation: border-flow 3s linear infinite;
          }

          /* Hacker Scanning Laser */
          @keyframes laser-sweep {
            0% { top: -10%; }
            100% { top: 110%; }
          }
          .laser-line {
            position: absolute;
            width: 100%;
            height: 1px;
            background: linear-gradient(90deg, transparent, #9C824A, transparent);
            box-shadow: 0 0 15px #9C824A;
            opacity: 0.15;
            z-index: 1;
            animation: laser-sweep 8s linear infinite;
          }

          /* Binary Rain Effect */
          @keyframes binary-drop {
            0% { transform: translateY(-100%); opacity: 0; }
            50% { opacity: 0.2; }
            100% { transform: translateY(1000%); opacity: 0; }
          }
          .binary-rain::before {
            content: "10110100 01101111 01110010 01100111 01100101 10101010";
            position: absolute;
            font-size: 10px;
            color: black;
            writing-mode: vertical-rl;
            top: -20%;
            animation: binary-drop 15s linear infinite;
            opacity: 0.03;
          }
        `}</style>
      </Head>

      {/* --- BACKGROUND SECURITY ANIMATIONS --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Scanning Laser */}
        <div className="laser-line" />

        {/* Binary Rain Columns */}
        <div className="absolute left-[10%] top-0 h-full binary-rain" />
        <div
          className="absolute left-[40%] top-0 h-full binary-rain"
          style={{ animationDelay: "4s" }}
        />
        <div
          className="absolute left-[80%] top-0 h-full binary-rain"
          style={{ animationDelay: "2s" }}
        />

        {/* Security Hexagons */}
        <svg className="absolute right-[-5%] top-[10%] w-[30%] h-[30%] opacity-[0.03] animate-[spin_60s_linear_infinite]">
          <path
            d="M50 0 L93.3 25 V75 L50 100 L6.7 75 V25 Z"
            fill="none"
            stroke="black"
            strokeWidth="1"
          />
        </svg>

        {/* Technical Grid Background */}
        <div
          className="absolute top-0 left-0 w-full h-full opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* 1. MAIN HERO */}
      <main
        id="hero"
        className="flex-grow flex flex-col items-center justify-center px-6 relative z-10 pt-32 lg:pt-40"
      >
        {/* UNIQUE SCANNING FRAME */}
        <div className="absolute inset-10 border border-black/[0.05] pointer-events-none">
          <div className="absolute top-0 left-0 w-20 h-[2px] bg-black animate-flow" />
          <div className="absolute bottom-0 right-0 w-20 h-[2px] bg-black animate-flow" />
        </div>

        <div className="max-w-6xl w-full space-y-16 relative group">
          {/* Header Section */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-4 py-1 border border-black/10 text-[10px] font-extrabold uppercase tracking-[0.3em] bg-white/50">
              <Terminal size={12} className="text-[#9C824A]" /> Securing ...
            </div>

            <h1 className="text-8xl md:text-[150px] font-heading leading-[0.75] relative">
              <span className="text-outline block animate-[pulse_4s_infinite]">
                SIVAJI
              </span>
              <span className="text-[#9C824A] block">
                ALLA
                <span className="text-black text-4xl align-top font-mono-tech font-light tracking-normal lowercase ml-2"></span>
              </span>
            </h1>

            <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end gap-12 pt-8">
              <div className="space-y-4 text-center lg:text-left">
                <h3 className="text-xs font-extrabold uppercase tracking-[0.5em] text-black/60 flex items-center justify-center lg:justify-start gap-3">
                  <ShieldAlert size={14} className="text-orange-600" />
                  Smart Control Developer && Security Researcher
                </h3>
                <p className="max-w-[500px] text-[11px] font-medium text-black/40 leading-relaxed uppercase tracking-widest italic border-l-0 lg:border-l border-black/10 lg:pl-10">
                  Engineering secure, decentralized systems with a focus on
                  cryptographic verification and the virtualization of physical
                  assets. [LOC: New_York, NY]
                </p>
                {/* Embedded Socials since Nav is gone */}
                <div className="flex justify-center lg:justify-start gap-6 pt-2">
                  <a
                    href="https://github.com/DecentralizedGlasses"
                    target="_blank"
                    className="text-black/40 hover:text-[#9C824A] transition-colors"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sivajialla/"
                    target="_blank"
                    className="text-black/40 hover:text-[#9C824A] transition-colors"
                  >
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>

              {/* ACTION COMMANDS */}
              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                <button className="group relative px-10 py-5 bg-black text-[#F2EFE9] transition-all duration-500 active:scale-95 shadow-2xl">
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <div className="relative z-10 flex items-center justify-center gap-6 text-[10px] font-extrabold tracking-[0.4em] uppercase text-[#F2EFE9]">
                    Get_Resume <FileDown size={16} className="text-[#9C824A]" />
                  </div>
                </button>

                <button className="px-10 py-5 border-2 border-black font-extrabold uppercase text-[10px] tracking-[0.4em] hover:bg-black hover:text-[#F2EFE9] transition-all duration-500 flex items-center justify-center gap-4 group text-black">
                  Contact_Node{" "}
                  <MoveRight
                    size={16}
                    className="group-hover:translate-x-2 transition-transform"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* MINIMALIST STATS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-black/10 bg-white/40 backdrop-blur-md overflow-hidden relative">
            <div className="absolute inset-0 border border-orange-500/10 pointer-events-none" />

            {[
              {
                icon: Cpu,
                label: "Development",
                val: "Smart_CONTRACTS",
                color: "#9C824A",
              },
              {
                icon: ShieldCheck,
                label: "Research",
                val: "ATTACK_VECTORS",
                color: "#16a34a",
              },
              {
                icon: HardDrive,
                label: "Systems",
                val: "EVM",
                color: "#2563eb",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-10 border-b md:border-b-0 md:border-r last:border-r-0 border-black/5 group hover:bg-white transition-all duration-500"
              >
                <item.icon
                  size={22}
                  className="mb-6 opacity-20 group-hover:opacity-100 transition-all group-hover:scale-110"
                  style={{ color: item.color }}
                />
                <div className="text-[9px] font-extrabold text-black/30 uppercase tracking-[0.4em] mb-2">
                  {item.label}
                </div>
                <div className="text-[13px] font-extrabold uppercase tracking-tighter group-hover:tracking-widest transition-all duration-500">
                  {item.val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* 2. FOOTER */}
      <footer className="w-full bg-black py-4 px-8 flex justify-between items-center text-[#F2EFE9] z-50">
        <div className="flex gap-12 text-[9px] font-extrabold tracking-[0.4em]">
          <div>
            <span className="text-[#9C824A]">LOC:</span> New_York
          </div>
          <div className="hidden sm:block opacity-40">
            SESSION_ACTIVE = {new Date().getHours()}:{new Date().getMinutes()}
          </div>
        </div>
        <div className="text-[9px] font-extrabold tracking-[0.5em] uppercase flex items-center gap-3">
          <Globe
            size={14}
            className="text-[#9C824A] animate-[spin_10s_linear_infinite]"
          />
          <span className="animate-pulse flex items-center gap-2">
            <Fingerprint size={12} className="text-green-500" />{" "}
            Identity_Verified
          </span>
        </div>
      </footer>
    </div>
  );
};

export default UniquePortal;
