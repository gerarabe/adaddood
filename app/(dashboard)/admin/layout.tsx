
import Link from 'next/link';
import { LayoutDashboard, Users, FileText, Settings, LogOut, GraduationCap } from 'lucide-react';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const navItems = [
        { label: 'Übersicht', href: '/admin', icon: LayoutDashboard },
        { label: 'Schüler', href: '/admin/students', icon: Users },
        { label: 'Lehrer', href: '/admin/teachers', icon: GraduationCap },
        { label: 'Inhalte & Quizze', href: '/admin/content', icon: FileText },
        { label: 'Einstellungen', href: '/admin/settings', icon: Settings },
    ];

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-[var(--background)]">
            {/* Sidebar */}
            <aside className="w-full md:w-64 border-r border-[var(--border)] bg-[var(--card)] flex-shrink-0">
                <div className="p-6 flex items-center gap-2 border-b border-[var(--border)]">
                    <div className="h-8 w-8 rounded bg-[var(--primary)] flex items-center justify-center font-bold text-white text-sm">
                        G
                    </div>
                    <span className="font-bold tracking-tight">ADMIN PANEL</span>
                </div>

                <nav className="p-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-[var(--muted)] hover:text-[var(--foreground)] text-[var(--muted-foreground)] transition-colors"
                        >
                            <item.icon className="h-5 w-5" />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="mt-auto p-4 border-t border-[var(--border)]">
                    <Link
                        href="/"
                        className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-red-500/10 text-red-500 transition-colors"
                    >
                        <LogOut className="h-5 w-5" />
                        <span className="font-medium">Abmelden</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <header className="h-16 border-b border-[var(--border)] flex items-center justify-between px-8 bg-[var(--background)]/80 backdrop-blur-md sticky top-0 z-10">
                    <h1 className="text-lg font-semibold">Admin Dashboard</h1>
                    <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-medium text-white">
                        AD
                    </div>
                </header>
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
