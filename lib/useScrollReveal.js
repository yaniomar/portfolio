"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/**
 * Wraps children with a scroll-reveal animation.
 * Usage:
 *   <ScrollReveal><section>...</section></ScrollReveal>
 */
export function ScrollReveal({ children, delay = 0 }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay }}
        >
            {children}
        </motion.div>
    );
}
