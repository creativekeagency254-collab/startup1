import type { Config } from "tailwindcss";

export default {
    darkMode: ["class"],
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0F5BB5',
                    light: '#2B74D1',
                    dark: '#0A4A99',
                },
                success: {
                    DEFAULT: '#17A673',
                    light: '#2DBB8A',
                    dark: '#118A5F',
                },
                neutral: {
                    bg: '#F6F7FB',
                    surface: '#FFFFFF',
                    text: '#0B1220',
                    muted: '#586070',
                },
                escrow: {
                    bg: '#E6F8F3',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
            },
            fontSize: {
                h1: ['48px', { lineHeight: '1.2', fontWeight: '700' }],
                h2: ['36px', { lineHeight: '1.3', fontWeight: '600' }],
                h3: ['24px', { lineHeight: '1.4', fontWeight: '600' }],
                body: ['16px', { lineHeight: '1.6', fontWeight: '400' }],
                small: ['14px', { lineHeight: '1.5', fontWeight: '400' }],
                ui: ['13px', { lineHeight: '1.4', fontWeight: '500' }],
            },
            borderRadius: {
                card: '16px',
                button: '12px',
            },
            boxShadow: {
                card: '0 8px 24px rgba(10,20,40,0.06)',
                focus: '0 0 0 3px rgba(15,91,181,0.25)',
            },
            spacing: {
                '8': '8px',
                '16': '16px',
                '24': '24px',
                '32': '32px',
                '48': '48px',
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
} satisfies Config;
