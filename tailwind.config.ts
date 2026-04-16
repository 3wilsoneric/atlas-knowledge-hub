import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                red: "#C1272D",
                navy: "#003D5B",
                teal: "#00A7B5",
                ink: "#1a1a1a",
                ink2: "#4a4a4a",
                ink3: "#6a6a6a",
                border: "#E0E0E0",
                bg: "#FFFFFF",
                light: "#F8F9FA",
                cream: "#FAFAF8",
            },
            fontFamily: {
                serif: ["Charter", "Georgia", "serif"],
                mono: ["IBM Plex Mono", "Courier New", "monospace"],
                sans: ["Inter", "-apple-system", "sans-serif"],
            },
        },
    },
    plugins: [],
};

export default config;