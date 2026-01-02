'use client';

import { useState } from 'react';
import { User, Shield, Save, Plus } from 'lucide-react';

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState<'profile' | 'admins'>('profile');

    // Profile State
    const [profile, setProfile] = useState({
        name: 'Admin User',
        email: 'admin@germanify.com',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    // Admin Management State
    const [admins, setAdmins] = useState([
        { id: 1, name: 'Admin User', email: 'admin@germanify.com', role: 'Super Admin', status: 'Active' },
        { id: 2, name: 'Sarah Tech', email: 'sarah@germanify.com', role: 'Content Manager', status: 'Active' },
    ]);
    const [isAddAdminOpen, setIsAddAdminOpen] = useState(false);
    const [newAdmin, setNewAdmin] = useState({ name: '', email: '', role: 'Admin' });

    const handleCreateAdmin = (e: React.FormEvent) => {
        e.preventDefault();
        setAdmins([...admins, {
            id: admins.length + 1,
            name: newAdmin.name,
            email: newAdmin.email,
            role: newAdmin.role,
            status: 'Active'
        }]);
        setIsAddAdminOpen(false);
        setNewAdmin({ name: '', email: '', role: 'Admin' });
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Einstellungen</h1>

            <div className="flex gap-4 border-b border-[var(--border)]">
                <button
                    onClick={() => setActiveTab('profile')}
                    className={`pb-3 px-1 relative ${activeTab === 'profile' ? 'text-[var(--primary)] font-medium' : 'text-[var(--muted-foreground)]'}`}
                >
                    Mein Profil
                    {activeTab === 'profile' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[var(--primary)]" />}
                </button>
                <button
                    onClick={() => setActiveTab('admins')}
                    className={`pb-3 px-1 relative ${activeTab === 'admins' ? 'text-[var(--primary)] font-medium' : 'text-[var(--muted-foreground)]'}`}
                >
                    Admin Verwaltung
                    {activeTab === 'admins' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[var(--primary)]" />}
                </button>
            </div>

            {activeTab === 'profile' && (
                <div className="grid gap-8 max-w-2xl">
                    {/* Personal Info */}
                    <div className="bg-[var(--card)] border border-[var(--border)] p-6 rounded-xl space-y-4">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <User className="h-5 w-5" />
                            Persönliche Daten
                        </h2>
                        <div className="grid gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Name</label>
                                <input
                                    type="text"
                                    value={profile.name}
                                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Email</label>
                                <input
                                    type="email"
                                    value={profile.email}
                                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Password */}
                    <div className="bg-[var(--card)] border border-[var(--border)] p-6 rounded-xl space-y-4">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <Shield className="h-5 w-5" />
                            Passwort ändern
                        </h2>
                        <div className="grid gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Aktuelles Passwort</label>
                                <input
                                    type="password"
                                    value={profile.currentPassword}
                                    onChange={(e) => setProfile({ ...profile, currentPassword: e.target.value })}
                                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Neues Passwort</label>
                                <input
                                    type="password"
                                    value={profile.newPassword}
                                    onChange={(e) => setProfile({ ...profile, newPassword: e.target.value })}
                                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button className="bg-[var(--primary)] text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-[var(--primary-hover)] transition-colors">
                            <Save className="h-5 w-5" />
                            Speichern
                        </button>
                    </div>
                </div>
            )}

            {activeTab === 'admins' && (
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-semibold">Admins & Rollen</h2>
                        <button
                            onClick={() => setIsAddAdminOpen(true)}
                            className="bg-[var(--primary)] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[var(--primary-hover)] transition-colors text-sm"
                        >
                            <Plus className="h-4 w-4" />
                            Admin einladen
                        </button>
                    </div>

                    <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-[var(--muted)] text-[var(--muted-foreground)] text-xs uppercase">
                                <tr>
                                    <th className="px-6 py-3 font-medium">Name</th>
                                    <th className="px-6 py-3 font-medium">Rolle</th>
                                    <th className="px-6 py-3 font-medium">Status</th>
                                    <th className="px-6 py-3 font-medium"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)]">
                                {admins.map((admin) => (
                                    <tr key={admin.id} className="hover:bg-[var(--muted)]/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-medium">{admin.name}</div>
                                            <div className="text-sm text-[var(--muted-foreground)]">{admin.email}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-500">
                                                {admin.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${admin.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                                                {admin.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] text-sm">Bearbeiten</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Add Admin Modal */}
            {isAddAdminOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 w-full max-w-md shadow-2xl">
                        <h2 className="text-xl font-bold mb-4">Neuen Admin einladen</h2>
                        <form onSubmit={handleCreateAdmin} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Name</label>
                                <input
                                    type="text"
                                    required
                                    value={newAdmin.name}
                                    onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={newAdmin.email}
                                    onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Rolle</label>
                                <select
                                    value={newAdmin.role}
                                    onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value })}
                                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                                >
                                    <option>Admin</option>
                                    <option>Content Manager</option>
                                    <option>Analyst</option>
                                </select>
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setIsAddAdminOpen(false)}
                                    className="px-4 py-2 rounded-md hover:bg-[var(--muted)] transition-colors"
                                >
                                    Abbrechen
                                </button>
                                <button
                                    type="submit"
                                    className="bg-[var(--primary)] text-white px-4 py-2 rounded-md hover:bg-[var(--primary-hover)] transition-colors"
                                >
                                    Einladen
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
