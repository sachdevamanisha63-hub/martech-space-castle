import React from "react";
import {
  Trophy,
  Layers,
  TrendingUp,
  Award,
  ShieldCheck,
  PiggyBank,
} from "lucide-react";

const BENEFITS = [
  { icon: Trophy, title: "Win More Business" },
  { icon: Layers, title: "Offer More, Build Less" },
  { icon: TrendingUp, title: "Stay Ahead of Competitors" },
  { icon: Award, title: "Become the Go-To Partner" },
  { icon: ShieldCheck, title: "Protect Client Relationships" },
  { icon: PiggyBank, title: "Create New Revenue Streams" },
];

const COLLAGE_IMAGES = [
  { src: "/assets/img/all-images/channel-partner/event-photo-1.jpeg", alt: "CEO speaking at global partner event" },
   { src: "/assets/img/all-images/channel-partner/event-photo-5.jpeg", alt: "Partner handshake moment" },
  { src: "/assets/img/all-images/channel-partner/event-photo-2.jpeg", alt: "Team networking at the event" },
  { src: "/assets/img/all-images/channel-partner/event-photo-3.jpeg", alt: "Panel discussion on stage" },
 
];

function StarField() {
  const stars = React.useMemo(() => {
    const seeded = [];
    let seed = 42;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let i = 0; i < 60; i++) {
      seeded.push({
        left: `${(rand() * 100).toFixed(2)}%`,
        top: `${(rand() * 100).toFixed(2)}%`,
        size: rand() > 0.85 ? 2 : 1,
        opacity: 0.25 + rand() * 0.4,
      });
    }
    return seeded;
  }, []);

  return (
    <div className="c2StarField" aria-hidden="true">
      {stars.map((s, i) => (
        <span
          key={i}
          className="c2Star"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
          }}
        />
      ))}
    </div>
  );
}

export default function Channel2() {
  return (
    <section className="c2Section">
      <StarField />
      <div className="c2Glow" />
      <div className="c2GlowSecondary" />

      <div className="c2Container">
        <div className="c2TwoCol">
          <div className="c2TextCol">
            <h2 className="c2Heading">
              Don&apos;t Let Capability Gaps Cost You Opportunities!
            </h2>

            <p className="c2Intro">
              There&apos;s rapid evolution in business requirements. Your
              clients need solutions, and you need one partner. Be our
              channel partner to get complete AI, marketing &amp; technology
              expertise.
            </p>

            <div className="c2Grid">
              {BENEFITS.map(({ icon: Icon, title }) => (
                <div className="c2Card" key={title}>
                  <span className="c2IconWrap">
                    <Icon size={19} strokeWidth={2} />
                  </span>
                  <span className="c2CardTitle">{title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="c2ImageCol">
            <div className="c2Collage">
              {COLLAGE_IMAGES.map((img, i) => (
                <div className={`c2CollageItem c2CollageItem${i + 1}`} key={img.src}>
                  <img src={img.src} alt={img.alt} className="c2CollageImg" />
                </div>
              ))}
              <span className="c2CollageTag">Moments from our global events</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}