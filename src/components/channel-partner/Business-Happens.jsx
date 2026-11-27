import React from "react";

const INDUSTRIES = [
  "Technology, SaaS & Digital Products",
  "E-commerce, D2C & Retail",
  "Healthcare, Wellness & Personal Care",
  "Nutraceuticals, Supplements & Functional Nutrition",
  "Food, Beverages & Better-for-You Brands",
  "Beauty, Skincare & Cosmetics",
  "Fashion, Apparel & Lifestyle",
  "Jewellery, Luxury & Personalised Gifting",
  "Sports, Fitness & Active Lifestyle",
  "Pet Care, Pet Wellness & Pet Tech",
  "Home, Living & Consumer Products",
  "Travel, Tourism & Hospitality",
  "Real Estate, Construction & Property",
  "Automotive, Mobility & Transportation",
  "Manufacturing, Industrial & Engineering",
  "Finance, FinTech & Professional Services",
  "Education, EdTech & E-Learning",
  "Media, Entertainment & Creator Economy",
  "Marketing, Advertising & Creative Services",
  "Logistics, Supply Chain & Delivery",
  "Agriculture, AgriTech & Natural Products",
  "Sustainability, CleanTech & Eco-Friendly Brands",
  "Subscription, Membership & Community Businesses",
  "Baby, Kids & Family Products",
  "Gaming, Apps & Digital Entertainment",
  "Energy, Utilities & Climate Technology",
  "Pharmaceuticals, Life Sciences & HealthTech",
  "Events, Experiences & Corporate Gifting",
];

const rotations = [-2, 1.5, -1, 2, -1.5, 1];

export default function BusinessHappens() {
  return (
    <section className="c4Section">
      <div className="c4Glow" />
      <div className="c4GlowSecondary" />

      <h2 className="c4Heading mb-3">Wherever Business Happens, We&apos;re There</h2>

      <div className="c4Collage">
        {INDUSTRIES.map((label, i) => (
          <span
            className="c4Tile"
            key={label}
            style={{ transform: `rotate(${rotations[i % rotations.length]}deg)` }}
          >
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}