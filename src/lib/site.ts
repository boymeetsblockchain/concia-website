/** Contact details and shared wording. Change them here, never inside a section. */
export const site = {
	name: 'Concia',
	/** One entry per sentence, so a line never breaks across two. */
	tagline: ['Every guest answered.', 'Every booking held.'],
	description:
		'Concia is the AI front desk for short-let apartments and small hotels. It answers guests on WhatsApp, holds their dates and confirms payment.',
	/** The live address, such as https://example.com, with no slash at the end. Link previews need it. */
	url: '',
	/** Digits only, with country code and no leading 0, as wa.me needs. */
	whatsapp: '2348141889944',
	/** The same number, as people read it. */
	whatsappDisplay: '+234 814 188 9944',
	email: 'contact@concia.com',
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
