import { Client } from "@hubspot/api-client";

export interface Env {
  HUBSPOT_ACCESS_TOKEN: string;
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);

    if (url.pathname === "/contacts") {
      const hubspot = new Client({ accessToken: env.HUBSPOT_ACCESS_TOKEN });

      // Keep it simple: fetch first 5 contacts
      const data = await hubspot.crm.contacts.basicApi.getPage(5);

      return new Response(JSON.stringify(data, null, 2), {
        headers: { "content-type": "application/json" },
      });
    }

    return new Response(
      "OK. Try GET /contacts (requires HUBSPOT_ACCESS_TOKEN secret).",
      { status: 200 }
    );
  },
};
