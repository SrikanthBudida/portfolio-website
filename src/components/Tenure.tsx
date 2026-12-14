"use client";

import { useEffect, useState } from "react";
import { tenure } from "@/lib/github";

/** Rendered on the client so the duration stays current without rebuilding the site. */
export function Tenure({ start }: { start: string }) {
  const [value, setValue] = useState(() => tenure(start));
  useEffect(() => setValue(tenure(start)), [start]);
  return <span suppressHydrationWarning>{value}</span>;
}
