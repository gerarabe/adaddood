
import { CheckSquare, Clock, AlertCircle } from 'lucide-react';

export default function TeacherDashboard() {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Hallo, Herr Müller!</h1>
            <p className="text-[var(--muted-foreground)]">Sie haben heute 5 neue Schreibaufgaben zur Korrektur.</p>

            {/* Action Items */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-orange-500/10 text-orange-500">
                        <Clock className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-[var(--muted-foreground)]">Offene Korrekturen</p>
                        <p className="text-2xl font-bold">5</p>
                    </div>
                </div>
                <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-green-500/10 text-green-500">
                        <CheckSquare className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-[var(--muted-foreground)]">Erledigt (Woche)</p>
                        <p className="text-2xl font-bold">24</p>
                    </div>
                </div>
            </section>

            {/* Task List */}
            <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden">
                <div className="p-6 border-b border-[var(--border)]">
                    <h2 className="text-lg font-semibold">Anstehende Korrekturen</h2>
                </div>
                <div className="divide-y divide-[var(--border)]">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="p-4 flex items-center justify-between hover:bg-[var(--muted)]/50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center font-bold">
                                    B2
                                </div>
                                <div>
                                    <h4 className="font-medium">Beschwerde über eine Reise</h4>
                                    <p className="text-sm text-[var(--muted-foreground)]">Student: Maria K.</p>
                                </div>
                            </div>
                            <button className="px-4 py-2 rounded-md border border-[var(--border)] text-sm font-medium hover:bg-white hover:text-black transition-colors">
                                Korrigieren
                            </button>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
