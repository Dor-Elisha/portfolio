import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getProfile } from "@/lib/content";
import { splitPhrase } from "@/lib/highlights";
import { locales } from "@/lib/i18n";
import { localeFrom } from "@/lib/params";
import { shareImageSize } from "@/lib/site";
import { getUi } from "@/lib/ui";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// The dark palette of globals.css. Image rendering can't read CSS variables.
const colors = {
  ground: "#0e1728",
  slab: "#152138",
  edge: "#33466a",
  ink: "#f1f4f9",
  muted: "#b3c0d4",
  figure: "#e6b65c",
};

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));
const publicFile = (path: string) => readFile(join(process.cwd(), "public", path));

/** The picture LinkedIn, WhatsApp and others show beside a shared link. */
export async function GET(_request: Request, { params }: RouteContext<"/[locale]/share.png">) {
  const locale = await localeFrom(params);
  const { name, title, headline, photo } = getProfile(locale);
  const years = splitPhrase(headline, getUi(locale).home.headlineHighlight);
  const [medium, semiBold, portrait] = await Promise.all([
    font("RedHatDisplay-Medium.ttf"),
    font("RedHatDisplay-SemiBold.ttf"),
    photo ? publicFile(photo) : null,
  ]);

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", paddingTop: 56, paddingLeft: 56, background: colors.ground, color: colors.ink, fontFamily: "Red Hat Display", fontWeight: 500 }}>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "space-between", paddingLeft: 72, paddingRight: 72, background: colors.slab, borderTop: `2px solid ${colors.edge}`, borderLeft: `2px solid ${colors.edge}`, borderTopLeftRadius: 150 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: "-0.035em" }}>{name}</div>
            <div style={{ marginTop: 36, fontSize: 46, fontWeight: 600 }}>{title}</div>
            <div style={{ display: "flex", marginTop: 6, fontSize: 34, color: colors.muted, whiteSpace: "pre" }}>
              {years ? (
                <>
                  <span>{years.before}</span>
                  <span style={{ color: colors.figure, fontWeight: 600 }}>{years.phrase}</span>
                  <span>{years.after}</span>
                </>
              ) : (
                headline
              )}
            </div>
          </div>
          {portrait && (
            // eslint-disable-next-line @next/next/no-img-element -- next/image can't render here.
            <img
              src={`data:image/jpeg;base64,${portrait.toString("base64")}`}
              alt=""
              width={336}
              height={420}
              style={{ objectFit: "cover", objectPosition: "47% 0", borderRadius: 6, borderTopRightRadius: 124 }}
            />
          )}
        </div>
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [
        { name: "Red Hat Display", data: medium, weight: 500 },
        { name: "Red Hat Display", data: semiBold, weight: 600 },
      ],
    },
  );
}
