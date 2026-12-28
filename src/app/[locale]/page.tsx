import { localeFrom } from "@/lib/params";
import { getUi } from "@/lib/ui";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const ui = getUi(await localeFrom(params));

  return <h1 className="text-5xl font-semibold">{ui.siteName}</h1>;
}
