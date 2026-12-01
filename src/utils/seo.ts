import { linkedIn, medium, instagram } from "@/utils/links";

export const siteUrl = "https://www.karankowshik.com";
export const siteName = "Karan Kowshik";
export const defaultTitle = "Karan Kowshik · Product Designer";
export const defaultDescription =
	"Karan Kowshik is a product designer in Bangalore, India. Case studies on B2B SaaS work, including a registration redesign that lifted conversion by over 60% and cut ad spend by about $2.5M a year.";
export const defaultOgImage = "/og";

export const sameAsLinks = [
	linkedIn,
	medium,
	"https://adplist.org/mentors/karan-kowshik",
	instagram,
];

// Sanity SEO titles sometimes already end in "| Karan Kowshik"; the root
// layout's title template adds it, so strip it here to avoid doubling.
export const stripSiteName = (title: string) =>
	title.replace(/\s*[|·-]\s*Karan Kowshik\s*$/i, "").trim();
