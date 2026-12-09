import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "../_components/page/legal";
import { PageShell } from "../_components/page/shell";
import { CLUB, LINKS } from "../_lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Canal Street Barbell Club",
  description: "How Canal Street Barbell Club handles your information on this website, the contact form and the GymMaster member portal.",
};

// Template wording: have it reviewed before launch.
const SECTIONS: LegalSection[] = [
  {
    id: "who",
    h: "Who we are",
    body: (
      <p>
        This website belongs to {CLUB.name}, {CLUB.street}, {CLUB.city} (&ldquo;the club&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). This policy explains what information we collect through
        this website, how we use it and the choices you have.
      </p>
    ),
  },
  {
    id: "collect",
    h: "What we collect",
    body: (
      <>
        <p>We only collect what you choose to send us, plus the basic technical information every website receives:</p>
        <ul>
          <li>
            <strong>Contact form:</strong> your name, your email address or phone number, the topic you pick and your message.
          </li>
          <li>
            <strong>Technical data:</strong> our hosting provider keeps standard server logs (such as IP address, browser type and the pages requested) to run and secure the site.
          </li>
        </ul>
        <p>This website does not use advertising or analytics cookies, and it does not ask for payment details.</p>
      </>
    ),
  },
  {
    id: "portal",
    h: "Memberships and payments",
    body: (
      <>
        <p>
          When you sign up or buy merch, you leave this website for our member portal, run by GymMaster. Your account, membership agreement and payment details are entered there, not
          here, and are handled under GymMaster&apos;s own terms and privacy policy.
        </p>
        <p>
          The club can see the membership information you give in the portal (such as your name, contact details, plan and visit history) and uses it to run your membership. We never see
          or store your full card details on this website.
        </p>
      </>
    ),
  },
  {
    id: "use",
    h: "How we use it",
    body: (
      <ul>
        <li>To reply to your message and answer your questions.</li>
        <li>To run memberships, access and billing through the member portal.</li>
        <li>To keep the website and the club secure and working properly.</li>
        <li>To meet legal obligations.</li>
      </ul>
    ),
  },
  {
    id: "share",
    h: "Who we share it with",
    body: (
      <>
        <p>We don&apos;t sell your information. We only share it with the services that help us run the club and this site, such as:</p>
        <ul>
          <li>GymMaster, for memberships, payments and the online shop.</li>
          <li>Our website host, and the service that delivers contact form messages to us.</li>
          <li>Google, when you view the map on this site or open directions.</li>
        </ul>
        <p>We may also share information if the law requires it, or to protect the safety of our members.</p>
      </>
    ),
  },
  {
    id: "third",
    h: "Maps and outside links",
    body: (
      <p>
        Our pages include an embedded Google Map, which may set its own cookies when it loads. We also link to Facebook and to the GymMaster portal. Those services have their own privacy
        policies, and we&apos;re not responsible for how they handle your information.
      </p>
    ),
  },
  {
    id: "keep",
    h: "How long we keep it",
    body: <p>We keep contact form messages only as long as we need them to deal with your request. Membership records are kept for as long as your membership and our legal obligations require.</p>,
  },
  {
    id: "choices",
    h: "Your choices",
    body: <p>You can ask us what information we hold about you, ask us to correct it, or ask us to delete it where we&apos;re able to. Get in touch using the details below.</p>,
  },
  {
    id: "kids",
    h: "Children",
    body: <p>This website isn&apos;t aimed at children under 13, and we don&apos;t knowingly collect their information. Memberships for anyone under 18 need a parent or guardian.</p>,
  },
  {
    id: "changes",
    h: "Changes to this policy",
    body: <p>We may update this policy from time to time. The date at the top of the page shows when it last changed.</p>,
  },
  {
    id: "contact",
    h: "Contact us",
    body: (
      <p>
        Questions about this policy? Call <a href={LINKS.phone}>{CLUB.phone}</a>, use the <a href="/contact">contact page</a>, or write to {CLUB.name}, {CLUB.street}, {CLUB.city}.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <PageShell>
      <LegalPage
        crumb="Privacy policy"
        lines={["Privacy", "policy."]}
        updated="December 10, 2026"
        intro={<p>What we collect on this website, what happens when you sign up through the member portal, and how to reach us about your information.</p>}
        sections={SECTIONS}
      />
    </PageShell>
  );
}
