"use client";
import React, { useState } from "react";
import {
  History,
  Terminal,
  ShieldCheck,
  Database,
  Activity,
  CornerDownRight,
  Cpu,
} from "lucide-react";

const SecureExperienceLog = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const experience = [
    {
      period: "2026 - PRESENT",
      role: "Smart Contract Developer",
      company: "BNY",
      location: "Remote",
      details: [
        "Designed and deployed secure, upgradeable smart contracts optimized for gas efficiency.",

        "Built protocol-level features including governance logic, token mechanics, and oracle integrations.",

        "Wrote unit, fuzz, and invariant tests with Foundry and performed manual security reviews.",
      ],
      tech: "Solidity, Ethereum, Foundry, Hardhat, OpenZeppelin, Chainlink, Ethers.js, Git",
    },
    {
      period: "2023 - 2025",
      role: "Graduate Teaching Assistant",
      company: "Kent State University",
      location: "Kent, OH",
      details: [
        "Mentored students in computer science fundamentals, system design, and programming best practices.",

        "Conducted independent research on blockchain systems, smart contracts, and protocol security alongside academic work.",

        "Assisted with labs, grading, and technical problem-solving while maintaining strong academic standing.",
      ],
      tech: "Python, Java, Data Structures, Algorithms, Linux, Git",
    },
    {
      period: "2021 - 2023",
      role: "Software Engineer",
      company: "Hexagon AB",
      location: "on-site",
      details: [
        "Developed and maintained full-stack web application features using React and Node.js.",

        "Built and integrated REST APIs to support data-driven workflows and frontend performance.",

        "Collaborated with cross-functional teams to deliver scalable, production-ready features.",
      ],
      tech: "React.js, JavaScript, Node.js, REST APIs, HTML, CSS, Git",
    },
    {
      period: "2020 - 2021",
      role: "Programmer Analyst Trainee",
      company: "Cognizant",
      location: "on-site",
      details: [
        "Built responsive and accessible user interfaces using HTML, CSS, JavaScript, and React.",

        "Developed reusable UI components and implemented client-side state management.",

        "Collaborated on integrating frontend features with REST APIs and backend services.",
      ],
      tech: "HTML, CSS, JavaScript, React, Responsive Design, REST APIs",
    },
  ];

  return (
    <section
      id="experience"
      className="w-full bg-[#F2EFE9] py-32 px-8 border-t border-black/5 font-mono-tech relative overflow-hidden"
    >
      {/* Background Decorative HUD */}
      <div className="absolute left-0 bottom-0 p-12 opacity-[0.02] text-[120px] font-black italic select-none pointer-events-none uppercase">
        Progression_Archive
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#9C824A] text-white text-[9px] font-black uppercase tracking-[0.3em]">
            <History size={12} /> Career_Deployment_Sequence
          </div>
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none">
            DEPLOYED <span className="text-[#9C824A]">EXPERIENCE:</span>
          </h2>
        </div>

        {/* The Progression Log */}
        <div className="space-y-4">
          {experience.map((exp, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="group relative bg-white/40 border border-black/5 p-8 md:p-12 transition-all duration-500 hover:bg-white hover:shadow-2xl hover:shadow-black/5"
            >
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Time & Role Column */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex items-center gap-3 text-orange-600/50">
                    <Terminal size={14} />
                    <span className="text-[10px] font-black tracking-[0.3em]">
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight group-hover:text-[#9C824A] transition-colors">
                    {exp.role}
                  </h3>
                  <div className="text-[11px] font-bold text-black/30 uppercase tracking-widest italic">
                    {exp.company} - {exp.location}
                  </div>
                </div>

                {/* Details Column */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="flex items-center gap-4 opacity-20 group-hover:opacity-100 transition-opacity">
                    <Activity size={14} className="text-green-600" />
                    <div className="h-[1px] flex-grow bg-black/10" />
                    <span className="text-[8px] font-black uppercase tracking-widest">
                      Active_Execution
                    </span>
                  </div>
                  <ul className="space-y-4">
                    {exp.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex gap-4 group/item">
                        <CornerDownRight
                          size={14}
                          className="mt-1 text-[#9C824A] opacity-0 group-hover/item:opacity-100 transition-opacity"
                        />
                        <span className="text-[11px] font-bold uppercase tracking-tight text-black/50 group-hover/item:text-black transition-colors leading-relaxed">
                          {detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Column */}
                <div className="lg:col-span-3 flex lg:flex-col justify-between items-end h-full pt-2">
                  <div className="text-right">
                    <div className="text-[9px] font-black text-black/20 uppercase tracking-[0.2em] mb-1">
                      Primary_Stack
                    </div>
                    <div className="text-[10px] font-black uppercase bg-black text-[#F2EFE9] px-3 py-1.5 inline-block tracking-widest">
                      {exp.tech}
                    </div>
                  </div>
                  <ShieldCheck
                    size={32}
                    className={`mt-8 transition-all duration-700 ${hoveredIdx === idx ? "text-green-600 opacity-100 scale-110" : "text-black/5 opacity-50"}`}
                  />
                </div>
              </div>

              {/* Decorative Scanning Overlay (Hover Only) */}
              <div className="absolute inset-0 border-r-4 border-orange-500/0 group-hover:border-orange-500/40 transition-all pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Bottom System Label */}
        <div className="mt-16 flex items-center justify-between font-black uppercase tracking-[0.4em] text-[10px] opacity-20">
          <div className="flex gap-4 items-center">
            <Database size={14} />
            <span>Archive_Read_Only</span>
          </div>
          <div className="flex gap-4 items-center text-right">
            <span>Protocol_Authorized</span>
            <Cpu size={14} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecureExperienceLog;
