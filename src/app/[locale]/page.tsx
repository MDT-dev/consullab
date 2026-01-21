import { GenerateMetadata } from "@/lib/metadata";
import { Home } from "./_HomePage";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";

export async function generateMetadata({ params }: { params: { locale: string } }) {
  const t = await getTranslations({ params, namespace: "Metadata" });

  return GenerateMetadata({
    // title: t("homeTitle"),
    description: t("homeDescription"),
    locale: params.locale,
    path: "/",
  });
}

export default async function HomePage({ params }: { params: { locale: string } }) {
  unstable_setRequestLocale(params.locale);
  return <Home params={params} />
}