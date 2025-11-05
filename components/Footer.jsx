// components/Footer.jsx
export default function Footer() {
    return (
        <footer
            id="site-footer"  // 👈 add this
            className="mt-20 border-t border-neutral-200/60 dark:border-neutral-800/60"
        >
            <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-neutral-500 flex justify-between flex-wrap gap-2">
                <p>© {new Date().getFullYear()} Yanal Omar. All rights reserved.</p>
                <p className="text-neutral-400">
                    Built with <span className="text-fuchsia-500">Next.js</span> & TailwindCSS
                </p>
            </div>
        </footer>
    );
}
