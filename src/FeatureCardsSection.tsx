import React from "react";
import { motion } from "framer-motion";
import "./FeatureCardsSection.css";

type Card = {
  title: string;
  subtitle: string;
  badge?: string;
  img?: string; // optional image from /public/assets
};

const CARDS: Card[] = [
  { title: "4-Player Team", subtitle: "Compact squads, deeper strategy", badge: "Team x4" },
  { title: "Multipliers", subtitle: "x1.5 • x2 • x3 on key roles", badge: "Boost" },
  { title: "Tier Contests", subtitle: "Gold • Silver • Bronze pools", badge: "Tiers" },
  { title: "Live Leaderboard", subtitle: "Ranks & winnings in real-time", badge: "Live" },
  { title: "Premium Experience", subtitle: "Ad-free • Priority • Private", badge: "Pro" },
  { title: "Instant Withdrawals", subtitle: "Fast payouts, verified", badge: "₹" },
];

const FeatureCardsSection: React.FC = () => {
  // duplicate list for infinite marquee loop
  const list = [...CARDS, ...CARDS];

  return (
    <motion.section
      className="fcards"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
    >
      <div className="fcards__inner">
        <h2 className="fcards__heading">Features</h2>
        <div className="fcards__track">
          {list.map((c, i) => (
            <article className="fcard" key={i} tabIndex={0}>
              <div className="fcard__glow" />
              <div className="fcard__edge" />
              {c.badge && <div className="fcard__badge">{c.badge}</div>}
              {c.img && <img className="fcard__img" src={c.img} alt="" aria-hidden />}
              <h3 className="fcard__title">{c.title}</h3>
              <p className="fcard__sub">{c.subtitle}</p>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default FeatureCardsSection;
