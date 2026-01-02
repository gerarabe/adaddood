
import Link from 'next/link';
import { Check } from 'lucide-react';

export function PricingTable() {
    return (
        <section className="py-20 border-t border-[var(--border)]">
            <div className="container">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Investiere in deine Zukunft</h2>
                    <p className="text-[var(--muted-foreground)] text-lg">
                        Wähle den passenden Plan für deine Vorbereitung.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Free Plan */}
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8 flex flex-col">
                        <h3 className="text-xl font-semibold mb-2">Basic</h3>
                        <div className="text-4xl font-bold mb-4">0€</div>
                        <p className="text-[var(--muted-foreground)] mb-6">Für den ersten Eindruck.</p>

                        <ul className="space-y-3 mb-8 flex-1">
                            <li className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-green-500" />
                                <span>Zugang zu Demo-Tests</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-green-500" />
                                <span>1 Schreibkorrektur inklusive</span>
                            </li>
                        </ul>

                        <Link href="/register" className="w-full py-3 rounded-md border border-[var(--border)] hover:bg-[var(--muted)] text-center transition-colors font-medium">
                            Kostenlos starten
                        </Link>
                    </div>

                    {/* Premium Plan */}
                    <div className="rounded-2xl border border-[var(--primary)] bg-[var(--card)] p-8 flex flex-col relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-[var(--primary)] text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                            BELIEBT
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-[var(--primary)]">Premium</h3>
                        <div className="text-4xl font-bold mb-4">49€ <span className="text-lg font-normal text-[var(--muted-foreground)]">/ Monat</span></div>
                        <p className="text-[var(--muted-foreground)] mb-6">Alles was du brauchst.</p>

                        <ul className="space-y-3 mb-8 flex-1">
                            <li className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-[var(--primary)]" />
                                <span>Unbegrenzte Übungen (B1/B2)</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-[var(--primary)]" />
                                <span>KI-Schreibkorrekturen & Bewertung</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-[var(--primary)]" />
                                <span>Sprechtraining Simulator</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-[var(--primary)]" />
                                <span>Persönlicher Lernplan</span>
                            </li>
                        </ul>

                        <Link href="/register" className="w-full py-3 rounded-md bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-center transition-colors font-medium">
                            Jetzt upgraden
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
