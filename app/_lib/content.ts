import { CLUB } from "./site";

/**
 * Page copy and prices shared by the homepage and the inner pages.
 *
 * Gym prices come from the club's GymMaster signup portal (checked Dec 2026).
 * Sauna-only prices follow the club's sauna flyer; the portal currently lists
 * $25.99 (5 pack) and $29.99 (monthly), so confirm with the owner which is current.
 */

export type Plan = {
  name: string;
  price: string;
  unit: string;
  points: string[];
  note?: string;
  perMonth?: string;
  best?: boolean;
};

export const GYM_INCLUDES = ["24/7 gym floor", "Sauna", "Showers and bathrooms"] as const;

export const GYM_MONTHLY: Plan[] = [
  {
    name: "12 month contract",
    price: "34.99",
    unit: "per month",
    points: ["12 month minimum term", "Then month to month, same price", "No signup fee"],
    best: true,
  },
  {
    name: "6 month contract",
    price: "36.99",
    unit: "per month",
    points: ["6 month minimum term", "Then month to month, same price", "No signup fee"],
  },
  {
    name: "3 month contract",
    price: "37.99",
    unit: "per month",
    points: ["3 month minimum term", "Then month to month, same price", "No signup fee"],
  },
  {
    name: "1 month",
    price: "39.99",
    unit: "per month",
    points: ["No contract", "Renews monthly, billed automatically", "No signup fee"],
  },
];

export const GYM_PAID_IN_FULL: Plan[] = [
  {
    name: "12 months paid in full",
    price: "399.99",
    unit: "one payment",
    perMonth: "33.33",
    points: ["12 months from signup", "Ends when the term ends", "No signup fee"],
    best: true,
  },
  {
    name: "6 months paid in full",
    price: "214.99",
    unit: "one payment",
    perMonth: "35.83",
    points: ["6 months from signup", "Ends when the term ends", "No signup fee"],
  },
];

export const GYM_PASSES: Plan[] = [
  {
    name: "1 day pass",
    price: "8.99",
    unit: "one time",
    points: ["Unlimited access on the day you buy it", "Gym, sauna, showers", "No signup fee"],
  },
  {
    name: "10 visit pack",
    price: "49.99",
    unit: "one time",
    points: ["10 visits", "Expires 8 weeks after purchase", "Gym, sauna, showers"],
  },
];

export const DISCOUNT = {
  price: "35.99",
  who: ["Military", "First responders", "High school and college students", "Seniors 65+"],
  note: "Attach proof of a valid ID when you sign up. There's a field for it in the portal.",
} as const;

export const SAUNA_PLANS: Plan[] = [
  {
    name: "5 session pack",
    price: "19.99",
    unit: "one time",
    points: ["No signup fee", "5 sauna visits", "Sauna access only", "Visits expire 8 weeks after purchase"],
    note: "For when you want to stop in for the heat now and then.",
  },
  {
    name: "1 month unlimited",
    price: "24.99",
    unit: "per month",
    points: ["No signup fee", "Unlimited sauna, 24/7", "Sauna access only", "Renews monthly, billed automatically"],
    note: "A month of unlimited sessions from the day you sign up.",
    best: true,
  },
];

/**
 * Tanning details the club hasn't published yet. Fill these in and the
 * tanning and memberships pages show them in place of the "call us" card.
 */
export const TANNING: {
  packages: Plan[];
  bed: string | null;
  sessionLength: string | null;
} = {
  packages: [],
  bed: null,
  sessionLength: null,
};

export type QA = { q: string; a: string };

export const FAQ_GROUPS: { title: string; items: QA[] }[] = [
  {
    title: "Memberships",
    items: [
      {
        q: "How much is a gym membership?",
        a: `From $${GYM_MONTHLY[0].price} a month on a 12 month contract, up to $${GYM_MONTHLY[3].price} for a single month with no contract. Paid in full, 12 months is $${GYM_PAID_IN_FULL[0].price} (about $${GYM_PAID_IN_FULL[0].perMonth} a month). A day pass is $${GYM_PASSES[0].price}.`,
      },
      { q: "Is there a signup fee?", a: "No. None of the plans have a signup fee." },
      {
        q: "How do the contracts work?",
        a: "The 3, 6 and 12 month plans have a minimum term and are billed monthly. When the term ends, the membership keeps going month to month at the same price. The 1 month plan has no minimum term.",
      },
      {
        q: "Do you have discounts?",
        a: `Yes. Military, first responders, high school and college students, and seniors 65+ pay $${DISCOUNT.price} a month. Attach proof of a valid ID when you sign up.`,
      },
      {
        q: "Does a gym membership include the sauna?",
        a: "Yes. Every gym membership and pass includes the sauna and the showers and bathrooms.",
      },
      {
        q: "How do I sign up?",
        a: "Online, through the member portal. It only takes a few minutes, and every plan and price is listed there.",
      },
    ],
  },
  {
    title: "Getting in",
    items: [
      {
        q: "Are you really open 24/7?",
        a: "Yes. The club is open 24 hours a day, every day of the year, so you can train before work, after a late shift or at 3 AM.",
      },
      {
        q: "Can I bring a friend?",
        a: `Every person training needs their own membership or pass. A friend can buy a $${GYM_PASSES[0].price} day pass online before they come in.`,
      },
      {
        q: "Is the club staffed?",
        a: `Not around the clock. Members train on their own most hours, which is why the club rules matter. For anything urgent, call ${CLUB.phone}. In an emergency, call 911.`,
      },
      { q: "Are there showers?", a: "Yes. Showers and bathrooms are included with every gym membership and pass." },
    ],
  },
  {
    title: "Sauna and tanning",
    items: [
      {
        q: "Can I use the sauna without a gym membership?",
        a: `Yes. Sauna-only plans start at $${SAUNA_PLANS[0].price} for a 5 session pack (visits expire 8 weeks after purchase), or $${SAUNA_PLANS[1].price} a month for unlimited sessions. Neither has a signup fee.`,
      },
      {
        q: "Do you have tanning?",
        a: `Yes, there's a tanning bed on site. Call the club on ${CLUB.phone} for current tanning packages and prices.`,
      },
    ],
  },
  {
    title: "The club",
    items: [
      {
        q: "Where are you?",
        a: `${CLUB.street}, ${CLUB.city}. The club has been on Canal Street since ${CLUB.founded}.`,
      },
      {
        q: "Where can I buy club merch?",
        a: "In the member shop online: tees, hoodies, crewnecks, joggers, tanks, bottles and more.",
      },
    ],
  },
];

/** The six questions the homepage shows. */
export const FAQ_HOME: QA[] = [
  FAQ_GROUPS[1].items[0],
  FAQ_GROUPS[2].items[0],
  FAQ_GROUPS[0].items[0],
  FAQ_GROUPS[0].items[5],
  FAQ_GROUPS[2].items[1],
  FAQ_GROUPS[3].items[0],
];
