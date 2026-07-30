"use client";

import { useState, useEffect } from "react";
import { X, User, Calendar, Clock, Link, Lock, FileText, Users } from "lucide-react";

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
    <div className="fixed inset-0 z-50 bg-black/50 p-3 sm:p-4 overflow-y-auto">
      <div className="flex min-h-full items-start sm:items-center justify-center">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl my-4 sm:my-8 overflow-hidden">
          {/* Header - Sticky */}
          <div className="sticky top-0 bg-white/95 backdrop-blur-sm px-4 sm:px-6 py-4 border-b border-slate-200 z-10">
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {meeting ? "Edit Meeting" : "Create New Meeting"}
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
            </div>
          </div>

          {/* Form - Scrollable Content */}
          <form onSubmit={handleSubmit} className="px-4 sm:px-6 py-6 max-h-[70vh] overflow-y-auto">
            <div className="space-y-5">
              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Meeting Title <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                 
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 pl-10 pr-3 py-3 text-base focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="Enter meeting title"
                  />
                </div>
              </div>

              {/* Assigned User */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Assign User <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                 
                  <select
                    required
                    value={formData.user_id}
                    onChange={(e) =>
                      setFormData({ ...formData, user_id: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 pl-10 pr-10 py-3 text-base appearance-none bg-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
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
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent"></div>
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-3 text-base focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  rows={3}
                  placeholder="Describe the meeting agenda, objectives, and details..."
                />
              </div>

              {/* Meeting Link */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Google Meet Link <span className="text-red-500">*</span>
                </label>
                <div className="relative">
        
                  <input
                    type="url"
                    required
                    value={formData.meeting_link}
                    onChange={(e) =>
                      setFormData({ ...formData, meeting_link: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 pl-10 pr-3 py-3 text-base focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="https://meet.google.com/xxx-xxxx-xxx"
                  />
                </div>
              </div>

              {/* Meeting Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Meeting Password <span className="text-slate-400 text-xs font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  
                  <input
                    type="text"
                    value={formData.meeting_password}
                    onChange={(e) =>
                      setFormData({ ...formData, meeting_password: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 pl-10 pr-3 py-3 text-base focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="Enter meeting password if required"
                  />
                </div>
              </div>

              {/* Date, Time, Status - Grid Layout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Date */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Date <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    
                    <input
                      type="date"
                      required
                      value={formData.meeting_date}
                      onChange={(e) =>
                        setFormData({ ...formData, meeting_date: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 pl-10 pr-3 py-3 text-base focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-3 text-base appearance-none bg-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  >
                    <option value="scheduled">📅 Scheduled</option>
                    <option value="completed">✅ Completed</option>
                    <option value="cancelled">❌ Cancelled</option>
                  </select>
                </div>

                {/* Start Time */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Start Time <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    
                    <input
                      type="time"
                      required
                      value={formData.start_time}
                      onChange={(e) =>
                        setFormData({ ...formData, start_time: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 pl-10 pr-3 py-3 text-base focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                </div>

                {/* End Time */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    End Time <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                   
                    <input
                      type="time"
                      required
                      value={formData.end_time}
                      onChange={(e) =>
                        setFormData({ ...formData, end_time: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 pl-10 pr-3 py-3 text-base focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons - Fixed at Bottom */}
            <div className="sticky bottom-0 bg-white/95 backdrop-blur-sm mt-8 pt-4 border-t border-slate-200 -mx-4 sm:-mx-6 px-4 sm:px-6 pb-1">
              <div className="flex flex-col-reverse sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto sm:flex-1 rounded-xl border-2 border-slate-300 px-4 py-3.5 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto sm:flex-1 rounded-xl bg-blue-600 px-4 py-3.5 text-base font-semibold text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                      Saving...
                    </span>
                  ) : (
                    meeting ? "Update Meeting" : "Create Meeting"
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}