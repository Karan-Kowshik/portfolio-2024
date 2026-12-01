import { MetadataRoute } from "next";
import { client } from "sanity/lib/client";
import { siteUrl } from "@/utils/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const projects = await client.fetch<{ slug: string; _updatedAt: string }[]>(
		`*[_type == "projects" && defined(slug.current)]{ "slug": slug.current, _updatedAt }`
	);

	return [
		{ url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
		{ url: `${siteUrl}/work`, changeFrequency: "monthly", priority: 0.8 },
		{ url: `${siteUrl}/contact`, changeFrequency: "yearly", priority: 0.5 },
		...projects.map(p => ({
			url: `${siteUrl}/projects/${p.slug}`,
			lastModified: new Date(p._updatedAt),
			changeFrequency: "yearly" as const,
			priority: 0.7,
		})),
	];
}
