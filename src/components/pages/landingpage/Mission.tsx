const pillars = [
    { n: "01", title: "Individualisierung", text: "Jedes Rad ist ein Einzelstück — vom Rahmen bis zur Reifenwahl." },
    { n: "02", title: "Qualität", text: "Wir verbauen ausschließlich Komponenten, denen wir selbst vertrauen." },
    { n: "03", title: "Nachhaltigkeit", text: "Langlebige Materialien, lokale Fertigung, transparente Lieferkette." },
    { n: "04", title: "Expertenberatung", text: "Persönliche Beratung von Fahrern, die wissen, worauf es ankommt." },
    { n: "05", title: "Leidenschaft", text: "Wir bauen, was wir selbst fahren wollen. Nichts weniger." },
];

export const Mission = () => {
    return (
        <section id="mission" className="bg-background py-24 md:py-36">
            <div className="mx-auto max-w-[1400px] px-6 md:px-12">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20 items-end">
                    <div>
                        <p className="eyebrow text-muted-foreground mb-6">— Unsere Mission</p>
                        <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-foreground">
                            FÜNF PRINZIPIEN.<br />
                            <span className="text-accent-brand">EIN STANDARD.</span>
                        </h2>
                    </div>
                    <p className="text-base text-muted-foreground leading-relaxed md:max-w-sm md:ml-auto">
                        Wir verstehen das Rennrad als die intimste aller Maschinen —
                        eine Erweiterung des Körpers. Unsere Arbeit folgt klaren Werten, nicht Trends.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-border border border-border">
                    {pillars.map((p) => (
                        <div key={p.n} className="p-8 lg:p-6 group hover:bg-card transition-colors duration-200">
                            <div className="font-serif text-accent-brand text-2xl mb-6">{p.n}</div>
                            <h3 className="font-serif text-2xl mb-3 text-foreground leading-none">{p.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">{p.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
