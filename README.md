# Airbox Next.js example

Send WhatsApp and Instagram messages with [Airbox](https://github.com/airboxhq) from a Next.js route handler (App Router): one REST API for both. The example sends on WhatsApp. To send on Instagram, set `channel` to `instagram` and `to` to the `from` of the customer's message.

## Run it

1. Get a test key: sign up at `<SIGNUP_URL>`. A test key sends to a simulator, so nothing reaches a real phone.
2. Put it in the environment:

   ```bash
   export AIRBOX_API_KEY=your-test-key
   ```

3. Install and start the dev server:

   ```bash
   npm install
   npm run dev
   ```

Then send a message:

```bash
curl -X POST http://localhost:3000/api/send-text
```

## License

MIT
