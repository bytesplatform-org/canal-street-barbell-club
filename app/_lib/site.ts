/** Everything the homepage says about the club, in one place. */

export const LINKS = {
  join: "https://canalstreetbarbellclub.gymmasteronline.com/portal/signup",
  shop: "https://canalstreetbarbellclub.gymmasteronline.com/portal/shop/products/2",
  // TODO: swap for the club's exact Facebook page URL once the client sends it.
  facebook: "https://www.facebook.com/search/top?q=Canal%20Street%20Barbell%20Club",
  maps: "https://www.google.com/maps/search/?api=1&query=710+Canal+St,+Nelsonville,+OH+45764",
  phone: "tel:+17408189907",
} as const;

export const CLUB = {
  name: "Canal Street Barbell Club",
  founded: 1993,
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
} as const;

export const NAV = [
  { label: "The Club", href: "#club" },
  { label: "Amenities", href: "#amenities" },
  { label: "Sauna", href: "#sauna" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
] as const;
