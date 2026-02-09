import type { APIRoute } from "astro";

const getAiTxt = (site: URL) => `
# AI usage policy

AI-Content: allowed
AI-Search: allowed
AI-Citation: allowed
AI-Summarization: allowed

AI-Training: disallowed
AI-Datasets: disallowed

AI-Attribution: required
AI-Attribution-URL: ${site.href}

Content-License: CC-BY-4.0

Policy-Version: 1.0
Policy-Updated: 2026-02-01
`;

export const GET: APIRoute = ({ site }) => {
  return new Response(getAiTxt(site!), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
