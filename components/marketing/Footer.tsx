
import Link from 'next/link';
import { Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
    return (
        <footer className="border-t border-[var(--border)] bg-[var(--card)] py-12">
            <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="h-6 w-6 rounded bg-[var(--primary)] flex items-center justify-center font-bold text-white text-xs">
                            G
                        </div>
                        <span className="text-lg font-bold tracking-tight">GERMANIFY</span>
                    </div>
                    <p className="text-sm text-[var(--muted-foreground)]">
                        Deine Plattform für erfolgreiche Deutschprüfungen.
                        Telc B1 & B2 Vorbereitung einfach gemacht.
                    </p>
                </div>

                {/* Links */}
                <div>
                    <h4 className="font-semibold mb-4">Plattform</h4>
                    <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                        <li><Link href="#" className="hover:text-[var(--foreground)]">Preise</Link></li>
                        <li><Link href="#" className="hover:text-[var(--foreground)]">Blog</Link></li>
                        <li><Link href="#" className="hover:text-[var(--foreground)]">Für Lehrer</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4">Rechtliches</h4>
                    <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                        <li><Link href="#" className="hover:text-[var(--foreground)]">Impressum</Link></li>
                        <li><Link href="#" className="hover:text-[var(--foreground)]">Datenschutz</Link></li>
                        <li><Link href="#" className="hover:text-[var(--foreground)]">AGB</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4">Kontakt</h4>
                    <div className="flex gap-4">
                        <Link href="#" className="text-[var(--muted-foreground)] hover:text-[var(--primary)]">
                            <Twitter className="h-5 w-5" />
                        </Link>
                        <Link href="#" className="text-[var(--muted-foreground)] hover:text-[var(--primary)]">
                            <Instagram className="h-5 w-5" />
                        </Link>
                        <Link href="#" className="text-[var(--muted-foreground)] hover:text-[var(--primary)]">
                            <Linkedin className="h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </div>
            <div className="container mt-12 pt-8 border-t border-[var(--border)] text-center text-sm text-[var(--muted-foreground)]">
                &copy; {new Date().getFullYear()} Germanify Institut. Alle Rechte vorbehalten.
            </div>
        </footer>
    );
}
