import Link from 'next/link';

export default function RegisterPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--background)] px-4 py-12">
            <div className="w-full max-w-md space-y-8 rounded-xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-lg">
                <div className="text-center">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--primary)] text-white text-xl font-bold mb-4">
                        G
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight">Kostenlos starten</h2>
                    <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                        Erstelle deinen Account und beginne deine Vorbereitung.
                    </p>
                </div>

                <form className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                                Vorname
                            </label>
                            <input
                                id="firstName"
                                name="firstName"
                                type="text"
                                required
                                className="w-full rounded-md border border-[var(--input)] bg-[var(--background)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                            />
                        </div>
                        <div>
                            <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                                Nachname
                            </label>
                            <input
                                id="lastName"
                                name="lastName"
                                type="text"
                                required
                                className="w-full rounded-md border border-[var(--input)] bg-[var(--background)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                            />
                        </div>
                    </div>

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
                        />
                    </div>

                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium mb-2">
                            Handynummer (für WhatsApp Aktivierung)
                        </label>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            required
                            className="w-full rounded-md border border-[var(--input)] bg-[var(--background)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                        />
                    </div>

                    <div>
                        <label htmlFor="level" className="block text-sm font-medium mb-2">
                            Prüfungslevel
                        </label>
                        <select
                            id="level"
                            name="level"
                            className="w-full rounded-md border border-[var(--input)] bg-[var(--background)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                        >
                            <option value="B1">Telc B1</option>
                            <option value="B2">Telc B2</option>
                            <option value="B1B2">Telc B1/B2 Pflege</option>
                            <option value="C1">Telc C1 Hochschule</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[var(--primary-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:ring-offset-2"
                    >
                        Account erstellen
                    </button>
                </form>

                <p className="text-center text-sm text-[var(--muted-foreground)]">
                    Bereits registriert?{' '}
                    <Link href="/login" className="font-semibold text-[var(--primary)] hover:underline">
                        Einloggen
                    </Link>
                </p>
            </div>
        </div>
    );
}
