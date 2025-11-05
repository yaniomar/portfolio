"use client";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
    { href: "#timeline", label: "Timeline" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-white/60 dark:bg-neutral-950/40 backdrop-blur-md">
            <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
                <a href="#" className="text-lg font-semibold tracking-tight">
                    <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                        Portfolio
                    </span>
                </a>

                <div className="hidden md:flex items-center gap-4 lg:gap-6">
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            className="text-sm text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white"
                        >
                            {l.label}
                        </a>
                    ))}
                    <ThemeToggle />
                </div>

                <button
                    className="md:hidden rounded-xl border border-neutral-300/60 dark:border-neutral-700/60 px-3 py-2 text-sm"
                    onClick={() => setOpen((v) => !v)}
                >
                    Menu
                </button>
            </nav>

            {open && (
                <div className="md:hidden mx-auto max-w-6xl px-4 pb-4 space-y-2">
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            className="block rounded-xl px-3 py-3 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
                            onClick={() => setOpen(false)}
                        >
                            {l.label}
                        </a>
                    ))}
                    <div className="pt-2">
                        <ThemeToggle />
                    </div>
                </div>
            )}
        </header>
    );
}
