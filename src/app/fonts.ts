import { IBM_Plex_Sans_Hebrew } from "next/font/google";

// Covers Latin and Hebrew, so adding a Hebrew locale keeps the same typeface.
export const plex = IBM_Plex_Sans_Hebrew({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
