export const revalidate = 120;
import ProjectList from "@/components/ProjectList";
import { Projects } from "@/utils/types";
import { Metadata } from "next";
import React from "react";
import { client } from "sanity/lib/client";
export const metadata: Metadata = {
	title: "Work",
	description:
		"Product design case studies by Karan Kowshik: registration redesigns, partner portals and an endpoint-backup SaaS product shipped with Dell.",
	alternates: { canonical: "/work" },
};
const page = async () => {
	const projects = await client.fetch<Projects[]>(`
		*[_type == "projects"]|order(orderRank){
			_id,
			name,
			slug,
			summaryPoints,
			featureImage,
			titleSummary,
		}
	`);
	return (
		<div className="my-14 container px-5">
			<h1 className="text-5.5xl font-medium my-14">All work</h1>
			<ProjectList projects={projects} />
		</div>
	);
};

export default page;
