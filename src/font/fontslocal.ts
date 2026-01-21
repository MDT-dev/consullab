import localFont from "next/font/local";
import { Cormorant_Garamond, Inter } from "next/font/google";

export const montserrat = localFont({
	src: [
		{
			path: "../../public/fonts/montserrat-medium.woff2",
			weight: "500",
			style: "normal",
		},
		{
			path: "../../public/fonts/montserrat-semiBold.woff2",
			weight: "600",
			style: "normal",
		},
		{
			path: "../../public/fonts/montserrat-bold.woff2",
			weight: "700",
			style: "normal",
		},
	],
	variable: "--font-montserrat",
	display: "swap",
	fallback: ["Helvetica", "Arial", "sans-serif"],
});

export const inter = Inter({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-inter",
});

export const cormorantGaramond = Cormorant_Garamond({
	subsets: ["latin"],
	display: "swap",
	weight: ["700"],
});
