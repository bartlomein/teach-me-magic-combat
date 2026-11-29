import { useLayoutEffect, useState } from "react";

/**
 * Next keeps pages you leave alive (hidden by Activity), so a step left mid-fight would come back frozen.
 * Returns a key that changes whenever the page is hidden: use it to start each visit fresh.
 */
export function useFreshVisit() {
  const [visit, setVisit] = useState(0);
  useLayoutEffect(() => () => setVisit((v) => v + 1), []);
  return visit;
}
