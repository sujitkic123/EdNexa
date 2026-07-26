import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error("RESEND_API_KEY is missing");

      return NextResponse.json(
        {
          success: false,
          message: "Email service is not configured.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();

    const { name, email, phone, subject, message } = body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, email and message are required.",
        },
        { status: 400 }
      );
    }

    const resend = new Resend(apiKey);

    console.log("Sending contact email...");
    console.log("API key exists:", !!apiKey);

    const { data, error } = await resend.emails.send({
      from: "EdNexa <onboarding@resend.dev>",
      to: ["ednexaonline@gmail.com"],
      replyTo: email.trim(),

      subject: `EdNexa Contact: ${subject || "General Enquiry"}`,

      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <h2>EdNexa New Contact Form Message </h2>

          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
          <p><strong>Subject:</strong> ${escapeHtml(
            subject || "General Enquiry"
          )}</p>

          <hr />

          <p><strong>Message:</strong></p>

          <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend API Error:", error);

      return NextResponse.json(
        {
          success: false,
          message: error.message || "Failed to send email.",
        },
        { status: 500 }
      );
    }

    console.log("Email sent successfully:", data);

    return NextResponse.json({
      success: true,
      message: "Message sent successfully.",
      id: data?.id,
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

function escapeHtml(value: string) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}



// import { NextResponse } from "next/server";
// import { Resend } from "resend";

// export async function POST(request: Request) {
//   try {
//     if (!process.env.RESEND_API_KEY) {
//       console.error("RESEND_API_KEY is missing");

//       return NextResponse.json(
//         {
//           success: false,
//           message: "Email service is not configured.",
//         },
//         { status: 500 }
//       );
//     }

//     if (!process.env.RESEND_CONTACT_TEMPLATE_ID) {
//       console.error("RESEND_CONTACT_TEMPLATE_ID is missing");

//       return NextResponse.json(
//         {
//           success: false,
//           message: "Email template is not configured.",
//         },
//         { status: 500 }
//       );
//     }

//     const body = await request.json();

//     const { name, email, phone, subject, message } = body;

//     if (
//       typeof name !== "string" ||
//       typeof email !== "string" ||
//       typeof message !== "string" ||
//       !name.trim() ||
//       !email.trim() ||
//       !message.trim()
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Name, email and message are required.",
//         },
//         { status: 400 }
//       );
//     }

//     const resend = new Resend(process.env.RESEND_API_KEY);

//     const { data, error } = await resend.emails.send({
//       from: "EdNexa <onboarding@resend.dev>",

//       to: ["ednexaonline@gmail.com"],

//       replyTo: email.trim(),

//       template: {
//         id: process.env.RESEND_CONTACT_TEMPLATE_ID,
//         variables: {
//           websiteName: "EdNexa",
//           name: name.trim(),
//           email: email.trim(),
//           phone: phone?.trim() || "Not provided",
//           subject: subject?.trim() || "General Enquiry",
//           message: message.trim(),
//         },
//       },
//     });

//     if (error) {
//       console.error("Resend error:", error);

//       return NextResponse.json(
//         {
//           success: false,
//           message: error.message || "Failed to send your message.",
//         },
//         { status: 500 }
//       );
//     }

//     console.log("Email sent successfully:", data?.id);

//     return NextResponse.json({
//       success: true,
//       message: "Message sent successfully.",
//     });
//   } catch (error) {
//     console.error("Contact API error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Something went wrong. Please try again.",
//       },
//       { status: 500 }
//     );
//   }
// }