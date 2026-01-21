import { revalidate } from "@/components/SpecializationMenuFooter";
import TermsConditions from "./_page";
import { GenerateMetadata } from "@/lib/metadata";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import JsonLd from "@/components/JsonLd";


export async function generateMetadata({
    params: { locale }
}: {
    params: { locale: string }
}): Promise<Metadata> {
    const t = await getTranslations({ locale, namespace: 'Metadata' })
    const tpathname = await getTranslations({ locale, namespace: 'pathnames' })
    const title = t('termsConditionsTitle')
    const description = t('termsConditionsDescription')
    const KeysWord = t('termsConditionsKeywords').split(',')

    return GenerateMetadata({
        title,
        description,
        path: `/${tpathname("termsConditions")}`,
        locale,
        keywords: KeysWord,
    })
}

const TermsConditionsPage = async ({ params: { locale } }: { params: { locale: string } }) => {
    const t = await getTranslations('Metadata')

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": t('contactTitle'),
        "description": t('contactDescription'),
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
            <TermsConditions />;
        </>
    )
};

export default TermsConditionsPage;
