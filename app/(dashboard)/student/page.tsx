
import { BookOpen, Headphones, PenTool, Activity, Trophy } from 'lucide-react';

export default function StudentDashboard() {
    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <section className="space-y-2">
                <h1 className="text-3xl font-bold">Willkommen zurück, Jonas! 👋</h1>
                <p className="text-[var(--muted-foreground)]">Du bist auf dem besten Weg dein <span className="text-[var(--foreground)] font-semibold">Telc B2 Zertifikat</span> zu erhalten.</p>
            </section>

            {/* Stats Overview */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                        <Trophy className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-[var(--muted-foreground)]">Durchschnittsnote</p>
                        <p className="text-2xl font-bold">82%</p>
                    </div>
                </div>
                <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-green-500/10 text-green-500">
                        <Activity className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-[var(--muted-foreground)]">Prüfungen bestanden</p>
                        <p className="text-2xl font-bold">12 / 15</p>
                    </div>
                </div>
            </section>

            {/* Progress Cards */}
            <section>
                <h2 className="text-xl font-semibold mb-4">Deine Fortschritte</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <ProgressCard
                        title="Lesen & Sprachbausteine"
                        level="B2"
                        score={75}
                        icon={BookOpen}
                    />
                    <ProgressCard
                        title="Hören"
                        level="B2"
                        score={90}
                        icon={Headphones}
                    />
                    <ProgressCard
                        title="Schreiben"
                        level="B2"
                        score={60}
                        icon={PenTool}
                    />
                </div>
            </section>

            {/* Recent Activity */}
            <section>
                <h2 className="text-xl font-semibold mb-4">Letzte Aktivitäten</h2>
                <div className="rounded-xl border border-[var(--border)] overflow-hidden">
                    <div className="p-4 bg-[var(--muted)]/30 border-b border-[var(--border)] grid grid-cols-3 text-sm font-medium">
                        <span>Prüfung</span>
                        <span>Datum</span>
                        <span>Ergebnis</span>
                    </div>
                    <div className="divide-y divide-[var(--border)]">
                        <ActivityRow title="Telc B2 Modelltest 1 - Lesen" date="Heute, 14:30" score="85%" passed />
                        <ActivityRow title="Schreiben: Beschwerdebrief" date="Gestern" score="Ausstehend" />
                        <ActivityRow title="Hören Teil 1-3" date="01.05.2024" score="45%" passed={false} />
                    </div>
                </div>
            </section>
        </div>
    );
}

function ProgressCard({ title, level, score, icon: Icon }: any) {
    return (
        <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] space-y-4">
            <div className="flex items-start justify-between">
                <div className="p-2 rounded-lg bg-[var(--muted)]">
                    <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold px-2 py-1 rounded bg-[var(--muted)]">{level}</span>
            </div>
            <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-[var(--muted-foreground)]">Durchschnitt</p>
            </div>
            <div className="space-y-1">
                <div className="flex justify-between text-sm">
                    <span>Fortschritt</span>
                    <span className="font-bold">{score}%</span>
                </div>
                <div className="h-2 w-full bg-[var(--muted)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--primary)] rounded-full" style={{ width: `${score}%` }}></div>
                </div>
            </div>
            <button className="w-full py-2 bg-[var(--muted)] hover:bg-[var(--muted)]/80 rounded-md text-sm font-medium transition-colors">
                Weiter üben
            </button>
        </div>
    )
}

function ActivityRow({ title, date, score, passed }: any) {
    const isPassed = passed === true;
    const isFailed = passed === false;

    return (
        <div className="p-4 grid grid-cols-3 items-center text-sm bg-[var(--card)]">
            <div className="font-medium">{title}</div>
            <div className="text-[var(--muted-foreground)]">{date}</div>
            <div>
                {score === "Ausstehend" ? (
                    <span className="px-2 py-1 rounded-full text-xs bg-yellow-500/10 text-yellow-500">In Bearbeitung</span>
                ) : (
                    <span className={`px-2 py-1 rounded-full text-xs ${isPassed ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {score}
                    </span>
                )}
            </div>
        </div>
    )
}
