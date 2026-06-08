export const Story = () => {
    return (
        <section id="story" className="bg-white py-24 md:py-40 overflow-hidden">
            <div className="mx-auto max-w-[1400px] px-6 md:px-12">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

                    <div className="relative">
                        <div className="relative">
                            <img
                                src="/winspace/m6/bike_frostwhite.webp"
                                alt="Winspace M6 Carbon Rennrad"
                                className="w-full object-cover"
                                loading="lazy"
                            />
                            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-linear-to-t from-white to-transparent" />
                            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                                <div>
                                    <div className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">Partner</div>
                                    <div className="font-serif text-2xl text-foreground leading-none mt-1">WINSPACE</div>
                                </div>
                                <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">M6 Roadbike</div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <p className="eyebrow text-muted-foreground mb-6 animate-fade-up">— Wer wir sind</p>
                        <h2 className="font-serif text-[clamp(2.8rem,5vw,5rem)] leading-none text-foreground mb-8 animate-fade-up delay-100">
                            WARUM ZAHLEN,<br />
                            <span className="text-accent-brand">WAS ES NICHT<br />WERT IST?</span>
                        </h2>

                        <div className="space-y-4 text-base text-muted-foreground leading-relaxed animate-fade-up delay-200">
                            <p>
                                Wir sind Gero, Tymek und Malte — drei Rennradfahrer aus Deutschland,
                                die irgendwann die Nase voll hatten. Volle Nase von Rädern, die
                                4.000€ kosten, aber nur 800€ wert sind.
                            </p>
                            <p>
                                Also sind wir direkt zur Quelle gegangen. Asiatische Hersteller
                                bauen seit Jahren Rahmen in Profi-Qualität — die meisten
                                europäischen Marken kaufen dort ein und verkaufen mit dreifachem
                                Aufschlag weiter. Wir nicht.
                            </p>
                            <p>
                                Unser erster Partner ist{" "}
                                <span className="text-foreground font-semibold">Winspace</span>{" "}
                                — Carbon-Rahmen und Laufräder in Profi-Qualität, kaum bekannt
                                im deutschen Handel. Das ändern wir.
                            </p>
                        </div>

                        <div className="mt-12 grid grid-cols-3 gap-0 border border-border animate-fade-up delay-300">
                            {[
                                { value: "3", label: "Gründer" },
                                { value: "−60%", label: "Günstiger" },
                                { value: "100%", label: "Qualität" },
                            ].map(({ value, label }, i) => (
                                <div key={label} className={`p-6 ${i < 2 ? "border-r border-border" : ""}`}>
                                    <div className="font-serif text-4xl md:text-5xl text-foreground leading-none">{value}</div>
                                    <div className="mt-2 text-[10px] text-muted-foreground tracking-[0.18em] uppercase">{label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
