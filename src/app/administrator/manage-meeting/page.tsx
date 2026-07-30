"use client";

import { useState, useEffect } from "react";
import { 
  Plus, 
  Pencil, 
  Trash2, 
  Calendar, 
  Clock, 
  Video,
  ExternalLink,
  Copy,
  Check,
  Search,
  Filter,
  User
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import DeleteConfirmModalMt from "@/components/administrator/DeleteConfirmModalMt";
import MeetingFormModal from "@/components/administrator/MeetingFormModal";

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
  user?: {
    id: string;
    full_name: string;
    email: string;
  };
  created_by?: {
    id: string;
    full_name: string;
    email: string;
  };
  created_at: string;
}

interface User {
  id: string;
  full_name: string;
  email: string;
}

export default function AdminMeetingsPage() {
  const { user } = useAuth();
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [filteredMeetings, setFilteredMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState<Meeting | null>(null);
  const [deletingMeeting, setDeletingMeeting] = useState<Meeting | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [userFilter, setUserFilter] = useState("all");
  const [users, setUsers] = useState<User[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [stats, setStats] = useState({
    total: 0,
    scheduled: 0,
    completed: 0,
    cancelled: 0,
  });

  useEffect(() => {
    loadMeetings();
    loadUsers();
  }, []);

  useEffect(() => {
    filterMeetings();
  }, [meetings, searchTerm, statusFilter, userFilter]);

  async function loadMeetings() {
    try {
      setLoading(true);
      const response = await fetch("/api/meetings");
      const result = await response.json();
      
      if (result.success) {
        setMeetings(result.data);
        calculateStats(result.data);
      }
    } catch (error) {
      console.error("Error loading meetings:", error);
    } finally {
      setLoading(false);
    }
  }

  async function loadUsers() {
    try {
      const response = await fetch("/api/user?limit=100");
      const result = await response.json();
      if (result.success) {
        setUsers(result.data);
      }
    } catch (error) {
      console.error("Error loading users:", error);
    }
  }

  function calculateStats(meetingsData: Meeting[]) {
    const stats = {
      total: meetingsData.length,
      scheduled: meetingsData.filter(m => m.status === "scheduled").length,
      completed: meetingsData.filter(m => m.status === "completed").length,
      cancelled: meetingsData.filter(m => m.status === "cancelled").length,
    };
    setStats(stats);
  }

  function filterMeetings() {
    let filtered = meetings;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (meeting) =>
          meeting.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          meeting.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter((meeting) => meeting.status === statusFilter);
    }

    // Filter by user
    if (userFilter !== "all") {
      filtered = filtered.filter((meeting) => meeting.user_id === userFilter);
    }

    setFilteredMeetings(filtered);
  }

  async function handleDelete() {
    if (!deletingMeeting) return;

    try {
      const response = await fetch(`/api/meetings/${deletingMeeting.id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to delete meeting");
      }

      await loadMeetings();
      setDeletingMeeting(null);
    } catch (error) {
      console.error("Error deleting meeting:", error);
      alert("Failed to delete meeting");
    }
  }

  function handleFormSuccess() {
    loadMeetings();
    setShowForm(false);
    setEditingMeeting(null);
  }

  function copyToClipboard(text: string, id: string) {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  function getStatusColor(status: string) {
    switch (status) {
      case "scheduled":
        return "bg-green-100 text-green-700";
      case "completed":
        return "bg-gray-100 text-gray-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  }

  function getStatusIcon(status: string) {
    switch (status) {
      case "scheduled":
        return "🟢";
      case "completed":
        return "✅";
      case "cancelled":
        return "❌";
      default:
        return "⚪";
    }
  }

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
          <p className="text-slate-600">Loading meetings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Manage Meetings</h1>
          <p className="text-slate-500">Create and manage all meetings for users</p>
        </div>
        <button
          onClick={() => {
            setEditingMeeting(null);
            setShowForm(true);
          }}
          className="flex cursor-pointer items-center gap-2 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          <Plus className="h-5 w-5" />
          Create Meeting
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-lg border bg-white p-4 shadow">
          <p className="text-sm text-slate-500">Total Meetings</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>
        <div className="rounded-lg border bg-green-50 p-4 shadow">
          <p className="text-sm text-green-600">Scheduled</p>
          <p className="text-2xl font-bold text-green-700">{stats.scheduled}</p>
        </div>
        <div className="rounded-lg border bg-gray-50 p-4 shadow">
          <p className="text-sm text-gray-600">Completed</p>
          <p className="text-2xl font-bold text-gray-700">{stats.completed}</p>
        </div>
        <div className="rounded-lg border bg-red-50 p-4 shadow">
          <p className="text-sm text-red-600">Cancelled</p>
          <p className="text-2xl font-bold text-red-700">{stats.cancelled}</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 flex flex-wrap gap-4">
        <div className="flex flex-1 items-center rounded border px-3 py-2">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search meetings by title or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 border-0 px-2 focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded border px-3 py-2 focus:outline-none"
          >
            <option value="all">All Status</option>
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-slate-400" />
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="rounded border px-3 py-2 focus:outline-none"
          >
            <option value="all">All Users</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.full_name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Meetings List */}
      {filteredMeetings.length === 0 ? (
        <div className="rounded-lg border bg-white p-12 text-center">
          <Calendar className="mx-auto h-12 w-12 text-slate-300" />
          <h3 className="mt-2 text-lg font-semibold text-slate-600">
            No meetings found
          </h3>
          <p className="text-slate-400">
            {searchTerm || statusFilter !== "all" || userFilter !== "all"
              ? "Try adjusting your filters"
              : "Create your first meeting"}
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredMeetings.map((meeting) => (
            <div
              key={meeting.id}
              className="rounded-lg border bg-white p-4 shadow hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 text-lg">{getStatusIcon(meeting.status)}</div>
                    <div>
                      <h3 className="text-lg font-semibold">{meeting.title}</h3>
                      {meeting.description && (
                        <p className="mt-1 text-sm text-slate-600">
                          {meeting.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(meeting.meeting_date).toLocaleDateString(
                        "en-US",
                        {
                          weekday: "short",
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {meeting.start_time} - {meeting.end_time}
                    </span>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${getStatusColor(
                        meeting.status
                      )}`}
                    >
                      {meeting.status.charAt(0).toUpperCase() +
                        meeting.status.slice(1)}
                    </span>
                    {meeting.user && (
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <User className="h-3 w-3" />
                        {meeting.user.full_name}
                      </span>
                    )}
                    {meeting.created_by && (
                      <span className="text-xs text-slate-400">
                        Created by {meeting.created_by.full_name}
                      </span>
                    )}
                  </div>

                  {/* Meeting Link */}
                  <div className="mt-2 flex items-center gap-2">
                    <Video className="h-4 w-4 text-slate-400" />
                    <a
                      href={meeting.meeting_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline flex items-center gap-1"
                    >
                      {meeting.meeting_link}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <button
                      onClick={() =>
                        copyToClipboard(meeting.meeting_link, meeting.id)
                      }
                      className="rounded p-1 hover:bg-slate-100"
                      title="Copy link"
                    >
                      {copiedId === meeting.id ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4 text-slate-400" />
                      )}
                    </button>
                    {meeting.meeting_password && (
                      <span className="flex items-center gap-1 rounded bg-slate-100 px-2 py-1 text-xs text-slate-600">
                        🔒 {meeting.meeting_password}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingMeeting(meeting);
                      setShowForm(true);
                    }}
                    className="rounded p-2 hover:bg-slate-100 transition-colors"
                    title="Edit meeting"
                  >
                    <Pencil className="h-4 w-4 text-blue-600" />
                  </button>
                  <button
                    onClick={() => setDeletingMeeting(meeting)}
                    className="rounded p-2 hover:bg-slate-100 transition-colors"
                    title="Delete meeting"
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      <MeetingFormModal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingMeeting(null);
        }}
        onSuccess={handleFormSuccess}
        meeting={editingMeeting}
        currentUserId={user?.id}
      />

      <DeleteConfirmModalMt
        isOpen={!!deletingMeeting}
        onClose={() => setDeletingMeeting(null)}
        onConfirm={handleDelete}
        itemName={deletingMeeting?.title || ""}
        itemType="meeting"
      />
    </div>
  );
}