import { Airbox } from "@airboxhq/api";

const client = new Airbox(process.env.WHATSAPP_API_KEY);

export async function POST() {
  const { data, error } = await client.messages.send({
    to: "+77011234567",
    channel: "whatsapp",
    type: "text",
    text: {
      body: "Hello! Your order #1042 is ready, and you can pick it up today until 8 pm.",
    },
  }, { idempotencyKey: "order-1042" });

  if (error) {
    throw new Error(`${error.code}: ${error.message} (${error.requestId})`);
  }

  return Response.json(data);
}
