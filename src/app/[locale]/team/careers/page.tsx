import React, { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { IoArrowDownOutline } from "react-icons/io5";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { createApolloClient } from "@/lib/appolo-client";
import { GET_ALL_CAREERS } from "@/lib/queries";
import { CarrersClient, CarrersErrorBoundary } from "@/components/TreatMentCareers";
import { ListOfferingCareers } from "@/components/ListOfferingCareers";
import { GenerateMetadata } from "@/lib/metadata";
import type { PropsLocale } from "@/types/PropsLocale";
import { Link } from "@/i18n/routing";


export interface ICareers {
    careers: {
        id: string;
        name: string;
        slug: string;
    }[];
}



async function getCareers({ locale }: { locale: string }) {
    const { data, errors } = await createApolloClient().query<ICareers>({
        query: GET_ALL_CAREERS,
        variables: { locale },
    });

    if (errors) {
        throw new Error("Failed to fetch team members");
    }

    return data.careers;
}
export async function generateMetadata({ params }: { params: { locale: string } }) {
    const { locale } = params
    const t = await getTranslations({ locale, namespace: "Metadata" });
    const tpathname = await getTranslations("pathnames");
    return GenerateMetadata({
        title: t("careersTitle"),
        description: t("careersDescription"),
        locale,
        path: `/${tpathname("team.team")}/${tpathname("team.careers")}`,
    });
}
function CareersLoading() {
    return (
        <div className="text-center text-white py-8 ">
            Carregando membros da equipe...
        </div>
    );
}
const CareersPage = async ({
    params,
}: {
    params: { locale: string };
}) => {
    unstable_setRequestLocale(params.locale);
    const t = await getTranslations("career");
    const tpathname = await getTranslations("pathnames");
    const careers = await getCareers({ locale: params.locale });

    return (
        <main className="containerConssulab flex flex-col top-margin">
            <h1 className="font-montserrat text-[#091622] text-[28px] sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                {t("title")}
            </h1>
            <section className="lg:self-end lg:mt-[95px] lg:w-[488px] flex-col justify-start items-start lg:gap-[72px] inline-flex">
                <div className="self-stretch text-[#091622] text-sm lg:text-base font-normal leading-normal font-inter mb-6 lg:mb-0">
                    {t.rich("intro.description", {
                        guidelines: (chunks) => <p>{chunks}</p>,
                    })}
                </div>
                <Link href={`#${tpathname("team.careers")}`} className="group ">
                    <Button
                        variant={"outline"}
                        className="uppercase font-montserrat text-[#091622] w-full lg:w-auto truncate ring-1 ring-[#091622] rounded-none text-sm lg:text-base font-semibold "
                    >
                        <span className="group-hover:translate-y-1 delay-200 duration-500 transition-all">
                            {t("intro.button")}
                        </span>
                        <IoArrowDownOutline className="w-6 h-6 ml-2 group-hover:translate-y-1 duration-500 transition-all" />
                    </Button>
                </Link>
            </section>

            <section className="flex-col justify-start items-start gap-4 inline-flex my-10 lg:my-72">
                <h2 className="text-[#091622] text-base lg:text-lg font-bold font-montserrat leading-[25.20px]">
                    {t("benefits.title")}
                </h2>
                <h2 className="font-montserrat self-stretch text-[#091622] text-[28px] sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-[39.20px]">
                    {t("benefits.subtitle")}
                </h2>
                <p className="font-inter self-stretch text-[#091622] text-lg font-normal leading-[27px] mb-6 lg:mb-0">
                    {t("benefits.description")}
                </p>
            </section>

            <ListOfferingCareers />
            <section id={tpathname("team.careers")} className="h-auto flex-col justify-start items-start gap-8 inline-flex mt-20 lg:mt-[184px] mb-[144px]">
                <h3 className="font-montserrat self-stretch text-[#091622] text-xl md:text-2xl font-bold leading-7 uppercase">
                    {t("opportunities.title")}
                </h3>
                <div className=" w-full max-w-[800px] self-stretch h-[0px] border border-[#091622]" />

                <CarrersErrorBoundary>
                    <Suspense fallback={<CareersLoading />}>
                        <CarrersClient careers={careers} />
                    </Suspense>
                </CarrersErrorBoundary>
            </section>
        </main>
    );
};

export default CareersPage;
export const revalidate = 3600; // Revalida a cada 1 hora
