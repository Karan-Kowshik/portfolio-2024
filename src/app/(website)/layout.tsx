import "./globals.css";

import ThemeProvider from "@/context/ThemeContext"; // Assuming the theme context is defined in "../context/ThemeContext"
import NavMenu from "@/components/NavMenu";
import Footer from "@/components/Footer";
import { Metadata } from "next";
import {
	defaultDescription,
	defaultOgImage,
	defaultTitle,
	sameAsLinks,
	siteName,
	siteUrl,
} from "@/utils/seo";

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: defaultTitle,
		template: `%s | ${siteName}`,
	},
	description: defaultDescription,
	openGraph: {
		type: "website",
		siteName,
		title: defaultTitle,
		description: defaultDescription,
		images: [{ url: defaultOgImage, width: 1200, height: 630 }],
	},
	twitter: {
		card: "summary_large_image",
		title: defaultTitle,
		description: defaultDescription,
		images: [defaultOgImage],
	},
	icons: {
		apple: "/apple-touch-icon.png",
	},
	manifest: "/site.webmanifest",
};

const personJsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: siteName,
	url: siteUrl,
	jobTitle: "Product Designer",
	address: {
		"@type": "PostalAddress",
		addressLocality: "Bangalore",
		addressCountry: "IN",
	},
	sameAs: sameAsLinks,
};
export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<head>
				<link
					href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap"
					rel="stylesheet"
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(personJsonLd),
					}}
				/>
			</head>
			<body className="text-neutral-900 dark:text-neutral-50">
				<ThemeProvider>
					<div className="transition-colors bg-randomColor-50 dark:bg-neutral-1000 duration-200">
						<NavMenu />
						<main>{children}</main>
						<Footer />
					</div>
				</ThemeProvider>
			</body>
		</html>
	);
}
