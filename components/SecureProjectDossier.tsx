"use client";
import React, { useState } from "react";
import {
  FolderLock,
  Search,
  ChevronRight,
  Box,
  ShieldCheck,
  ArrowUpRight,
  Terminal,
  Code2,
} from "lucide-react";

const SecureProjectDossier = () => {
  const [activeTab, setActiveTab] = useState(0);

  const categories = [
    {
      id: "NODE-01",
      name: "Core Protocol",
      status: "STABLE",
      security: "HIGH-LEVEL",
      projects: [
        {
          title: "DAO-Sample",
          desc: "Governance infrastructure for decentralized autonomous organizations.",
          link: "https://github.com/DecentralizedGlasses/DAO-Sample",
        },
        {
          title: "StableCoin_Protocol_DeFi",
          desc: "algorithmic stablecoin pegging and stability mechanisms.",
          link: "https://github.com/DecentralizedGlasses/StableCoin_Protocol_DeFi",
        },
        {
          title: "Thanks-Giving-2025",
          desc: "Smart contract lottery system with randomized winner selection.",
          link: "https://github.com/DecentralizedGlasses/Thanks-Giving-2025",
        },
      ],
    },
    {
      id: "NODE-02",
      name: "Advanced Ethereum",
      status: "OPTIMIZED",
      security: "ENCRYPTED",
      projects: [
        {
          title: "Account-Abstraction-Minimal",
          desc: "Minimal EIP-4337 smart account with custom user operation validation.",
          link: "https://github.com/DecentralizedGlasses/Account-Abstraction-Minimal",
        },
        {
          title: "UUPS-Foundry",
          desc: "Upgradeable contracts using the UUPS proxy pattern with safe storage layouts",
          link: "https://github.com/DecentralizedGlasses/UUPS-Foundry",
        },
        {
          title: "Merkle-airdrop-signature",
          desc: "Gas-efficient airdrop using Merkle proofs and signature verification",
          link: "https://github.com/DecentralizedGlasses/merkle-airdrop-signature",
        },
        {
          title: "Cross-chain-RebaseToken",
          desc: "Dynamic supply tokenomics spanning multiple chain networks.",
          link: "https://github.com/DecentralizedGlasses/Cross-chain-RebaseToken",
        },
      ],
    },
    {
      id: "NODE-03",
      name: "DeFi & Tokenomics",
      status: "ACTIVE",
      security: "HIGH_ALERT",
      projects: [
        {
          title: "StableCoin_Protocol_DeFi",
          desc: "Decentralized finance liquidity pool and minting protocols.",
          link: "https://github.com/DecentralizedGlasses/StableCoin_Protocol_DeFi",
        },
        {
          title: "Cross-chain-RebaseToken",
          desc: "Dynamic supply tokenomics spanning multiple chain networks.",
          link: "https://github.com/DecentralizedGlasses/Cross-chain-RebaseToken",
        },
      ],
    },
    {
      id: "NODE-04",
      name: "Standards & Experiments",
      status: "EXPERIMENTAL",
      security: "SANDBOX",
      projects: [
        {
          title: "ERC20-SampleToken",
          desc: "standardized fungible token implementation with custom tax hooks.",
          link: "https://github.com/DecentralizedGlasses/ERC20-SampleToken",
        },
        {
          title: "NFT_Project",
          desc: "ERC-721 collection with decentralized metadata storage.",
          link: "https://github.com/DecentralizedGlasses/NFT_Project",
        },
      ],
    },
  ];

  const [activeSubProject, setActiveSubProject] = useState(0);

  return (
    <section
      id="projects"
      className="w-full bg-[#F2EFE9] py-32 px-8 border-t border-black/5 font-mono-tech relative overflow-hidden text-black"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 relative z-10">
        {/* LEFT SIDE: THE TABBED DIRECTORY */}
        <div className="lg:w-5/12 space-y-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-orange-600">
              <FolderLock size={20} />
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">
                System_Directory
              </span>
            </div>
            <h2 className="text-6xl font-black uppercase tracking-tighter italic leading-none">
              Project <span className="text-[#9C824A]">Nodes.</span>
            </h2>
          </div>

          <div className="flex flex-col border-l border-black/10">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveTab(idx);
                  setActiveSubProject(0);
                }}
                className={`group py-8 pl-8 text-left border-b border-black/5 transition-all duration-500 relative ${activeTab === idx ? "bg-white" : "hover:bg-white/40"}`}
              >
                {activeTab === idx && (
                  <div className="absolute left-0 top-0 w-1.5 h-full bg-orange-600 animate-pulse" />
                )}
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-black text-[#9C824A] tracking-widest">
                    {cat.id}
                  </span>
                  <span
                    className={`text-[8px] font-black px-2 py-0.5 border ${activeTab === idx ? "border-orange-500 text-orange-600" : "border-black/10 text-black/20"}`}
                  >
                    {cat.status}
                  </span>
                </div>
                <h3
                  className={`text-xl font-black uppercase tracking-tight transition-colors ${activeTab === idx ? "text-black" : "text-black/40"}`}
                >
                  {cat.name}
                </h3>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE: THE TERMINAL PREVIEW */}
        <div className="lg:w-7/12 relative">
          <div className="w-full min-h-[600px] border-2 border-black bg-white shadow-[20px_20px_0px_0px_rgba(0,0,0,0.05)] relative p-12 flex flex-col justify-between">
            {/* HUD Elements */}
            <div className="flex justify-between items-start mb-12">
              <div className="flex gap-4">
                <div className="p-4 bg-black text-white">
                  <Terminal size={24} />
                </div>
                <div>
                  <div className="text-[10px] font-black text-black/20 uppercase tracking-[0.2em]">
                    Active_Directory
                  </div>
                  <div className="text-sm font-black uppercase italic tracking-widest">
                    {categories[activeTab].name}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-black text-black/20 uppercase tracking-[0.2em]">
                  Sec_Level
                </div>
                <div className="text-xs font-black text-green-600 uppercase tracking-widest">
                  {categories[activeTab].security}
                </div>
              </div>
            </div>

            {/* SUB-PROJECT LISTING */}
            <div className="space-y-6 flex-grow">
              <div className="flex items-center gap-4 text-black/20">
                <Search size={16} />
                <div className="h-[1px] flex-grow bg-black/10" />
                <span className="text-[9px] font-black uppercase tracking-[0.3em]">
                  Encrypted_Files
                </span>
              </div>

              <div className="grid gap-4">
                {categories[activeTab].projects.map((proj, pIdx) => (
                  <div
                    key={pIdx}
                    onMouseEnter={() => setActiveSubProject(pIdx)}
                    className={`p-6 border transition-all cursor-pointer ${activeSubProject === pIdx ? "border-orange-500 bg-orange-50/30" : "border-black/5 hover:border-black/20"}`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="text-sm font-black uppercase tracking-widest">
                        {proj.title}
                      </h4>
                      <a
                        href={proj.link}
                        target="_blank"
                        className="text-orange-600 hover:scale-110 transition-transform"
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                    <p className="text-[11px] font-bold text-black/50 uppercase leading-relaxed tracking-tight">
                      {proj.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* FOOTER ACTION */}
            <div className="mt-12 pt-8 border-t border-black/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
                <span className="text-[10px] font-black uppercase tracking-widest">
                  Protocol_Ready
                </span>
              </div>
              <a
                href="https://github.com/DecentralizedGlasses"
                target="_blank"
                className="px-10 py-4 bg-black text-[#F2EFE9] text-[10px] font-black uppercase tracking-[0.5em] flex items-center gap-4 hover:bg-[#9C824A] transition-colors shadow-xl"
              >
                GitHub_Access <Code2 size={16} />
              </a>
            </div>

            {/* Decorative Corner Bracket Decorators */}
            <div className="absolute top-4 right-4 w-4 h-4 border-r-2 border-t-2 border-black/10" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-l-2 border-b-2 border-black/10" />
          </div>

          {/* Floated Stats HUD */}
          <div className="absolute -bottom-6 -right-6 p-6 border border-black bg-white shadow-xl hidden xl:block animate-[bounce_5s_ease-in-out_infinite]">
            <ShieldCheck className="text-green-600 mb-2" size={24} />
            <div className="text-[9px] font-black uppercase tracking-widest text-black/30">
              Node_Integrity
            </div>
            <div className="text-sm font-black text-black tracking-tighter italic">
              SECURED_V.08
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecureProjectDossier;
