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
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4 md:px-12 lg:px-40">
            <div className="w-full max-w-7xl">
                <header
                    className={`w-full transition-all duration-500 rounded-full px-2 ${
                        scrolled
                            ? "bg-white/85 backdrop-blur-xl shadow-sm shadow-black/5 border border-stone-200/80"
                            : "bg-white/60 backdrop-blur-md border border-white/40"
                    }`}
                >
                    <nav className="flex items-center justify-between h-12 px-4">

                        <a href="#top" className="font-serif text-2xl leading-none text-foreground shrink-0">
                            EAST<span className="text-accent-brand">BIKE</span>
                        </a>

                        {/* Desktop links */}
                        <div className="hidden md:flex items-center gap-6">
                            {navLinks.map(({ href, label }) => (
                                <a
                                    key={href}
                                    href={href}
                                    className="text-[12px] font-medium text-foreground/70 hover:text-foreground transition-colors duration-200"
                                >
                                    {label}
                                </a>
                            ))}
                        </div>

                        {/* Desktop CTA */}
                        <a
                            href="#newsletter"
                            className="hidden md:inline-flex items-center gap-2 text-xs font-medium text-foreground/60 hover:text-foreground transition-colors duration-200 group"
                        >
                            <span className="h-1.5 w-1.5 rounded-full bg-accent-brand animate-pulse" />
                            Pre Access
                            <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                        </a>

                        {/* Mobile hamburger */}
                        <button
                            className="md:hidden p-1.5 text-foreground/70 hover:text-foreground transition-colors"
                            aria-label="Menü öffnen"
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
                                {menuOpen ? (
                                    <>
                                        <line x1="1" y1="1" x2="17" y2="11" stroke="currentColor" strokeWidth="1.5" />
                                        <line x1="17" y1="1" x2="1" y2="11" stroke="currentColor" strokeWidth="1.5" />
                                    </>
                                ) : (
                                    <>
                                        <line x1="0" y1="1" x2="18" y2="1" stroke="currentColor" strokeWidth="1.5" />
                                        <line x1="0" y1="6" x2="13" y2="6" stroke="currentColor" strokeWidth="1.5" />
                                        <line x1="0" y1="11" x2="18" y2="11" stroke="currentColor" strokeWidth="1.5" />
                                    </>
                                )}
                            </svg>
                        </button>
                    </nav>
                </header>

                {/* Mobile dropdown */}
                {menuOpen && (
                    <div className="md:hidden mt-2 rounded-2xl bg-white/90 backdrop-blur-xl border border-stone-200/80 shadow-sm overflow-hidden">
                        <div className="flex flex-col py-2">
                            {navLinks.map(({ href, label }) => (
                                <a
                                    key={href}
                                    href={href}
                                    onClick={() => setMenuOpen(false)}
                                    className="px-5 py-3 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-black/3 transition-colors"
                                >
                                    {label}
                                </a>
                            ))}
                            <div className="mx-5 my-2 border-t border-border" />
                            <a
                                href="#newsletter"
                                onClick={() => setMenuOpen(false)}
                                className="mx-3 mb-2 flex items-center justify-center gap-2 bg-foreground text-background text-sm font-medium py-3 rounded-full hover:bg-accent-brand transition-colors"
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-accent-brand" />
                                Pre Access
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
