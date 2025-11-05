"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { FiSun, FiMoon } from "react-icons/fi";

export default function ThemeToggle() {
    const { setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!mounted) {
        return (
            <button className="px-3 py-1.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white/70 dark:bg-neutral-900/60 backdrop-blur">
                …
            </button>
        );
    }

    const isDark = resolvedTheme === "dark";

    return (
        <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-xl
                 border border-neutral-300 dark:border-neutral-700
                 bg-white/70 dark:bg-neutral-900/60 backdrop-blur hover:opacity-90"
            aria-label="Toggle theme"
        >
            {isDark ? <FiSun /> : <FiMoon />}
            {isDark ? "Light" : "Dark"}
        </button>
    );
}
