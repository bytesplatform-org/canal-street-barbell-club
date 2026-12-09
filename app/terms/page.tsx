import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "../_components/page/legal";
import { PageShell } from "../_components/page/shell";
import { CLUB, LINKS } from "../_lib/site";

export const metadata: Metadata = {
  title: "Terms of Use | Canal Street Barbell Club",
  description: "Terms for using the Canal Street Barbell Club website, and how they relate to memberships bought through the GymMaster member portal.",
};

// Template wording: have it reviewed before launch.
const SECTIONS: LegalSection[] = [
  {
    id: "about",
    h: "About these terms",
    body: (
      <p>
        These terms cover your use of this website, run by {CLUB.name}, {CLUB.street}, {CLUB.city}. By using the site you agree to them. If you don&apos;t agree, please don&apos;t use
        the site.
      </p>
    ),
  },
  {
    id: "memberships",
    h: "Memberships are separate",
    body: (
      <>
        <p>
          Memberships, passes, sauna and tanning plans and merch are bought through our member portal, run by GymMaster. When you sign up, you agree to the membership agreement and terms
          shown in the portal. Those terms, not this page, govern your membership, billing, minimum terms, renewals and cancellations.
        </p>
        <p>If anything on this website conflicts with your membership agreement, the membership agreement wins.</p>
      </>
    ),
  },
  {
    id: "prices",
    h: "Prices and information",
    body: (
      <p>
        We work to keep prices, plans and other details on this site accurate and up to date, but they can change. The price shown in the member portal when you sign up is the price you
        pay. Call <a href={LINKS.phone}>{CLUB.phone}</a> if anything looks off.
      </p>
    ),
  },
  {
    id: "rules",
    h: "Using the club",
    body: (
      <p>
        Members and guests must follow the <a href="/rules">gym rules</a>. Exercise, sauna and tanning all carry some risk. Check with your doctor before starting a new training program
        or using the sauna or tanning bed if you have any health concerns.
      </p>
    ),
  },
  {
    id: "use",
    h: "Using this website",
    body: (
      <>
        <p>Please don&apos;t:</p>
        <ul>
          <li>use the site for anything unlawful, or to send spam or harmful content through the contact form;</li>
          <li>try to break, overload or get unauthorized access to the site;</li>
          <li>copy the site&apos;s content or design for commercial use without our permission.</li>
        </ul>
      </>
    ),
  },
  {
    id: "ip",
    h: "Our name and content",
    body: (
      <p>
        The {CLUB.name} name, crest, photos and text on this site belong to the club or are used with permission. You&apos;re welcome to share links to our pages.
      </p>
    ),
  },
  {
    id: "links",
    h: "Links to other sites",
    body: <p>We link to services like GymMaster, Google Maps and Facebook. We don&apos;t control them and aren&apos;t responsible for their content or how they work.</p>,
  },
  {
    id: "liability",
    h: "Liability",
    body: (
      <p>
        This website is provided &ldquo;as is&rdquo;. As far as the law allows, the club isn&apos;t liable for losses that come from using it, or from it being unavailable. Nothing in these
        terms limits rights you have that can&apos;t be limited by law.
      </p>
    ),
  },
  {
    id: "law",
    h: "Governing law",
    body: <p>These terms are governed by the laws of the State of Ohio.</p>,
  },
  {
    id: "changes",
    h: "Changes",
    body: <p>We may update these terms. The date at the top shows when they last changed, and continuing to use the site means you accept the updated terms.</p>,
  },
  {
    id: "contact",
    h: "Contact us",
    body: (
      <p>
        Questions? Call <a href={LINKS.phone}>{CLUB.phone}</a> or use the <a href="/contact">contact page</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <PageShell>
      <LegalPage
        crumb="Terms of use"
        lines={["Terms", "of use."]}
        updated="December 10, 2026"
        intro={<p>The ground rules for using this website, and how it relates to memberships you buy in the GymMaster member portal.</p>}
        sections={SECTIONS}
      />
    </PageShell>
  );
}
