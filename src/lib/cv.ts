// Content for the CV at cv.maxwilson.co.uk and the PDF made by `npm run cv`.
// Kept separate from content.ts on purpose, so the CV can change without touching the site.
// The role headlines and project summaries here are the CV's own, written for recruiters.

export interface CvRole {
	company: string;
	url: string;
	title: string;
	period: string;
	location: string;
	note?: string;
	summary: string;
	summaryLink?: { text: string; url: string };
	highlights: string[];
	stack: string[];
}

export interface CvProject {
	name: string;
	url: string;
	linkText: string;
	summary: string;
	stack: string[];
}

export const name = 'Max Wilson';
export const headline = 'Full stack software engineer';
export const location = 'Fife, Scotland';

// The phone number is never published: `npm run cv` adds it to the PDF from CV_PHONE in .env.
// Ways to reach Max first, then profiles, then the website. The PDF's phone number goes after the email.
export const contact = [
	{ label: 'me@maxwilson.co.uk', href: 'mailto:me@maxwilson.co.uk' },
	{ label: 'linkedin.com/in/maxjwilson-1', href: 'https://linkedin.com/in/maxjwilson-1' },
	{ label: 'github.com/MaxJW', href: 'https://github.com/MaxJW' },
	{ label: 'maxwilson.co.uk', href: 'https://maxwilson.co.uk' }
];

export const summary =
	"I have spent six years building software that people rely on, first in security and now in healthcare. I love taking a feature from the data model all the way to how it's presented. Outside work I build the things my friends and I use, from a meal planner and an event organiser to a fantasy league for unreleased Steam games.";

export const experience: CvRole[] = [
	{
		company: 'Hertility Health',
		url: 'https://hertilityhealth.com/',
		title: 'Full stack developer',
		period: 'Oct 2024 – now',
		location: 'Remote (London)',
		summary:
			'Building the apps and dashboards behind at-home hormone tests, personalised reports and follow-up care.',
		highlights: [
			"Built two new backend services: an event-driven service for patients' health plans, serving over 100,000 API requests a month, and a serverless partner integration (AWS Lambda, SQS, DynamoDB)",
			'Designed and built a real-time 3D virtual office from scratch (three.js, WebSockets, Node on AWS), replacing an existing subscription for the company',
			"Started the company's React component library, now used in 5 production apps, with Playwright visual regression tests and automated releases in GitHub Actions",
			'Ran mandatory AI training for all staff, and built the Claude Code plugins our engineers use to investigate bugs and write pull requests',
			'Wrote the spec for and owned the backend of a redesigned results report, serving over 10,000 report views a month with an error rate under 0.03%',
			'Shipped five e-commerce launches in one month, including a new clinical package taken from ticket to production in two working days'
		],
		stack: [
			'TypeScript',
			'React',
			'Next.js',
			'React Native',
			'GraphQL',
			'Node',
			'Postgres',
			'AWS',
			'Terraform',
			'three.js',
			'Shopify'
		]
	},
	{
		company: 'Adarma Security',
		url: 'https://adarma.com/',
		title: 'Software engineer',
		period: 'Mar 2021 – Sep 2024',
		location: 'Edinburgh, hybrid',
		note: 'IT intern here in summer 2019',
		summary: 'Developed Socket, a security platform for client risk and analyst threat response.',
		highlights: [
			'Built and led Socket Mission, managing a team of three developers through mentoring and one-to-ones. It lets organisations prioritise threat scenarios, check their coverage, and adapt their defences',
			'Developed Chronos, a serverless AWS app (Step Functions, Lambda, Python) automating joiner, mover and leaver workflows across Freshdesk, Azure AD, Jamf and AWS audit reports',
			'Built key components in Python for the move from Splunk Phantom to an in-house solution'
		],
		stack: ['Svelte', 'TypeScript', 'Go', 'Python', 'PostgreSQL', 'AWS']
	},
	{
		company: 'Let Tech Solutions',
		url: 'https://www.lettechsolutions.com/',
		title: 'Software developer',
		period: 'Jun 2020 – Mar 2021',
		location: 'Edinburgh',
		summary:
			'Built and launched MyRentalCV, a lettings platform matching tenants with letting agents.',
		summaryLink: { text: 'MyRentalCV', url: 'https://www.myrentalcv.com/' },
		highlights: [
			"Turned the UX team's Adobe XD designs into responsive pages in ASP.NET",
			'Integrated Vimeo for property video uploads, adding video tours to listings',
			'Improved existing products, including River LPM'
		],
		stack: ['C#', 'ASP.NET', 'JavaScript']
	}
];

export const projects: CvProject[] = [
	{
		name: 'Monch',
		url: 'https://monch.cooking/',
		linkText: 'monch.cooking',
		summary:
			'Full-stack meal planner on Cloudflare Workers and D1, with shared household plans, a combined shopping list and Stripe subscription billing.',
		stack: ['SvelteKit', 'Cloudflare Workers', 'D1', 'Stripe']
	},
	{
		name: 'Fantasy Steam',
		url: 'https://fantasysteam.com/',
		linkText: 'fantasysteam.com',
		summary:
			'Fantasy league web app for unreleased Steam games, scoring drafted games on real player counts and review data after launch.',
		stack: ['SvelteKit', 'Firebase', 'Cloudflare']
	},
	{
		name: 'Invites',
		url: 'https://invites.maxwilson.co.uk/',
		linkText: 'invites.maxwilson.co.uk',
		summary:
			'Event RSVP app on Cloudflare Workers, D1 and R2, with link-based guest access so guests respond without creating an account.',
		stack: ['React Router', 'Cloudflare Workers', 'D1', 'R2']
	},
	{
		name: 'paintnotnet',
		url: 'https://github.com/MaxJW/paintnotnet',
		linkText: 'github.com/MaxJW/paintnotnet',
		summary:
			'GPU-accelerated image editor for Linux in Rust, with layers, adjustments and effects written as WGSL shaders.',
		stack: ['Rust', 'egui', 'wgpu', 'WGSL']
	}
];

// Grouped from the stacks listed on the site.
export const skills = [
	{ group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Go', 'Rust', 'C#'] },
	{
		group: 'Front end',
		items: ['React', 'Next.js', 'React Native', 'Svelte', 'SvelteKit', 'three.js', 'Storybook']
	},
	{ group: 'Back end', items: ['Node', 'GraphQL', 'PostgreSQL', 'DynamoDB', 'Firebase'] },
	{
		group: 'Cloud and infrastructure',
		items: [
			'AWS (Lambda, SQS, Step Functions)',
			'Cloudflare Workers',
			'Terraform',
			'GitHub Actions',
			'Datadog'
		]
	},
	{ group: 'Platforms', items: ['Shopify', 'Stripe'] }
];

export const education = {
	school: 'University of Dundee',
	degree: 'BSc Computer Science, 2:1',
	period: '2016 – 2020',
	location: 'Dundee',
	notes: ['NCR Prize for Level 1 Computing Science']
};
