type SubscribeInput = {
  email: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  referring_site?: string;
};

export type SubscribeResult =
  | { status: "subscribed" }
  | { status: "already" }
  | { status: "error"; message: string };

/**
 * beehiiv API v2: POST /publications/{id}/subscriptions
 * https://developers.beehiiv.com/api-reference/subscriptions/create
 */
export async function subscribeToBeehiiv(
  input: SubscribeInput
): Promise<SubscribeResult> {
  const apiKey = process.env.BEEHIIV_API_KEY;
  const publicationId = process.env.BEEHIIV_PUBLICATION_ID;

  if (!apiKey || !publicationId) {
    // Local preview without keys: pretend success so the /thanks flow is testable.
    // In production a missing key must fail loudly, not swallow signups.
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[beehiiv] BEEHIIV_API_KEY / BEEHIIV_PUBLICATION_ID not set — mocking success (dev only)."
      );
      return { status: "subscribed" };
    }
    console.error("[beehiiv] Missing BEEHIIV_API_KEY or BEEHIIV_PUBLICATION_ID");
    return {
      status: "error",
      message: "Signup is misconfigured on our end. Try again later.",
    };
  }

  const res = await fetch(
    `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: input.email,
        send_welcome_email: true,
        reactivate_existing: true,
        utm_source: input.utm_source,
        utm_medium: input.utm_medium,
        utm_campaign: input.utm_campaign,
        referring_site: input.referring_site,
      }),
    }
  );

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error(`[beehiiv] ${res.status}: ${body}`);
    return {
      status: "error",
      message: "That didn't pour right. Try again?",
    };
  }

  const json = (await res.json().catch(() => null)) as {
    data?: { status?: string };
  } | null;

  // A brand-new double-opt-in subscriber comes back "validating"/"pending";
  // an existing confirmed subscriber comes back "active".
  if (json?.data?.status === "active") {
    return { status: "already" };
  }
  return { status: "subscribed" };
}
