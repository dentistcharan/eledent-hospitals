import { NextRequest, NextResponse } from "next/server";
import { appendLeadToSheet } from "@/lib/leads-sheet";
import { sendLeadEmail } from "@/lib/lead-email";

const ATTRIBUTION_FIELDS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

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
    } = body;

    let submittedUrl: URL | null = null;
    try {
      submittedUrl = pageUrl ? new URL(pageUrl) : null;
    } catch {
      submittedUrl = null;
    }

    const attribution = Object.fromEntries(
      ATTRIBUTION_FIELDS.map((field) => [
        field,
        String(
          body[field] ||
            submittedUrl?.searchParams.get(field) ||
            req.cookies.get(field)?.value ||
            "",
        ).slice(0, 500),
      ]),
    ) as Record<(typeof ATTRIBUTION_FIELDS)[number], string>;
    const submissionId = crypto.randomUUID();

    if (!name || !phone || !captchaToken) {
      return NextResponse.json(
        { message: "Name, phone and captcha are required." },
        { status: 400 },
      );
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      return NextResponse.json(
        { message: "Please enter a valid 10 digit phone number." },
        { status: 400 },
      );
    }

    const secretKey = process.env.RECAPTCHA_SECRET_KEY;

    if (!secretKey) {
      return NextResponse.json(
        { message: "reCAPTCHA secret key is missing on server." },
        { status: 500 },
      );
    }

    const captchaVerifyRes = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: secretKey,
          response: captchaToken,
        }).toString(),
      },
    );

    const captchaVerifyData = await captchaVerifyRes.json();

    if (!captchaVerifyData.success) {
      return NextResponse.json(
        {
          message: "reCAPTCHA verification failed.",
          errors: captchaVerifyData["error-codes"] || [],
        },
        { status: 400 },
      );
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_API_BASE_URL ||
      "https://cms.eledenthospitals.com/wp-json/custom/v1";

    let wpMessage = "Failed to create appointment.";

    const [wpResult, sheetOk] = await Promise.all([
      fetch(`${baseUrl}/appointments`, {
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
          pageName,
          ...attribution,
          submissionId,
        }),
      })
        .then(async (wpRes) => {
          const wpData = await wpRes.json().catch(() => null);
          if (wpData?.message) wpMessage = wpData.message;
          return wpRes.ok && wpData?.status !== false;
        })
        .catch((error) => {
          console.error("Failed to reach WordPress appointments API:", error);
          return false;
        }),
      appendLeadToSheet({
        name,
        phone,
        email,
        message,
        pageName: pageName || "Website Form",
        pageUrl: pageUrl || "",
        preferredDate: date,
        ...attribution,
        submissionId,
      }),
      sendLeadEmail({
        name,
        phone,
        email,
        message,
        pageName: pageName || "Website Form",
        pageUrl: pageUrl || "",
        locationId,
      }),
    ]);

    const wpOk = wpResult;

    if (!wpOk && !sheetOk) {
      return NextResponse.json({ message: wpMessage }, { status: 502 });
    }

    const callLocation = String(locationName || locationId || "").trim();
    if (callLocation) {
      try {
        const callResponse = await fetch(new URL("/api/click-to-call", req.url), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customer: phone,
            locationId: callLocation,
          }),
          cache: "no-store",
        });

        if (!callResponse.ok) {
          const callError = await callResponse.text();
          console.error("Failed to initiate DeepCall:", callError);
        }
      } catch (callError) {
        // The lead is already saved, so a telephony outage must not turn a
        // successful form submission into an error for the customer.
        console.error("Error initiating DeepCall:", callError);
      }
    }

    return NextResponse.json(
      { success: true, message: "Appointment submitted successfully." },
      { status: 200 },
    );
  } catch (error) {
    console.error("Appointment API error:", error);

    return NextResponse.json(
      { message: "Something went wrong while submitting the appointment." },
      { status: 500 },
    );
  }
}
