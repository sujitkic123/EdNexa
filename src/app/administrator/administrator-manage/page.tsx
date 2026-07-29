"use client";

import { supabase } from "@/lib/supabase";
import { User } from "@/types";
import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";

// Administrator Form Modal Component
function AdminFormModal({
  isOpen,
  onClose,
  onSuccess,
  admin,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  admin?: User | null;
}) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    mobile: "",
    password: "",
    is_active: true,
  });

  useEffect(() => {
    if (admin) {
      setFormData({
        full_name: admin.full_name || "",
        email: admin.email || "",
        mobile: admin.mobile || "",
        password: "",
        is_active: admin.is_active ?? true,
      });
    } else {
      setFormData({
        full_name: "",
        email: "",
        mobile: "",
        password: "",
        is_active: true,
      });
    }
  }, [admin, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (admin) {
        // Update existing administrator
        const { error } = await supabase
          .from("users")
          .update({
            full_name: formData.full_name,
            email: formData.email,
            mobile: formData.mobile,
            is_active: formData.is_active,
            updated_at: new Date().toISOString(),
          })
          .eq("id", admin.id);

        if (error) throw error;
      } else {
        // Create new administrator using your API
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.full_name,
            email: formData.email,
            password: formData.password,
            mobile: formData.mobile,
          }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Failed to create administrator");
        }

        // Update the user's role to administrator (if your API doesn't set it)
        if (result.user) {
          const { error: updateError } = await supabase
            .from("users")
            .update({ role: "administrator" })
            .eq("id", result.user.id);

          if (updateError) throw updateError;
        }
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("Error saving administrator:", error);
      alert(error instanceof Error ? error.message : "Failed to save administrator");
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
            {admin ? "Edit Administrator" : "Add Administrator"}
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

            {!admin && (
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Password *
                </label>
                <input
                  type="password"
                  required={!admin}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                />
              </div>
            )}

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
              {loading ? "Saving..." : admin ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Delete Confirmation Modal
function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  adminName,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  adminName: string;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <h2 className="mb-2 text-xl font-semibold">Confirm Delete</h2>
        <p className="text-slate-600">
          Are you sure you want to delete administrator{" "}
          <span className="font-medium">{adminName}</span>? This action cannot
          be undone.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded border px-4 py-2 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// Main Administrators Page
export default function AdministratorsPage() {
  const [admins, setAdmins] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<User | null>(null);
  const [deletingAdmin, setDeletingAdmin] = useState<User | null>(null);

  const fetchAdministrators = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("role", "administrator")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
    } else {
      setAdmins(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAdministrators();
  }, []);

  const handleCreate = () => {
    setEditingAdmin(null);
    setShowForm(true);
  };

  const handleEdit = (admin: User) => {
    setEditingAdmin(admin);
    setShowForm(true);
  };

  const handleDelete = async () => {
    if (!deletingAdmin) return;

    try {
      // Delete from users table
      const { error } = await supabase
        .from("users")
        .delete()
        .eq("id", deletingAdmin.id);

      if (error) throw error;

      await fetchAdministrators();
      setDeletingAdmin(null);
    } catch (error) {
      console.error("Error deleting administrator:", error);
      alert("Failed to delete administrator");
    }
  };

  const handleFormSuccess = () => {
    fetchAdministrators();
    setShowForm(false);
    setEditingAdmin(null);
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
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Administrators</h1>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          <Plus className="h-5 w-5" />
          Add Administrator
        </button>
      </div>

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
            {admins.map((admin) => (
              <tr key={admin.id} className="border-t hover:bg-slate-50">
                <td className="p-4">{admin.full_name}</td>
                <td className="p-4">{admin.email}</td>
                <td className="p-4">{admin.mobile || "-"}</td>
                <td className="p-4">
                  <span className="rounded bg-blue-100 px-2 py-1 text-blue-700">
                    {admin.role}
                  </span>
                </td>
                <td className="p-4">
                  {admin.is_active ? (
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
                      onClick={() => handleEdit(admin)}
                      className="rounded p-1 hover:bg-slate-100"
                    >
                      <Pencil className="h-4 w-4 text-blue-600" />
                    </button>
                    <button
                      onClick={() => setDeletingAdmin(admin)}
                      className="rounded p-1 hover:bg-slate-100"
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {admins.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-500">
                  No administrators found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      <AdminFormModal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingAdmin(null);
        }}
        onSuccess={handleFormSuccess}
        admin={editingAdmin}
      />

      <DeleteConfirmModal
        isOpen={!!deletingAdmin}
        onClose={() => setDeletingAdmin(null)}
        onConfirm={handleDelete}
        adminName={deletingAdmin?.full_name || ""}
      />
    </div>
  );
}