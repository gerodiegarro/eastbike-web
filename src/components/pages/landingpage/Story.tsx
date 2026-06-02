export const Story = () => {
    return (
        <section id="story" className=" py-24 md:py-36">
            <div className="mx-auto max-w-[1400px] px-6 md:px-12">

                <p className="eyebrow text-muted-foreground mb-16">— Wer wir sind</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">

                    <div className="order-2 md:order-1">
                        <div className="">
                            <img
                                src="/winspace/m6/chamelonwhite.png"
                                alt="Carbon-Rennrad-Rahmen Detail"
                                className="w-full h-full object-cover"
                                loading="lazy"
                            />
                        </div>
                        <div className="mt-4 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
                            <span>Winspace</span>
                            <span>M6</span>
                        </div>
                    </div>

                    <div className="order-1 md:order-2 md:pt-8">
                        <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-foreground">
                            EINE NEUE SPRACHE<br />
                            <span className="text-accent-brand">FÜR DAS RENNRAD.</span>
                        </h2>

                        <div className="mt-8 space-y-5 text-base text-muted-foreground leading-relaxed">
                            <p>
                                Wir sind ein kleines Team aus Ingenieuren, Mechanikern und
                                Fahrern. Unsere Werkstatt ist unser Studio — jeder Rahmen, den
                                wir auswählen, ist Ausdruck einer kompromisslosen Haltung.
                            </p>
                            <p>
                                Aus dieser Haltung entsteht eine Plattform, die das Rennrad
                                nicht als Produkt, sondern als persönliches Werkzeug versteht.
                                Konfigurierbar bis ins Detail. Gefertigt mit Sorgfalt.
                            </p>
                        </div>

                        <div className="mt-12 grid grid-cols-3 gap-8 pt-10 border-t border-border">
                            {[
                                { value: "01", label: "Werkstatt" },
                                { value: "24+", label: "Komponenten" },
                                { value: "∞", label: "Varianten" },
                            ].map(({ value, label }) => (
                                <div key={label}>
                                    <div className="font-serif text-5xl text-foreground leading-none">{value}</div>
                                    <div className="mt-2 text-[11px] text-muted-foreground tracking-[0.15em] uppercase">{label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
