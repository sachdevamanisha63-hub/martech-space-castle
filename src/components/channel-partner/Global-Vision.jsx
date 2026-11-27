import React from "react";
import { Globe2, ShieldCheck, Sparkles, Zap } from "lucide-react";

export default function GlobalVision() {
  return (
    <section className="gvSection">
      <div className="gvGlow gvGlow-1" />
      <div className="gvGlow gvGlow-2" />

      <div className="gvContainer">
        {/* Content Column */}
        <div className="gvContent">
          <span className="gvIconBadge">
            <Globe2 size={26} strokeWidth={2} />
          </span>

          <h2 className="gvHeading">Our Global Vision</h2>

          <span className="gvDivider" />

          <p className="gvCopy">
            Unified vision, global opportunities. We are establishing
            partnerships that connect organisations with next-level
            expertise, advanced technology, and innovation in today&apos;s
            fast-changing world. We are forming a community of partners to
            generate great value, provide solutions to demanding problems,
            and pave the way for new opportunities for every business
            around the globe.
          </p>

        </div>

        {/* Visual Network Column */}
        <div className="gvMedia">
          <div className="gvGraphicWrapper">
            {/* SVG Globe / Network Graphic */}
            <svg
              className="gvNetworkSvg"
              viewBox="0 0 600 500"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Globe Outline Rings */}
              <circle cx="300" cy="250" r="170" stroke="rgba(54, 243, 205, 0.15)" strokeWidth="1.5" />
              <ellipse cx="300" cy="250" rx="170" ry="65" stroke="rgba(84, 126, 247, 0.2)" strokeWidth="1.5" />
              <ellipse cx="300" cy="250" rx="85" ry="170" stroke="rgba(237, 65, 245, 0.15)" strokeWidth="1.5" />

              {/* Network Connection Curves */}
              <path
                d="M 140 210 Q 240 140 300 230 T 460 270"
                stroke="url(#gvGrad1)"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                className="gvPathPulse"
              />
              <path
                d="M 180 340 Q 300 180 430 190"
                stroke="url(#gvGrad2)"
                strokeWidth="2.5"
                strokeDasharray="8 8"
                className="gvPathPulse2"
              />

              {/* Glowing Hub Nodes */}
              <g className="gvNode">
                <circle cx="140" cy="210" r="14" fill="rgba(54, 243, 205, 0.3)" />
                <circle cx="140" cy="210" r="6" fill="var(--theme2, #36F3CD)" />
              </g>

              <g className="gvNode">
                <circle cx="300" cy="230" r="20" fill="rgba(84, 126, 247, 0.35)" />
                <circle cx="300" cy="230" r="9" fill="var(--theme, #547EF7)" />
              </g>

              <g className="gvNode">
                <circle cx="460" cy="270" r="16" fill="rgba(237, 65, 245, 0.3)" />
                <circle cx="460" cy="270" r="7" fill="var(--theme3, #ED41F5)" />
              </g>

              <g className="gvNode">
                <circle cx="180" cy="340" r="12" fill="rgba(84, 126, 247, 0.3)" />
                <circle cx="180" cy="340" r="5" fill="var(--theme, #547EF7)" />
              </g>

              <g className="gvNode">
                <circle cx="430" cy="190" r="14" fill="rgba(54, 243, 205, 0.3)" />
                <circle cx="430" cy="190" r="6" fill="var(--theme2, #36F3CD)" />
              </g>

              {/* Gradients */}
              <defs>
                <linearGradient id="gvGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--theme2, #36F3CD)" />
                  <stop offset="100%" stopColor="var(--theme, #547EF7)" />
                </linearGradient>
                <linearGradient id="gvGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--theme, #547EF7)" />
                  <stop offset="100%" stopColor="var(--theme3, #ED41F5)" />
                </linearGradient>
              </defs>
            </svg>

            {/* Overlay Glass Cards */}
            <div className="gvGlassCard gvGlassCard-top">
              <div className="gvLiveStatus">
                <span className="gvPulseDot" />
                <span>Worldwide Ecosystem Connected</span>
              </div>
            </div>

            <div className="gvGlassCard gvGlassCard-bottom">
              <ShieldCheck className="gvCardBadgeIcon" size={18} />
              <div>
                <h6>End-to-End Collaboration</h6>
                <p>Building seamless solutions together</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}