
import { Users, FileText, TrendingUp, GraduationCap } from 'lucide-react';

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Dashboard Übersicht</h1>

            {/* Stats Cards */}
            <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatsCard title="Aktive Schüler" value="1,234" delta="+12%" icon={Users} />
                <StatsCard title="Quizze absolviert" value="45.2k" delta="+8%" icon={FileText} />
                <StatsCard title="Lehrer Aktiv" value="12" icon={GraduationCap} />
                <StatsCard title="Umsatz (Mtl.)" value="€12,450" delta="+24%" icon={TrendingUp} />
            </section>

            {/* Recent Registrations Table Placeholder */}
            <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden">
                <div className="p-6 border-b border-[var(--border)]">
                    <h2 className="text-lg font-semibold">Neueste Anmeldungen</h2>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center justify-between py-2 border-b border-[var(--border)] last:border-0">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-[var(--muted)]" />
                                    <div>
                                        <div className="font-medium">Student {i}</div>
                                        <div className="text-sm text-[var(--muted-foreground)]">student{i}@example.com</div>
                                    </div>
                                </div>
                                <div className="text-sm text-[var(--muted-foreground)]">Vor 2 Stunden</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

function StatsCard({ title, value, delta, icon: Icon }: any) {
    return (
        <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)]">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-sm text-[var(--muted-foreground)]">{title}</p>
                    <h3 className="text-2xl font-bold">{value}</h3>
                </div>
                <div className="p-2 rounded-lg bg-[var(--muted)]">
                    <Icon className="h-5 w-5" />
                </div>
            </div>
            {delta && (
                <div className="text-xs font-medium text-green-500 bg-green-500/10 inline-block px-2 py-1 rounded">
                    {delta} zum Vormonat
                </div>
            )}
        </div>
    )
}
