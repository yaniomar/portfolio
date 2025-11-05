"use client";

import { motion } from "framer-motion";
import { FiBriefcase, FiBook, FiAward, FiCode, FiExternalLink } from "react-icons/fi";
import { timeline } from "@/data/timeline";

const typeIcon = {
    work: FiBriefcase,
    edu: FiBook,
    cert: FiBook,
    proj: FiCode,
    award: FiAward,
};

const badgeStyles = {
    work: "bg-violet-600/15 text-violet-300",
    edu: "bg-emerald-600/15 text-emerald-300",
    cert: "bg-sky-600/15 text-sky-300",
    proj: "bg-amber-600/15 text-amber-300",
    award: "bg-rose-600/15 text-rose-300",
};

export default function Timeline() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-16" id="timeline">
            <h3 className="text-xl sm:text-2xl font-semibold">Timeline</h3>

            <div className="relative mt-8">
                {/* vertical line */}
                <div className="absolute left-5 sm:left-6 top-0 bottom-0 w-px bg-neutral-200 dark:bg-neutral-800" />

                <ul className="space-y-6">
                    {timeline.map((item, i) => {
                        const Icon = typeIcon[item.type] ?? FiCode;
                        const badge = badgeStyles[item.type] ?? "bg-neutral-600/15 text-neutral-300";

                        return (
                            <motion.li
                                key={`${item.title}-${i}`}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.45, delay: i * 0.05 }}
                                className="relative pl-16 sm:pl-20"
                            >
                                {/* node */}
                                <div className="absolute left-2.5 sm:left-3 top-2 grid place-items-center w-6 h-6 rounded-full bg-neutral-900 dark:bg-neutral-100 ring-4 ring-white dark:ring-neutral-950">
                                    <Icon className="w-3.5 h-3.5 text-neutral-100 dark:text-neutral-900" />
                                </div>

                                {/* card */}
                                <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5 bg-white/70 dark:bg-neutral-900/60 backdrop-blur">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className={`text-xs px-2 py-1 rounded-full ${badge}`}>
                                            {item.type.toUpperCase()}
                                        </span>
                                        <div className="text-sm text-neutral-500 dark:text-neutral-400">
                                            {item.start} — {item.end}
                                        </div>
                                    </div>

                                    <h4 className="mt-2 text-lg font-semibold">
                                        {item.title}
                                        {item.link && (
                                            <a
                                                className="ml-2 inline-flex items-center gap-1 text-sm text-fuchsia-500 hover:underline"
                                                href={item.link}
                                                target="_blank"
                                                rel="noreferrer"
                                                aria-label="Open link"
                                            >
                                                <FiExternalLink />
                                            </a>
                                        )}
                                    </h4>

                                    <div className="text-neutral-600 dark:text-neutral-300">
                                        {item.org}
                                        {item.location ? ` • ${item.location}` : ""}
                                    </div>

                                    {!!item.highlights?.length && (
                                        <ul className="mt-3 list-disc pl-5 space-y-1 text-neutral-700 dark:text-neutral-300">
                                            {item.highlights.map((h, idx) => (
                                                <li key={idx}>{h}</li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </motion.li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
