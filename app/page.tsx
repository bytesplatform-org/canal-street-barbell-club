import { Bento } from "./_components/bento";
import { Club } from "./_components/club";
import { Faq } from "./_components/faq";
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
import { Steps } from "./_components/steps";
import { Visit } from "./_components/visit";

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
        <Steps />
        <Visit />
        <div className="relative z-10 -mt-10 overflow-hidden rounded-[40px] bg-chalk">
          <Faq />
          <Merch />
        </div>
      </main>
      <Footer />
      <Interactions />
    </>
  );
}
