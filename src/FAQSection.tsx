import React, { useEffect, useRef, useState } from "react";
import "./FAQSection.css";
import { motion } from "framer-motion";

type FAQ = { q: string; a: string };

const FAQS: FAQ[] = [
  {
    q: "What is Criclyf?",
    a: "Criclyf is a premium fantasy cricket experience designed for niche, serious users. It features compact 4-player teams, multipliers, and tier-based contests.",
  },
  {
    q: "How do 4-player teams work?",
    a: "Pick exactly 4 players including Captain and Vice-Captain. Multipliers apply automatically, rewarding smart, high-conviction picks.",
  },
  {
    q: "What are tier contests (Gold, Silver, Bronze)?",
    a: "Choose a tier to match your risk appetite and prize pool. Each tier has transparent entry fees, payouts, and contest formats (H2H, Mega, Winner-Takes-All).",
  },
  {
    q: "Are multipliers risky?",
    a: "Yes—by design. Higher multipliers amplify both upside and downside. Balance stars with value picks to optimize outcomes.",
  },
  {
    q: "Do you support instant withdrawals?",
    a: "Yes. Verified users can withdraw winnings quickly. Processing times may vary by provider and checks.",
  },
  {
    q: "Is Criclyf ad-free?",
    a: "For premium users—yes. You also get priority support and early access to new features.",
  },
];

const AccordionItem: React.FC<{
  index: number;
  item: FAQ;
  openIndex: number | null;
  setOpenIndex: (i: number | null) => void;
}> = ({ index, item, openIndex, setOpenIndex }) => {
  const isOpen = openIndex === index;
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    if (isOpen) {
      const h = el.scrollHeight;
      setHeight(h);
      // recalc if fonts load/resize
      const ro = new ResizeObserver(() => setHeight(el.scrollHeight));
      ro.observe(el);
      return () => ro.disconnect();
    } else {
      setHeight(0);
    }
  }, [isOpen]);

  return (
    <li className={`faq__item ${isOpen ? "is-open" : ""}`}>
      <button
        className="faq__trigger"
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${index}`}
        id={`faq-trigger-${index}`}
        onClick={() => setOpenIndex(isOpen ? null : index)}
      >
        <span className="faq__q">{item.q}</span>
        <span className="faq__chev" aria-hidden>⌄</span>
      </button>

      <div
        className="faq__panel"
        id={`faq-panel-${index}`}
        role="region"
        aria-labelledby={`faq-trigger-${index}`}
        style={{ height: isOpen ? height : 0 }}
      >
        <div ref={bodyRef} className="faq__panelInner">
          <p className="faq__a">{item.a}</p>
        </div>
      </div>
    </li>
  );
};

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // first open by default

  return (
    <motion.section
      className="faq-section"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
    >
      <div className="faq__inner">
        <header className="faq__head">
          <p className="faq__eyebrow">Need help?</p>
          <h2 className="faq__title">Frequently Asked Questions</h2>
          <p className="faq__subtitle">
            Everything you need to know about Criclyf’s 4-player format, multipliers, tiers, and premium.
          </p>
        </header>

        <ul className="faq__list" role="list">
          {FAQS.map((item, i) => (
            <AccordionItem
              key={i}
              index={i}
              item={item}
              openIndex={openIndex}
              setOpenIndex={setOpenIndex}
            />
          ))}
        </ul>

        <div className="faq__footer">
          <span>Still stuck?</span>
          <a className="faq__cta" href="#contact">Contact support</a>
        </div>
      </div>
    </motion.section>
  );
};

export default FAQSection;
