/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{html,js,ts,jsx,tsx}",
        "./index.html"
    ],
    theme: {
        extend: {
            colors: {
                'aixa-dark': '#001a2c',
                'aixa-blue': '#005bb7',
                'aixa-light': '#e0f2fe',
                'brand-blue-dark': '#083461',
                'brand-blue-medium': '#0b4886',
                'brand-blue-light': '#116bc6',
                'brand-green-dark': '#0b8512',
                'brand-red-dark': '#8c0c16',
                'brand-blue-lightest': '#ecf4fd',
                'brand-blue-lightest2': '#fbfcfe',
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui'],
                montserrat: ['Montserrat', 'sans-serif'],
                carlito: ['Carlito', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
