import { waitlistSchema } from "@/lib/validations";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid email" },
      { status: 400 },
    );
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    return Response.json(
      { error: "Waitlist isn't set up yet — email us instead." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(`${url}/rest/v1/waitlist`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ email: parsed.data.email }),
    });

    // 409 = duplicate email; already on the list counts as success
    if (!res.ok && res.status !== 409) {
      return Response.json(
        { error: "Something went wrong — try again in a minute." },
        { status: 502 },
      );
    }
  } catch {
    return Response.json(
      { error: "Something went wrong — try again in a minute." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
