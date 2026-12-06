// Edit business details here. Everything on the page reads from this file.

export const site = {
  name: 'Damon Digital',
  domain: 'damondigitalsd.com',
  url: 'https://damondigitalsd.com',
  location: 'San Diego, CA',
  email: 'damon@damondigitalsd.com',
  title: 'Damon Digital | Google review replies for San Diego businesses',
  description:
    'I write real, personal replies to your Google reviews, the five star ones and the rough ones. Replies within 48 hours for San Diego small businesses. From $79 a month.',
};

/** Reply turnaround, used in copy across the page. */
export const turnaround = '48 hours';

export type Plan = {
  name: string;
  price: number;
  period: string;
  description: string;
  intro?: string;
  features: string[];
  cta: string;
  featured: boolean;
};

export const plans: Plan[] = [
  {
    name: 'Starter',
    price: 79,
    period: 'month',
    description: `I reply to all your new Google reviews within ${turnaround}. Negative ones go to you for approval before I post them.`,
    features: [],
    cta: 'Choose Starter',
    featured: false,
  },
  {
    name: 'Growth',
    price: 129,
    period: 'month',
    description: '',
    intro: 'Everything in Starter, plus:',
    features: [
      'A system to get more reviews: a QR code card for your counter and a review request text or email to send every customer',
      'Small updates to your Google profile',
      'A short monthly report',
    ],
    cta: 'Choose Growth',
    featured: true,
  },
];
