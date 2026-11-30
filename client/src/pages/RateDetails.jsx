// src/pages/RateDetails.jsx
import React from "react";
import PricingTiers from "../components/Rate/PricingTiers";
import WorkImg from "../components/Home/WorkImg";
import BuildSection from "../components/Home/BuildSection";
import SectionReveal from "../components/common/SectionReveal";
import PageMeta from "../components/common/PageMeta";

const RateDetails = () => {
  return (
    <div className="text-white bg-black">
      <PageMeta
        title="Services"
        description="Brand identity, websites, graphic design, event branding and more. See what each package includes, then tell Richard Enoch about your project."
        url="/services"
      />
      <PricingTiers />

      {/* A loop of the actual work, between the prices and the enquiry. It
          answers the question the price raises — what does this buy — without
          a second page of argument. */}
      <SectionReveal delay={0.15}>
        <WorkImg />
      </SectionReveal>

      <SectionReveal delay={0.2}>
        <BuildSection />
      </SectionReveal>
    </div>
  );
};

export default RateDetails;
