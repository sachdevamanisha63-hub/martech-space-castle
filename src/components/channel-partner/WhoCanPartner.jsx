import React from "react";
import { Handshake } from "lucide-react";

const PARTNER_TYPES = [
  "Event Management & B2B Matchmaking Firms",
  "Digital Marketing Agencies",
  "Web & Software Development Companies",
  "Branding & Creative Agencies",
  "IT Consultants & System Integrators",
  "Business & Growth Consultants",
  "PR & Communications Agencies",
  "CRM & SaaS Consultants",
  "Freelancers & Independent Consultants",
  "Advertising & Media Agencies",
  "Business Brokers & Lead Generation Companies",
  "IT Hardware & Infrastructure Providers",
  "Overseas Agencies & International Consultants",
  "Independent Software Vendors",
  "Freelance Developers & Designers",
];

export default function WhoCanPartner() {
  return (
    <section className="wcpSection">
      <div className="wcpHeader">
        <span className="wcpBadge">Eligibility</span>
        <h2 className="wcpHeading">Who Can Partner With Us?</h2>
        <p className="wcpSubtext">
          If you work with businesses that need marketing, technology, or
          growth solutions, there&apos;s a partnership model for you.
        </p>
      </div>

      <div className="wcpTagGrid">
        {PARTNER_TYPES.map((type) => (
          <span className="wcpTag" key={type}>
            <Handshake size={16} strokeWidth={2} className="wcpTagIcon" />
            {type}
          </span>
        ))}
      </div>
    </section>
  );
}