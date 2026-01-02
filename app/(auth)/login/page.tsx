import Link from 'next/link';

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--background)] px-4">
            <div className="w-full max-w-md space-y-8 rounded-xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-lg">
                <div className="text-center">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--primary)] text-white text-xl font-bold mb-4">
                        G
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight">Willkommen zurück</h2>
                    <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                        Logge dich ein, um weiter zu lernen.
                    </p>
                </div>

                <form className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            className="w-full rounded-md border border-[var(--input)] bg-[var(--background)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                            placeholder="name@example.com"
                        />
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label htmlFor="password" className="block text-sm font-medium">
                                Passwort
                            </label>
                            <Link href="#" className="text-sm font-medium text-[var(--primary)] hover:underline">
                                Passwort vergessen?
                            </Link>
                        </div>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            className="w-full rounded-md border border-[var(--input)] bg-[var(--background)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[var(--primary-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:ring-offset-2"
                    >
                        Einloggen
                    </button>
                </form>

                <p className="text-center text-sm text-[var(--muted-foreground)]">
                    Noch keinen Account?{' '}
                    <Link href="/register" className="font-semibold text-[var(--primary)] hover:underline">
                        Kostenlos registrieren
                    </Link>
                </p>
            </div>
        </div>
    );
}
