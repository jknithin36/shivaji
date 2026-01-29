"use client";
import React, { useState } from "react";
import {
  Mail,
  Calendar,
  MapPin,
  ArrowUpRight,
  Copy,
  Check,
  Link2,
  Globe,
  ShieldCheck,
  Fingerprint,
} from "lucide-react";

const SecureTerminalContact = () => {
  const [copied, setCopied] = useState(false);
  const email = "asivaji844@gmail.com";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#F2EFE9] py-32 px-8 border-t border-black/5 font-mono-tech relative overflow-hidden"
    >
      {/* Background HUD Decor */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-[0.02] text-[180px] font-black italic select-none pointer-events-none uppercase">
        LINK_NODE
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-[#F2EFE9] text-[9px] font-black uppercase tracking-[0.3em]">
            <Link2 size={12} /> External_Link_Authorization
          </div>
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none">
            CONTACT <span className="text-[#9C824A]">DETAILS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-black/10 border border-black/10 shadow-2xl">
          {/* 1. CALENDLY CONNECT */}
          <div className="bg-white p-12 group transition-all duration-500 hover:bg-black hover:text-[#F2EFE9]">
            <div className="flex justify-between items-start mb-12">
              <div className="p-3 bg-[#F2EFE9] border border-black/5 group-hover:bg-white/10 group-hover:border-white/20 transition-all">
                <Calendar className="text-[#9C824A]" size={24} />
              </div>
              <span className="text-[9px] font-black text-black/20 group-hover:text-white/40 tracking-widest uppercase">
                [ SCHEDULE ]
              </span>
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#9C824A]">
              Calendly Hub
            </h3>
            <p className="text-[11px] font-bold text-black/40 group-hover:text-white/40 uppercase tracking-widest leading-relaxed mb-8">
              Sync with my local node for an encrypted 1-on-1 briefing.
            </p>
            <button className="w-full py-4 border border-black group-hover:border-[#9C824A] text-[10px] font-black uppercase tracking-[0.4em] flex items-center justify-center gap-4 transition-all hover:bg-[#9C824A] hover:text-white">
              Initialize_Meeting <ArrowUpRight size={16} />
            </button>
          </div>

          {/* 2. EMAIL PROTOCOL */}
          <div className="bg-[#F2EFE9] p-12 group transition-all duration-500">
            <div className="flex justify-between items-start mb-12">
              <div className="p-3 bg-white border border-black/5">
                <Mail className="text-black" size={24} />
              </div>
              <span className="text-[9px] font-black text-black/20 tracking-widest uppercase animate-pulse">
                [ SMTP_Direct ]
              </span>
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight mb-4">
              Email
            </h3>

            <div className="mb-8 space-y-4">
              <p className="text-[9px] font-black text-black/30 uppercase tracking-[0.2em]">
                Primary_Endpoint:
              </p>
              <div className="relative group/mail">
                <div className="bg-white border border-black/10 px-4 py-3 text-[10px] font-black break-all flex items-center justify-between gap-4 select-all">
                  {email}
                  <button
                    onClick={copyToClipboard}
                    className="shrink-0 text-black hover:text-[#9C824A] transition-colors"
                  >
                    {copied ? (
                      <Check size={14} className="text-green-600" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <a
              href={`mailto:${email}`}
              className="w-full py-4 bg-black text-[#F2EFE9] text-[10px] font-black uppercase tracking-[0.4em] flex items-center justify-center gap-4 transition-all hover:bg-orange-600"
            >
              Launch_Mail <Fingerprint size={16} />
            </a>
          </div>

          {/* 3. LOCATION MONITOR */}
          <div className="bg-white p-12 group">
            <div className="flex justify-between items-start mb-12">
              <div className="p-3 bg-[#F2EFE9] border border-black/5 group-hover:border-[#9C824A] transition-all">
                <MapPin className="text-green-600" size={24} />
              </div>
              <span className="text-[9px] font-black text-black/20 tracking-widest uppercase">
                [ Live_Ping ]
              </span>
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight mb-4">
              Location
            </h3>
            <div className="space-y-4 text-black">
              <div className="flex items-center gap-4 border-b border-black/5 pb-2">
                <span className="text-[10px] font-black text-black/20 uppercase tracking-widest">
                  Region:
                </span>
                <span className="text-[11px] font-black uppercase tracking-tighter">
                  New York, NY, US
                </span>
              </div>
              <div className="flex items-center gap-4 border-b border-black/5 pb-2">
                <span className="text-[10px] font-black text-black/20 uppercase tracking-widest">
                  Status:
                </span>
                <span className="text-[11px] font-black uppercase text-green-600 italic tracking-widest animate-pulse">
                  Operational
                </span>
              </div>
              <div className="flex items-center gap-4 pt-4 text-black/10">
                <Globe
                  size={14}
                  className="animate-[spin_10s_linear_infinite]"
                />
                <span className="text-[9px] font-black tracking-[0.3em]">
                  GLOBAL_WORKFORCE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Footer Label */}
        <div className="mt-20 flex flex-col md:flex-row justify-between items-center opacity-20 text-[10px] font-black uppercase tracking-[0.5em] space-y-4 md:space-y-0 text-black">
          <div className="flex items-center gap-4">
            <ShieldCheck size={16} className="text-[#9C824A]" />
            <span>Identity_Secured Sivaji_Alla</span>
          </div>
          <span className="italic underline decoration-[#9C824A] decoration-2">
            End_Of_Something
          </span>
        </div>
      </div>
    </section>
  );
};

export default SecureTerminalContact;
