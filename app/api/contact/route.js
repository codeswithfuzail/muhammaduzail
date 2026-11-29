import { submitContactMessage } from "../../../lib/contact/server";

const MAX_BODY_BYTES = 16 * 1024;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonError(message, status) {
  return Response.json({ error: message }, { status });
}

export async function POST(request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return jsonError("This request is not allowed.", 403);
      }
    } catch {
      return jsonError("This request is not allowed.", 403);
    }
  }

  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return jsonError("The request must use JSON.", 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonError("The submitted message is too large.", 413);
  }

  let rawBody;
  try {
    rawBody = await request.text();
  } catch {
    return jsonError("The request body could not be read.", 400);
  }
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return jsonError("The submitted message is too large.", 413);
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return jsonError("The request body must contain valid JSON.", 400);
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return jsonError("Please provide your name, email, subject, and message.", 400);
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const subject = typeof payload.subject === "string" ? payload.subject.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const honeypot = typeof payload.website === "string" ? payload.website.trim() : "";

  if (honeypot) {
    return Response.json({ ok: true, message: "Thank you! Your message has been submitted successfully." }, { status: 202 });
  }
  if (
    !name || name.length > 100 ||
    !email || email.length > 254 || !EMAIL_PATTERN.test(email) ||
    !subject || subject.length > 180 ||
    !message || message.length > 5000 ||
    [name, email, subject, message].some((value) => value.includes("\u0000"))
  ) {
    return jsonError("Please enter a name, valid email, subject, and message within the listed limits.", 400);
  }

  try {
    const result = await submitContactMessage(request, { name, email, subject, message });
    if (result.limited) {
      return jsonError("Please wait a moment before sending another message.", 429);
    }
    return Response.json({
      ok: true,
      message: "Thank you! Your message has been submitted successfully.",
    }, { status: 201 });
  } catch (error) {
    if (error.message === "MongoDB is not configured.") {
      return jsonError("The contact service is temporarily unavailable. Please try again later.", 503);
    }
    console.error("Contact message could not be saved.");
    return jsonError("We couldn’t submit your message. Please try again later.", 503);
  }
}
