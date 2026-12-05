"use client";
import { useState } from "react";
import { Loader2, Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export default function HomeCTA() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const prefersReducedMotion = useReducedMotion();
  const sectionTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.55, ease: [0.22, 1, 0.36, 1] };

  async function submit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "email", value: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setDone(true);
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {done ? (
        <motion.section
          key="success"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
          transition={sectionTransition}
          className="px-6 py-32 text-center"
        >
          <div className="mx-auto max-w-lg">
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={prefersReducedMotion ? undefined : { type: "spring", stiffness: 260, damping: 18, delay: 0.12 }}
              className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-cream/5"
            >
              <Check size={24} />
            </motion.div>
            <h2 className="text-huge font-semibold">Check your email!</h2>
            <p className="mt-4 text-cream/50">We've sent your 10% off code to <strong className="text-cream">{email}</strong></p>
          </div>
        </motion.section>
      ) : (
        <motion.section
          key="signup"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={sectionTransition}
          className="px-6 py-32 text-center"
        >
          <div className="mx-auto max-w-lg">
            <h2 className="text-huge font-semibold">Get 10% off your first piece.</h2>
            <p className="mt-4 text-cream/50">Drop your email and we'll send a code you can use today.</p>
            <form onSubmit={submit} className="mt-8 flex justify-center gap-2">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="rounded-full border border-cream/15 bg-transparent px-5 py-3 text-sm outline-none focus:border-cream/40" />
              <motion.button type="submit" disabled={loading} whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }} whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }} className="inline-flex items-center gap-2 rounded-full bg-clay px-6 py-3 text-sm font-medium text-cream transition-colors duration-300 hover:opacity-90 disabled:opacity-60">
                {loading && <Loader2 size={14} className="animate-spin" />}
                {loading ? "Sending…" : "Get my code →"}
              </motion.button>
            </form>
            <AnimatePresence>
              {error && <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={sectionTransition} className="mt-3 text-sm text-clay">{error}</motion.p>}
            </AnimatePresence>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
