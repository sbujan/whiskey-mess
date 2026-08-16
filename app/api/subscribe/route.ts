import { NextResponse } from "next/server";
import { subscribeToBeehiiv } from "@/lib/beehiiv";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: {
    email?: string;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    referring_site?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "That didn't pour right. Try again?" },
      { status: 400 }
    );
  }

  const email = body.email?.trim().toLowerCase() ?? "";
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "That doesn't look like an email address. One more try?" },
      { status: 400 }
    );
  }

  const clip = (value: unknown) =>
    typeof value === "string" ? value.slice(0, 200) : undefined;

  const result = await subscribeToBeehiiv({
    email,
    utm_source: clip(body.utm_source),
    utm_medium: clip(body.utm_medium),
    utm_campaign: clip(body.utm_campaign),
    referring_site: clip(body.referring_site),
  });

  if (result.status === "error") {
    return NextResponse.json({ error: result.message }, { status: 502 });
  }

  return NextResponse.json({ status: result.status });
}
