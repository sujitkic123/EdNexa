"use client";

import { useState, useEffect } from "react";
import { X, User } from "lucide-react";

interface Meeting {
  id: string;
  title: string;
  description: string;
  meeting_link: string;
  meeting_password?: string;
  meeting_date: string;
  start_time: string;
  end_time: string;
  status: string;
  user_id?: string;
}

interface User {
  id: string;
  full_name: string;
  email: string;
}

interface MeetingFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  meeting?: Meeting | null;
  currentUserId?: string;
}

export default function MeetingFormModal({
  isOpen,
  onClose,
  onSuccess,
  meeting,
  currentUserId,
}: MeetingFormModalProps) {
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    meeting_link: "",
    meeting_password: "",
    meeting_date: "",
    start_time: "",
    end_time: "",
    status: "scheduled",
    user_id: "",
  });

  // Fetch users for dropdown
  useEffect(() => {
    if (isOpen) {
      fetchUsers();
    }
  }, [isOpen]);

  const fetchUsers = async () => {
    try {
      setLoadingUsers(true);
      const response = await fetch("/api/user?role=user&limit=100");
const result = await response.json();

if (result.success) {
  setUsers(result.data);
}
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    if (meeting) {
      setFormData({
        title: meeting.title || "",
        description: meeting.description || "",
        meeting_link: meeting.meeting_link || "",
        meeting_password: meeting.meeting_password || "",
        meeting_date: meeting.meeting_date || "",
        start_time: meeting.start_time || "",
        end_time: meeting.end_time || "",
        status: meeting.status || "scheduled",
        user_id: meeting.user_id || currentUserId || "",
      });
    } else {
      // Set default date to tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const dateStr = tomorrow.toISOString().split("T")[0];
      
      setFormData({
        title: "",
        description: "",
        meeting_link: "",
        meeting_password: "",
        meeting_date: dateStr,
        start_time: "09:00",
        end_time: "10:00",
        status: "scheduled",
        user_id: currentUserId || "",
      });
    }
  }, [meeting, isOpen, currentUserId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate time
      if (formData.start_time >= formData.end_time) {
        alert("Start time must be before end time");
        setLoading(false);
        return;
      }

      const url = meeting ? `/api/meetings/${meeting.id}` : "/api/meetings";
      const method = meeting ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to save meeting");
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("Error saving meeting:", error);
      alert(error instanceof Error ? error.message : "Failed to save meeting");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            {meeting ? "Edit Meeting" : "Create Meeting"}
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
                Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                placeholder="e.g., Weekly Team Sync"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Assigned User *
              </label>
              <div className="relative">
                <select
                  required
                  value={formData.user_id}
                  onChange={(e) =>
                    setFormData({ ...formData, user_id: e.target.value })
                  }
                  className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                  disabled={loadingUsers}
                >
                  <option value="">Select a user...</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.full_name} ({user.email})
                    </option>
                  ))}
                </select>
                {loadingUsers && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-blue-600 border-t-transparent"></div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                rows={3}
                placeholder="Meeting agenda and details..."
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Google Meet Link *
              </label>
              <input
                type="url"
                required
                value={formData.meeting_link}
                onChange={(e) =>
                  setFormData({ ...formData, meeting_link: e.target.value })
                }
                className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                placeholder="https://meet.google.com/xxx-xxxx-xxx"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Meeting Password (Optional)
              </label>
              <input
                type="text"
                value={formData.meeting_password}
                onChange={(e) =>
                  setFormData({ ...formData, meeting_password: e.target.value })
                }
                className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                placeholder="Enter meeting password if required"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.meeting_date}
                  onChange={(e) =>
                    setFormData({ ...formData, meeting_date: e.target.value })
                  }
                  className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                >
                  <option value="scheduled">Scheduled</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Start Time *
                </label>
                <input
                  type="time"
                  required
                  value={formData.start_time}
                  onChange={(e) =>
                    setFormData({ ...formData, start_time: e.target.value })
                  }
                  className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  End Time *
                </label>
                <input
                  type="time"
                  required
                  value={formData.end_time}
                  onChange={(e) =>
                    setFormData({ ...formData, end_time: e.target.value })
                  }
                  className="w-full rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
                />
              </div>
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
              {loading ? "Saving..." : meeting ? "Update Meeting" : "Create Meeting"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}