import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import metaTags from "astro-meta-tags";
import { defineConfig } from "astro/config";
import Sonda from "sonda/vite";
import indexNow from "./src/integrations/indexNow";
import { config } from "./src/main";

export default defineConfig({
	site: config.site.url,
	build: {
		sourcemap: true,
	},

	trailingSlash: "always",

	prefetch: {
		defaultStrategy: "viewport",
		prefetchAll: true,
	},

	vite: {
		plugins: [tailwindcss(), Sonda()],
	},

	integrations: [
		mdx(),
		sitemap(),
		icon(),
		metaTags(),
		react(),

		indexNow({
			key: config.indexNow.key,
			// true для реального проекта!
			enabled: false,
		}),
	],

	output: "static",
});
