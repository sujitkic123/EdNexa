"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock, Video, User, MapPin, AlertCircle, ChevronRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";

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

// Move helper functions outside components
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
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

// Meeting Card Component
function MeetingCard({ meeting }: { meeting: Meeting }) {
  const isTodayMeeting = new Date(meeting.meeting_date).toISOString().split('T')[0] === 
    new Date().toISOString().split('T')[0];
  
  const isOngoing = () => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const meetingDate = new Date(meeting.meeting_date).toISOString().split('T')[0];
    const startTime = new Date(`1970-01-01T${meeting.start_time}`);
    const endTime = new Date(`1970-01-01T${meeting.end_time}`);
    
    return (
      meetingDate === today &&
      now.getTime() >= startTime.getTime() &&
      now.getTime() <= endTime.getTime()
    );
  };

  const getStatusBadge = () => {
    if (meeting.status === 'cancelled') {
      return <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-800">Cancelled</span>;
    }
    if (meeting.status === 'completed') {
      return <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-800">Completed</span>;
    }
    if (isOngoing()) {
      return <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">● Live</span>;
    }
    if (isTodayMeeting) {
      return <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-800">Today</span>;
    }
    return <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800">Upcoming</span>;
  };

  return (
    <Link href={`/user/meeting-link/${meeting.id}`}>
      <div className="group cursor-pointer rounded-xl border bg-white p-5 transition-all hover:border-blue-200 hover:shadow-md">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600">
                {meeting.title}
              </h3>
              {getStatusBadge()}
            </div>
            
            {meeting.description && (
              <p className="mt-1 line-clamp-1 text-sm text-slate-500">
                {meeting.description}
              </p>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span>{formatDate(meeting.meeting_date)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-slate-400" />
                <span>
                  {formatTime(meeting.start_time)} - {formatTime(meeting.end_time)}
                </span>
              </div>
              {meeting.created_by && (
                <div className="flex items-center gap-1.5">
                  <User className="h-4 w-4 text-slate-400" />
                  <span>{meeting.created_by.full_name}</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="ml-4 flex items-center">
            <ChevronRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function MeetingPage() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  async function loadMeetings() {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`/api/meetings?userId=${user.id}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to load meetings");
      }

      if (result.success && result.data) {
        // Sort meetings by date (newest first) and then by time
        const sortedMeetings = result.data.sort((a: Meeting, b: Meeting) => {
          const dateCompare = b.meeting_date.localeCompare(a.meeting_date);
          if (dateCompare !== 0) return dateCompare;
          return b.start_time.localeCompare(a.start_time);
        });
        setMeetings(sortedMeetings);
      } else {
        setMeetings([]);
      }
    } catch (error) {
      console.error("Error loading meetings:", error);
      setError(error instanceof Error ? error.message : "Failed to load meetings");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (user) {
      loadMeetings();
    } else {
      setLoading(false);
    }
  }, [user]);

  // Check if meeting is today
  const isToday = (dateString: string) => {
    const today = new Date().toISOString().split('T')[0];
    return dateString === today;
  };

  // Check if meeting is upcoming (future date)
  const isUpcoming = (dateString: string) => {
    const today = new Date().toISOString().split('T')[0];
    return dateString > today;
  };

  // Check if meeting is past
  const isPast = (dateString: string) => {
    const today = new Date().toISOString().split('T')[0];
    return dateString < today;
  };

  // Group meetings by status
  const getGroupedMeetings = () => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const currentTime = now.toTimeString().slice(0, 5);

    const upcoming: Meeting[] = [];
    const todayMeetings: Meeting[] = [];
    const past: Meeting[] = [];

    meetings.forEach(meeting => {
      if (meeting.status === 'cancelled') {
        past.push(meeting);
        return;
      }

      if (meeting.status === 'completed') {
        past.push(meeting);
        return;
      }

      if (meeting.meeting_date === today) {
        // Check if meeting time has passed
        if (meeting.end_time < currentTime) {
          past.push(meeting);
        } else {
          todayMeetings.push(meeting);
        }
      } else if (meeting.meeting_date > today) {
        upcoming.push(meeting);
      } else {
        past.push(meeting);
      }
    });

    // Sort within each group
    const sortByDateAndTime = (a: Meeting, b: Meeting) => {
      const dateCompare = a.meeting_date.localeCompare(b.meeting_date);
      if (dateCompare !== 0) return dateCompare;
      return a.start_time.localeCompare(b.start_time);
    };

    return {
      today: todayMeetings.sort(sortByDateAndTime),
      upcoming: upcoming.sort(sortByDateAndTime),
      past: past.sort((a, b) => {
        const dateCompare = b.meeting_date.localeCompare(a.meeting_date);
        if (dateCompare !== 0) return dateCompare;
        return b.start_time.localeCompare(a.start_time);
      })
    };
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
          <p className="text-slate-600">Loading meetings...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-6">
        <div className="max-w-md rounded-xl border border-red-200 bg-red-50 p-8 shadow">
          <div className="flex items-center gap-3 text-red-600">
            <AlertCircle className="h-8 w-8" />
            <h2 className="text-xl font-semibold">Error Loading Meetings</h2>
          </div>
          <p className="mt-2 text-red-600">{error}</p>
          <button
            onClick={loadMeetings}
            className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (meetings.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-6">
        <div className="max-w-md rounded-xl border bg-white p-8 shadow">
          <div className="flex flex-col items-center text-center">
            <Calendar className="h-16 w-16 text-slate-300" />
            <h2 className="mt-4 text-2xl font-semibold text-slate-700">
              No Meetings Found
            </h2>
            <p className="mt-2 text-slate-500">
              You don't have any meetings scheduled yet. Check back later for updates.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const grouped = getGroupedMeetings();

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">My Meetings</h1>
        <p className="mt-1 text-slate-500">
          {meetings.length} meeting{meetings.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Today's Meetings */}
      {grouped.today.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-slate-700">
            <span className="inline-block h-2 w-2 rounded-full bg-green-500"></span>
            Today
          </h2>
          <div className="grid gap-4">
            {grouped.today.map((meeting) => (
              <MeetingCard key={meeting.id} meeting={meeting} />
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Meetings */}
      {grouped.upcoming.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-slate-700">
            <span className="inline-block h-2 w-2 rounded-full bg-blue-500"></span>
            Upcoming
          </h2>
          <div className="grid gap-4">
            {grouped.upcoming.map((meeting) => (
              <MeetingCard key={meeting.id} meeting={meeting} />
            ))}
          </div>
        </div>
      )}

      {/* Past Meetings */}
      {grouped.past.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-slate-700">
            <span className="inline-block h-2 w-2 rounded-full bg-gray-400"></span>
            Past
          </h2>
          <div className="grid gap-4">
            {grouped.past.map((meeting) => (
              <MeetingCard key={meeting.id} meeting={meeting} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}