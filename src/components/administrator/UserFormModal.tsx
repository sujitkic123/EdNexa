"use client";

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { User } from '@/types';

interface UserFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    user?: User | null;
    roles?: string[];
    defaultRole?: string;
}

export default function UserFormModal({
    isOpen,
    onClose,
    onSuccess,
    user,
    roles = ['user'],
    defaultRole = 'user'
}: UserFormModalProps) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        mobile: '',
        password: '',
        role: defaultRole,
        is_active: true,
    });

    useEffect(() => {
        if (user) {
            setFormData({
                full_name: user.full_name || '',
                email: user.email || '',
                mobile: user.mobile || '',
                password: '',
                role: user.role || defaultRole,
                is_active: user.is_active ?? true,
            });
        } else {
            setFormData({
                full_name: '',
                email: '',
                mobile: '',
                password: '',
                role: defaultRole,
                is_active: true,
            });
        }
    }, [user, isOpen, defaultRole]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const url = user
                ? `/api/user/${user.id}`
                : '/api/user';
            
            const method = user ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to save user');
            }

            onSuccess();
            onClose();
        } catch (error) {
            console.error('Error saving user:', error);
            alert(error instanceof Error ? error.message : 'Failed to save user');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-xl font-semibold">
                        {user ? 'Edit User' : 'Add User'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="rounded p-1 hover:bg-slate-100"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label className="mb-1 block text-sm font-medium text-slate-700">
                                Full Name *
                            </label>
                            <input
                                type="text"
                                required
                                value={formData.full_name}
                                onChange={(e) =>
                                    setFormData({ ...formData, full_name: e.target.value })
                                }
                                className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-slate-700">
                                Email *
                            </label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData({ ...formData, email: e.target.value })
                                }
                                className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-slate-700">
                                Mobile *
                            </label>
                            <input
                                type="tel"
                                required
                                value={formData.mobile}
                                onChange={(e) =>
                                    setFormData({ ...formData, mobile: e.target.value })
                                }
                                className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                            />
                        </div>

                        {!user && (
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Password *
                                </label>
                                <input
                                    type="password"
                                    required={!user}
                                    value={formData.password}
                                    onChange={(e) =>
                                        setFormData({ ...formData, password: e.target.value })
                                    }
                                    className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                                />
                            </div>
                        )}

                        <div>
                            <label className="mb-1 block text-sm font-medium text-slate-700">
                                Role
                            </label>
                            <select
                                value={formData.role}
                                onChange={(e) =>
                                    setFormData({ ...formData, role: e.target.value })
                                }
                                className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                            >
                                {roles.map((role) => (
                                    <option key={role} value={role}>
                                        {role.charAt(0).toUpperCase() + role.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={formData.is_active}
                                    onChange={(e) =>
                                        setFormData({ ...formData, is_active: e.target.checked })
                                    }
                                    className="h-4 w-4 rounded border-slate-300"
                                />
                                <span className="text-sm font-medium text-slate-700">
                                    Active
                                </span>
                            </label>
                        </div>
                    </div>

                    <div className="mt-6 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 rounded border px-4 py-2 hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : user ? 'Update' : 'Create'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}