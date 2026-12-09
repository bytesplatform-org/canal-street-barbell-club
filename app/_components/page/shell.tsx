import type { ReactNode } from "react";
import { Footer } from "../footer";
import { Interactions } from "../interactions";
import { Nav } from "../nav";
import { IntroDone } from "./intro-done";
import { Motion } from "./motion";

/** Nav, footer and the shared motion for every page except the homepage. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <IntroDone />
      <Nav />
      <Motion>
        <main>{children}</main>
      </Motion>
      <Footer />
      <Interactions />
    </>
  );
}
