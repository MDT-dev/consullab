import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		domains: [
			"via.placeholder.com",
			"images.ctfassets.net",
			"eu-west-2.graphassets.com",
		],
		unoptimized: true,
		path: "https://via.placeholder.com/",
	},
};

export default withNextIntl(nextConfig);
