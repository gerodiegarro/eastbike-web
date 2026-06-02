const pillars = [
    { n: "01", title: "Faire Preise", text: "Keine Zwischenhändler, kein Markenzuschlag — direkt vom Hersteller zu dir." },
    { n: "02", title: "Echte Qualität", text: "Wir testen jedes Rad selbst. Wenn wir es nicht fahren würden, verkaufen wir es nicht." },
    { n: "03", title: "Direktimport", text: "Wir sourcen direkt aus Asien — dort, wo die meisten Profi-Rahmen ohnehin gebaut werden." },
    { n: "04", title: "Beratung", text: "Ihr schreibt uns einfach. Wir sind Fahrer, keine Verkäufer." },
    { n: "05", title: "Leidenschaft", text: "EastBike ist entstanden, weil wir selbst günstigere Räder gesucht und nicht gefunden haben." },
];

export const Mission = () => {
    return (
        <section id="mission" className="bg-background py-24 md:py-36">
            <div className="mx-auto max-w-[1400px] px-6 md:px-12">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20 items-end">
                    <div>
                        <p className="eyebrow text-muted-foreground mb-6">— Unsere Mission</p>
                        <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-foreground">
                            GUTE RÄDER.<br />
                            <span className="text-accent-brand">FÜR JEDEN.</span>
                        </h2>
                    </div>
                    <p className="text-base text-muted-foreground leading-relaxed md:max-w-sm md:ml-auto">
                        Rennräder sind zu teuer — das ist keine Meinung, das ist Fakt.
                        Wir wollen das ändern, indem wir den direkten Weg gehen.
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
