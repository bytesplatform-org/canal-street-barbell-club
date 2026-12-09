"use client";

import { useEffect } from "react";
import { finishIntro } from "../../_lib/intro";

/** Inner pages have no intro curtain: let the nav (which waits for it) come in. */
export function IntroDone() {
  useEffect(() => finishIntro(), []);
  return null;
}
