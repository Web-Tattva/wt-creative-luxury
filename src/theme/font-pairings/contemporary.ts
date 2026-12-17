import { Bodoni_Moda, Manrope } from "next/font/google";

const body = Manrope({
  subsets: ["latin"],
  variable: "--wt-font-body",
  display: "swap",
});

const heading = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--wt-font-heading",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const pairing = {
  name: "contemporary" as const,
  body,
  heading,
};
