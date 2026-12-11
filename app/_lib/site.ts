/** Everything the homepage says about the club, in one place. */

export const LINKS = {
  join: "https://canalstreetbarbellclub.gymmasteronline.com/portal/signup",
  shop: "https://canalstreetbarbellclub.gymmasteronline.com/portal/shop/products/2",
  facebook: "https://www.facebook.com/people/Canal-Street-Barbell-Club/61591473423490/",
  maps: "https://www.google.com/maps/search/?api=1&query=710+Canal+St,+Nelsonville,+OH+45764",
  phone: "tel:+17408189907",
} as const;

export const CLUB = {
  name: "Canal Street Barbell Club",
  founded: 1993,
  reopened: 2026,
  street: "710 Canal St",
  city: "Nelsonville, OH 45764",
  phone: "740-818-9907",
} as const;

export const PHOTOS = {
  racks: { src: "/images/gym-4.jpg", alt: "Two black power racks under the hexagon LED ceiling" },
  hexRoom: { src: "/images/gym-2.jpg", alt: "Bright training room with a hexagon light ceiling and a street-side window" },
  floor: { src: "/images/gym-6.jpg", alt: "Long row of pin-loaded machines leading back to the racks" },
  cables: { src: "/images/gym-3.jpg", alt: "Cable and pin-loaded machines along a mirrored wall" },
  machines: { src: "/images/gym-5.jpg", alt: "Nautilus and PowerLine machines beside two wooden cabins" },
  mirrors: { src: "/images/gym-1.jpg", alt: "Leg machines in front of the mirror wall by the roll-up door" },
  members: { src: "/images/members.jpg", alt: "Three members under the hexagon lights: two give a thumbs up, one in a vintage club tank top hits a double-biceps pose" },
  heroRacks: { src: "/images/hero-racks.jpg", alt: "Two black power racks in front of the mirror wall under the hexagon lights, with the club logo mat on the floor" },
  roomCardio: { src: "/images/room-cardio.jpg", alt: "Treadmills along the wall and a flat bench, with the hexagon-lit room through the doorway" },
  roomWindows: { src: "/images/room-windows.jpg", alt: "Treadmills and ellipticals by the windows, with flat benches in front" },
  roomBench: { src: "/images/room-bench.jpg", alt: "Press benches, plate trees and bars on rubber flooring" },
  roomIron: { src: "/images/room-iron.jpg", alt: "A flat bench, plate trees and a bench press station on the lifting floor" },
  neon: { src: "/images/neon-1.jpg", alt: "The Canal Street Barbell Club neon sign glowing in the front window, with the gym behind it" },
  neonSide: { src: "/images/neon-3.jpg", alt: "The club's neon sign in the front window, seen from the side" },
  saunaOutside: { src: "/images/sauna-outside.jpg", alt: "The wooden sauna cabin on the gym floor, with a glass door and lockers beside it" },
  saunaInside: { src: "/images/sauna-inside.jpg", alt: "Inside the sauna: wooden benches and the heater stones" },
  saunaBenches: { src: "/images/sauna-benches.jpg", alt: "Inside the sauna, looking in at the two levels of wooden benches" },
} as const;

/** Main menu: the pages people look for first. */
export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Memberships", href: "/memberships" },
  { label: "Sauna", href: "/sauna" },
  { label: "Tanning", href: "/tanning", soon: true },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

/** Everything else, listed in the footer. */
export const MORE = [
  { label: "FAQ", href: "/faq" },
  { label: "Gym rules", href: "/rules" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of use", href: "/terms" },
] as const;
