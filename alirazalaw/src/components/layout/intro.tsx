"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const IntroCtx = createContext(false);

/** True once the opening curtain has lifted (or straight away on repeat visits). */
export const useIntroReady = () => useContext(IntroCtx);

const ease = [0.76, 0, 0.24, 1] as const;

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
    } catch {}
    if (seen) {
      setShow(false);
      setReady(true);
      return;
    }
    const t = setTimeout(() => {
      setShow(false);
      setReady(true);
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {}
    }, 1700);
    return () => clearTimeout(t);
  }, []);

  return (
    <IntroCtx.Provider value={ready}>
      {children}
      <AnimatePresence>
        {show && (
          <motion.div
            key="curtain"
            className="glow fixed inset-0 z-[100] flex items-end bg-night text-on-night"
            exit={{ y: "-100%" }}
            transition={{ duration: 1, ease }}
          >
            <div className="mx-auto w-full max-w-[1240px] px-6 pb-12 sm:px-10 sm:pb-16">
              <div className="overflow-hidden pb-[0.14em]">
                <motion.div
                  initial={{ y: "108%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="display text-[clamp(3rem,10vw,9rem)]"
                >
                  Ali Raza Rao
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="label mt-3 flex justify-between text-on-night-muted"
              >
                <span>Advocate</span>
                <span>Islamabad</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </IntroCtx.Provider>
  );
}
