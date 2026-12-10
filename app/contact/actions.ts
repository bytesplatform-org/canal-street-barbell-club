"use server";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "reply" | "message", string>>;
  values?: { name: string; reply: string; topic: string; message: string };
};

const TOPICS = ["Membership", "Sauna", "Personal training", "Merch", "Something else"];

/**
 * Delivers a message from the contact page.
 *
 * Messages are POSTed as JSON to CONTACT_WEBHOOK_URL (a Zapier/Make/Slack/email
 * webhook the club controls). Until that's set, the form says so and points
 * people to the phone instead of pretending the message went through.
 */
export async function sendMessage(_prev: ContactState, form: FormData): Promise<ContactState> {
  const values = {
    name: String(form.get("name") ?? "").trim(),
    reply: String(form.get("reply") ?? "").trim(),
    topic: String(form.get("topic") ?? ""),
    message: String(form.get("message") ?? "").trim(),
  };

  // bots fill the hidden field; humans never see it
  if (String(form.get("company") ?? "")) return { status: "sent" };

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Tell us your name.";
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.reply);
  const isPhone = values.reply.replace(/\D/g, "").length >= 10;
  if (!isEmail && !isPhone) errors.reply = "Add an email or a phone number so we can get back to you.";
  if (values.message.length < 5) errors.message = "Write a short message.";
  if (values.message.length > 4000) errors.message = "Keep it under 4,000 characters.";
  if (Object.keys(errors).length) return { status: "error", errors, values };

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    return {
      status: "error",
      message: "Messages can't be sent from the website yet. Please call the club on 740-818-9907.",
      values,
    };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...values,
        topic: TOPICS.includes(values.topic) ? values.topic : "Something else",
        source: "canal-street-barbell-club website",
        sentAt: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return { status: "error", message: "That didn't go through. Try again, or call the club on 740-818-9907.", values };
  }

  return { status: "sent" };
}
