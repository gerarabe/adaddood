'use client';

import { useState } from 'react';
import { Plus, Search, MoreVertical, Mail, User } from 'lucide-react';

interface Student {
    id: number;
    name: string;
    email: string;
    status: 'Active' | 'Inactive';
    joinedDate: string;
}

export default function StudentsPage() {
    const [students, setStudents] = useState<Student[]>([
        { id: 1, name: 'Max Mustermann', email: 'max@example.com', status: 'Active', joinedDate: '2023-01-15' },
        { id: 2, name: 'Julia Meyer', email: 'julia@example.com', status: 'Active', joinedDate: '2023-02-20' },
        { id: 3, name: 'Tom Schmidt', email: 'tom@example.com', status: 'Inactive', joinedDate: '2023-03-10' },
    ]);

    const [isAddOpen, setIsAddOpen] = useState(false);
    const [newStudent, setNewStudent] = useState({ name: '', email: '' });

    const handleAddStudent = (e: React.FormEvent) => {
        e.preventDefault();
        const id = students.length + 1;
        setStudents([...students, {
            id,
            name: newStudent.name,
            email: newStudent.email,
            status: 'Active',
            joinedDate: new Date().toISOString().split('T')[0]
        }]);
        setNewStudent({ name: '', email: '' });
        setIsAddOpen(false);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Schüler Verwaltung</h1>
                    <p className="text-[var(--muted-foreground)]">Verwalte alle registrierten Schüler.</p>
                </div>
                <button
                    onClick={() => setIsAddOpen(true)}
                    className="bg-[var(--primary)] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[var(--primary-hover)] transition-colors"
                >
                    <Plus className="h-5 w-5" />
                    Schüler hinzufügen
                </button>
            </div>

            {/* Filters & Search */}
            <div className="flex items-center gap-4 bg-[var(--card)] p-4 rounded-xl border border-[var(--border)]">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-foreground)]" />
                    <input
                        type="text"
                        placeholder="Suchen..."
                        className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                    />
                </div>
            </div>

            {/* Students List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {students.map((student) => (
                    <div key={student.id} className="group bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 hover:border-[var(--primary)] transition-colors relative">
                        <button className="absolute top-4 right-4 text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
                            <MoreVertical className="h-5 w-5" />
                        </button>

                        <div className="flex items-center gap-4 mb-4">
                            <div className="h-12 w-12 rounded-full bg-[var(--muted)] flex items-center justify-center text-lg font-bold text-[var(--foreground)]">
                                {student.name.charAt(0)}
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">{student.name}</h3>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${student.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                    {student.status}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-2 text-sm text-[var(--muted-foreground)]">
                            <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4" />
                                {student.email}
                            </div>
                            <div className="flex items-center gap-2">
                                <User className="h-4 w-4" />
                                Mitglied seit {student.joinedDate}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Modal (Simple Overlay) */}
            {isAddOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 w-full max-w-md shadow-2xl">
                        <h2 className="text-xl font-bold mb-4">Neuen Schüler hinzufügen</h2>
                        <form onSubmit={handleAddStudent} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Name</label>
                                <input
                                    type="text"
                                    required
                                    value={newStudent.name}
                                    onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={newStudent.email}
                                    onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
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
