import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  LuLightbulb,
  LuWrench,
  LuFileSearch,
  LuSettings2,
  LuTrendingUp,
  LuMessageSquare,
  LuZap,
  LuGraduationCap,
} from "react-icons/lu";

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    title: "Marketing & Tech Integration",
    text: "Consultation-oriented focus bridging marketing goals directly with automation and measurement systems.",
    icon: LuLightbulb,
  },
  {
    title: "Tool-Agnostic Stack Building",
    text: "Employment of a wide range of tools. We deploy the exact CRM or analytics setup you need.",
    icon: LuWrench,
  },
  {
    title: "Root-Cause Diagnosis",
    text: "Identification of issues for each separate organization by auditing exactly where your funnel leaks.",
    icon: LuFileSearch,
  },
  {
    title: "Custom Blueprinting",
    text: "Proposed strategies customized to your operational constraints, audience, and growth objectives.",
    icon: LuSettings2,
  },
  {
    title: "Execution & Accountable ROI",
    text: "Implementation of proposed plan. We stay in the trenches to execute and hit your milestones.",
    icon: LuTrendingUp,
  },
  {
    title: "Transparent Communication",
    text: "No confusing agency jargon or vanity metrics. Know exactly where your budget goes.",
    icon: LuMessageSquare,
  },
  {
    title: "Agility Over Bureaucracy",
    text: "No rigid 12-month plans. We pivot tactics instantly based on live market data.",
    icon: LuZap,
  },
  {
    title: "Knowledge Transfer",
    text: "We train your internal team so you fully own your tech stack and sustain long-term growth.",
    icon: LuGraduationCap,
  },
];

const LAYOUT = [
  { x: -540, y: -120, rotate: -4 },
  { x: -390, y: 90, rotate: 3 },
  { x: -230, y: -160, rotate: -2 },
  { x: -80, y: 60, rotate: 5 },
  { x: 80, y: -140, rotate: -5 },
  { x: 230, y: 80, rotate: 2 },
  { x: 390, y: -100, rotate: -3 },
  { x: 540, y: 100, rotate: 4 },
];

export default function WhyChoose() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const cards = cardsRef.current;
      const title = titleRef.current;

      if (!section || !cards.length) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const isMobile = window.matchMedia("(max-width:767px)").matches;

      if (prefersReducedMotion || isMobile) {
        gsap.set(cards, { clearProps: "all" });
        return;
      }

      gsap.set(cards, (i) => ({
        x: 0,
        y: 0,
        rotate: -20 + i * 1.5,
        zIndex: cards.length - i,
        opacity: 1,
      }));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${cards.length * 380}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, i) => {
        if (!LAYOUT[i]) return;

        tl.to(
          card,
          {
            x: LAYOUT[i].x,
            y: LAYOUT[i].y,
            rotate: LAYOUT[i].rotate,
            ease: "power2.out",
          },
          i * 0.9
        );
      });

      gsap.fromTo(
        title,
        {
          opacity: 0.4,
          y: 24,
        },
        {
          opacity: 1,
          y: 0,
          ease: "power1.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 20%",
            scrub: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section className="whychoose" ref={sectionRef}>
      <div className="whychoose__inner">
        <h3 className="whychoose__watermark">Why choose us?</h3>

        <div className="whychoose__stack">
          {REASONS.map((reason, index) => {
            const CardIcon = reason.icon;

            return (
              <article
                key={index}
                className="whychoose__card"
                ref={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
              >
                <span className="whychoose__card-icon">
                  <CardIcon size={32} strokeWidth={1.6} />
                </span>

                <h4 className="whychoose__card-title">{reason.title}</h4>

                <p className="whychoose__card-text">{reason.text}</p>
              </article>
            );
          })}
        </div>

        <h3 className="whychoose__title" ref={titleRef}>
          {/* Why Choose Martech Space Castle? */}
          {/* As Your Business Growth Consultants */}
        </h3>
      </div>
    </section>
  );
}