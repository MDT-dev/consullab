import type { Config } from "tailwindcss";

const config: Config = {
	darkMode: ["class"],
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			spacing: {
				"72": "72px",
			},
			backgroundImage: {
				"gradient-custom":
					"linear-gradient(180deg, rgba(9, 22, 34, 0) 0%, #091622 82.56%)",
			},
			maxWidth: {
				"max-width-consullab": "90rem",
			},
			colors: {
				//colors cosullab
				SecondaryIcon500: {
					DEFAULT: "--SecondaryIcon500",
					foreground: "--SecondaryIcon500",
				},
				TonsCinza100: {
					DEFAULT: "hsl(var(--TonsCinza100))",
					foreground: "hsl(var(--TonsCinza100))",
				},
				primaryConsullab: {
					DEFAULT: "hsl(var(--primary-consullab))",
					foreground: "hsl(var(--primary-consullab))",
				},
				//______________________________________________
				background: "hsl(var(--background))",
				foreground: "hsl(var(--foreground))",
				card: {
					DEFAULT: "hsl(var(--card))",
					foreground: "hsl(var(--card-foreground))",
				},
				popover: {
					DEFAULT: "hsl(var(--popover))",
					foreground: "hsl(var(--popover-foreground))",
				},

				primary: {
					DEFAULT: "hsl(var(--primary))",
					foreground: "hsl(var(--primary-foreground))",
				},
				secondary: {
					DEFAULT: "hsl(var(--secondary))",
					foreground: "hsl(var(--secondary-foreground))",
				},
				muted: {
					DEFAULT: "hsl(var(--muted))",
					foreground: "hsl(var(--muted-foreground))",
				},
				accent: {
					DEFAULT: "hsl(var(--accent))",
					foreground: "hsl(var(--accent-foreground))",
				},
				destructive: {
					DEFAULT: "hsl(var(--destructive))",
					foreground: "hsl(var(--destructive-foreground))",
				},
				border: "hsl(var(--border))",
				input: "hsl(var(--input))",
				ring: "hsl(var(--ring))",
				chart: {
					"1": "hsl(var(--chart-1))",
					"2": "hsl(var(--chart-2))",
					"3": "hsl(var(--chart-3))",
					"4": "hsl(var(--chart-4))",
					"5": "hsl(var(--chart-5))",
				},
			},
			borderRadius: {
				lg: "var(--radius)",
				md: "calc(var(--radius) - 2px)",
				sm: "calc(var(--radius) - 4px)",
			},
			keyframes: {
				slide: {
					"0%": { transform: "translateX(100%)" },
					"100%": { transform: "translateX(-100%)" },
				},
				"accordion-down": {
					from: {
						height: "0",
					},
					to: {
						height: "var(--radix-accordion-content-height)",
					},
				},
				"accordion-up": {
					from: {
						height: "var(--radix-accordion-content-height)",
					},
					to: {
						height: "0",
					},
				},
			},
			animation: {
				"accordion-down": "accordion-down 0.2s ease-out",
				"accordion-up": "accordion-up 0.2s ease-out",
				slide: "slide 10s linear infinite",
			},
			fontFamily: {
				montserrat: ["var(--font-montserrat)"],
				inter: ["var(--font-inter)"],
				cormorantGaramond: ["var(--font-cormorantGaramond)"]
			},
		},
	},
	plugins: [
		require("tailwind-scrollbar-hide"),
		require("tailwindcss-animate"),
		require("@tailwindcss/typography"),
	],
};
export default config;
