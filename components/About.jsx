import profile from "@/data/profile";

export default function About() {
    return (
        <section id="about" className="mx-auto max-w-6xl px-4 py-16">
            <h2 className="text-2xl sm:text-3xl font-semibold">About</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-neutral-700 dark:text-neutral-300">
                {profile.bio}
            </p>
        </section>
    );
}
