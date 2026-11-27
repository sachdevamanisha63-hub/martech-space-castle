'use client';
import React, { useState } from "react";
import { Search, Code2, Sparkles, Megaphone, ChevronRight, X, Send } from "lucide-react";
import Link from "next/link";

const PILLARS = [
  {
    icon: Megaphone,
    title: "Digital Marketing Services",
    blurb: "Full-funnel campaigns that turn traffic into revenue.",
    items: [
      "Search Engine Optimization",
      "Social Media Marketing",
      "Google Ads / PPC",
      "CRO & ORM Services",
      "Content Marketing",
    ],
  },
  {
    icon: Search,
    title: "AI SEO Services",
    blurb: "Rank across traditional and AI-driven search surfaces.",
    items: [
      "AEO Services",
      "Search Experience Optimisation",
      {
        label: "AI Optimisation Services",
        children: ["ChatGPT SEO", "SearchGPT SEO", "Google AI Mode", "Perplexity SEO"],
      },
    ],
  },
  {
    icon: Code2,
    title: "Website & App Development",
    blurb: "Custom-built platforms for every business need.",
    items: [
      "Shopify Development",
      "React Js Development",
      "Laravel Development",
      "CMS WordPress Development",
      "E-Commerce Development",
      "Custom Software Development",
    ],
  },
  {
    icon: Sparkles,
    title: "AI Development",
    blurb: "Intelligent systems that automate and scale your business.",
    items: [
      "Custom AI Solutions",
      "AI Chatbot Development",
      "AI Agent Development",
      "AI Voice Assistant Development",
      "Generative AI Solutions",
      "Machine Learning Solutions",
      "AI API Integration",
      "AI-Based Recommendation Systems",
    ],
  },

];

function ServiceModal({ pillar, onClose }) {
  if (!pillar) return null;
  const Icon = pillar.icon;

  return (
    <div className="deModalOverlay" onClick={onClose}>
      <div className="deModal" onClick={(e) => e.stopPropagation()}>
        <button className="deModalClose" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <span className="deIconBadge deModalIcon">
          <Icon size={22} strokeWidth={2} />
        </span>

        <h3 className="deModalTitle">{pillar.title}</h3>
        <p className="deModalBlurb">{pillar.blurb}</p>

        <ul className="deList">
          {pillar.items.map((item) =>
            typeof item === "string" ? (
              <li className="deListItem" key={item}>
                <ChevronRight size={14} className="deListIcon" />
                {item}
              </li>
            ) : (
              <li className="deListItem deListItemParent" key={item.label}>
                <ChevronRight size={14} className="deListIcon" />
                {item.label}
                <ul className="deSubList">
                  {item.children.map((child) => (
                    <li className="deSubListItem" key={child}>
                      {child}
                    </li>
                  ))}
                </ul>
              </li>
            )
          )}
        </ul>
      </div>
    </div>
  );
}

export default function DigitalEcosystem() {
  const [activePillar, setActivePillar] = useState(null);

  return (
    <section className="deSection">
      <div className="deHeader">
        <span className="deBadge">Our Capabilities</span>
        <h2 className="deHeading">
          The Complete Digital Ecosystem, <span className="deAccent">Under One Roof</span>
        </h2>
        <p className="deSubtext">
          One partnership brings four core capabilities to the table.
          Bring it all together to grow more systematically.
        </p>
      </div>

      <div className="deGrid">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div className="deCard" key={pillar.title}>
              <span className="deIconBadge">
                <Icon size={22} strokeWidth={2} />
              </span>

              <h3 className="deCardTitle">{pillar.title}</h3>
              <p className="deCardBlurb">{pillar.blurb}</p>

              <button
                className="deViewMoreBtn"
                onClick={() => setActivePillar(pillar)}
              >
                View More
                <ChevronRight size={16} />
              </button>
            </div>
          );
        })}
      </div>

      <div className="deCtaWrap">
        <svg
          className="deCtaSquiggle"
          viewBox="0 0 420 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="4" y="4" width="10" height="10" transform="rotate(20 9 9)" stroke="#547EF7" strokeWidth="2" />
          <path
            d="M12 14
               C 40 22, 46 40, 70 42
               C 96 44, 100 26, 128 30
               C 156 34, 158 54, 188 56
               C 216 58, 220 38, 250 42
               C 280 46, 280 62, 312 60
               C 340 58, 344 42, 372 46
               C 390 48, 396 54, 408 52"
            stroke="#547EF7"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        <Link href="/contact/" className="deCtaSticker">
          Talk to Us — It's Free
          {/* <Send size={16} className="deCtaIcon" /> */}
        </Link>
      </div>

      <ServiceModal pillar={activePillar} onClose={() => setActivePillar(null)} />
    </section>
  );
}