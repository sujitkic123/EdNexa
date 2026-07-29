"use client";

import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Search, Filter } from 'lucide-react';

import { User } from '@/types';
import DeleteConfirmModal from '@/components/administrator/DeleteConfirmModal';
import UserFormModal from '@/components/administrator/UserFormModal';

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [deletingUser, setDeletingUser] = useState<User | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('all');
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0
    });

    const fetchUsers = async (page = 1, role = filterRole) => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                page: page.toString(),
                limit: '10'
            });
            if (role && role !== 'all') {
                params.append('role', role);
            }

            const response = await fetch("/api/user?role=user");
const result = await response.json();


            if (result.success) {
                setUsers(result.data);
                setPagination(result.pagination);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleSearch = () => {
        // Filter users locally or implement API search
        const filtered = users.filter(user =>
            user.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        // You could also make an API call with search params
    };

    const handleRoleFilter = (role: string) => {
        setFilterRole(role);
        fetchUsers(1, role);
    };

    const handleFormSuccess = () => {
        fetchUsers(pagination.page);
        setShowForm(false);
        setEditingUser(null);
    };

    const handleDelete = async () => {
        if (!deletingUser) return;

        try {
            const response = await fetch(`/api/user/${deletingUser.id}`, {
                method: 'DELETE'
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to delete user');
            }

            fetchUsers(pagination.page);
            setDeletingUser(null);
        } catch (error) {
            console.error('Error deleting user:', error);
            alert('Failed to delete user');
        }
    };

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <div className="text-slate-500">Loading...</div>
            </div>
        );
    }

    return (
        <div className="p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-3xl font-bold">Users</h1>
                <button
                    onClick={() => {
                        setEditingUser(null);
                        setShowForm(true);
                    }}
                    className="flex items-center gap-2 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                    <Plus className="h-5 w-5" />
                    Add User
                </button>
            </div>

            {/* Filters */}
            <div className="mb-6 flex flex-wrap gap-4">
                <div className="flex flex-1 items-center rounded border px-3 py-2">
                    <Search className="h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        className="flex-1 border-0 px-2 focus:outline-none"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-slate-400" />
                    <select
                        value={filterRole}
                        onChange={(e) => handleRoleFilter(e.target.value)}
                        className="rounded border px-3 py-2 focus:outline-none"
                    >
                        <option value="all">All Roles</option>
                        
                        <option value="user">User</option>
                        
                    </select>
                </div>
            </div>

            {/* Users Table */}
            <div className="overflow-hidden rounded-xl border">
                <table className="w-full">
                    <thead className="bg-slate-100">
                        <tr>
                            <th className="p-4 text-left">Name</th>
                            <th className="p-4 text-left">Email</th>
                            <th className="p-4 text-left">Mobile</th>
                            <th className="p-4 text-left">Role</th>
                            <th className="p-4 text-left">Status</th>
                            <th className="p-4 text-left">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="border-t hover:bg-slate-50">
                                <td className="p-4">{user.full_name}</td>
                                <td className="p-4">{user.email}</td>
                                <td className="p-4">{user.mobile || '-'}</td>
                                <td className="p-4">
                                    <span className={`rounded px-2 py-1 text-sm ${
                                        user.role === 'administrator'
                                            ? 'bg-purple-100 text-purple-700'
                                            : user.role === 'moderator'
                                            ? 'bg-yellow-100 text-yellow-700'
                                            : 'bg-blue-100 text-blue-700'
                                    }`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="p-4">
                                    {user.is_active ? (
                                        <span className="rounded bg-green-100 px-2 py-1 text-green-700">
                                            Active
                                        </span>
                                    ) : (
                                        <span className="rounded bg-red-100 px-2 py-1 text-red-700">
                                            Inactive
                                        </span>
                                    )}
                                </td>
                                <td className="p-4">
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => {
                                                setEditingUser(user);
                                                setShowForm(true);
                                            }}
                                            className="rounded p-1 hover:bg-slate-100"
                                        >
                                            <Pencil className="h-4 w-4 text-blue-600" />
                                        </button>
                                        <button
                                            onClick={() => setDeletingUser(user)}
                                            className="rounded p-1 hover:bg-slate-100"
                                        >
                                            <Trash2 className="h-4 w-4 text-red-600" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {users.length === 0 && (
                            <tr>
                                <td colSpan={6} className="p-8 text-center text-gray-500">
                                    No users found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
                <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm text-slate-600">
                        Showing {(pagination.page - 1) * pagination.limit + 1} to{' '}
                        {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
                        {pagination.total} users
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => fetchUsers(pagination.page - 1)}
                            disabled={pagination.page === 1}
                            className="rounded border px-3 py-1 hover:bg-slate-50 disabled:opacity-50"
                        >
                            Previous
                        </button>
                        <button
                            onClick={() => fetchUsers(pagination.page + 1)}
                            disabled={pagination.page === pagination.totalPages}
                            className="rounded border px-3 py-1 hover:bg-slate-50 disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}

            {/* Modals */}
            <UserFormModal
                isOpen={showForm}
                onClose={() => {
                    setShowForm(false);
                    setEditingUser(null);
                }}
                onSuccess={handleFormSuccess}
                user={editingUser}
                defaultRole="user"
            />

            <DeleteConfirmModal
                isOpen={!!deletingUser}
                onClose={() => setDeletingUser(null)}
                onConfirm={handleDelete}
                userName={deletingUser?.full_name || ''}
            />
        </div>
    );
}