import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/mail";
import { welcomeTemplate } from "@/email/welcome";

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

await sendEmail({
  to: email,
  subject: subject || "Welcome to EdNexa",
  html: welcomeTemplate({
    name,
    message,
  }),
});

    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send email",
      },
      { status: 500 }
    );
  }
}