import type { APIRoute } from "astro";

const getRobotsTxt = (site: URL) => `
User-agent: *
Allow: /

Sitemap: ${new URL("sitemap-index.xml", site).href}
AI-Policy: ${new URL("ai.txt", site).href}
`;

export const GET: APIRoute = ({ site }) => {
	return new Response(getRobotsTxt(site!), {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
};
