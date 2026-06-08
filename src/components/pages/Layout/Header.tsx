"use client";

import { useEffect, useState } from "react";

const navLinks = [
    { href: "#story", label: "Über uns" },
    { href: "#mission", label: "Mission" },
    { href: "#features", label: "Warum EastBike" },
    { href: "#newsletter", label: "Newsletter" },
];

const configuratorItems = [
    { label: "Rahmen & Größe", desc: "Carbon-Rahmen von Winspace & Co." },
    { label: "Antrieb", desc: "Shimano, SRAM, Campagnolo" },
    { label: "Laufräder", desc: "Carbon-Wheels ab 800g" },
    { label: "Cockpit", desc: "Lenker, Vorbau, Sattelstütze" },
];

export const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [konfOpen, setKonfOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 60);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4 md:px-12 lg:px-40">
            <div className="w-full max-w-[1400px]">
                <header
                    className={`w-full transition-all duration-500 rounded-full px-2 ${
                        scrolled
                            ? "bg-white/95 backdrop-blur-xl shadow-md shadow-black/8 border border-stone-100"
                            : "bg-white/8 backdrop-blur-sm border border-white/15"
                    }`}
                >
                    <nav className="flex items-center justify-between h-13 px-5">

                        <a href="#top" className="font-serif text-2xl leading-none shrink-0 group">
                            <span className={`transition-colors duration-500 ${scrolled ? "text-foreground" : "text-white"}`}>EAST</span>
                            <span className="text-accent-brand">BIKE</span>
                        </a>

                        <div className="hidden md:flex items-center gap-1">

                            {navLinks.map(({ href, label }) => (
                                <a
                                    key={href}
                                    href={href}
                                    className={`relative px-3 py-1.5 text-[12px] font-medium transition-colors duration-200 group ${
                                        scrolled ? "text-foreground/60 hover:text-foreground" : "text-white/70 hover:text-white"
                                    }`}
                                >
                                    {label}
                                    <span className="absolute bottom-0 left-3 right-3 h-px bg-accent-brand scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left" />
                                </a>
                            ))}

                            <div
                                className="relative"
                                onMouseEnter={() => setKonfOpen(true)}
                                onMouseLeave={() => setKonfOpen(false)}
                            >
                                <button className={`relative px-3 py-1.5 text-[12px] font-medium transition-colors duration-200 group flex items-center gap-1 ${
                                    scrolled ? "text-foreground/60 hover:text-foreground" : "text-white/70 hover:text-white"
                                }`}>
                                    Konfigurator
                                    <svg
                                        width="10" height="6" viewBox="0 0 10 6" fill="none"
                                        className={`transition-transform duration-200 ${konfOpen ? "rotate-180" : ""}`}
                                    >
                                        <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                    <span className="absolute bottom-0 left-3 right-3 h-px bg-accent-brand scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left" />
                                </button>

                                {/* invisible bridge to prevent gap-triggered close */}
                                <div className="absolute top-full left-0 right-0 h-4" />

                                <div className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 w-72 transition-all duration-200 ${
                                    konfOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
                                }`}>
                                    <div className="bg-white rounded-xl border border-stone-200 shadow-lg shadow-black/8 overflow-hidden">
                                        <div className="px-4 pt-3 pb-2 border-b border-stone-100">
                                            <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Coming 2026</p>
                                        </div>
                                        {configuratorItems.map(({ label, desc }) => (
                                            <div
                                                key={label}
                                                className="px-4 py-3 hover:bg-accent-brand/5 group/item cursor-default transition-colors duration-150 border-b border-stone-100/60 last:border-0"
                                            >
                                                <div className="text-[13px] font-medium text-foreground group-hover/item:text-accent-brand transition-colors duration-150">{label}</div>
                                                <div className="text-[11px] text-muted-foreground mt-0.5">{desc}</div>
                                            </div>
                                        ))}
                                        <div className="px-4 py-3 bg-stone-50">
                                            <p className="text-[11px] text-muted-foreground">
                                                Der Konfigurator startet mit dem Launch. <a href="#newsletter" className="text-accent-brand hover:underline">Jetzt vormerken →</a>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-l border-t border-stone-200 rotate-45" />
                                </div>
                            </div>
                        </div>

                        <a
                            href="#newsletter"
                            className={`hidden md:inline-flex items-center gap-2 text-xs font-medium transition-colors duration-200 group ${
                                scrolled ? "text-foreground/60 hover:text-accent-brand" : "text-white/70 hover:text-white"
                            }`}
                        >
                            <span className="h-1.5 w-1.5 rounded-full bg-accent-brand animate-pulse" />
                            Pre Access
                            <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                        </a>

                        <button
                            className={`md:hidden p-1.5 transition-colors ${
                                scrolled ? "text-foreground/70 hover:text-foreground" : "text-white/70 hover:text-white"
                            }`}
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

                {menuOpen && (
                    <div className="md:hidden mt-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-stone-200/80 shadow-md overflow-hidden">
                        <div className="flex flex-col py-2">
                            {navLinks.map(({ href, label }) => (
                                <a
                                    key={href}
                                    href={href}
                                    onClick={() => setMenuOpen(false)}
                                    className="px-5 py-3 text-sm font-medium text-foreground/70 hover:text-accent-brand hover:bg-accent-brand/5 transition-colors"
                                >
                                    {label}
                                </a>
                            ))}
                            <div className="px-5 py-3 text-sm font-medium text-foreground/70">
                                <div className="mb-2">Konfigurator</div>
                                <div className="flex flex-col gap-1 pl-3 border-l-2 border-accent-brand/30">
                                    {configuratorItems.map(({ label }) => (
                                        <span key={label} className="text-xs text-muted-foreground py-0.5 cursor-pointer">{label}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="mx-5 my-2 border-t border-border" />
                            <a
                                href="#newsletter"
                                onClick={() => setMenuOpen(false)}
                                className="mx-3 mb-2 flex items-center justify-center gap-2 bg-accent-brand text-white text-sm font-medium py-3 rounded-full hover:bg-primary transition-colors"
                            >
                                Pre Access
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
