'use client';

import { useState } from 'react';
import { Plus, Search, MoreVertical, Mail, GraduationCap } from 'lucide-react';

interface Teacher {
    id: number;
    name: string;
    email: string;
    subject: string;
    status: 'Active' | 'On Leave';
}

export default function TeachersPage() {
    const [teachers, setTeachers] = useState<Teacher[]>([
        { id: 1, name: 'Sarah Müller', email: 'sarah@example.com', subject: 'Grammatik B2', status: 'Active' },
        { id: 2, name: 'Klaus Weber', email: 'klaus@example.com', subject: 'Konversation C1', status: 'Active' },
        { id: 3, name: 'Anna Wagner', email: 'anna@example.com', subject: 'Schreiben A2', status: 'On Leave' },
    ]);

    const [isAddOpen, setIsAddOpen] = useState(false);
    const [newTeacher, setNewTeacher] = useState({ name: '', email: '', subject: '' });

    const handleAddTeacher = (e: React.FormEvent) => {
        e.preventDefault();
        const id = teachers.length + 1;
        setTeachers([...teachers, {
            id,
            name: newTeacher.name,
            email: newTeacher.email,
            subject: newTeacher.subject,
            status: 'Active'
        }]);
        setNewTeacher({ name: '', email: '', subject: '' });
        setIsAddOpen(false);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Lehrer Verwaltung</h1>
                    <p className="text-[var(--muted-foreground)]">Übersicht der Lehrkräfte.</p>
                </div>
                <button
                    onClick={() => setIsAddOpen(true)}
                    className="bg-[var(--primary)] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[var(--primary-hover)] transition-colors"
                >
                    <Plus className="h-5 w-5" />
                    Lehrer hinzufügen
                </button>
            </div>

            {/* Filters & Search */}
            <div className="flex items-center gap-4 bg-[var(--card)] p-4 rounded-xl border border-[var(--border)]">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-foreground)]" />
                    <input
                        type="text"
                        placeholder="Suchen nach Namen oder Fach..."
                        className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                    />
                </div>
            </div>

            {/* Teachers List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teachers.map((teacher) => (
                    <div key={teacher.id} className="group bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 hover:border-[var(--primary)] transition-colors relative">
                        <button className="absolute top-4 right-4 text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
                            <MoreVertical className="h-5 w-5" />
                        </button>

                        <div className="flex items-center gap-4 mb-4">
                            <div className="h-12 w-12 rounded-full bg-[var(--primary)]/20 flex items-center justify-center text-[var(--primary)]">
                                <GraduationCap className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">{teacher.name}</h3>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${teacher.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                                    {teacher.status}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-2 text-sm text-[var(--muted-foreground)]">
                            <div className="flex items-center gap-2">
                                <span className="font-medium text-[var(--foreground)]">{teacher.subject}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4" />
                                {teacher.email}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Modal */}
            {isAddOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 w-full max-w-md shadow-2xl">
                        <h2 className="text-xl font-bold mb-4">Neuen Lehrer hinzufügen</h2>
                        <form onSubmit={handleAddTeacher} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Name</label>
                                <input
                                    type="text"
                                    required
                                    value={newTeacher.name}
                                    onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })}
                                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Fachgebiet</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="z.B. Grammatik B2"
                                    value={newTeacher.subject}
                                    onChange={(e) => setNewTeacher({ ...newTeacher, subject: e.target.value })}
                                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={newTeacher.email}
                                    onChange={(e) => setNewTeacher({ ...newTeacher, email: e.target.value })}
                                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                                />
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setIsAddOpen(false)}
                                    className="px-4 py-2 rounded-md hover:bg-[var(--muted)] transition-colors"
                                >
                                    Abbrechen
                                </button>
                                <button
                                    type="submit"
                                    className="bg-[var(--primary)] text-white px-4 py-2 rounded-md hover:bg-[var(--primary-hover)] transition-colors"
                                >
                                    Hinzufügen
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
