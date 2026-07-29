import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const email = searchParams.get("email");

    let query = supabase
      .from("payment_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (status) {
      query = query.eq("payment_status", status);
    }

    if (email) {
      query = query.eq("user_email", email);
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch payment requests" },
        { status: 500 }
      );
    }

    return NextResponse.json({ data, count: data.length });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
import { NextRequest } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const plan = formData.get("plan") as string;
    const amount = formData.get("amount") as string;
    const transactionId = formData.get("transactionId") as string;
    const remarks = formData.get("remarks") as string;
    const screenshot = formData.get("screenshot") as File | null;

    // Validation
    if (!name || !email || !phone || !plan || !amount || !transactionId) {
      return NextResponse.json(
        { error: "All required fields must be filled" },
        { status: 400 }
      );
    }

    let screenshotUrl = null;

    // Upload screenshot to Cloudinary if provided
    if (screenshot) {
      const bytes = await screenshot.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadResult = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: "payment-screenshots",
            resource_type: "image",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        uploadStream.end(buffer);
      });

      screenshotUrl = (uploadResult as any).secure_url;
    }

    // Insert payment request into Supabase
    const { data, error } = await supabase
      .from("payment_requests")
      .insert({
        user_id: null, // Set this if you have authentication
        user_name: name,
        user_email: email,
        user_phone: phone,
        plan_name: plan,
        amount: parseFloat(amount),
        payment_method: "online",
        transaction_id: transactionId,
        screenshot_url: screenshotUrl,
        payment_status: "pending",
        remarks: remarks,
      })
      .select()
      .single();

    if (error) {
      console.error("Database error:", error);
      return NextResponse.json(
        { error: "Failed to save payment request" },
        { status: 500 }
      );
    }

    // Send email notification to admin (optional)
    // await sendEmailNotification(data);

    return NextResponse.json(
      { 
        message: "Payment request submitted successfully", 
        data,
        // Return the screenshot URL for confirmation
        screenshotUrl: screenshotUrl
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error processing payment request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { id, status, remarks, approved_by } = await request.json();

    if (!id || !status) {
      return NextResponse.json(
        { error: "ID and status are required" },
        { status: 400 }
      );
    }

    const updateData: any = {
      payment_status: status,
      updated_at: new Date().toISOString(),
    };

    if (status === "approved") {
      updateData.approved_by = approved_by;
      updateData.approved_at = new Date().toISOString();
    }

    if (remarks) {
      updateData.remarks = remarks;
    }

    const { data, error } = await supabase
      .from("payment_requests")
      .update(updateData)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Failed to update payment request" },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      message: "Payment request updated successfully", 
      data 
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}