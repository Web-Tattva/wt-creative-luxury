import { Cormorant_Garamond, Jost } from "next/font/google";

const body = Jost({
  subsets: ["latin"],
  variable: "--wt-font-body",
  display: "swap",
});

const heading = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--wt-font-heading",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const pairing = {
  name: "classic" as const,
  body,
  heading,
};
