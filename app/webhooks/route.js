import { Webhook } from "standardwebhooks";

export async function POST(request) {
  const webhook = new Webhook(process.env.WEBHOOK_SECRET);
  const body = await request.text();
  let event;

  try {
    event = webhook.verify(body, Object.fromEntries(request.headers));
  } catch {
    return new Response(null, { status: 400 });
  }

  if (event.type === "message.received") {
    console.log(event.data.from, event.data.text?.body);
  }

  return new Response(null, { status: 200 });
}
