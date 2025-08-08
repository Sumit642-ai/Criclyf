import React from "react";
import { motion } from "framer-motion";
import "./CTAsection.css";

const CTAsection: React.FC = () => {
  return (
    <motion.section
      className="cta"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
    >
      <div className="cta__inner">
        {/* Left: image from public/assets */}
        <div className="cta__media">
          <img
            src={`${process.env.PUBLIC_URL}/assets/cta-photo.jpg`}
            alt="Increase your gaming experience"
            className="cta__img"
            loading="lazy"
          />
        </div>

        {/* Right: text + store links */}
        <div className="cta__content">
          <p className="cta__eyebrow">Ready to play?</p>
          <h2 className="cta__title">
            Level up your<br />fantasy cricket now
          </h2>
          <p className="cta__subtitle">
            Build 4-player squads, stack multipliers, and climb leaderboards in every match.
          </p>

          <div className="cta__stores">
            <a
              className="store store--play"
              href="https://play.google.com/store"
              target="_blank"
              rel="noreferrer"
            >
              <div className="store__icon" aria-hidden />
              <div className="store__txt">
                <span className="store__small">GET IT ON</span>
                <span className="store__big">Google Play</span>
              </div>
            </a>

            <a
              className="store store--apple"
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noreferrer"
            >
              <div className="store__icon" aria-hidden />
              <div className="store__txt">
                <span className="store__small">Download on the</span>
                <span className="store__big">App Store</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default CTAsection;
