// app/not-found.jsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
    return (
        <main className="min-h-[70vh] grid place-items-center px-6">
            <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
            >
                <p className="text-sm uppercase tracking-widest text-fuchsia-500/80">
                    404 — Not Found
                </p>

                <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold">
                    <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-500 bg-clip-text text-transparent">
                        This page has left the building.
                    </span>
                </h1>

                <p className="mt-4 max-w-xl text-neutral-700 dark:text-neutral-300">
                    The URL you tried doesn’t exist. It may have moved or been removed.
                </p>

                <div className="mt-6 flex items-center justify-center gap-3">
                    <Link
                        href="/"
                        className="px-5 py-2.5 rounded-2xl text-white shadow-lg
                       bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:brightness-110"
                    >
                        Go Home
                    </Link>

                    <a
                        href="#contact"
                        className="px-5 py-2.5 rounded-2xl border border-neutral-300 dark:border-neutral-700
                       bg-white/70 dark:bg-neutral-900/60 backdrop-blur hover:bg-white dark:hover:bg-neutral-900"
                    >
                        Contact Me
                    </a>
                </div>
            </motion.section>
        </main>
    );
}
