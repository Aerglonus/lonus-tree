import type * as brands from '@fortawesome/free-brands-svg-icons';
import picture from './assets/profile.jpg';

export const profile = {
	picture,
	name: 'Lonus',
	bio: 'Building open-source tools for the web.',
	email: 'support@hatsalsa.com',
};

export const page = {
	title: `${profile.name} | Portfolio & Social Links`,
	favicon: '/favicon.ico',
	headings: {
		project: 'Featured project',
		projects: 'Featured projects',
		socials: 'Find me online',
	},
};

const patterns = {
	dots: 'radial-gradient(var(--colors-dots) var(--background-dotSize), transparent calc(var(--background-dotSize) + 0.25px))',
	grid: 'linear-gradient(var(--colors-dots) 1px, transparent 1px), linear-gradient(90deg, var(--colors-dots) 1px, transparent 1px)',
};

export const theme = {
	background: {
		pattern: patterns.dots, // patterns.grid, 'none' or a CSS background image
		dotSize: '0.75px',
		spacing: '18px',
	},
	colors: {
		background: '#faf6ed',
		dots: '#dfd7c9',
		text: '#2b2520',
		bio: '#60564c',
		divider: '#ccc2b4',
		accent: '#df5127',
		portraitRing: '#fffdf7',
		portraitShadow: '#302b25',
		social: '#fffdf8',
		socialHover: '#ffe3c7',
		outline: '#302921',
		project: '#ffdbab',
		button: '#302921',
		buttonText: '#ffffff',
	},
	fonts: {
		// Set google to a family name like 'Inter', or leave it empty for local fonts.
		body: { google: '', fallback: "'Segoe UI', system-ui, sans-serif" },
		titles: { google: '', fallback: 'Georgia, serif' },
		headings: { google: '', fallback: 'Consolas, monospace' },
	},
	fontSizes: {
		name: '46px',
		bio: '16px',
		heading: '12px',
		projectTitle: '34px',
		description: '14px',
		button: '13px',
		social: '17px',
		email: '14px',
		mobileProjectTitle: '7vw',
		mobileDescription: '13px',
		mobileButton: '12px',
	},
	fontWeights: {
		name: 700,
		bio: 400,
		heading: 700,
		projectTitle: 700,
		description: 400,
		button: 600,
		social: 600,
		email: 500,
	},
	lineHeights: {
		body: 1.5,
		name: 1.15,
		heading: 1.4,
		projectTitle: 1.25,
	},
	letterSpacing: {
		body: 'normal',
		titles: '-0.05em',
		heading: '0.13em',
	},
	sizes: {
		pageMaxWidth: '480px',
		portrait: '100px',
		projectMinHeight: '162px',
		buttonMinHeight: 'auto',
		socialMinHeight: '56px',
	},
	iconSizes: {
		portraitAccent: '35px',
		social: '22px',
		socialArrow: '20px',
		projectArrow: '1em',
		email: '18px',
	},
	spacing: {
		pageTop: 'clamp(28px, 5vh, 66px)',
		pageSides: '18px',
		pageBottom: '30px',
		nameTop: '17px',
		nameBottom: '4px',
		sectionTop: '26px',
		sectionBottom: '11px',
		dividerGap: '14px',
		projectGap: '16px',
		projectPadding: '12px clamp(16px, 5vw, 26px)',
		buttonTop: '16px',
		buttonPadding: '7px 15px',
		arrowGap: '5px',
		socialGap: '13px',
		socialPadding: '0 20px',
		footerTop: '26px',
		emailGap: '8px',
		mobileButtonTop: '10px',
		mobileButtonPadding: '6px 11px',
	},
	borderWidths: {
		portrait: '2px',
		project: '2px',
		button: '0',
		social: '1.5px',
	},
	borderRadius: {
		portrait: '50%',
		project: '19px',
		button: '30px',
		social: '15px',
	},
	shadows: {
		portrait: '0 0 0 4px var(--colors-portraitRing), 0 3px 0 4px var(--colors-portraitShadow)',
		project: '0 4px var(--colors-outline)',
		button: 'none',
		social: '0 3px var(--colors-outline)',
		socialActive: '0 1px currentColor',
	},
	hover: {
		project: 'translateY(-3px)',
		social: 'none',
		emailDecoration: 'underline',
	},
	pressed: {
		social: 'translateY(2px)',
	},
	transitions: {
		project: 'transform 150ms ease',
		social: 'none',
	},
	// Try 'fadeIn 300ms ease-out' or 'riseIn 400ms ease-out 100ms backwards'.
	animations: {
		profile: 'none',
		projects: 'none',
		socials: 'none',
		footer: 'none',
	},
	landscape: {
		skyTop: '#ffce98',
		skyBottom: '#fff1cc',
		sun: '#e9552b',
		clouds: '#fff1cb',
		birds: '#47362b',
		distantRidge: '#eb9659',
		middleRidge: '#c55e38',
		nearRidge: '#723e32',
		forest: '#283833',
		trees: '#1c2725',
	},
};

export const socials: Social[] = [
	{
		name: 'GitHub',
		url: 'https://sh.hatsalsa.com/github',
		icon: 'faGithub',
		enabled: true,
	},
	{
		name: 'Threads',
		url: 'https://sh.hatsalsa.com/threads',
		icon: 'faThreads',
		enabled: true,
	},
	{
		name: 'X / Twitter',
		url: 'https://sh.hatsalsa.com/twitter',
		icon: 'faXTwitter',
		enabled: true,
	},
	{
		name: 'Instagram',
		url: 'https://sh.hatsalsa.com/instagram',
		icon: 'faInstagram',
		enabled: true,
	},
];

export const projects: Project[] = [
	{
		name: 'Evensufy',
		description: 'Subscribe to Twitch EventSub notifications',
		url: 'https://github.com/hatsalsa/Evensufy',
		buttonText: 'View on GitHub',
		featured: true,
	},
];

export interface Social {
	name: string;
	url: string;
	icon: Exclude<keyof typeof brands, 'fab' | 'prefix'>;
	enabled: boolean;
}

export interface Project {
	name: string;
	description: string;
	url: string;
	buttonText: string;
	featured: boolean;
}
