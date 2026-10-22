import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, userId, reason } = body || {};

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { success: false, error: "A valid email address is required." },
        { status: 400 }
      );
    }

    const refId = `DEL-${Math.floor(100000 + Math.random() * 900000)}`;
    const timestamp = new Date().toISOString();

    console.log("==========================================");
    console.log("🗑️ NEW ACCOUNT DELETION REQUEST RECEIVED:");
    console.log("Ref ID:    ", refId);
    console.log("Timestamp: ", timestamp);
    console.log("Email:     ", email);
    console.log("User ID:   ", userId || "N/A");
    console.log("Reason:    ", reason || "No reason specified");
    console.log("==========================================");

    return NextResponse.json({
      success: true,
      refId,
      email,
      message: "Your deletion request has been submitted successfully. Please allow up to 7 business days.",
      timestamp,
    });
  } catch (err) {
    console.error("Error processing deletion request:", err);
    return NextResponse.json(
      { success: false, error: "Internal server error. Please try again or email support@anayasoftware.in." },
      { status: 500 }
    );
  }
}
