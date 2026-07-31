import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Use service role key for server-side operations
const supabase = createClient(
  supabaseUrl || "",
  supabaseServiceKey || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

export async function POST(request: Request) {
  try {
    // Validate environment variables
    if (!supabaseUrl) {
      console.error("NEXT_PUBLIC_SUPABASE_URL is missing");
      return NextResponse.json(
        {
          success: false,
          message: "Database service is not configured.",
        },
        { status: 500 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    // Validate required fields
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, email and message are required.",
        },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    // Insert data into Supabase
    const { data, error } = await supabase
      .from("contacts")
      .insert({
        name: name.trim(),
        email: email.trim(),
        phone: phone?.trim() || null,
        subject: subject?.trim() || "General Enquiry",
        message: message.trim(),
        status: "new",
      })
      .select()
      .single();

    if (error) {
      console.error("Supabase insert error:", error);

      // Check for duplicate email or other constraint violations
      if (error.code === "23505") {
        return NextResponse.json(
          {
            success: false,
            message: "A message from this email has already been submitted. Please wait for our response.",
          },
          { status: 400 }
        );
      }

      return NextResponse.json(
        {
          success: false,
          message: error.message || "Failed to save your message. Please try again.",
        },
        { status: 500 }
      );
    }

    console.log("Contact saved successfully:", data.id);

    // Optional: You can add webhook or notification here
    // await sendNotificationEmail(data);

    return NextResponse.json({
      success: true,
      message: "Message sent successfully. Our team will get back to you soon.",
      data: {
        id: data.id,
        created_at: data.created_at,
      },
    });
  } catch (error) {
    console.error("Contact API exception:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}

// Optional: GET endpoint to fetch contacts (for admin panel)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "50");
    const offset = parseInt(searchParams.get("offset") || "0");
    const status = searchParams.get("status") || "new";

    // You should add authentication here
    // For now, this is a basic implementation

    const { data, error, count } = await supabase
      .from("contacts")
      .select("*", { count: "exact" })
      .eq("status", status)
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      console.error("Supabase fetch error:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Failed to fetch contacts.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data,
      pagination: {
        limit,
        offset,
        total: count,
      },
    });
  } catch (error) {
    console.error("GET contacts error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong.",
      },
      { status: 500 }
    );
  }
}

// Optional: PATCH endpoint to update contact status
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        {
          success: false,
          message: "Contact ID and status are required.",
        },
        { status: 400 }
      );
    }

    const validStatuses = ["new", "read", "replied", "archived"];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid status. Must be one of: " + validStatuses.join(", "),
        },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("contacts")
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Supabase update error:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Failed to update contact status.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Contact status updated successfully.",
      data,
    });
  } catch (error) {
    console.error("PATCH contact error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong.",
      },
      { status: 500 }
    );
  }
}

// Add this to your api/contact/route.ts file

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "Contact ID is required.",
        },
        { status: 400 }
      );
    }

    // Validate Supabase client
    if (!supabase) {
      return NextResponse.json(
        {
          success: false,
          message: "Database service is not configured.",
        },
        { status: 500 }
      );
    }

    // Delete the contact
    const { error } = await supabase
      .from("contacts")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Supabase delete error:", error);
      return NextResponse.json(
        {
          success: false,
          message: error.message || "Failed to delete contact.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Contact deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE contact error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}