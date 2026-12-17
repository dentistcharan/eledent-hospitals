import { NextRequest, NextResponse } from "next/server";
import { appendLeadToSheet } from "@/lib/leads-sheet";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      name,
      phone,
      email,
      message,
      section,
      pageUrl,
      captchaToken,
      utmSource,
      utmMedium,
      utmCampaign,
      utmTerm,
      utmContent,
      gclid,
    } = body;

    if (!name || !phone || !section || !pageUrl) {
      return NextResponse.json(
        { success: false, message: "Name, phone, section and page URL are required." },
        { status: 400 }
      );
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid 10 digit phone number." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const secretKey = process.env.RECAPTCHA_SECRET_KEY;

    if (secretKey) {
      if (!captchaToken) {
        return NextResponse.json(
          { success: false, message: "reCAPTCHA verification is required." },
          { status: 400 }
        );
      }

      const captchaVerifyRes = await fetch(
        "https://www.google.com/recaptcha/api/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: secretKey,
            response: captchaToken,
          }).toString(),
        }
      );

      const captchaVerifyData = await captchaVerifyRes.json();

      if (!captchaVerifyData.success) {
        return NextResponse.json(
          {
            success: false,
            message: "reCAPTCHA verification failed.",
            errors: captchaVerifyData["error-codes"] || [],
          },
          { status: 400 }
        );
      }
    }

    const saved = await appendLeadToSheet({
      name,
      phone,
      email,
      message,
      section,
      pageUrl,
      utmSource,
      utmMedium,
      utmCampaign,
      utmTerm,
      utmContent,
      gclid,
    });

    const baseUrl =
      process.env.NEXT_PUBLIC_API_BASE_URL ||
      "https://cms.eledenthospitals.com/wp-json/custom/v1";

    let appointmentSaved = false;
    let appointmentMessage = "Could not create the appointment.";

    try {
      const appointmentRes = await fetch(`${baseUrl}/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          message,
          pageUrl,
          pageName: section,
          section,
        }),
      });

      const appointmentData = await appointmentRes.json().catch(() => null);
      appointmentSaved =
        appointmentRes.ok && appointmentData?.status !== false;
      appointmentMessage = appointmentData?.message || appointmentMessage;
    } catch (error) {
      console.error("Failed to reach WordPress appointments API:", error);
    }

    if (!appointmentSaved || !saved) {
      console.error("Lead was not saved to every destination:", {
        appointmentSaved,
        sheetSaved: saved,
      });

      return NextResponse.json(
        {
          success: false,
          message: !appointmentSaved
            ? appointmentMessage
            : "Appointment was created, but it could not be added to the leads sheet.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Lead submitted successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Leads API error:", error);

    return NextResponse.json(
      { success: false, message: "Something went wrong while submitting your request." },
      { status: 500 }
    );
  }
}
