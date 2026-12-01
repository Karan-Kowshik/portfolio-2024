import { ImageResponse } from "next/og";

// Default 1200x630 link-preview image for LinkedIn, Slack, WhatsApp, etc.
// Project pages use their Sanity feature image instead.
export const runtime = "edge";

export function GET() {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					padding: "72px 80px",
					background:
						"radial-gradient(circle at 85% 40%, #d8b4fe 0%, #f0abfc 18%, #fda4af 32%, #ffffff 58%)",
					color: "#111827",
					fontFamily: "sans-serif",
				}}
			>
				<div style={{ display: "flex", flexDirection: "column", fontSize: 40, lineHeight: 1.05, fontWeight: 600 }}>
					<span>karan</span>
					<span>kowshik</span>
				</div>
				<div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
					<div style={{ fontSize: 68, fontWeight: 600, lineHeight: 1.1, maxWidth: 820 }}>
						Product Designer
					</div>
					<div style={{ fontSize: 30, color: "#4b5563" }}>
						B2B SaaS case studies · Bangalore, India
					</div>
				</div>
				<div style={{ fontSize: 26, color: "#5b21b6" }}>karankowshik.com</div>
			</div>
		),
		{ width: 1200, height: 630 }
	);
}
