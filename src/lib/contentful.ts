// lib/contentfulClient.ts
import { createClient } from "contentful";

const contentfulClient = createClient({
	// biome-ignore lint/style/noNonNullAssertion: <explanation>
	space: process.env.CONTENTFUL_SPACE_ID!,
	// biome-ignore lint/style/noNonNullAssertion: <explanation>
	accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
	environment: process.env.CONTENTFUL_ENVIRONMENT || "master",
});

export default contentfulClient;
