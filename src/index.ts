export interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Simple API example — extend as needed
    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        service: "moba-web",
        ts: new Date().toISOString(),
      });
    }

    // Serve static assets from /public
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
