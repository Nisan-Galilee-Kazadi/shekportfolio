/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#FFC83D',
                dark: '#1A1A1A',
                light: '#F5F5F5',
            },
            fontFamily: {
                sans: ['"Outfit"', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
