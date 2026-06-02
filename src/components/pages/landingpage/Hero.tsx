export const Hero = () => {
    return (
        <section id="top" className="relative min-h-screen w-full overflow-hidden bg-background">

            <div className="absolute inset-0">
                <video
                    src="/stuff/bg-video.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover opacity-[0.06]"
                />
            </div>

            <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12 flex min-h-screen flex-col">

                <div className="flex-1 flex flex-col justify-center pt-32 pb-16">
                    <div className="max-w-5xl">
                        <p className="eyebrow text-accent-brand mb-8 animate-fade-up">
                            Coming 2026 — Pre-Launch
                        </p>
                        <h1 className="font-serif text-[clamp(4rem,10vw,9rem)] leading-none text-foreground animate-fade-up delay-100">
                            PREMIUM RÄDER.<br />
                            <span className="text-accent-brand">FAIRE PREISE.</span>
                        </h1>
                        <p className="mt-8 max-w-lg text-base md:text-lg text-muted-foreground leading-relaxed animate-fade-up delay-200">
                            Wir sind zwei Rennradfahrer, die genug davon hatten, für Top-Qualität
                            überteuerte Preise zu zahlen. EastBike bringt die besten Räder aus Asien
                            direkt nach Deutschland — ohne den Aufpreis.
                        </p>
                        <div className="mt-10 flex flex-wrap gap-3 animate-fade-up delay-300">
                            <a
                                href="#newsletter"
                                className="inline-flex items-center gap-2.5 bg-foreground text-background text-sm font-medium px-7 py-3.5 hover:bg-accent-brand transition-colors duration-200"
                            >
                                Jetzt vormerken
                                <span aria-hidden>→</span>
                            </a>
                            <a
                                href="#story"
                                className="inline-flex items-center gap-2 border border-border text-sm font-medium px-7 py-3.5 text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors duration-200"
                            >
                                Mehr erfahren
                            </a>
                        </div>
                    </div>
                </div>

                    <div className="hidden md:grid grid-cols-3 border-t border-accent-brand py-6 text-[11px] tracking-[0.18em] uppercase text-accent-brand animate-fade-up delay-500">
                    <span>Direkt aus Asien</span>
                    <span className="text-center">Keine Zwischenhändler</span>
                    <span className="text-right">Scroll ↓</span>
                </div>
            </div>
        </section>
    );
};
