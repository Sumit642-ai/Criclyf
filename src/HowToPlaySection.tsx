import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import "./HowToPlaySection.css";

type Step = { id: number; title: string; body: string; badge?: string };

const STEPS: Step[] = [
  {
    id: 1,
    title: "Analyze Fantasy Stocks In Top Cricketers",
    body:
      "Explore player form, strike rates, and fixtures. Use live insights to gauge how your picks may perform.",
    badge: "+ Insights",
  },
  {
    id: 2,
    title: "Build Your Portfolio (4-Player Team)",
    body:
      "Assemble a compact 4-player squad with multipliers. Balance stars and value picks to fit tier rules.",
    badge: "4 Player",
  },
  {
    id: 3,
    title: "Join Tier Contests",
    body:
      "Pick a tier — Gold, Silver, or Bronze — then enter contests. Watch your squad climb as the match unfolds.",
    badge: "Tiers",
  },
  {
    id: 4,
    title: "Track Winnings & Leaderboards",
    body:
      "Follow live ranks, payouts, and streaks. Withdraw when ready or jump into the next contest.",
    badge: "Live",
  },
];

const CYCLE_MS = 2000; // faster autoplay

const HowToPlaySection: React.FC = () => {
  const [active, setActive] = useState(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // start autoplay
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev >= STEPS.length ? 1 : prev + 1));
    }, CYCLE_MS);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const step = useMemo(() => STEPS.find((s) => s.id === active)!, [active]);

  return (
    <motion.section
      className="how how--purple"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
    >
      <div className="how__inner how__swap">
        {/* LEFT: steps */}
        <div className="how__stepsCol">
          <h2 className="how__title">Easy to start playing</h2>

          <ul className="how__steps" role="tablist" aria-label="How to play">
            {STEPS.map((s) => (
              <li
                key={s.id}
                role="tab"
                aria-selected={active === s.id}
                tabIndex={0}
                className={`step ${active === s.id ? "is-active" : ""}`}
                onMouseEnter={() => setActive(s.id)}   // still lets user jump
                onClick={() => setActive(s.id)}
              >
                <div className="step__num">{s.id}</div>
                <div className="step__content">
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT: phone mock / screen */}
        <div className="how__phoneCol">
          <div className="how__device">
            <div className="how__screen">
              <div key={step.id} className="how__view slide-in">
                <header className="view__header">
                  <div className="pill">{step.badge}</div>
                  <div className="bars"><span /><span /><span /></div>
                </header>

                {/* STEP 1 — analysis cards */}
                {step.id === 1 && (
                  <div className="view__panel">
                    <div className="card">
                      <div className="card__row">
                        <span className="avatar">VK</span>
                        <div className="meta">
                          <b>Virat Kohli</b>
                          <small>Form: High · SR 145</small>
                        </div>
                        <div className="chip chip--up">↑ 5.4%</div>
                      </div>
                      <div className="spark spark--blue" />
                    </div>

                    <div className="card">
                      <div className="card__row">
                        <span className="avatar">SKY</span>
                        <div className="meta">
                          <b>S Yadav</b>
                          <small>Form: Medium · SR 160</small>
                        </div>
                        <div className="chip chip--down">↓ 1.2%</div>
                      </div>
                      <div className="spark spark--violet" />
                    </div>
                  </div>
                )}

                {/* STEP 2 — 4-player builder */}
                {step.id === 2 && (
                  <div className="view__panel">
                    <div className="grid">
                      {["C", "VC", "P3", "P4"].map((t, i) => (
                        <div className="slot" key={i}>
                          <div className="slot__role">{t}</div>
                          <div className="slot__add">＋</div>
                        </div>
                      ))}
                    </div>
                    <div className="row between mt8">
                      <div className="chip">Multiplier x2</div>
                      <button className="btn btn--primary">Save Squad</button>
                    </div>
                  </div>
                )}

                {/* STEP 3 — tiers + contests */}
                {step.id === 3 && (
                  <div className="view__panel">
                    <div className="tiers">
                      {["Gold", "Silver", "Bronze"].map((t) => (
                        <button key={t} className={`tier ${t.toLowerCase()}`}>
                          {t}
                        </button>
                      ))}
                    </div>
                    <div className="list">
                      {["Mega 20L", "Head-to-Head", "Winner-Takes-All"].map(
                        (n, i) => (
                          <div className="row item" key={i}>
                            <div>
                              <b>{n}</b>
                              <small>Entry ₹49</small>
                            </div>
                            <button className="btn">Join</button>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 4 — leaderboard */}
                {step.id === 4 && (
                  <div className="view__panel">
                    <div className="table">
                      <div className="thead row">
                        <small>Rank</small>
                        <small>Team</small>
                        <small>Winnings</small>
                      </div>
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div className="row" key={i}>
                          <span>#{i + 1}</span>
                          <span>CRICLYF-{100 + i}</span>
                          <span>₹{(2.0 - i * 0.1).toFixed(2)}L</span>
                        </div>
                      ))}
                    </div>
                    <div className="row between mt8">
                      <small>Live • Auto-refresh</small>
                      <button className="btn btn--ghost">Withdraw</button>
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>
        </div>

      </div>
  </motion.section>
  );
};

export default HowToPlaySection;
