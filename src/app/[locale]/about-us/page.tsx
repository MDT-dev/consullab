import React from "react";
import Image from "next/image";
import AboutUS from "@public/assets/AboutUs.jpg";
import AboutUS2 from "@public/assets/aboutUs2.jpg";
import Partner from "@public/assets/Partner.jpg";
import { Button } from "@/components/ui/button";
import { TopicAboutUS } from "@/components/TopicSection";
import { Separator } from "@/components/Separator";
import { cn } from "@/lib/utils";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { PartnersSection } from "@/components/TestimonialSlider";
import { AnimatedSlogan } from "@/components/AnimatedSlogan";
import {
    ConsultingNumber,
    ConsultingNumberContent,
    ConsultingNumberContentDescription,
    ConsultingNumberContentTitle,
    ConsultingNumberTitle,
} from "@/components/consultingNumber";
import { Timeline } from "@/components/Timeline";
import AboutUsMobile from "@public/assets/ABoutUsMobile.png";
import AboutUsMobile2 from "@public/assets/SloganMobileAboutUs.png";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { PartnerCarousel } from "@/components/PartnerCarousel";
import { unstable_setRequestLocale } from "next-intl/server";
import { GenerateMetadata } from "@/lib/metadata";
import type { PropsLocale } from "@/types/PropsLocale";
import dynamic from "next/dynamic";


interface TimelineItem {
    year: string;
    description: string;
}

export async function generateMetadata({ params }: PropsLocale): Promise<Metadata> {
    return GenerateMetadata({
        title: "Sobre Nós",
        description: "Conheça a Consullab: sua parceira em soluções tecnológicas em Angola. Nossa história, valores e compromisso com a inovação.",
        path: "/about",
        locale: params.locale,
        keywords: [
            "sobre consullab",
            "empresa tecnologia angola",
            "história consullab",
            "equipe consullab",
            "valores empresa",
            "missão visão"
        ],
    });
}

const getClassNames = (index: number) => {
    if (index % 2 === 0) {
        // Verifica se é ímpar, pois o índice começa em 0
        return index % 4 === 0 ? "md:col-start-2" : "md:col-end-2"; // Alterna entre col-start-2 e col-end-2
    }
    return ""; // Não aplica nada para os pares
};

// const PartnerCarousel = dynamic(async () => import("@/components/PartnerCarousel"), { ssr: false })

