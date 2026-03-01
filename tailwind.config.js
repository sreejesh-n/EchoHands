/** @type {import('tailwindcss').Config} */
module.exports = {
    // NOTE: Update this to include the paths to all files that contain Nativewind classes.
    content: [
        "./app/**/*.{js,jsx,ts,tsx}",
        "./components/**/*.{js,jsx,ts,tsx}",
    ],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: '#5139F6',
                secondary: '#9711FA',
                accent: '#4F39F6',
                light: {
                    100: '#F7F5FB',
                    200: '#90A1B9',
                    300: '#E9E3F5',
                },
                dark: {
                    100: '#2A3650',
                    200: '#1C273C',
                    300: '#0F172B',
                },
            },
        },
    },
    plugins: [],
}