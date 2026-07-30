"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Calendar, Clock, Video, User, MapPin, AlertCircle, ArrowLeft, Copy, Check } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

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
  created_by?: {
    id: string;
    full_name: string;
    email: string;
  };
}

export default function MeetingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (user && params.id) {
      loadMeeting();
    }
  }, [user, params.id]);

  async function loadMeeting() {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`/api/meetings/${params.id}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to load meeting");
      }

      if (result.success && result.data) {
        setMeeting(result.data);
      } else {
        setError("Meeting not found");
      }
    } catch (error) {
      console.error("Error loading meeting:", error);
      setError(error instanceof Error ? error.message : "Failed to load meeting");
    } finally {
      setLoading(false);
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString: string) => {
    return new Date(`1970-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const isToday = (dateString: string) => {
    const today = new Date().toISOString().split('T')[0];
    return dateString === today;
  };

  const isOngoing = () => {
    if (!meeting) return false;
    const now = new Date();
    const meetingDate = new Date(meeting.meeting_date);
    const startTime = new Date(`1970-01-01T${meeting.start_time}`);
    const endTime = new Date(`1970-01-01T${meeting.end_time}`);
    
    return (
      meetingDate.toISOString().split('T')[0] === now.toISOString().split('T')[0] &&
      now.getTime() >= startTime.getTime() &&
      now.getTime() <= endTime.getTime()
    );
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
          <p className="text-slate-600">Loading meeting details...</p>
        </div>
      </div>
    );
  }

  if (error || !meeting) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-6">
        <div className="max-w-md rounded-xl border border-red-200 bg-red-50 p-8 shadow">
          <div className="flex items-center gap-3 text-red-600">
            <AlertCircle className="h-8 w-8" />
            <h2 className="text-xl font-semibold">Error Loading Meeting</h2>
          </div>
          <p className="mt-2 text-red-600">{error || "Meeting not found"}</p>
          <button
            onClick={() => router.push('/user/meeting-link')}
            className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            Back to Meetings
          </button>
        </div>
      </div>
    );
  }

  const isTodayMeeting = isToday(meeting.meeting_date);
  const ongoing = isOngoing();

  return (
    <div className="mx-auto max-w-3xl p-6">
      {/* Back Button */}
      <button
        onClick={() => router.push('/user/meeting-link')}
        className="mb-6 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Meetings
      </button>

      <div className="overflow-hidden rounded-2xl border bg-white shadow-lg">
        {/* Header */}
        <div className={`border-b p-6 ${
          meeting.status === 'cancelled' ? 'bg-gradient-to-r from-red-600 to-red-700' :
          meeting.status === 'completed' ? 'bg-gradient-to-r from-gray-600 to-gray-700' :
          'bg-gradient-to-r from-blue-600 to-blue-700'
        }`}>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-blue-500">{meeting.title}</h1>
              {meeting.status && (
                <span className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-medium ${
                  meeting.status === 'scheduled' ? 'bg-green-500/20 text-green-100' :
                  meeting.status === 'ongoing' ? 'bg-yellow-500/20 text-yellow-100' :
                  meeting.status === 'completed' ? 'bg-gray-500/20 text-gray-100' :
                  'bg-red-500/20 text-red-100'
                }`}>
                  {meeting.status.charAt(0).toUpperCase() + meeting.status.slice(1)}
                </span>
              )}
            </div>
            {isTodayMeeting && ongoing && (
              <span className="animate-pulse rounded-full bg-green-500 px-4 py-1 text-sm font-medium text-white">
                ● Live
              </span>
            )}
            {isTodayMeeting && !ongoing && meeting.status !== 'completed' && meeting.status !== 'cancelled' && (
              <span className="rounded-full bg-yellow-500/30 px-4 py-1 text-sm font-medium text-yellow-100">
                Today
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Description */}
          {meeting.description && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-slate-500">Description</h3>
              <p className="mt-1 text-slate-700">{meeting.description}</p>
            </div>
          )}

          {/* Meeting Details Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Calendar className="h-4 w-4" />
                <span>Date</span>
              </div>
              <p className="mt-1 font-medium text-slate-700">
                {formatDate(meeting.meeting_date)}
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Clock className="h-4 w-4" />
                <span>Time</span>
              </div>
              <p className="mt-1 font-medium text-slate-700">
                {formatTime(meeting.start_time)} - {formatTime(meeting.end_time)}
              </p>
            </div>

            {meeting.created_by && (
              <div className="rounded-lg bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <User className="h-4 w-4" />
                  <span>Host</span>
                </div>
                <p className="mt-1 font-medium text-slate-700">
                  {meeting.created_by.full_name}
                </p>
                <p className="text-xs text-slate-500">{meeting.created_by.email}</p>
              </div>
            )}

            {meeting.meeting_password && (
              <div className="rounded-lg bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <MapPin className="h-4 w-4" />
                  <span>Password</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <code className="font-mono font-medium text-slate-700">
                    {meeting.meeting_password}
                  </code>
                  <button
                    onClick={() => copyToClipboard(meeting.meeting_password!)}
                    className="rounded p-1 hover:bg-slate-200"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4 text-slate-500" />
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Meeting Link */}
          <div className="mt-6 rounded-lg bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Video className="h-4 w-4" />
              <span>Meeting Link</span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <a
                href={meeting.meeting_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 truncate text-blue-600 hover:underline"
              >
                {meeting.meeting_link}
              </a>
              <button
                onClick={() => copyToClipboard(meeting.meeting_link)}
                className="rounded p-1 hover:bg-slate-200"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4 text-slate-500" />
                )}
              </button>
            </div>
          </div>

          {/* Join Button */}
          <div className="mt-8">
            {ongoing && meeting.status !== 'cancelled' ? (
              <a
                href={meeting.meeting_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-medium text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                <Video className="h-5 w-5" />
                Join Meeting Now
              </a>
            ) : isTodayMeeting && meeting.status !== 'cancelled' && meeting.status !== 'completed' ? (
              <div className="rounded-lg bg-yellow-50 p-4 text-center text-yellow-800">
                <p className="font-medium">Meeting starts at {formatTime(meeting.start_time)}</p>
                <p className="mt-1 text-sm">The join button will be available when the meeting starts.</p>
              </div>
            ) : (
              <a
                href={meeting.meeting_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <Video className="h-5 w-5" />
                View Meeting Link
              </a>
            )}
          </div>

          {/* Meeting Status Message */}
          {meeting.status === 'cancelled' && (
            <div className="mt-4 rounded-lg bg-red-50 p-4 text-center text-red-700">
              This meeting has been cancelled.
            </div>
          )}

          {meeting.status === 'completed' && (
            <div className="mt-4 rounded-lg bg-gray-50 p-4 text-center text-gray-700">
              This meeting has already been completed.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}