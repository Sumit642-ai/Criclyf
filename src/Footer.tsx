import React from "react";
import { motion } from "framer-motion";
import "./Footer.css";

const Footer: React.FC = () => {
  return (
    <motion.footer
      className="ftr"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
    >
      {/* Decorative wave top */}
      <div className="ftr__wave" aria-hidden>
        <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg">
          <path fill="url(#g)" d="M0,0 C480,100 960,0 1440,100 L1440,0 L0,0 Z" />
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#131111" />
              <stop offset="50%" stopColor="#ccf105" />
              <stop offset="100%" stopColor="#906fcc" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* CTA strip */}
      <div className="ftr__cta">
        <div className="ftr__ctaInner">
          <div className="ftr__ctaText">
            <h3>Ready to level up?</h3>
            <p>Download the app and build your 4-player squad in under a minute.</p>
          </div>
          <div className="ftr__stores">
            <a className="store store--play" href="https://play.google.com/store" target="_blank" rel="noreferrer">
              <div className="store__icon" />
              <div className="store__txt">
                <span className="store__small">GET IT ON</span>
                <span className="store__big">Google Play</span>
              </div>
            </a>
            <a className="store store--apple" href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">
              <div className="store__icon" />
              <div className="store__txt">
                <span className="store__small">Download on the</span>
                <span className="store__big">App Store</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="ftr__inner">
        {/* Brand + new concepts */}
        <div className="ftr__brandCol">
          <a className="ftr__logo" href="#">
            <span>Z</span>
          </a>
          <p className="ftr__blurb">
            Criclyf is a premium fantasy cricket layer: compact 4-player teams, smart multipliers,
            and tier contests—built for serious users.
          </p>

          {/* Concept card: Season Badge */}
          <div className="badgeCard">
            <div className="badgeCard__ring" />
            <div className="badgeCard__meta">
              <span className="tiny">SEASON BADGE</span>
              <b>Proof-of-Play</b>
              <small>Streak: <strong>12 days</strong></small>
            </div>
            <div className="badgeCard__chip">S-2025</div>
            <div className="badgeCard__shine" />
          </div>

          {/* Alerts */}
          <form className="alerts" onSubmit={(e) => e.preventDefault()}>
            <label className="tiny">MATCH ALERTS</label>
            <div className="alerts__row">
              <input className="alerts__input" type="email" placeholder="Enter email for live alerts" />
              <button className="btn btn--grad" type="submit">Notify me</button>
            </div>
            <small className="muted">We’ll send pre-match lineups & payout updates. Unsubscribe anytime.</small>
          </form>
        </div>

        {/* Link columns */}
        <nav className="ftr__grid" aria-label="Footer">
          <div className="fcol">
            <h4>Product</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#how">How to Play</a></li>
              <li><a href="#tiers">Tiers</a></li>
              <li><a href="#pricing">Premium</a></li>
            </ul>
          </div>
          <div className="fcol">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#press">Press</a></li>
            </ul>
          </div>
          <div className="fcol">
            <h4>Support</h4>
            <ul>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#responsible">Responsible Play</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="fcol">
            <h4>Legal</h4>
            <ul>
              <li><a href="#terms">Terms</a></li>
              <li><a href="#privacy">Privacy</a></li>
              <li><a href="#cookies">Cookies</a></li>
              <li><a href="#licenses">Licenses</a></li>
            </ul>
          </div>
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="ftr__bottom">
        <div className="ftr__bottomInner">
          <div className="status">
            <span className="dot" /> All systems operational
          </div>
          <div className="socials">
            <a aria-label="X/Twitter" href="#" className="ico">✕</a>
            <a aria-label="Instagram" href="#" className="ico">◎</a>
            <a aria-label="YouTube" href="#" className="ico">▶</a>
            <a aria-label="Discord" href="#" className="ico">⌁</a>
          </div>
          <div className="legal">
            © {new Date().getFullYear()} Criclyf. All rights reserved.
          </div>
        </div>
      </div>

      {/* Floating orbs (ambient) */}
      <div className="orb orb--1" aria-hidden />
      <div className="orb orb--2" aria-hidden />
  </motion.footer>
  );
};
export default Footer;
