export const Footer = () => {
    return (
        <footer className="bg-background border-t border-border">
            <div className="mx-auto max-w-[1400px] px-6 md:px-12">

                {/* main footer row */}
                <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    <div>
                        <div className="font-serif text-2xl text-foreground mb-3">EastBike</div>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                            Premium-Rennräder aus Asien, direkt nach Deutschland —
                            ohne Markenzuschlag, ohne Kompromisse bei der Qualität.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <span className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground mb-1">Navigation</span>
                        {["Wer wir sind", "Mission", "Features", "Newsletter"].map((label) => (
                            <a
                                key={label}
                                href={`#${label.toLowerCase().replace(/ /g, "")}`}
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {label}
                            </a>
                        ))}
                    </div>
                    <div className="flex flex-col gap-2">
                        <span className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground mb-1">Links</span>
                        <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Instagram</a>
                        <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Impressum</a>
                        <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Datenschutz</a>
                    </div>
                </div>

                {/* bottom bar */}
                <div className="border-t border-border py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] tracking-[0.15em] uppercase text-muted-foreground">
                    <span>© {new Date().getFullYear()} EastBike — Pre-Launch</span>
                    <span>Handcrafted in Europe</span>
                </div>
            </div>
        </footer>
    );
};
