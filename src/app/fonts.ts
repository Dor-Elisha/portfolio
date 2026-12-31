import { IBM_Plex_Sans_Hebrew, Red_Hat_Display } from "next/font/google";

// Latin only. A Hebrew locale needs Assistant beside it.
export const redHat = Red_Hat_Display({
  variable: "--font-red-hat",
  subsets: ["latin"],
});

// Printed pages only, so screens never download it.
export const plex = IBM_Plex_Sans_Hebrew({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  preload: false,
});
