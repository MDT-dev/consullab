import type { Metadata } from "next";
import { Servico } from "./_pagePage";
import { GenerateMetadata } from "@/lib/metadata";
import type { PropsLocale } from "@/types/PropsLocale";
import { getTranslations } from "next-intl/server";

// app/[locale]/servicos/page.tsx
export async function generateMetadata({ params }: PropsLocale): Promise<Metadata> {
    const { locale } = params;
    const t = await getTranslations({ locale, namespace: "Metadata" });
    const tpathname = await getTranslations({ locale, namespace: "pathnames" });

    return GenerateMetadata({
        title: t("servicesTitle"),
        description: t("servicesDescription"),
        locale,
        path: `/${tpathname("services")}`,
    });
}

const ServicoPage = async ({ params }: { params: { locale: string } }) => {
    return <Servico params={params} />;
};

export default ServicoPage;
