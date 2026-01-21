import type { PropsLocale } from "@/types/PropsLocale";
import { Contacts } from "./_page";
import { GenerateMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import JsonLd from "@/components/JsonLd";

export async function generateMetadata({
    params,
}: PropsLocale): Promise<Metadata> {
    const { locale } = params;
    const tpathname = await getTranslations({ locale, namespace: "pathnames" });
    return GenerateMetadata({
        title: "Contato",
        description:
            "Entre em contato com a Consullab. Estamos prontos para ajudar com suas necessidades em tecnologia e transformação digital.",
        path: `/${tpathname("contact")}`,
        locale,
        keywords: [
            "contato consullab",
            "fale conosco",
            "atendimento consullab",
            "localização consullab",
        ],
    });
}

const ContactPage = async ({
    params: { locale },
}: {
    params: { locale: string };
}) => {
    // const JSONLD = {
    //     "@context": "https://schema.org",
    //     "@type": "Organization",
    //     "name": "Sua Empresa",
    //     "url": "https://www.seusite.com",
    //     "contactPoint": {
    //         "@type": "ContactPoint",
    //         "telephone": "+244999123456",
    //         "email": "exemplo@email.com",
    //         "contactType": "customer support"
    //     }
    const t = await getTranslations({ locale, namespace: "Metadata" });
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: t("termsConditionsTitle"),
        description: t("termsConditionsDescription"),
        url: "https://www.seusite.com",
        contactPoint: {
            "@type": "ContactPoint",
            telephone: "+244931931182",
            email: "geral@consullab.co.ao",
            contactType: "customer support",
        },
        publisher: {
            "@type": "Organization",
            name: "Consullab",
            url: `https://consullab.co.ao`,
        },
        datePublished: new Date().toISOString(),
        dateModified: new Date().toISOString(),
        inLanguage: locale,
    };
    return (
        <>
            <JsonLd data={jsonLd} />
            <Contacts />;
        </>
    )
};

export default ContactPage;
