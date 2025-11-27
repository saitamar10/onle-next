import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                'bg-dark': '#0a0a0f',
                'card-bg': '#12121a',
                'env': '#00ff88',
                'health': '#00d4ff',
                'society': '#a855f7',
                'security': '#ff6b35',
                'digital': '#ffd93d',
                'warning': '#ff4757',
            },
            fontFamily: {
                'heading': ['Archivo Black', 'sans-serif'],
                'body': ['DM Sans', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
export default config;
