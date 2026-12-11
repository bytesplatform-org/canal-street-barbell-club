import type { Metadata } from "next";
import { PageHero } from "../_components/page/hero";
import { PageShell } from "../_components/page/shell";
import { CTA, Eyebrow, Lines } from "../_components/ui";
import { CLUB, LINKS, PHOTOS } from "../_lib/site";
import { GalleryGrid, type Shot } from "./gallery-grid";

export const metadata: Metadata = {
  title: "Gallery | Inside Canal Street Barbell Club, Nelsonville OH",
  description: "Photos from inside Canal Street Barbell Club: members, the neon sign, the sauna, power racks, the machine floor, cable stations, the mirror wall and the hexagon-lit training room.",
};

// each photo once, each with its own caption and alt text
const SHOTS: Shot[] = [
  { ...PHOTOS.members, tag: "Members", caption: "Members of the club, under the hexagon lights.", span: "sm:col-span-5", aspect: "aspect-[4/5]", position: "50% 55%" },
  { ...PHOTOS.racks, tag: "Power racks", caption: "Two full racks under the hexagon lights, ready for squats, presses and pulls.", span: "sm:col-span-7 sm:mt-24", aspect: "aspect-[4/3]" },
  { ...PHOTOS.floor, tag: "Machine floor", caption: "Row after row of pin-loaded machines leading back to the racks.", span: "sm:col-span-7", aspect: "aspect-[4/3]" },
  { ...PHOTOS.neon, tag: "Neon sign", caption: "The club's neon sign in the front window on Canal Street.", span: "sm:col-span-5 sm:mt-32", aspect: "aspect-[4/5]", position: "50% 40%" },
  { ...PHOTOS.saunaOutside, tag: "The sauna", caption: "A wooden sauna cabin right on the gym floor.", span: "sm:col-span-5", aspect: "aspect-[4/5]" },
  { ...PHOTOS.saunaInside, tag: "Inside the sauna", caption: "Wooden benches and the heater stones.", span: "sm:col-span-7 sm:mt-20", aspect: "aspect-[5/4]", position: "50% 60%" },
  { ...PHOTOS.hexRoom, tag: "The hex room", caption: "Daylight from the street-side window and the ceiling everybody asks about.", span: "sm:col-span-5", aspect: "aspect-[4/5]", position: "40% 50%" },
  { ...PHOTOS.machines, tag: "Selectorized", caption: "Nautilus and PowerLine machines lined up along the back wall.", span: "sm:col-span-7 sm:mt-24", aspect: "aspect-[4/3]" },
  { ...PHOTOS.roomCardio, tag: "Cardio", caption: "Treadmills along the wall, with the hex room through the doorway.", span: "sm:col-span-5", aspect: "aspect-[4/5]" },
  { ...PHOTOS.cables, tag: "Cable station", caption: "Cables and pin-loaded stations against a full mirror wall.", span: "sm:col-span-7 sm:mt-20", aspect: "aspect-[5/4]" },
  { ...PHOTOS.roomIron, tag: "Free weights", caption: "Benches, bars and plate trees on the lifting floor.", span: "sm:col-span-5", aspect: "aspect-[4/5]" },
  { ...PHOTOS.roomWindows, tag: "By the windows", caption: "Treadmills and ellipticals by the windows, with flat benches in front.", span: "sm:col-span-7 sm:mt-20", aspect: "aspect-[5/4]", position: "50% 62%" },
  { ...PHOTOS.mirrors, tag: "Leg day", caption: "Leg machines by the mirrors and the roll-up door.", span: "sm:col-span-8 sm:col-start-3", aspect: "aspect-[16/9]" },
];

export default function GalleryPage() {
  return (
    <PageShell>
      <PageHero
        crumb="Gallery"
        lines={["Inside", "710 Canal."]}
        intro={
          <p>
            Power racks, rows of machines, mirrors on every wall and the hexagon lights. <strong>Tap any photo</strong> for a closer look, or come see it in person at any hour.
          </p>
        }
        actions={
          <>
            <CTA href={LINKS.join} external>
              Sign up now
            </CTA>
            <CTA href={LINKS.maps} external variant="glass" icon={false}>
              {`${CLUB.street}, Nelsonville`}
            </CTA>
          </>
        }
      />

      <section className="bg-ink px-5 pb-28 sm:px-10 lg:px-14" aria-label="Club photos">
        <div className="mx-auto max-w-[1500px]">
          <GalleryGrid shots={SHOTS} />
        </div>
      </section>

      <section className="relative z-10 rounded-t-[40px] bg-gold px-5 py-28 text-ink sm:px-10 lg:px-14" aria-labelledby="share-title">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-end justify-between gap-10">
          <div>
            <Eyebrow className="text-ink/60 [&>span]:bg-ink">Your photos</Eyebrow>
            <Lines id="share-title" lines={["Hit a PR?", "Tag the club."]} accent={[]} className="mt-6 text-[clamp(3.4rem,8vw,8rem)]" />
            <p data-up className="mt-6 max-w-md text-lg text-ink/70">
              Share your training photos with the club on Facebook. We&apos;re always looking for new ones, old ones too.
            </p>
          </div>
          <div data-up className="flex flex-wrap gap-3">
            <CTA href={LINKS.facebook} external variant="dark">
              Share on Facebook
            </CTA>
            <CTA href={LINKS.join} external variant="light">
              Sign up now
            </CTA>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
