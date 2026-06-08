import { Settings2, Cog, MessagesSquare, Award } from "lucide-react";

const features = [
    {
        icon: Settings2,
        title: "Kuratierte Auswahl",
        text: "Wir wählen nur Räder und Komponenten aus, die wir selbst gefahren und für gut befunden haben.",
        tag: "Qualitätssicherung",
    },
    {
        icon: Cog,
        title: "Direktimport",
        text: "Enge Zusammenarbeit mit den Herstellern — gute Preise und Garantie direkt über uns.",
        tag: "Keine Zwischenhändler",
    },
    {
        icon: MessagesSquare,
        title: "Persönliche Beratung",
        text: "Ihr schreibt uns — drei echte Rennradfahrer antworten. Ehrlich, ohne Verkaufsdruck.",
        tag: "Direkt mit uns",
    },
    {
        icon: Award,
        title: "Geprüfte Qualität",
        text: "Profi-Rahmen aus denselben Fabriken wie die großen Marken — nur ohne den dreifachen Aufpreis.",
        tag: "Profi-Niveau",
    },
];

export const Features = () => {
    return (
        <section id="features" className="bg-white py-24 md:py-40">
            <div className="mx-auto max-w-[1400px] px-6 md:px-12">

                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
                    <div>
                        <p className="eyebrow text-muted-foreground mb-5 animate-fade-up">— Was wir bieten</p>
                        <h2 className="font-serif text-[clamp(2.8rem,5vw,5rem)] leading-none text-foreground animate-fade-up delay-100">
                            WIE WIR ES <span className="text-accent-brand">MACHEN.</span>
                        </h2>
                    </div>
                    <p className="text-sm text-muted-foreground md:max-w-xs animate-fade-up delay-200">
                        Unser Ansatz ist simpel: weniger Zwischenhändler, mehr Fahrrad.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
                    {features.map((f, i) => (
                        <div
                            key={f.title}
                            className="group bg-white p-10 md:p-12 hover:bg-stone-50 transition-colors duration-300 animate-fade-up"
                            style={{ animationDelay: `${0.1 * i + 0.2}s` }}
                        >
                            <div className="flex items-start justify-between mb-10">
                                <div className="p-3 border border-border group-hover:border-accent-brand group-hover:bg-accent-brand/5 transition-all duration-300">
                                    <f.icon
                                        className="h-5 w-5 text-muted-foreground group-hover:text-accent-brand transition-colors duration-300"
                                        strokeWidth={1.25}
                                    />
                                </div>
                                <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground border border-border px-2 py-1">
                                    {f.tag}
                                </span>
                            </div>
                            <h3 className="font-serif text-3xl md:text-4xl mb-4 text-foreground leading-none group-hover:text-accent-brand transition-colors duration-300">
                                {f.title.toUpperCase()}
                            </h3>
                            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">{f.text}</p>
                            <div className="mt-8 flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-accent-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="h-px w-6 bg-accent-brand" />
                                In Entwicklung
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
