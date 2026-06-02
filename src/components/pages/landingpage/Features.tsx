import { Settings2, Cog, MessagesSquare, Award } from "lucide-react";

const features = [
    {
        icon: Settings2,
        title: "Bike-Konfigurator",
        text: "Stelle dein Rad aus über 24 Komponenten zusammen — live, visuell, in Echtzeit.",
    },
    {
        icon: Cog,
        title: "Premium-Komponenten",
        text: "Shimano Dura-Ace, SRAM Red, Carbon-Laufräder. Nur das, was wir selbst fahren.",
    },
    {
        icon: MessagesSquare,
        title: "Expertenberatung",
        text: "Direkter Kontakt zu erfahrenen Fahrern und Mechanikern — vor und nach dem Kauf.",
    },
    {
        icon: Award,
        title: "Exklusive Rennräder",
        text: "Limitierte Editionen und handgefertigte Rahmen, die du nirgends sonst findest.",
    },
];

export const Features = () => {
    return (
        <section id="features" className="bg-card py-24 md:py-36">
            <div className="mx-auto max-w-[1400px] px-6 md:px-12">

                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
                    <div>
                        <p className="eyebrow text-muted-foreground mb-5">— Kommende Features</p>
                        <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-foreground">
                            WAS DICH <span className="text-accent-brand">ERWARTET.</span>
                        </h2>
                    </div>
                    <p className="text-sm text-muted-foreground md:max-w-xs">
                        Alles in Entwicklung — in 2026 verfügbar.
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
