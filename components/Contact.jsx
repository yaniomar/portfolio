"use client";
import { useState } from "react";
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";
import { SiLeetcode, SiWhatsapp } from "react-icons/si";
import profile from "@/data/profile";

export default function Contact() {
    const [copied, setCopied] = useState("");

    const copy = (text, label) => {
        navigator.clipboard.writeText(text);
        setCopied(label);
        setTimeout(() => setCopied(""), 1600);
    };

    const btn =
        "flex items-center gap-2 px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition";

    return (
        <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
            <h2 className="text-2xl sm:text-3xl font-semibold">Contact</h2>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <a className={btn} href={`https://wa.me/${profile.contacts.whatsapp}`} target="_blank" rel="noreferrer">
                    <SiWhatsapp /> WhatsApp
                </a>
                <a className={btn} href={`tel:${profile.contacts.phone}`}>
                    <FiPhone /> {profile.contacts.phone}
                </a>
                <a className={btn} href={`mailto:${profile.contacts.email}`}>
                    <FiMail /> {profile.contacts.email}
                </a>
                <a className={btn} href={profile.contacts.github} target="_blank" rel="noreferrer">
                    <FiGithub /> GitHub
                </a>
                <a className={btn} href={profile.contacts.leetcode} target="_blank" rel="noreferrer">
                    <SiLeetcode /> LeetCode
                </a>
                <a className={btn} href={profile.contacts.linkedin} target="_blank" rel="noreferrer">
                    <FiLinkedin /> LinkedIn
                </a>
                <a className={btn} href={profile.contacts.cv} target="_blank" rel="noreferrer">
                    <FiDownload /> CV (PDF)
                </a>
                <button className={btn} onClick={() => copy(profile.contacts.email, "Email copied!")}>
                    Copy Email
                </button>
                <button className={btn} onClick={() => copy(profile.contacts.phone, "Phone copied!")}>
                    Copy Phone
                </button>
            </div>
            {copied && <p className="mt-3 text-sm text-emerald-600">{copied}</p>}
        </section>
    );
}
