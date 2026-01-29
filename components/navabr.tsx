"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Menu, X, ArrowUpRight, Fingerprint } from "lucide-react";

const navItems = [
  { name: "Identity", href: "#hero" },
  { name: "Skills", href: "#skills" },
  { name: "Selected Projects", href: "#projects" },
  { name: "Expereince", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [activeNode, setActiveNode] = useState("Identity");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Improved Intersection logic for active state
      const sections = navItems.map((item) =>
        document.querySelector(item.href),
      );
      const scrollPos = window.scrollY + 200;

      // Find the section currently in view
      let currentSection = "";
      sections.forEach((section, i) => {
        if (section) {
          const rect = section.getBoundingClientRect();
          const sectionTop = rect.top + window.scrollY;
          const sectionBottom = sectionTop + rect.height;

          if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
            currentSection = navItems[i].name;
          }
        }
      });

      // Set active node if we found a section, otherwise keep current
      if (currentSection) {
        setActiveNode(currentSection);
      }
    };

    // Initial check
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToNode = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const navbarHeight = isScrolled ? 72 : 96; // Account for navbar padding
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: "smooth",
      });
    }
    setMobileMenu(false);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-[100] transition-all duration-500 font-mono-tech ${
        isScrolled
          ? "bg-[#F2EFE9]/80 backdrop-blur-xl border-b border-black/5 py-4"
          : "bg-transparent py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center text-black">
        {/* LOGO NODE */}
        <div
          className="flex items-center gap-3 group cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-6 h-6 bg-black flex items-center justify-center rotate-45 group-hover:bg-[#9C824A] transition-colors duration-500">
            <Terminal size={12} className="text-[#F2EFE9] -rotate-45" />
          </div>
          <span className="text-xs font-black uppercase tracking-[0.4em]">
            SIVAJI_ALLA <span className="text-black/20"></span>
          </span>
        </div>

        {/* DESKTOP COMMANDS */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => scrollToNode(e, item.href)}
              className="relative px-6 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] transition-colors"
            >
              <span
                className={`relative z-10 ${activeNode === item.name ? "text-white" : "text-black/40 hover:text-black"}`}
              >
                {item.name}
              </span>
              {activeNode === item.name && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 bg-black rounded-sm"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </a>
          ))}
          <div className="h-4 w-[1px] bg-black/10 mx-4" />
          <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-green-700">
            <Fingerprint size={14} className="animate-pulse" /> VERIFIED
          </button>
        </div>

        {/* MOBILE TRIGGER */}
        <button
          className="lg:hidden p-2"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* MOBILE OVERLAY */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed inset-0 bg-[#F2EFE9] z-[90] flex flex-col items-center justify-center gap-8 p-8 lg:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => scrollToNode(e, item.href)}
                className="text-4xl font-black uppercase tracking-tighter italic hover:text-[#9C824A] transition-colors"
              >
                {item.name}
              </a>
            ))}
            <div className="mt-12 text-[10px] font-black uppercase tracking-[0.5em] text-black/20">
              [ Protocol_Unauthorized_Bypass ]
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
