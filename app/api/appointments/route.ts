import { NextRequest, NextResponse } from "next/server";
import { appendLeadToSheet } from "@/lib/leads-sheet";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      name,
      email,
      phone,
      date,
      locationId,
      locationName,
      message,
      captchaToken,
      pageUrl,
      pageName,
      section,
      utmSource,
      utmMedium,
      utmCampaign,
      utmTerm,
      utmContent,
      gclid,
    } = body;

    if (!name || !phone || !pageUrl) {
      return NextResponse.json(
        { success: false, message: "Name, phone and page URL are required." },
        { status: 400 }
      );
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      return NextResponse.json(
        { message: "Please enter a valid 10 digit phone number." },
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

    const baseUrl =
      process.env.NEXT_PUBLIC_API_BASE_URL ||
      "https://cms.eledenthospitals.com/wp-json/custom/v1";

    let wpOk = false;
    let wpMessage = "Failed to create appointment.";

    try {
      const wpRes = await fetch(`${baseUrl}/appointments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          date,
          locationId,
          message,
          pageUrl,
          pageName: pageName || section || "Website Appointment Form",
          section: section || pageName || "Website Appointment Form",
        }),
      });

      const wpData = await wpRes.json().catch(() => null);
      wpOk = wpRes.ok && wpData?.status !== false;
      wpMessage = wpData?.message || wpMessage;
    } catch (error) {
      console.error("Failed to reach WordPress appointments API:", error);
    }

    const sheetOk = await appendLeadToSheet({
      name,
      phone,
      email,
      message,
      section: section || pageName || "Contact Us Form",
      pageUrl: pageUrl || "",
      location: locationName || locationId || "",
      preferredDate: date,
      utmSource,
      utmMedium,
      utmCampaign,
      utmTerm,
      utmContent,
      gclid,
    });

    if (!wpOk || !sheetOk) {
      console.error("Appointment was not saved to every destination:", {
        appointmentSaved: wpOk,
        sheetSaved: sheetOk,
      });

      return NextResponse.json(
        {
          success: false,
          message: !wpOk
            ? wpMessage
            : "Appointment was created, but it could not be added to the appointment sheet.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Appointment submitted successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Appointment API error:", error);

    return NextResponse.json(
      { message: "Something went wrong while submitting the appointment." },
      { status: 500 }
    );
  }
}
