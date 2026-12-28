/** @type {import('tailwindcss').Config} */
module.exports = {
	// Follows the system preference by default (no JS needed); an explicit
	// override from the toggle adds .light or .dark on <html>.
	darkMode: ['variant', [
		'@media (prefers-color-scheme: dark) { &:not(.light *) }',
		'&:is(.dark *)',
	]],
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		backgroundSize: {
			'gradient-dashed': '20px 2px, 100% 2px',
		},
		extend: {
			boxShadow: {
				'pacamara-shadow': '0px 25px 50px -12px rgba(0, 0, 0, 0.3)',
			},
			fontFamily: {
				'pacamara-inter': ['"Inter"', 'sans-serif'],
				'pacamara-space': ['"Space Grotesk"', 'sans-serif'],
			},
			colors: {
				'pacamara-primary': '#003049',
				'pacamara-secondary': '#B2A4FF',
				'pacamara-accent': '#FFB4B4',
				// Darker tones of the pastel accents for text on light backgrounds (WCAG AA).
				'pacamara-secondary-ink': '#5B4CCC',
				'pacamara-accent-ink': '#BE185D',
				'pacamara-dark': '#000E14',
				'pacamara-white': '#ffffff',
			},
			aspectRatio: {
				'9/10': '9 / 16',
			},
		},
	},
	plugins: [
		require('@tailwindcss/typography'),
	],
}
