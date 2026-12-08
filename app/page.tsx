import { Bento } from "./_components/bento";
import { Club } from "./_components/club";
import { Footer } from "./_components/footer";
import { Gallery } from "./_components/gallery";
import { Hero } from "./_components/hero";
import { Interactions } from "./_components/interactions";
import { Loader } from "./_components/loader";
import { Merch } from "./_components/merch";
import { Nav } from "./_components/nav";
import { Ribbons } from "./_components/ribbons";
import { Sauna } from "./_components/sauna";
import { SplitExpand } from "./_components/split-expand";

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        {/* the hero stays pinned while the club section slides up over it */}
        <div className="relative bg-ink">
          <Hero />
          <Club />
        </div>
        <SplitExpand />
        <Bento />
        <Ribbons />
        <Sauna />
        <Gallery />
        <div className="relative z-10 overflow-hidden rounded-b-[40px] bg-chalk">
          <Merch />
        </div>
      </main>
      <Footer />
      <Interactions />
    </>
  );
}
