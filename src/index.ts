interface AssetsFetcher {
	fetch(input: Request | URL | string, init?: RequestInit): Promise<Response>;
}

interface Env {
	ASSETS: AssetsFetcher;
}

const CANONICAL_HOST = "nahboard.com";

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);

		if (url.hostname === `www.${CANONICAL_HOST}`) {
			url.hostname = CANONICAL_HOST;
			url.protocol = "https:";
			return Response.redirect(url.toString(), 301);
		}

		const assetResponse = await env.ASSETS.fetch(request);
		const headers = new Headers(assetResponse.headers);
		headers.set("X-Content-Type-Options", "nosniff");
		headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
		headers.set("X-Frame-Options", "SAMEORIGIN");

		return new Response(assetResponse.body, {
			status: assetResponse.status,
			statusText: assetResponse.statusText,
			headers,
		});
	},
};
