import SecureTerminalContact from "@/components/contact";
import SecureExperienceLog from "@/components/experience";
import UniquePortal from "@/components/Hero";
import Navbar from "@/components/navabr";
import SecureProjectDossier from "@/components/SecureProjectDossier";
import SecureSkillSection from "@/components/SecureSkillSection";
import React from "react";

const page = () => {
  return (
    <div>
      <Navbar />
      <UniquePortal />
      <SecureSkillSection />
      <SecureProjectDossier />
      <SecureExperienceLog />
      <SecureTerminalContact />
    </div>
  );
};

export default page;
