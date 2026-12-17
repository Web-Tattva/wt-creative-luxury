import type { ReactNode } from "react";

import { PageFade } from "@/components/motion/page-fade";

/** Re-mounts on every navigation so client-side page changes get a slow soft fade. */
export default function Template({ children }: { children: ReactNode }) {
  return <PageFade>{children}</PageFade>;
}
