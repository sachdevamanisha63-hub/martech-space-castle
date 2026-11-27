import React from "react";
import { Sparkles, Megaphone, TrendingUp } from "lucide-react";

const CARDS = [
  {
    icon: Sparkles,
    label: "AI Solutions",
    value: "Smart automation",
    className: "c1CardA",
  },
  {
    icon: Megaphone,
    label: "Marketing",
    value: "Full-funnel growth",
    className: "c1CardB",
  },
  {
    icon: TrendingUp,
    label: "Business Growth",
    value: "Revenue that scales",
    className: "c1CardC",
  },
];

export default function Channel1() {
  return (
    <section className="c1Section">
      <div className="c1Grid">
        <div className="c1Content">
          <span className="c1Eyebrow">Global Channel Partner Program</span>

          <h2 className="c1Heading">
            Become a Global Channel Partner with Martech Space Castle
          </h2>

          <p className="c1Copy">
            Be our channel partner and amplify your capabilities with
            Marketing and technology consultation, AI, Digital
            transformation, and business growth solutions.
          </p>
        </div>

        <div className="c1Visual">
          {CARDS.map((c, i) => {
            const Icon = c.icon;
            return (
              <div key={i} className={`c1FloatCard ${c.className}`}>
                <div className="c1CardImage">
                  <Icon size={38} strokeWidth={1.5} />
                </div>
                <div className="c1CardOverlay">
                  <div className="c1CardLabel">{c.label}</div>
                  <div className="c1CardValue">{c.value}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}