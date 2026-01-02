export function Testimonials() {
    const testimonials = [
        {
            text: "Ich habe meine B2 Prüfung dank Germanify sofort bestanden. Besonders die Schreibkorrekturen haben mir geholfen!",
            author: "Sarah M.",
            role: "Studentin",
        },
        {
            text: "Die Plattform ist super strukturiert und die Übungen sind sehr nah an der echten Prüfung.",
            author: "Ahmed K.",
            role: "Ingenieur",
        },
        {
            text: "Endlich eine Seite, die wirklich auf die Telc Prüfungen vorbereitet. Kann ich nur empfehlen.",
            author: "Maria L.",
            role: "Krankenschwester",
        },
    ];

    return (
        <section id="testimonials" className="py-20 border-t border-[var(--border)] relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-[var(--primary)]/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="container">
                <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">Das sagen unsere Schüler</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={i} className="p-8 rounded-xl bg-[var(--card)] border border-[var(--border)] relative">
                            <div className="text-4xl text-[var(--primary)] font-serif absolute top-4 left-4 opacity-30">"</div>
                            <p className="text-lg text-[var(--muted-foreground)] mb-6 relative z-10 italic">
                                {t.text}
                            </p>
                            <div>
                                <p className="font-semibold">{t.author}</p>
                                <p className="text-sm text-[var(--muted-foreground)]">{t.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
