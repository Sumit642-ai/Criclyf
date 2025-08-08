import React from "react";
import { motion } from "framer-motion";
import "./HeroSection.css";

type Props = {
  onJoinBeta?: () => void;
};

const HeroSection: React.FC<Props> = ({ onJoinBeta }) => {
  return (
    <motion.header
      className="hero"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
    >
      {/* Top Nav */}
      <nav className="hero__nav">
        <div className="hero__navInner">
          <a className="hero__logo" href="#">
            <span>Z</span>
          </a>

          <ul className="hero__links">
            <li><a href="#download">DOWNLOAD</a></li>
            <li><a href="#types">TYPES OF TRADERS</a></li>
            <li><a href="#features">FEATURES</a></li>
            <li><a href="#paos">PAOS</a></li>
          </ul>

          <button className="hero__cta" onClick={onJoinBeta}>JOIN BETA</button>
        </div>
      </nav>

      {/* BG Image + overlays */}
     {/* BG Image */}
<div
  className="hero__bg"
  style={{
    backgroundImage: `url(${process.env.PUBLIC_URL}/assets/cricket-hero.png)`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
/>

      <div className="hero__vignetteTop" />
      <div className="hero__vignetteSide" />
      <div className="hero__glow" />

      {/* Content */}
      <div className="hero__container">
        <div className="hero__grid">
          {/* Left copy */}
          <div className="hero__copy">
            <p className="hero__eyebrow">PROFOLIO X</p>
            <h1 className="hero__title">
              Build your team,
              <br />
              play with us.
            </h1>

            <div className="hero__storeWrap">
              <p className="hero__downloadLabel">DOWNLOAD THE APP NOW</p>

              <div className="hero__storeBtns">
                {/* Faux Google Play */}
                <a className="store store--light" href="#gp">
                  <div className="store__icon" />
                  <div className="store__txt">
                    <span className="store__small">GET IT ON</span>
                    <span className="store__big">Google Play</span>
                  </div>
                </a>

                {/* Faux App Store */}
                <a className="store store--light" href="#as">
                  <div className="store__icon" />
                  <div className="store__txt">
                    <span className="store__small">Download on the</span>
                    <span className="store__big">App Store</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right mock iPhone */}
          {/* Right: just the screen image */}
<div className="hero__phoneWrap">
  <img
    src={`${process.env.PUBLIC_URL}/assets/phone-screen.png`}
    alt="App screen"
    className="hero__phoneImg"
    draggable={false}
  />
</div>

        </div>
      </div>
  </motion.header>
  );
};

export default HeroSection;
