"use client";
import { motion } from "framer-motion";
import profile from "@/data/profile";
import { Typewriter } from "react-simple-typewriter";

export default function Hero() {
    return (
        <section className="relative overflow-hidden py-16 sm:py-20 md:py-24">
            {/* Gradient background blobs */}
            <div
                className="pointer-events-none absolute inset-0 -z-10 opacity-60 
        [mask-image:radial-gradient(50%_50%_at_50%_20%,black,transparent)]"
            >
                <div
                    className="absolute -top-24 left-1/2 w-[42rem] h-[42rem] -translate-x-1/2
          bg-[radial-gradient(circle_at_center,#8b5cf6_0%,transparent_60%)] blur-3xl"
                />
                <div
                    className="absolute top-40 left-1/3 w-[32rem] h-[32rem]
          bg-[radial-gradient(circle_at_center,#ec4899_0%,transparent_60%)] blur-3xl"
                />
            </div>

            {/* Main grid */}
            <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-center">
                {/* Left: Photo */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-center md:justify-start"
                >
                    <img
                        src={profile.photo}
                        alt={profile.name}
                        className="w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 lg:w-64 lg:h-64 
              rounded-3xl object-top object-cover 
              ring-1 ring-neutral-200 dark:ring-neutral-800 
              shadow-[0_10px_40px_-10px_rgba(139,92,246,0.45)]"
                    />
                </motion.div>

                {/* Right: Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-center md:text-left"
                >
                    {/* Name */}
                    <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
                        <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-500 bg-clip-text text-transparent">
                            {profile.name}
                        </span>
                    </h1>

                    {/* Typing animation */}
                    <p className="mt-2 text-lg text-neutral-600 dark:text-neutral-300 min-h-[32px]">
                        <Typewriter
                            words={[
                                "Full-Stack Developer",
                                "Data Scientist",
                                "Problem Solver",
                            ]}
                            loop={true}
                            cursor
                            cursorStyle="|"
                            typeSpeed={80}
                            deleteSpeed={40}
                            delaySpeed={1500}
                        />
                    </p>

                    {/* Bio */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mt-4 leading-relaxed max-w-2xl text-neutral-700 dark:text-neutral-300"
                    >
                        {profile.bio}
                    </motion.p>

                    {/* Buttons */}
                    <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
                        <a
                            href="#contact"
                            className="px-5 py-2.5 rounded-2xl text-white shadow-lg transition active:scale-[.98]
              bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:brightness-110"
                        >
                            Contact Me
                        </a>
                        <a
                            href={profile.contacts.cv}
                            target="_blank"
                            rel="noreferrer"
                            className="px-5 py-2.5 rounded-2xl border border-neutral-300 dark:border-neutral-700
              bg-white/70 dark:bg-neutral-900/60 backdrop-blur hover:bg-white dark:hover:bg-neutral-900"
                        >
                            Download CV
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
