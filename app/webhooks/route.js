import { verifyWebhook, WebhookVerificationError } from "@airboxhq/api";

export async function POST(request) {
  let event;

  try {
    event = await verifyWebhook(await request.text(), request.headers);
  } catch (error) {
    return new Response(null, { status: error instanceof WebhookVerificationError ? 400 : 500 });
  }

  if (event.type === "message.received") {
    console.log(event.data.from, event.data.text?.body);
  }

  return new Response(null, { status: 200 });
}
