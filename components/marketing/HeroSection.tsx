import Link from 'next/link';
import { Play } from 'lucide-react';

export function HeroSection() {
    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
            <div className="container flex flex-col items-center text-center">
                {/* Badge */}
                <div className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--muted)]/50 px-3 py-1 text-sm text-[var(--muted-foreground)] mb-6">
                    <span className="flex h-2 w-2 rounded-full bg-[var(--primary)] mr-2"></span>
                    Vorbereitung für Telc B1 & B2 prüfungen
                </div>

                {/* Headline */}
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 max-w-4xl">
                    Bestehe deine Deutschprüfung <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[var(--primary)]">
                        Telc B1 & B2 – einfach und sicher
                    </span>
                </h1>

                {/* Description */}
                <p className="text-lg md:text-xl text-[var(--muted-foreground)] mb-10 max-w-2xl">
                    Die komplette Plattform für deine Prüfungsvorbereitung. Mit echten
                    Übungen, KI-Bewertung für Schreiben & Sprechen und deinem persönlichen
                    Lernplan.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <Link
                        href="/register"
                        className="h-12 px-8 flex items-center justify-center bg-white text-black font-semibold rounded-md hover:bg-gray-100 transition-colors"
                    >
                        Jetzt kostenlos lernen →
                    </Link>
                    <Link
                        href="#modules"
                        className="h-12 px-8 flex items-center justify-center border border-[var(--border)] bg-transparent hover:bg-[var(--muted)] rounded-md transition-colors gap-2"
                    >
                        <Play className="w-4 h-4 fill-current" />
                        Demo ansehen
                    </Link>
                </div>
            </div>
        </section>
    );
}
