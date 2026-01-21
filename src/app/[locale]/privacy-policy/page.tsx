import type { Metadata } from "next";
import { PoliticsPrivacy } from "./_page";
import { GenerateMetadata } from "@/lib/metadata";
import { getTranslations } from "next-intl/server";
import { PropsLocale } from "@/types/PropsLocale";
import JsonLd from "@/components/JsonLd";



export async function generateMetadata({
    params: { locale }
}: {
    params: { locale: string }
}): Promise<Metadata> {
    const t = await getTranslations({ locale, namespace: 'Metadata' })
    const tpathname = await getTranslations({ locale, namespace: 'pathnames' })
    const title = t('privacyPolicyTitle')
    const description = t('privacyPolicyTitleDescription')
    const KeysWord = t('privacyPolicyKeywords').split(',')

    return GenerateMetadata({
        title,
        description,
        path: `/${tpathname("privacyPolicy")}`,
        locale,
        keywords: KeysWord,


    })
}





const PoliticsPrivacyPage = async ({ params }: PropsLocale) => {
    const { locale } = params
    const t = await getTranslations('Metadata')

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": t('privacyPolicyTitle'),
        "description": t('privacyPolicyTitleDescription'),
        "publisher": {
            "@type": "Organization",
            "name": "Consullab",
            "url": `https://consullab.co.ao`
        },
        "datePublished": new Date().toISOString(),
        "dateModified": new Date().toISOString(),
        "inLanguage": locale
    }

    return (
        <>
            <JsonLd data={jsonLd} />
            <PoliticsPrivacy />
        </>
    );
};

export default PoliticsPrivacyPage;