const Servico = async ({ params }: { params: { locale: string } }) => {
    unstable_setRequestLocale(params.locale);
    const t = await getTranslations("aboutUS");
    const tHome = await getTranslations("HomePage");
    const tpathname = await getTranslations("pathnames");
    const locale = params.locale;


    const timelineItems: TimelineItem[] = [
        {
            year: t("timeline.2023.year"),
            description: t("timeline.2023.description"),
        },
        {
            year: t("timeline.2024_1.year"),
            description: t("timeline.2024_1.description"),
        },
        {
            year: t("timeline.2024_2.year"),
            description: t("timeline.2024_2.description"),
        },
    ];

    const Topics = [
        {
            title: t("topic.topic1.title"),
            description: t("topic.topic1.description"),
            number: "01",
        },
        {
            title: t("topic.topic2.title"),
            description: t("topic.topic2.description"),
            number: "02",
        },
        {
            title: t("topic.topic3.title"),
            description: t("topic.topic3.description"),
            number: "03",
        },
        {
            title: t("topic.topic4.title"),
            description: t("topic.topic4.description"),
            number: "04",
        },
    ];

    return (
        <main className="flex flex-col overflow-hidden">
            <section className="containerConssulab top-margin">
                <h1 className="relative lg:grid hidden w-[696px] text-[#091622] text-[56px] font-bold font-montserrat leading-[89.60px]">
                    <Separator
                        className={cn(
                            "absolute top-12 w-[108px] h-[0px] border-4 border-[#091622]",
                            {
                                "left-[210px]": locale === "en",
                                "left-[350px]": locale === "pt",
                            },
                        )}
                    />
                    {t.rich("title", {
                        break: (chuncks) => <p>{chuncks}</p>,
                    })}
                </h1>

                <h1 className="w-[336px] h-[78px] relative lg:hidden">
                    <div className="w-[336px] left-0 top-0 absolute text-[#091622] text-[28px] font-bold  leading-[39.20px]">
                        {t.rich("title", {
                            break: (chuncks) => <p>{chuncks}</p>,
                        })}
                    </div>
                    <div className={cn("w-[72px] h-[0px]  top-[23px] absolute border-2 border-[#091622]",
                        {
                            "left-[110px]": locale === "en",
                            "left-[176px]": locale === "pt",
                        },
                    )} />
                </h1>

                <Separator className="w-full border-b border-[#e0dfe6] mt-6 lg:mt-16" />
                <div className="w-full flex flex-col gap-x-8 lg:gap-x-0 gap-y-10 sm:gap-y-0 sm:flex-row mt-4 lg:mt-8 ">
                    <p className="flex-1 w-full sm:w-[280px] text-[#091622] text-sm sm:text-base font-normal leading-normal font-inter">
                        {t("subtitle")}
                    </p>
                    <div className="flex flex-col gap-[72px] max-w-[592px]">
                        <p className="text-[#173049] text-sm lg:text-base font-normal font-inter leading-normal">
                            {t("description")}
                        </p>
                    </div>
                </div>
            </section>
            <figure className="h-[400px] sm:h-[720px] mt-8 sm:mt-[120px] md:containerConssulab">
                <Image
                    className="w-full h-full object-cover hidden sm:block"
                    src={AboutUS}
                    alt="Serviços da Cosullab"
                />
                <Image
                    className="w-full h-full object-cover sm:hidden block"
                    src={AboutUsMobile}
                    alt="Serviços da Cosullab"
                />
            </figure>
            <section className="containerConssulab">
                <section className="w-full flex-col justify-start items-end inline-flex lg:gap-y-72 gap-y-8 mt-8">
                    <div className="w-full flex flex-col md:flex-row items-start justify-between ">
                        <h3 className="flex-1 truncate text-[#091622] text-base font-semibold  leading-normal font-montserrat mb-8 md:mb-0">
                            {t("subtitle2")}
                        </h3>
                        <div className="flex-1 w-full space-y-8 lg:gap-y-24 ">
                            <p
                                className={cn(
                                    " text-[#173049] text-sm md:text-base font-normal max-w-[592px]",
                                )}
                            >
                                {t("description2")}
                            </p>
                            <ConsultingNumber className="flex flex-col md:max-h-[297px] w-full md:mt-8  m-0">
                                <Separator className="w-full" />
                                <ConsultingNumberTitle
                                    className={cn(
                                        "mt-6 mb-4 md:mt-0 md:mb-0 text-[#091622] text-5xl md:text-[100px] lg:text-[120px]/[146.28px] font-bold font-montserrat",
                                    )}
                                    title={tHome("statsSection.stats3.number")}
                                />
                                <ConsultingNumberContent className="flex flex-col gap-1">
                                    <ConsultingNumberContentTitle
                                        className="text-[#091622] text-xl/7  lg:text-5xl/[67.20px] font-bold c"
                                        title={tHome("statsSection.stats3.title")}
                                    />

                                    <ConsultingNumberContentDescription
                                        className="md:w-[279px] text-[#173049] text-sm md:text-base/normal font-medium "
                                        content={tHome("statsSection.stats3.description")}
                                    />
                                </ConsultingNumberContent>
                            </ConsultingNumber>
                        </div>
                    </div>
                    <div className="w-full flex flex-col md:flex-row gap-8">
                        <div className="flex-1">
                            <ConsultingNumber className="flex  flex-col max-h-[297px]">
                                <Separator className="w-full" />
                                <ConsultingNumberTitle
                                    className={cn(
                                        "mt-6 mb-4 md:mt-0 md:mb-0 text-[#091622] text-5xl md:text-[100px] lg:text-[120px]/[146.28px] font-bold font-montserrat",
                                    )}
                                    title={tHome("statsSection.stats1.number")}
                                />
                                <ConsultingNumberContent className="flex flex-col gap-1">
                                    <ConsultingNumberContentTitle
                                        className="text-[#091622] text-xl/7  lg:text-5xl/[67.20px] font-bold"
                                        title={tHome("statsSection.stats1.title")}
                                    />

                                    <ConsultingNumberContentDescription
                                        className="md:w-[279px] text-[#173049] text-sm md:text-base/normal font-medium "
                                        content={tHome("statsSection.stats3.description")}
                                    />
                                </ConsultingNumberContent>
                            </ConsultingNumber>
                        </div>
                        <div className="flex-1 max-w-[592px]">
                            <ConsultingNumber className="flex flex-col max-h-[297px]">
                                <Separator className="w-full " />
                                <ConsultingNumberTitle
                                    className={cn(
                                        "mt-6 mb-4 md:mt-0 md:mb-0 text-[#091622] text-5xl md:text-[100px] lg:text-[120px]/[146.28px] font-bold font-montserrat",
                                    )}
                                    title={tHome("statsSection.stats2.number")}
                                />
                                <ConsultingNumberContent className="flex flex-col gap-1">
                                    <ConsultingNumberContentTitle
                                        className="text-[#091622] text-xl/7  lg:text-5xl/[67.20px] font-bold"
                                        title={tHome("statsSection.stats2.title")}
                                    />

                                    <ConsultingNumberContentDescription
                                        className="md:w-[279px] text-[#173049] text-sm md:text-base/normal font-medium "
                                        content={tHome("statsSection.stats3.description")}
                                    />
                                </ConsultingNumberContent>
                            </ConsultingNumber>
                        </div>
                    </div>
                </section>
            </section>
            <section
                className="hidden md:block relative bg-cover lg:bg-center bg-right h-screen max-h-[400px] lg:max-h-[720px] w-full mt-10 lg:mt-28"
                style={{ backgroundImage: `url(${AboutUS2.src})` }}
            />
            <section
                className="md:hidden block bg-cover  h-screen max-h-[400px] w-full mt-10 lg:mt-28"
                style={{ backgroundImage: `url(${AboutUsMobile2.src})` }}
            />
            <AnimatedSlogan>{t("timeline.timelineTitle")}</AnimatedSlogan>
            <div className="mt-10 lg:mt-28 hidden lg:flex">
                <Timeline items={timelineItems} />
            </div>
            <div className="lg:hidden flex containerConssulab w-[335px] h-[426px] relative mt-10">
                <div className="w-[426px] h-[0px] left-[11px] top-0 absolute origin-top-left rotate-90 border border-[#cb935d]" />
                <div className="w-[335px] h-[110px] left-0 top-[24px] absolute">
                    <div className="w-[287px] h-[110px] left-[48px] top-0 absolute">
                        <div className="w-[110px] h-[0px] left-[287px] top-0 absolute origin-top-left rotate-90 border border-[#cb935d]" />
                        <div className="w-[263px] h-[78px] left-0 top-[16px] absolute">
                            <div className="left-0 top-0 absolute text-[#cb935d] text-xl font-bold  leading-7 font-inter">
                                {t("timeline.2023.year")}
                            </div>
                            <div className="w-[263px] left-0 top-[36px] absolute text-[#274a6d] text-sm font-normal leading-[21px] font-inter">
                                {t("timeline.2023.description")}
                            </div>
                        </div>
                    </div>
                    <div className="w-6 h-6 left-0 top-[43px] absolute bg-[#cb935d] rounded-full" />
                </div>
                <div className="w-[335px] h-[110px] left-0 top-[158px] absolute">
                    <div className="w-[287px] h-[110px] left-[48px] top-0 absolute">
                        <div className="w-[110px] h-[0px] left-[287px] top-0 absolute origin-top-left rotate-90 border border-[#cb935d]" />
                        <div className="w-[263px] h-[78px] left-0 top-[16px] absolute">
                            <div className="left-0 top-0 absolute text-[#cb935d] text-xl font-bold  leading-7 font-inter">
                                {t("timeline.2024_1.year")}
                            </div>
                            <div className="w-[263px] left-0 top-[36px] absolute text-[#274a6d] text-sm font-normal leading-[21px] font-inter">
                                {t("timeline.2024_1.description")}
                            </div>
                        </div>
                    </div>
                    <div className="w-6 h-6 left-0 top-[43px] absolute bg-[#cb935d] rounded-full" />
                </div>
                <div className="w-[335px] h-[110px] left-0 top-[292px] absolute">
                    <div className="w-[287px] h-[110px] left-[48px] top-0 absolute">
                        <div className="w-[110px] h-[0px] left-[287px] top-0 absolute origin-top-left rotate-90 border border-[#cb935d]" />
                        <div className="w-[263px] h-[78px] left-0 top-[16px] absolute">
                            <div className="left-0 top-0 absolute text-[#cb935d] text-xl font-bold  leading-7 font-inter">
                                {t("timeline.2024_2.year")}
                            </div>
                            <div className="w-[263px] left-0 top-[36px] absolute text-[#274a6d] text-sm font-normal leading-[21px] font-inter">
                                {t("timeline.2024_2.year")}
                            </div>
                        </div>
                    </div>
                    <div className="w-6 h-6 left-0 top-[43px] absolute bg-[#cb935d] rounded-full" />
                </div>
            </div>
            <section className="flex bg-[#091622] py-10 lg:py-72 mt-10 lg:mt-72  w-full ">
                <div className="containerConssulab flex-col justify-start items-start inline-flex">
                    <Separator className="w-full border border-white" />
                    <div className="font-montserrat text-white text-sm sm:text-base font-medium  leading-normal mt-6">
                        {t.rich("team_overview.title", {
                            break: (chunks) => <p className="inline md:block">{chunks}</p>,
                        })}
                    </div>
                    <h4 className="mt-6 lg:mt-[53px] text-white text-xl sm:text-5xl font-bold leading-7 sm:leading-[76.80px] font-montserrat">
                        {t("team_overview.subtitle")}
                    </h4>
                    <div className="my-8 lg:my-[53px] max-w-[592px] flex-col justify-start items-start gap-4 flex">
                        <p className="self-stretch text-[#e0dfe6] text-base font-normal  leading-normal">
                            {t("team_overview.paragraph1")}
                        </p>
                        <p className="self-stretch text-[#e0dfe6] text-base font-normal  leading-normal">
                            {t("team_overview.paragraph2")}
                        </p>
                        <p className="self-stretch text-[#e0dfe6] text-base font-normal  leading-normal">
                            {t("team_overview.paragraph1")}
                            <br />
                        </p>
                    </div>
                    <Link href={`/${tpathname("team.team")}`} className="w-full sm:w-auto" passHref>
                        <Button
                            variant={"ghost"}
                            className="text-white text-base font-semibold leading-normal w-full lg:w-auto px-4 rounded-none py-2 border border-white justify-center items-center gap-2.5 inline-flex"
                        >
                            {t("team_overview.button_text")}
                        </Button>
                    </Link>
                </div>
            </section>
            <section className="flex  mt-10 lg:mt-72 w-full">
                <div className=" w-full containerConssulab flex-col justify-start items-start inline-flex">
                    <Separator className="flex w-full border border-[#c2daf4]" />
                    <p className="w-[194px] text-[#091622] text-sm sm:text-base font-medium  leading-normal sm:leading-[21px] font-montserrat mt-6">
                        {t("teamCulture.title")}
                    </p>
                    <p className="w-full text-[#091622] text-lg sm:text-[44px] font-bold  leading-[25.20px] sm:leading-[70.40px] font-inter mt-8 lg:mt-72">
                        {t("teamCulture.subtitle")}
                    </p>
                </div>
            </section>

            <section className="containerConssulab mt-10 lg:mt-28 space-y-28 ">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-8 sm:gap-y-28">
                    {Topics.map((topic, index) => (
                        <TopicAboutUS
                            // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                            key={index}
                            className={getClassNames(index)}
                            title={topic.title}
                            number={(index + 1).toString().padStart(2, "0")}
                        >
                            {topic.description}
                        </TopicAboutUS>
                    ))}
                </div>
            </section>

            <section className="containerConssulab my-10 lg:my-[72px] flex-col justify-start items-start inline-flex">
                <Separator className="flex w-full border border-[#c2daf4]" />
                <p className="mt-6 lg:mt-8 mb-5 lg:mb-8 w-[194px] text-[#091622] text-base font-medium leading-normal font-montserrat">
                    {t("partners.title")}
                </p>

                <PartnerCarousel params={params} />
            </section>
        </main>
    );
};

export default Servico;
export const revalidate = 3600;
