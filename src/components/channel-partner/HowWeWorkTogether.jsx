import React from "react";
import { Lightbulb, Rocket, PackageCheck, TrendingUp } from "lucide-react";

const STEPS = [
  { icon: Lightbulb, label: "You bring the opportunity" },
  { icon: Rocket, label: "We bring the expertise" },
  { icon: PackageCheck, label: "You deliver more" },
  { icon: TrendingUp, label: "We grow together" },
];

export default function HowWeWorkTogether() {
  return (
    <section className="hwtSection">
      <div className="hwtGlow" />
      <div className="hwtPattern" />

      <div className="hwtHeader">
        <span className="hwtBadge">The Process</span>
        <h2 className="hwtHeading">Here&apos;s How We Work Together</h2>
      </div>

      <div className="hwtFlow">
        <span className="hwtConnector" />

        {STEPS.map(({ icon: Icon, label }, index) => (
          <div className="hwtStep" key={label}>
            <span className="hwtStepNumber">{String(index + 1).padStart(2, "0")}</span>
            <span className="hwtIconBadge">
              <Icon size={24} strokeWidth={2} />
            </span>
            <span className="hwtStepLabel">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}