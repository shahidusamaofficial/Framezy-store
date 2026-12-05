"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";

const introVariants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.12, staggerChildren: 0.14 } },
};

const introItemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const ref = useRef(null);
  const vref = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    const play = () => { v.play().then(() => setLoaded(true)).catch(() => {}); };
    if (v.readyState >= 2) play();
    else v.addEventListener("loadeddata", play, { once: true });
    // Retry on first interaction (iOS sometimes blocks autoplay)
    const retry = () => { play(); document.removeEventListener("touchend", retry); };
    document.addEventListener("touchend", retry, { once: true });
    return () => document.removeEventListener("touchend", retry);
  }, []);

  return (
    <section ref={ref} className="relative h-screen min-h-[600px] overflow-hidden">
      <motion.div style={{ y: prefersReducedMotion ? 0 : y }} className="absolute inset-0 -z-10">
        <Image src="/brand/hero-photo.webp" alt="Gallery wall at golden hour" fill sizes="100vw" className="object-cover" priority />
        <video ref={vref} autoPlay muted loop playsInline preload="auto" onPlaying={() => setLoaded(true)} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${loaded ? "opacity-100" : "opacity-0"}`}>
          <source src="/Sunlight_illuminating_living_room_20260926080031.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(10,10,11,0.5), rgba(10,10,11,0.3) 40%, rgba(10,10,11,0.85))" }} />
      </motion.div>

      <motion.div style={{ opacity: prefersReducedMotion ? 1 : opacity }} className="relative z-10 flex h-full flex-col items-center justify-center px-6 pb-14 text-center">
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          animate="visible"
          variants={introVariants}
          className="flex flex-col items-center"
        >
          <motion.p variants={introItemVariants} className="mb-4 text-sm font-medium" style={{ color: "rgba(250,250,250,0.72)" }}>Pakistan's frame drop of the season</motion.p>
          <motion.h1 variants={introItemVariants} className="text-massive" style={{ color: "#fafafa" }}>Walls that <span className="font-bold">feel like you.</span></motion.h1>
          <motion.p variants={introItemVariants} className="mx-auto mt-6 max-w-xl text-lg" style={{ color: "rgba(250,250,250,0.72)" }}>Gallery-grade prints, built to survive monsoon humidity. Honest prices, delivered anywhere in Pakistan.</motion.p>
          <motion.div variants={introItemVariants} className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link href="/shop" className="inline-flex justify-center rounded-full px-7 py-3 text-sm font-medium transition duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" style={{ background: "#fafafa", color: "#0a0a0b" }}>Shop the collection</Link>
            <Link href="/shop" className="inline-flex justify-center rounded-full border border-white/35 px-7 py-3 text-sm font-medium text-white transition duration-300 hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Browse categories</Link>
          </motion.div>
        </motion.div>
      </motion.div>

      <a href="#featured" aria-label="Scroll to featured frames" className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-white/65 transition-colors hover:text-white">
        <span>Scroll to explore</span>
        <motion.span
          aria-hidden="true"
          className="h-8 w-px origin-top bg-white/60"
          animate={prefersReducedMotion ? undefined : { scaleY: [0.55, 1, 0.55], opacity: [0.45, 1, 0.45] }}
          transition={prefersReducedMotion ? undefined : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </a>
    </section>
  );
}
