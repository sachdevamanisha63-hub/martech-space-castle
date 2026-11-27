import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import logo from "public/assets/img/icons/sub-logo1.svg";
import Image from "next/image";

const CHALLENGES = [
  {
    title: "Limited Online Presence",
    symptom: "Limited online presence irrespective of investment made.",
    fix: "A channel-first strategy that puts you where customers already look.",
    Icon: (p) => (
      <svg viewBox="0 0 24 24" fill="none" {...p}>
        <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5 12h14M12 5c2.2 2 3.3 4.4 3.3 7s-1.1 5-3.3 7c-2.2-2-3.3-4.4-3.3-7s1.1-5 3.3-7Z" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Too Few Quality Leads",
    symptom: "Low number of quality leads and want.",
    fix: "A qualified funnel, so every lead is worth your team's time.",
    Icon: (p) => (
      <svg viewBox="0 0 24 24" fill="none" {...p}>
        <path d="M4 5h16l-5.5 7v5l-5 2.5v-7.5L4 5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Campaigns Without Results",
    symptom: "Unsuccessful campaigns with no clear results.",
    fix: "Every campaign tied to one number you can defend.",
    Icon: (p) => (
      <svg viewBox="0 0 24 24" fill="none" {...p}>
        <path d="M4 19V6M4 19h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 15l3-4 2.5 2.5L17 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2.5 2.5" />
      </svg>
    ),
  },
  {
    title: "Outdated, Underperforming Sites",
    symptom: "Outdated sites that do not generate income.",
    fix: "Rebuilt as a revenue tool, not a digital business card.",
    Icon: (p) => (
      <svg viewBox="0 0 24 24" fill="none" {...p}>
        <rect x="3.5" y="5" width="17" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3.5 9h17" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Disconnected Systems",
    symptom: "Disconnected systems and working with manual processes.",
    fix: "One connected stack, so your data moves on its own.",
    Icon: (p) => (
      <svg viewBox="0 0 24 24" fill="none" {...p}>
        <circle cx="6" cy="6" r="2.4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="6" r="2.4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="18" r="2.4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 7.5 11 16M16 7.5 13 16" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 2.4" />
      </svg>
    ),
  },
  {
    title: "Weak, Inconsistent Branding",
    symptom: "Weak branding and inconsistency in communication.",
    fix: "One voice, one look, one promise, everywhere.",
    Icon: (p) => (
      <svg viewBox="0 0 24 24" fill="none" {...p}>
        <path d="M4 6h10a2.4 2.4 0 0 1 0 4.8H8l-2.4 2.4v-2.4H6A2 2 0 0 1 4 8.8V6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M11 12.4h7a2.4 2.4 0 0 1 2.4 2.4v1a2.4 2.4 0 0 1-2.4 2.4h-.6v2.2l-2.2-2.2H11" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" opacity="0.6" />
      </svg>
    ),
  },
  {
    title: "Unclear Where To Invest",
    symptom: "Difficulty in identifying suitable marketing or technology investment decisions.",
    fix: "Every option ranked against your goals, in order.",
    Icon: (p) => (
      <svg viewBox="0 0 24 24" fill="none" {...p}>
        <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M14.6 9.4 12.8 13l-3.6 1.8 1.8-3.6 3.6-1.8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const HOLD_MS = 2400;

export default function BusinessChallenges() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);
  const timerRef = useRef(null);

  const nodeAngles = useMemo(
    () => CHALLENGES.map((_, i) => -90 + i * (360 / CHALLENGES.length)),
    []
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.3,
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const restartTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    
    timerRef.current = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % CHALLENGES.length);
      setFlipped((f) => !f);
    }, HOLD_MS);
  }, []);

  useEffect(() => {
    if (!inView) return;
    restartTimer();
    return () => clearInterval(timerRef.current);
  }, [inView, restartTimer]);

  const goTo = (i) => {
    setIndex((i + CHALLENGES.length) % CHALLENGES.length);
    setFlipped(false);
    restartTimer();
  };

  const current = CHALLENGES[index];

  return (
    <section className="biz-challenges" ref={sectionRef}>
      <div className="biz-challenges__container">
        <div className="row align-items-center">
          <div className="col-lg-5 col-md-12 text-start-desktop">
            <div className="about6-header heading7">
              <h5 data-aos="fade-left" data-aos-duration={800}>
                <span>
                  <Image src={logo} alt="Logo" />
                </span>
                Business Challenges
              </h5>
              <div className="space18" />
              <h2 className="text-anime-style-3">Business Challenges We Help You Solve</h2>
              <div className="space16" />
              <p className="biz-challenges__description">
                Instead of providing standardized solutions, our brand strategy consultant first analyzes 
                the situation and determines the main problem before recommending any digital marketing 
                solutions or tech advice.
              </p>
              <div className="space32" />
              <div className="btn-area1" data-aos="fade-left" data-aos-duration={1200} />
            </div>

            <div className="biz-challenges__meta-block">
              <div className="biz-challenges__progress">
                <span style={{ width: `${((index + 1) / CHALLENGES.length) * 100}%` }} />
              </div>
              <span className="biz-challenges__counter">
                {String(index + 1).padStart(2, "0")} / {String(CHALLENGES.length).padStart(2, "0")} —{" "}
                {current.title}
              </span>

              <div className="biz-challenges__nav-row">
                <button
                  className="biz-challenges__nav biz-challenges__nav--prev"
                  onClick={() => goTo(index - 1)}
                  aria-label="Previous challenge"
                >
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
                    <path d="M12.5 5 7 10l5.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  className="biz-challenges__nav biz-challenges__nav--next"
                  onClick={() => goTo(index + 1)}
                  aria-label="Next challenge"
                >
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
                    <path d="M7.5 5 13 10l-5.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="col-lg-7 col-md-12 d-flex justify-content-center align-items-center">
            <div className="biz-challenges__stage">
              <div className="biz-challenges__orbit-wrap">
                <span className="biz-challenges__sweep" aria-hidden="true" />
                <span className="biz-challenges__ping" aria-hidden="true" />
                <span className="biz-challenges__ping biz-challenges__ping--delay" aria-hidden="true" />

                <span
                  className="biz-challenges__beam"
                  style={{ transform: `rotate(${nodeAngles[index]}deg)` }}
                  aria-hidden="true"
                />

                {CHALLENGES.map((c, i) => {
                  const isActive = i === index;
                  return (
                    <button
                      key={c.title}
                      className={`biz-challenges__node ${isActive ? "is-active" : ""} ${
                        isActive && flipped ? "is-solved" : ""
                      }`}
                      style={{
                        transform: `translate(-50%, -50%) rotate(${nodeAngles[i]}deg) translate(var(--r)) rotate(${-nodeAngles[i]}deg)`,
                        animationDelay: `${i * 0.25}s`,
                      }}
                      onClick={() => goTo(i)}
                      onMouseEnter={() => goTo(i)} 
                      aria-label={`Show ${c.title}`}
                    >
                      <span className="biz-challenges__node-ring" aria-hidden="true" />
                      <span className="biz-challenges__node-icon">
                        <c.Icon/>
                      </span>
                    </button>
                  );
                })}

                <div
                  className={`biz-challenges__card ${flipped ? "is-flipped" : ""}`}
                  onClick={() => setFlipped((f) => !f)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${current.title}. Click to see how we fix it.`}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setFlipped((f) => !f)}
                >
                  <div className="biz-challenges__card-inner">
                    <div className="biz-challenges__face biz-challenges__face--front">
                      <span className="biz-challenges__face-scan" aria-hidden="true" />
                      <span className="biz-challenges__tag biz-challenges__tag--before">Before</span>
                      <span className="biz-challenges__face-icon">
                        <current.Icon />
                      </span>
                      <h3 className="biz-challenges__face-title">{current.title}</h3>
                      <p className="biz-challenges__face-text">{current.symptom}</p>
                    </div>

                    <div className="biz-challenges__face biz-challenges__face--back">
                      <span className="biz-challenges__face-scan" aria-hidden="true" />
                      <span className="biz-challenges__tag biz-challenges__tag--after">
                        <svg viewBox="0 0 16 16" width="10" height="10" fill="none">
                          <path d="M3 8.5 6 11l7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Diagnosed
                      </span>
                      <h3 className="biz-challenges__face-title">How we fix it</h3>
                      <p className="biz-challenges__face-text">{current.fix}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="biz-challenges__dots-mobile">
          {CHALLENGES.map((c, i) => (
            <button
              key={c.title}
              className={`biz-challenges__dot ${i === index ? "is-active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Show ${c.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}