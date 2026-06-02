import { Settings2, Cog, MessagesSquare, Award } from "lucide-react";

const features = [
    {
        icon: Settings2,
        title: "Kuratierte Auswahl",
        text: "Wir wählen nur Räder und Komponenten aus, die wir selbst gefahren und für gut befunden haben.",
    },
    {
        icon: Cog,
        title: "Import",
        text: "Enge zusammenarbeit mit den Händlern, gute Preise und die Garantie bekommt ihr direkt über uns gestellt :)",
    },
    {
        icon: MessagesSquare,
        title: "Persönliche Beratung",
        text: "Ihr schreibt uns — zwei echte Rennradfahrer antworten. Ehrlich, ohne Verkaufsdruck.",
    },
    {
        icon: Award,
        title: "Geprüfte Qualität",
        text: "Profi-Rahmen aus denselben Fabriken wie die großen Marken — nur ohne den dreifachen Aufpreis.",
    },
];

export const Features = () => {
    return (
        <section id="features" className="bg-card py-24 md:py-36">
            <div className="mx-auto max-w-[1400px] px-6 md:px-12">

                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
                    <div>
                        <p className="eyebrow text-muted-foreground mb-5">— Was wir bieten</p>
                        <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-foreground">
                            WIE WIR ES <span className="text-accent-brand">MACHEN.</span>
                        </h2>
                    </div>
                    <p className="text-sm text-muted-foreground md:max-w-xs">
                        Unser Ansatz ist simpel: weniger Zwischenhändler, mehr Fahrrad.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-x md:divide-y-0 divide-border border border-border">
                    {features.map((f, i) => (
                        <div
                            key={f.title}
                            className={`group p-10 md:p-12 hover:bg-background transition-colors duration-200 ${
                                i >= 2 ? "border-t border-border" : ""
                            }`}
                        >
                            <div className="flex items-start justify-between mb-10">
                                <f.icon
                                    className="h-6 w-6 text-muted-foreground group-hover:text-accent-brand transition-colors duration-200"
                                    strokeWidth={1.25}
                                />
                                <span className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
                                    0{i + 1}
                                </span>
                            </div>
                            <h3 className="font-serif text-3xl mb-3 text-foreground leading-none">
                                {f.title.toUpperCase()}
                            </h3>
                            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">{f.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
