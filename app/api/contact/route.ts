const fields = ["fname", "lname", "email", "phone", "message"] as const;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const valid = fields.every((f) => typeof body?.[f] === "string" && body[f].trim());
  if (!valid) {
    return Response.json({ error: "All fields are required." }, { status: 400 });
  }

  // TODO: deliver the message (SMTP, Resend, database...) and return 200.
  // Until then this must fail, so visitors are not told a lost message was sent.
  return Response.json({ error: "Message delivery is not configured." }, { status: 503 });
}
