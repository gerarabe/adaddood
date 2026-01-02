import Link from 'next/link';

interface NavItem {
    label: string;
    href: string;
}

const navItems: NavItem[] = [
    { label: 'Startseite', href: '/' },
    { label: 'Wer sind wir?', href: '#about' },
    { label: 'Unsere Dienstleistungen', href: '#features' },
    { label: 'Unsere Anzeigen', href: '#testimonials' },
    { label: 'Blog', href: '/blog' },
    { label: 'Kontakt', href: '/contact' },
];

export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md">
            <div className="container flex h-16 items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    {/* Use a placeholder icon or Lucide later if needed */}
                    <div className="h-8 w-8 rounded bg-[var(--primary)] flex items-center justify-center font-bold text-white">
                        G
                    </div>
                    <span className="text-xl font-bold tracking-tight">GERMANIFY</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/login"
                        className="text-sm font-medium hover:text-[var(--primary)] transition-colors"
                    >
                        Log in
                    </Link>
                    <Link
                        href="/register"
                        className="h-9 px-4 py-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-medium rounded-md transition-colors"
                    >
                        Jetzt kostenlos lernen →
                    </Link>
                </div>
            </div>
        </header>
    );
}
