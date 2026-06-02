export const Story = () => {
    return (
        <section id="story" className=" py-24 md:py-36 bg-white">
            <div className="mx-auto max-w-[1400px] px-6 md:px-12">

                <p className="eyebrow text-muted-foreground mb-16">— Wer wir sind</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">

                    <div className="order-2 md:order-1">
                        <div className="">
                            <img
                                src="/winspace/m6/bike_frostwhite.webp"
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
                            WARUM ZAHLEN,<br />
                            <span className="text-accent-brand">WAS ES NICHT WERT IST?</span>
                        </h2>

                        <div className="mt-8 space-y-5 text-base text-muted-foreground leading-relaxed">
                            <p>
                                Wir sind Gero, Tymek und Malte — Drei Rennradfahrer aus Deutschland,
                                die irgendwann die Nase voll hatten. Volle Nase von Rädern, die
                                4.000€ kosten, aber nur 800€ wert sind.
                            </p>
                            <p>
                                Also sind wir direkt zur Quelle gegangen. Asiatische Hersteller
                                bauen seit Jahren Rahmen und Komponenten in Profi-Qualität —
                                die meisten europäischen Marken kaufen dort ein und verkaufen
                                mit dreifachem Aufschlag weiter. Wir nicht.
                            </p>
                            <p>
                                Unser erster Partner ist <span className="text-foreground font-medium">Winspace</span> —
                                ein chinesischer Hersteller, der Carbon-Rahmen und Laufräder in
                                Profi-Qualität fertigt. Bekannt in der Szene, kaum bekannt im
                                deutschen Handel. Das ändern wir.
                            </p>
                        </div>

                        <div className="mt-12 grid grid-cols-3 gap-8 pt-10 border-t border-border">
                            {[
                                { value: "2", label: "Gründer" },
                                { value: "−60%", label: "Günstiger" },
                                { value: "100%", label: "Qualität" },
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
