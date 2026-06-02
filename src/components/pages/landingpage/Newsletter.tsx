"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
    email: z.string().trim().email("Bitte gib eine gültige E-Mail-Adresse ein.").max(255),
});
type FormValues = z.infer<typeof schema>;

export const Newsletter = () => {
    const [submitted, setSubmitted] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<FormValues>({ resolver: zodResolver(schema) });

    const onSubmit = async (_values: FormValues) => {
        await new Promise((r) => setTimeout(r, 600));
        setSubmitted(true);
        reset();
    };

    return (
        <section id="newsletter" className="bg-foreground text-background py-24 md:py-36">
            <div className="mx-auto max-w-[1400px] px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

                    {/* left */}
                    <div>
                        <p className="eyebrow text-background/50 mb-6">— Pre-Launch</p>
                        <h2 className="font-serif text-[clamp(2rem,5vw,4rem)] leading-none">
                            WERDE EINER<br />
                            <span className="text-accent-brand">DER ERSTEN.</span>
                        </h2>
                        <p className="mt-6 text-base text-background/55 leading-relaxed max-w-sm">
                            Wir starten 2026. Trag dich ein und bekomm als Erster Zugang
                            zu unserem Sortiment — inklusive Einführungspreisen für
                            die ersten 100 Kunden.
                        </p>
                    </div>

                    {/* right — form */}
                    <div>
                        {submitted ? (
                            <div className="flex items-center gap-3 text-background">
                                <span className="h-2 w-2 rounded-full bg-accent-brand shrink-0" />
                                <span className="text-base">Vielen Dank — du bist auf der Liste.</span>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="flex flex-col sm:flex-row gap-0">
                                    <input
                                        type="email"
                                        placeholder="deine@email.com"
                                        {...register("email")}
                                        className="flex-1 bg-transparent border border-background/20 focus:border-background/60 px-5 py-4 text-sm text-background placeholder:text-background/35 focus:outline-none transition-colors"
                                    />
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="bg-accent-brand hover:bg-primary text-white px-8 py-4 text-sm font-medium tracking-wide transition-colors disabled:opacity-50 whitespace-nowrap"
                                    >
                                        {isSubmitting ? "Sende…" : "Vormerken"}
                                    </button>
                                </div>
                                {errors.email && (
                                    <p className="mt-2 text-xs text-accent-brand">{errors.email.message}</p>
                                )}
                                <p className="mt-4 text-[11px] tracking-wider uppercase text-background/30">
                                    Kein Spam. Jederzeit abbestellbar.
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};
