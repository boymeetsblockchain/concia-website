/** Contact details and shared wording. Change them here, never inside a section. */
export const site = {
	name: 'Concia',
	/** One entry per sentence, so a line never breaks across two. */
	tagline: ['Every guest answered.', 'Every booking held.'],
	description:
		'Concia is the AI front desk for short-let apartments and small hotels. It answers guests on WhatsApp, holds their dates and confirms payment.',
	/** Digits only, with country code. Leave empty until the real number is known. */
	whatsapp: '',
	/** Leave empty until the real address is known. */
	email: '',
	demoMessage: "Hi, I'd like to book a demo of Concia."
};

/** Opens WhatsApp once a number is set. Until then, points at the contact box in the footer. */
export const demoHref = site.whatsapp
	? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.demoMessage)}`
	: '#contact';

export const nav = [
	{ label: 'How it works', href: '/#how-it-works' },
	{ label: 'House rules', href: '/#house-rules' },
	{ label: 'Questions', href: '/#questions' }
];
