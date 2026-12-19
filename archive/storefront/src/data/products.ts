export interface Product {
	id: string;
	title: string;
	description: string;
	price: string;
	badge?: string;
	imageUrl?: string;
	actionText: string;
	actionUrl: string;
	featured?: boolean;
	perks?: string[];
}

export const products: Product[] = [
	{
		id: 'premium-themes',
		title: 'Lonus Pro: Premium Themes',
		description:
			'Lonus is a customizable link-in-bio web app. Premium themes are built into the app and unlock instantly when you enter your license key. Pay what you want — suggested $1.99.',
		price: 'From $0',
		badge: 'Pay What You Want',
		actionText: 'Get License Key',
		actionUrl: 'https://dodo.pe/2ay9qsuyp2u',
		featured: true,
		perks: [
			'Lifetime Premium License Key — delivered instantly via Dodo Payments',
			'Unlocks all built-in premium themes inside the Lonus app',
			'Unlocks Custom CSS & personal theme styling',
			'Discord Supporter Role — granted automatically on purchase',
		],
	},
];
