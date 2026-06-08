const pillars = [
    { n: "01", title: "Faire Preise", text: "Keine Zwischenhändler, kein Markenzuschlag — direkt vom Hersteller zu dir." },
    { n: "02", title: "Echte Qualität", text: "Wir testen jedes Rad selbst. Wenn wir es nicht fahren würden, verkaufen wir es nicht." },
    { n: "03", title: "Direktimport", text: "Wir sourcen direkt aus Asien — dort, wo die meisten Profi-Rahmen ohnehin gebaut werden." },
    { n: "04", title: "Beratung", text: "Ihr schreibt uns einfach. Wir sind Fahrer, keine Verkäufer." },
    { n: "05", title: "Leidenschaft", text: "EastBike ist entstanden, weil wir selbst günstigere Räder gesucht und nicht gefunden haben." },
];

export const Mission = () => {
    return (
        <section id="mission" className="bg-black text-white py-24 md:py-40 overflow-hidden relative">
            <div
                className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none opacity-20"
                style={{ background: "radial-gradient(circle, oklch(0.38 0.13 12) 0%, transparent 70%)" }}
            />

            <div className="mx-auto max-w-[1400px] px-6 md:px-12 relative z-10">

                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-24">
                    <div>
                        <p className="eyebrow text-white/40 mb-6 animate-fade-up">— Unsere Mission</p>
                        <h2 className="font-serif text-[clamp(3rem,6vw,6rem)] leading-none animate-fade-up delay-100">
                            GUTE RÄDER.<br />
                            <span className="text-accent-brand">FÜR JEDEN.</span>
                        </h2>
                    </div>
                    <p className="text-base text-white/50 leading-relaxed md:max-w-sm animate-fade-up delay-200">
                        Rennräder sind zu teuer — das ist keine Meinung, das ist Fakt.
                        Wir wollen das ändern, indem wir den direkten Weg gehen.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-white/10">
                    {pillars.map((p, i) => (
                        <div
                            key={p.n}
                            className={`p-8 lg:p-6 group hover:bg-white/5 transition-colors duration-300 cursor-default animate-fade-up ${
                                i < pillars.length - 1 ? "border-b lg:border-b-0 lg:border-r border-white/10" : ""
                            }`}
                            style={{ animationDelay: `${0.1 * i + 0.3}s` }}
                        >
                            <div className="font-serif text-accent-brand text-3xl mb-6 leading-none">{p.n}</div>
                            <h3 className="font-serif text-xl mb-3 text-white leading-none group-hover:text-accent-brand transition-colors duration-200">{p.title}</h3>
                            <p className="text-sm text-white/45 leading-relaxed">{p.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
