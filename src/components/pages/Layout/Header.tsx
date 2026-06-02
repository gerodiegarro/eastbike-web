"use client";

import { useEffect, useState } from "react";

const navLinks = [
    { href: "#story", label: "Wer wir sind" },
    { href: "#mission", label: "Mission" },
    { href: "#features", label: "Features" },
    { href: "#newsletter", label: "Newsletter" },
];

export const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 px-40 w-screen">

           

            <header
                className={`w-full transition-all duration-500  ${scrolled
                    ? "bg-white/80 backdrop-blur-xl shadow-sm shadow-black/5 border border-stone-200/80"
                    : "bg-white/60 backdrop-blur-md border border-white/40"
                    } rounded-full px-2`}
            >
                <nav className="flex items-center justify-between h-12 px-4   ">

                    <a
                        href="#top"
                        className="font-serif text-2xl leading-none text-foreground shrink-0 w-30"
                    >
                        EAST<span className="text-accent-brand">BIKE</span>
                    </a>

                    <div className="hidden md:flex items-center gap-6">
                        {navLinks.map(({ href, label }) => (
                            <a
                                key={href}
                                href={href}
                                className="text-[12px] font-medium text-foreground/90 hover:text-foreground transition-colors duration-200"
                            >
                                {label}
                            </a>
                        ))}
                    </div>

                    <a
                        href="#newsletter"
                        className="hidden md:inline-flex items-center gap-2 text-xs font-medium w-30  justify-end text-foreground/60 hover:text-foreground transition-colors duration-200 shrink-0 group "
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-brand animate-pulse" />
                        Pre Access
                        <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                    </a>

                    <button
                        className="md:hidden p-1.5 text-foreground/60 hover:text-foreground transition-colors"
                        aria-label="Menü öffnen"
                    >
                        <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
                            <line x1="0" y1="1" x2="18" y2="1" stroke="currentColor" strokeWidth="1.5" />
                            <line x1="0" y1="6" x2="13" y2="6" stroke="currentColor" strokeWidth="1.5" />
                            <line x1="0" y1="11" x2="18" y2="11" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                    </button>
                </nav>
            </header>
        </div>
    );
};
