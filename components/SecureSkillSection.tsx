"use client";
import React from "react";
import {
  Cpu,
  ShieldAlert,
  Binary,
  Code2,
  Database,
  Workflow,
  Layers,
} from "lucide-react";

const SecureSkillSection = () => {
  const skillNodes = [
    {
      category: "FRONTEND_STACK",
      icon: <Code2 className="text-[#9C824A]" />,
      skills: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "HTML",
        "CSS",
        "Tailwind CSS",
        "Responsive Design",
      ],
      status: "ACTIVE",
    },
    {
      category: "BACKEND_APIS",
      icon: <Workflow className="text-green-600" />,
      skills: [
        "Node.js",
        "REST APIs",
        "Go (Golang)",
        "Python",
        "Java",
        "Data Structures",
        "Algorithms",
        "Linux",
        "Git",
        "Auth Protocols",
        "Zod Validation",
        "API Security",
      ],
      status: "SYNCED",
    },
    {
      category: "DATA_LAYER",
      icon: <Database className="text-blue-600" />,
      skills: [
        "Drizzle ORM",
        "NeonDB",
        "SQL",
        "Database Modeling",
        "Data Integrity",
      ],
      status: "OPTIMIZED",
    },
    {
      category: "BLOCKCHAIN_EVM",
      icon: <Cpu className="text-[#9C824A]" />,
      skills: [
        "Solidity",
        "Ethereum",
        "EVM",
        "Yul",
        "Assembly",
        "Foundry",
        "Hardhat",
        "OpenZeppelin",
        "Chainlink",
        "Ethers.js",
        "Rust",
      ],
      status: "ACTIVE",
    },
    {
      category: "SECURITY_AUDIT",
      icon: <ShieldAlert className="text-orange-600" />,
      skills: [
        "Smart Contract Audits",
        "Gas Optimization",
        "Fuzz Testing",
        "Invariant Testing",
        "Slither",
        "Mythril",
        "Echidna",
        "Certora",
        "Cryptographic Verification",
      ],
      status: "HARDENED",
    },
  ];

  return (
    <section
      id="skills"
      className="w-full bg-[#F2EFE9] py-24 px-8 border-t border-black/5 font-mono-tech relative overflow-hidden"
    >
      {/* Background HUD Decor */}
      <div className="absolute top-0 right-0 p-10 opacity-[0.05] pointer-events-none uppercase text-[80px] font-black leading-none italic select-none">
        TECH_STACK
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-[#F2EFE9] text-[9px] font-black uppercase tracking-[0.3em]">
            <Binary size={12} /> Tech_Stack
          </div>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic">
            TECHNICAL <span className="text-[#9C824A]">STACK:</span>
          </h2>
          <div className="w-24 h-[1px] bg-black" />
        </div>

        {/* Skill Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/5 border border-black/5">
          {skillNodes.map((node, idx) => (
            <div
              key={idx}
              className="group bg-[#F2EFE9] p-12 transition-all duration-500 hover:bg-white relative overflow-hidden"
            >
              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-black/5 transition-colors group-hover:border-[#9C824A]" />

              <div className="flex justify-between items-start mb-8">
                <div className="p-3 border border-black/5 bg-white group-hover:border-[#9C824A] transition-all duration-500">
                  {node.icon}
                </div>
                <span className="text-[9px] font-black text-black/20 group-hover:text-orange-500 transition-colors tracking-widest">
                  [ {node.status} ]
                </span>
              </div>

              <h4 className="text-xs font-black uppercase tracking-[0.4em] mb-6 text-black/40 group-hover:text-black transition-colors">
                {node.category}
              </h4>

              <div className="grid grid-cols-2 gap-4">
                {node.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-black/10 group-hover:bg-[#9C824A] rotate-45 transition-colors" />
                    <span className="text-[11px] font-extrabold uppercase tracking-tight text-black/60 group-hover:text-black">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>

              {/* Decorative Scanning Bar (Hover Only) */}
              <div className="absolute bottom-0 left-0 h-1 bg-[#9C824A] w-0 group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>

        {/* Bottom Industrial Label */}
        <div className="mt-16 flex justify-between items-center opacity-20 text-[10px] font-black uppercase tracking-[0.5em]">
          <div className="flex gap-4">
            <span>Skills</span>
            <span></span>
          </div>
          <div className="flex gap-2">
            <Layers size={14} />
            <span>Selected Projects</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecureSkillSection;
