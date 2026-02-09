import { config } from "@/main";
import type { APIRoute } from "astro";

const formatted = new Intl.DateTimeFormat("ru-RU", {
	day: "2-digit",
	month: "short",
	year: "numeric",
}).format(new Date());

const getHumansTxt = (site: URL) => `

/* Команда */
Имена: ${config.site.OG.author}
Роли: Developer & Designer
Контакты: ${site}

/* Сайт */
Название: ${config.site.OG.site_name}
Ссылка: ${site}
Локализация: ${config.site.OG.locale}
Последнее обновление: ${formatted}

/* Технологии */
Astro
TypeScript,
JavaScript
Tailwind
HTML
CSS
и прочая хрень

/* Заметка */
Сделано с душой...

`;

export const GET: APIRoute = ({ site }) => {
	return new Response(getHumansTxt(site!), {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
};
