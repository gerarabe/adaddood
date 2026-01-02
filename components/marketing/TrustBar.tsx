export const partnerLogos = [
    { name: 'Goethe-Institut', src: '/placeholder-goethe.png' }, // Placeholder for now, text fallback in component
    { name: 'VHS', src: '/placeholder-vhs.png' },
    { name: 'Duolingo', src: '/placeholder-duolingo.png' },
    { name: 'TELC', src: '/placeholder-telc.png' },
];

export function TrustBar() {
    return (
        <section className="py-10 border-y border-[var(--border)] bg-[var(--card)]/50">
            <div className="container text-center">
                <p className="text-sm font-medium text-[var(--muted-foreground)] mb-6 uppercase tracking-wider">
                    Trusted by students preparing for
                </p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 grayscale opacity-70 hover:opacity-100 transition-opacity">
                    {/* Using text representations since we don't have SVGs yet, designing to look like logos */}
                    <span className="text-xl font-bold font-serif">GOETHE-INSTITUT</span>
                    <span className="text-xl font-bold">vhs</span>
                    <span className="text-xl font-bold text-green-500">duolingo</span>
                    <span className="text-xl font-bold tracking-widest">telc</span>
                </div>
            </div>
        </section>
    );
}
