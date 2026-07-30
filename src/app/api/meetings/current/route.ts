import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: "User ID is required",
        },
        { status: 400 }
      );
    }

    // Get all meetings for the user
    const { data, error } = await supabase
      .from("meetings")
      .select(`
        *,
        creator:created_by (
          id,
          full_name,
          email
        ),
        user:user_id (
          id,
          full_name,
          email
        )
      `)
      .eq("user_id", userId)
      .in("status", ["scheduled", "ongoing"])
      .order("meeting_date", { ascending: true })
      .order("start_time", { ascending: true });

    if (error) throw error;

    // Find the current/upcoming meeting
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    
    let currentMeeting = null;
    
    if (data && data.length > 0) {
      // First, try to find today's meeting
      currentMeeting = data.find(m => m.meeting_date === today);
      
      // If no meeting today, get the next upcoming meeting
      if (!currentMeeting) {
        currentMeeting = data.find(m => m.meeting_date > today);
      }
      
      // If still no meeting, get the most recent one
      if (!currentMeeting && data.length > 0) {
        currentMeeting = data[0];
      }
    }

    return NextResponse.json({
      success: true,
      data: currentMeeting,
    });
  } catch (error: any) {
    console.error("Error fetching current meeting:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || "Internal Server Error",
      },
      { status: 500 }
    );
  }
}