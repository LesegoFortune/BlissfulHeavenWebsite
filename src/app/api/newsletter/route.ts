import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    // Optional Mailchimp integration (basic example)
    if (process.env.NEWSLETTER_PROVIDER === "mailchimp") {
      const apiKey = process.env.NEWSLETTER_API_KEY;
      const listId = process.env.NEWSLETTER_LIST_ID;
      const dataCenter = apiKey?.split("-")?.[1];
      if (!apiKey || !listId || !dataCenter) {
        return NextResponse.json(
          { error: "Newsletter not configured" },
          { status: 500 }
        );
      }
      const url = `https://${dataCenter}.api.mailchimp.com/3.0/lists/${listId}/members`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `apikey ${apiKey}`,
        },
        body: JSON.stringify({ email_address: email, status: "subscribed" }),
      });
      if (!res.ok) {
        const body = await res.text();
        return NextResponse.json(
          { error: body || "Mailchimp error" },
          { status: 500 }
        );
      }
    } else {
      // Simulate success when no provider configured
      await new Promise((r) => setTimeout(r, 300));
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
