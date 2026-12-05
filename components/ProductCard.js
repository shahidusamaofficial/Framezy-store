"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Eye, Star } from "lucide-react";
import { formatPKR } from "@/lib/cart-context";
import { getPriceRange } from "@/lib/pricing";
import CountUp from "@/components/CountUp";

const QuickView = dynamic(() => import("./QuickView"), { ssr: false });

export default function ProductCard({ product }) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const discountPct = product.compareAt
    ? Math.round(100 - (product.price / product.compareAt) * 100)
    : 0;
  const { min, max } = getPriceRange(product);
  const hasRange = max > min;

  return (
    <>
      <motion.div
        className="group flex flex-col"
        whileHover={prefersReducedMotion ? undefined : { y: -5 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
        transition={prefersReducedMotion ? undefined : { type: "spring", stiffness: 300, damping: 22 }}
      >
        <Link
          href={`/product/${product.slug}`}
          className="relative aspect-square w-full overflow-hidden rounded-2xl bg-cream/5 ring-1 ring-cream/5 transition-shadow duration-500 group-hover:shadow-[0_24px_60px_rgba(0,0,0,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-cream/5" />
          )}
          {product.image && (
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ scale: imageLoaded ? 1 : 1.045, opacity: imageLoaded ? 1 : 0 }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.055 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 50vw, 280px"
                onLoad={() => setImageLoaded(true)}
                className="object-cover"
              />
            </motion.div>
          )}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/10 opacity-50 transition-opacity duration-500 group-hover:opacity-100" />
          {discountPct > 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-clay px-2.5 py-1 text-[10px] font-semibold text-ink">
              -{discountPct}%
            </span>
          )}
          {/* Quick view button */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-0 justify-center pb-3 opacity-100 transition-all duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
            <button
              onClick={(e) => {
                e.preventDefault();
                setQuickViewOpen(true);
              }}
              className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-ink/90 px-4 py-2 text-xs font-medium text-cream shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Eye size={13} /> Quick View
            </button>
          </div>
        </Link>

        <div className="mt-3">
          <p className="text-[10px] uppercase tracking-wide text-cream/40">
            {product.panels > 1 ? `${product.panels}-Panel Set` : "Single Panel"}
          </p>
          <Link href={`/product/${product.slug}`}>
            <h3 className="mt-0.5 text-sm font-medium leading-snug text-cream transition-colors hover:text-cream/70">
              {product.name}
            </h3>
          </Link>
          {product.rating > 0 && (
            <div className="mt-1 flex items-center gap-1 text-xs text-cream/40">
              <Star size={11} className="fill-current" />
              {product.rating} · {product.reviews}
            </div>
          )}
          <div className="mt-1.5 flex items-baseline gap-1.5">
            {hasRange ? (
              <span className="text-sm font-semibold">
                {formatPKR(min)} – {formatPKR(max)}
              </span>
            ) : (
              <>
                <span className="text-sm font-semibold">
                  {formatPKR(product.price)}
                </span>
                {product.compareAt && (
                  <span className="text-xs text-cream/30 line-through">
                    {formatPKR(product.compareAt)}
                  </span>
                )}
              </>
            )}
          </div>
        </div>
      </motion.div>

      <QuickView
        product={product}
        open={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
      />
    </>
  );
}
