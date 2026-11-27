import React from "react";

const EDGE_POINTS = [
  "Expand Your Service Portfolio",
  "One Partner, Multiple Capabilities",
  "Win More Opportunities",
  "Reduce Delivery Complexity",
  "Strengthen Client Retention",
  "Scale Without Heavy Overheads",
];

export default function CompetitiveEdge() {
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <section className="ceSection">
      <div className="ceContainer">
        <div className="ceLeft">
          <span className="ceBadge">Why Partner With Us</span>
          <h2 className="ceHeading">
            The Expertise That <span className="ceAccent">Sets Us Apart</span>
          </h2>
          <p className="ceSubtext">
            Want to expand your service offerings, nurture long-term client
            relationships, and compete unstoppably across global markets?
            Partner with us and know the difference!
          </p>
        </div>

        <div className="ceRight">
          {EDGE_POINTS.map((point, index) => (
            <div
              key={point}
              className={`ceItem ${activeIndex === index ? "ceItemActive" : ""}`}
              onMouseEnter={() => setActiveIndex(index)}
            >
              <span className="ceNumber">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="ceLabel">{point}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}