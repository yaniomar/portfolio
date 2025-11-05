// components/ContactDock.jsx
"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SiWhatsapp } from "react-icons/si";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import profile from "@/data/profile";

const socials = [
    { icon: <SiWhatsapp className="text-green-500" />, label: "WhatsApp", href: `https://wa.me/${profile.contacts.whatsapp}` },
    { icon: <FiGithub />, label: "GitHub", href: profile.contacts.github },
    { icon: <FiLinkedin className="text-[#0A66C2]" />, label: "LinkedIn", href: profile.contacts.linkedin },
    { icon: <FiMail className="text-rose-500" />, label: "Email", href: `mailto:${profile.contacts.email}` },
];

export default function ContactDock() {
    const BASE_BOTTOM = 32;
    const [bottomOffset, setBottomOffset] = useState(BASE_BOTTOM);

    // keep above footer
    useEffect(() => {
        const footer = document.getElementById("site-footer");
        if (!footer) return;

        const update = () => {
            const rect = footer.getBoundingClientRect();
            const vh = window.innerHeight;
            const touching = rect.top < vh;
            setBottomOffset(touching ? rect.height + 16 : BASE_BOTTOM);
        };

        const io = new IntersectionObserver(update, { threshold: [0, 0.01, 1] });
        io.observe(footer);
        const ro = new ResizeObserver(update);
        ro.observe(footer);
        window.addEventListener("resize", update);
        update();
        return () => {
            io.disconnect();
            ro.disconnect();
            window.removeEventListener("resize", update);
        };
    }, []);

    return (
        // hidden on phones & tablets; visible on ≥1280px
        <div
            className="hidden xl:flex fixed z-[70] flex-col gap-3 left-16 2xl:left-24"
            style={{ bottom: `calc(env(safe-area-inset-bottom, 0px) + ${bottomOffset}px)` }}
        >
            {socials.map((s, i) => {
                // Force SVG to be block and a consistent size to avoid baseline offsets
                const iconEl = React.cloneElement(s.icon, {
                    size: 22,
                    className: `block ${s.icon.props.className ?? ""} text-neutral-800 dark:text-neutral-200`,
                });

                return (
                    <motion.a
                        key={i}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={s.label}
                        title={s.label}
                        initial={{ width: 56 }}                  // circle at rest (56x56)
                        whileHover={{ width: 200 }}              // pill on hover
                        transition={{ type: "tween", duration: 0.15, ease: "easeOut" }}
                        className="group flex items-center overflow-hidden rounded-full h-14
                       bg-white/80 dark:bg-neutral-900/85
                       border border-neutral-300 dark:border-neutral-700
                       shadow-md backdrop-blur-sm hover:bg-white dark:hover:bg-neutral-800"
                    >
                        {/* PERFECTLY CENTERED ICON */}
                        <span className="flex shrink-0 items-center justify-center w-14 h-14">
                            {iconEl}
                        </span>

                        {/* Label appears on hover */}
                        <span className="ml-2 pr-4 text-sm font-medium text-neutral-800 dark:text-neutral-200
                             opacity-0 group-hover:opacity-100 transition-opacity duration-100 whitespace-nowrap">
                            {s.label}
                        </span>
                    </motion.a>
                );
            })}
        </div>
    );
}
