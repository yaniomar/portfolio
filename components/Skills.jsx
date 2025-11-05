"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import profile from "@/data/profile";

const categories = {
    Frontend: ["HTML", "CSS", "React", "Next.js", "Angular", "Tailwind CSS", "JavaScript", "TypeScript", "bootstrap"],
    Backend: ["Node.js", "Spring Boot", "PHP (Laravel)", "MySQL", "PostgreSQL", "MariaDB"],
    Tools: ["AWS", "Pandas", "Git", "OOP", "Data Structures"],
};

export default function Skills() {
    const [selected, setSelected] = useState("Frontend");

    return (
        <section id="skills" className="mx-auto max-w-6xl px-4 py-16">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-2xl sm:text-3xl font-semibold text-center"
            >
                Skills
            </motion.h2>

            {/* Category Buttons */}
            <div className="flex justify-center gap-3 mt-6 flex-wrap">
                {Object.keys(categories).map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelected(cat)}
                        className={`px-4 py-2 rounded-xl border text-sm transition
              ${selected === cat
                                ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-transparent"
                                : "border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-900"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Skills Grid */}
            <motion.div
                key={selected}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-8 flex flex-wrap justify-center gap-3"
            >
                {categories[selected].map((skill, i) => (
                    <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: i * 0.03 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.08, y: -2 }}
                        className="px-3 py-1 rounded-full text-sm border border-neutral-200 dark:border-neutral-800
              bg-gradient-to-r from-neutral-100 to-white dark:from-neutral-900 dark:to-neutral-950 cursor-default select-none"
                    >
                        {skill}
                    </motion.span>
                ))}
            </motion.div>
        </section>
    );
}
