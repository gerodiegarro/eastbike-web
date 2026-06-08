export const Hero = () => {
    return (
        <section id="top" className="relative min-h-screen w-full overflow-hidden bg-black">


            <div className="absolute inset-0">
                <video
                    src="/stuff/bg-video.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                />
            </div>


            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-black/70 to-transparent" />


            <div
                className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full animate-glow pointer-events-none"
                style={{ background: "radial-gradient(circle, oklch(0.38 0.13 12 / 0.3) 0%, transparent 70%)" }}
            />


            <div className="absolute left-6 md:left-12 top-0 bottom-0 w-px bg-linear-to-b from-transparent via-accent-brand/40 to-transparent animate-fade-in delay-500" />


            <div className="relative z-10 mx-auto max-w-[1500px] px-6 md:px-12 flex min-h-screen flex-col">

                <div className="flex-1 flex flex-col justify-center pt-32 pb-16">


                    <div className="flex flex-col">
                        <div className="flex items-center gap-4 mb-6 animate-slide-left delay-100">
                            <div className="h-0.5 w-16 bg-white animate-reveal-line delay-200" />
                            <p className="eyebrow text-white/80 tracking-[0.3em]">Coming 2026 — Pre-Launch</p>
                        </div>


                        <div className="overflow-hidden mb-2">
                            <h1 className="font-serif text-[clamp(3.5rem,9vw,8.5rem)] leading-none text-white animate-fade-up delay-200">
                                PREMIUM RÄDER.
                            </h1>
                        </div>
                        <div className="overflow-hidden">
                            <h1 className="font-serif text-[clamp(3.5rem,9vw,8.5rem)] leading-none text-accent-brand animate-fade-up delay-300">
                                FAIRE PREISE.
                            </h1>
                        </div>
                    </div>


                    <p className="max-w-md text-base md:text-lg text-white/60 leading-relaxed animate-fade-up delay-400">
                        Wir sind zwei Rennradfahrer, die genug davon hatten, für Top-Qualität
                        überteuerte Preise zu zahlen. EastBike bringt die besten Räder aus Asien
                        direkt nach Deutschland — ohne den Aufpreis.
                    </p>


                    <div className="mt-10 flex flex-wrap gap-3 animate-fade-up delay-500">
                        <a
                            href="#newsletter"
                            className="group relative inline-flex items-center gap-2.5 bg-accent-brand text-white text-sm font-medium px-8 py-4 overflow-hidden transition-all duration-300 hover:gap-4"
                        >
                            <span className="relative z-10">Jetzt vormerken</span>
                            <span aria-hidden className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
                            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        </a>
                        <a
                            href="#story"
                            className="inline-flex items-center gap-2 border border-white/20 text-sm font-medium px-8 py-4 text-white/60 hover:text-white hover:border-white/50 hover:bg-white/5 transition-all duration-200"
                        >
                            Mehr erfahren
                        </a>
                    </div>


                    <div className="mt-16 flex gap-10 animate-fade-up delay-600">
                        {[
                            { value: "−60%", label: "Günstiger" },
                            { value: "100%", label: "Qualität" },
                            { value: "∞", label: "Konfigurierbar" },
                        ].map(({ value, label }, i) => (
                            <div key={label} className={`animate-counter delay-${600 + i * 100}`}>
                                <div className="font-serif text-3xl md:text-4xl text-white leading-none">{value}</div>
                                <div className="mt-1 text-[10px] tracking-[0.2em] uppercase text-white/40">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>


                <div className="hidden md:flex items-center justify-between border-t border-white/10 py-5 animate-fade-up delay-700">
                    <div className="flex items-center gap-8 text-[10px] tracking-[0.2em] uppercase text-white/35">
                        <span>Direkt aus Asien</span>
                        <span className="h-px w-8 bg-white/20" />
                        <span>Keine Zwischenhändler</span>
                        <span className="h-px w-8 bg-white/20" />
                        <span>Partner: Winspace</span>
                    </div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-white/35">Scroll ↓</span>
                </div>
            </div>
        </section>
    );
};
