"use client";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Section from "@public/assets/section.jpg";
import Slider1 from "@public/assets/slider1.svg";
import Slider3 from "@public/assets/slider3.svg";
import Slider4 from "@public/assets/slider4.svg";
import Slider5 from "@public/assets/slider5.svg";
import Slider6 from "@public/assets/slider6.svg";
import Slider7 from "@public/assets/slider7.svg";
import Slider8 from "@public/assets/slider8.svg";
import {
    FiUsers,
    FiBarChart,
    FiEye,
    FiArrowRight,
    FiPlus,
} from "react-icons/fi";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import CEO from "@public/assets/CEO.jpg";
import CEOMobile from "@public/assets/CeoMobile.jpg";
import Blog from "@public/assets/Blog.jpg";
import { useMarginObserver } from "@/hooks/MarginObserver";
import Logo from "@public/assets/Logo Consullab.svg";
import TeamConsullab from "@public/assets/teamConsullab.jpg";
import { useTypedTranslations } from "@/hooks/useTypedTranslations";
import { SectionAboutUs } from "@/components/TopicSection";
import {
    ConsultingNumber,
    ConsultingNumberContent,
    ConsultingNumberContentDescription,
    ConsultingNumberContentTitle,
    ConsultingNumberTitle,
} from "@/components/consultingNumber";
import { Separator } from "@/components/Separator";
import { Link } from "@/i18n/routing";
import ServiceList from "@/components/ServiceList";
import { useQuery } from "@apollo/client";
import SectionMobile from "@public/assets/SectionMobile.jpg";
import { Cormorant_Garamond } from "next/font/google";
import { GET_SERVICES } from "@/lib/queries";
import React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { LatestNewsSection } from "@/components/LatestNewsSection";


const cormorant_Garamond = Cormorant_Garamond({
    subsets: ["latin"],
    display: "swap",
    weight: ["700"],
});
interface Service {
    id: string;
    title: string;
    number: string;
    href: string;
}

export function Home({ params }: { params: { locale: string } }) {
    const { leftMargin, ref } = useMarginObserver();
    const t = useTypedTranslations("HomePage");
    const tpathname = useTypedTranslations("pathnames");
    const locale = params.locale;

    const { loading, error, data } = useQuery<{
        services: Array<{ id: string; name: string; slug: string }>;
    }>(GET_SERVICES, {
        variables: { locale },
    });

    const [services, setServices] = React.useState<Service[]>([]);
    React.useEffect(() => {
        if (data?.services) {
            const mappedServices = data.services.map((service, index) => ({
                id: service.id,
                title: service.name,
                number: String(index + 1).padStart(2, "0"), // Ajuste conforme necessário
                href: `/servicos/${service.slug}`,
            }));
            setServices(mappedServices);
        }
    }, [data]);


    const renderLoading = () => (
        <div className="space-y-4">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-5/6" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                {[...Array(6)].map((_, index) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                    <div key={index} className="space-y-2">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                ))}
            </div>
        </div>
    );

    const renderError = (errorMessage: string) => (
        <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
    );


    return (
        <main className="">


            {/* Consullab info  */}
            <section className="containerConssulab top-margin">
                <h1
                    className={cn(
                        " w-full text-xl leading-loose  md:text-[47px]   lg:w-[800px]  sm:leading-[75.2px] md:leading-[75.2px] font-montserrat"
                    )}
                >
                    {t.rich("heroSection.title", {
                        b: (chunks) => (
                            <b className="text-[#cb935d] font-normal">{chunks}</b>
                        ),
                    })}
                </h1>
                <div ref={ref} className="flex flex-col sm:justify-end items-center">
                    <p className="flex self-end text-sm sm:text-base text-[#091622] mt-8 md:mt-[54px] font-inter whitespace-normal sm:max-w-sm">
                        {t("heroSection.description")}
                    </p>
                </div>
            </section>


            {/* Hero section  */}
            <section
                className="relative bg-cover lg:bg-center bg-origin-padding bg-right-top h-screen w-full mt-4 lg:mt-72  max-h-[454px] lg:max-h-[610px] hidden sm:grid"
                style={{ backgroundImage: `url(${Section.src})` }}
            >
                <div className="containerConssulab flex h-full justify-start items-end">
                    <div className="w-[190px] h-[178px] lg:w-[244px] lg:h-[194px] px-2 pt-2 pb-1 lg:px-6 lg:pt-6 lg:pb-5 bg-white/20 shadow-inner border border-[#e0dfe6]/40 backdrop-blur-[100px] justify-center items-center inline-flex mb-[47px] lg:mb-[30px]">
                        <article className="">
                            <Image alt="Logo Consullab" src={Logo} width={72} height={34} priority />
                            <p className=" text-white text-sm lg:text-lg font-bold mt-4 font-montserrat">
                                {/* Nossos advogados certificados */}
                                {t("bannerSection.title")}
                            </p>
                            <p className=" text-white text-xs lg:text-sm font-normal mt-2 font-inter">
                                {/* Uma equipa certificada pelas instituições de prestígio */}
                                {t("bannerSection.description")}
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            <section
                className="relative bg-cover lg:bg-center bg-origin-padding bg-right-top h-screen w-full mt-4 lg:mt-72  max-h-[454px] lg:max-h-[610px] sm:hidden grid"
                style={{ backgroundImage: `url(${SectionMobile.src})` }}
            >
                <div className="containerConssulab flex h-full justify-start items-end">
                    <div className="w-[190px] h-[178px] lg:w-[244px] lg:h-[194px] p-4 lg:px-6 lg:pt-6 lg:pb-5 bg-white/20 shadow-inner border border-[#e0dfe6]/40 backdrop-blur-[100px] justify-center items-center inline-flex lg:mb-[47px] mb-[30px]">
                        <article className="">
                            <Image alt="Logo Consullab" src={Logo} width={72} height={34} priority />
                            <p className=" text-white text-sm lg:text-lg font-bold mt-4 font-montserrat">
                                {/* Nossos advogados certificados */}
                                {t("bannerSection.title")}
                            </p>
                            <p className=" text-white text-xs lg:text-sm font-normal mt-2 font-inter">
                                {/* Uma equipa certificada pelas instituições de prestígio */}
                                {t("bannerSection.description")}
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            {/* Scrool imagees */}
            <section className="bg-[#091622] flex relative overflow-x-auto scrollbar-hide">
                <div className="max-w-max-width-consullab px-5 xl:px-12 mx-auto">
                    <div className="min-w-max flex items-center justify-between space-x-[94px] h-9 md:h-[105px] py-2">
                        {/* Imagens no slider */}
                        <Image src={Slider8} alt="partner compony image" style={{ width: "auto", height: "auto" }} className="h-full object-contain" />
                        <Image src={Slider3} alt="partner compony image" style={{ width: "auto", height: "auto" }} className="h-full object-contain" />
                        <Image src={Slider4} alt="partner compony image" style={{ width: "auto", height: "auto" }} className="h-full object-contain" />
                        <Image src={Slider5} alt="partner compony image" style={{ width: "auto", height: "auto" }} className="h-full object-contain" />
                        <Image src={Slider6} alt="partner compony image" style={{ width: "auto", height: "auto" }} className="h-full object-contain" />
                        <Image src={Slider7} alt="partner compony image" style={{ width: "auto", height: "auto" }} className="h-full object-contain" />
                        <Image src={Slider1} alt="partner compony image" style={{ width: "auto", height: "auto" }} className="h-full object-contain" />
                    </div>
                </div>
            </section>

            {/* Team Consullab  */}
            <section
                className="relative bg-cover bg-center"
                style={{ backgroundImage: `url(${TeamConsullab.src})` }}
            >
                {/* Gradiente */}

                <div className="absolute inset-0 bg-gradient-custom z-10" />

                {/* Conteúdo */}
                <div className="relative z-20 flex flex-col containerConssulab gap-2 md:gap-4 justify-end items-stretch sm:items-end h-screen w-full max-h-[849px] pb-[88px]">
                    <h3
                        className={cn(
                            "sm:w-[365px] md:w-[592px] text-white text-base sm:text-lg font-bold leading-[25.20px]  font-montserrat"
                        )}
                    >
                        {/* CONSULLAB */}
                        {t("aboutSection.title")}
                    </h3>
                    <h2
                        className={cn(
                            "sm:w-[365px] md:w-[592px] text-white text-[28px] sm:text-[56px] font-bold leading-[39.20px] sm:leading-[21px] mb-2  font-montserrat"
                        )}
                    >
                        {/* Sobre nós */}
                        {t("aboutSection.subtitle")}
                    </h2>

                    <p
                        className={cn(
                            "text-sm sm:text-base sm:w-[365px] md:w-[592px] text-[#c2daf4] font-normal leading-[21px] sm:leading-normal mb-2"
                        )}
                    >
                        {t("aboutSection.description1")}
                    </p>
                    <p
                        className={cn(
                            "text-sm sm:text-base sm:w-[365px] md:w-[592px] text-[#c2daf4] font-normal leading-normal"
                        )}
                    >
                        {t("aboutSection.description2")}
                    </p>
                </div>
            </section>

            {/* About section  */}
            <section className="w-full  bg-[#091622] py-8">
                <div className="containerConssulab flex flex-wrap gap-4 md:justify-between w-full gap-y-8 md:space-y-0">
                    <SectionAboutUs
                        Icon={FiEye}
                        title={t("valuesSection.values1.title")}
                        content={t("valuesSection.values1.description")}
                    />
                    <SectionAboutUs
                        className="flex-col justify-center items-start gap-4 inline-flex"
                        Icon={FiUsers}
                        title={t("valuesSection.values2.title")}
                        content={t("valuesSection.values2.description")}
                    />
                    <SectionAboutUs
                        className="flex-col justify-center items-start gap-4 inline-flex self-center"
                        Icon={FiBarChart}
                        title={t("valuesSection.values3.title")}
                        content={t("valuesSection.values3.description")}
                    />
                </div>
            </section>

            {/* consulting number  */}
            <section className="w-full flex-col justify-start items-end inline-flex my-10 lg:my-72 gap-8 lg:gap-0">
                <div className="containerConssulab flex flex-col md:flex-row items-start justify-between gap-5 md:gap-8">
                    <h3 className="flex-1 truncate text-[#091622] text-base font-semibold  leading-normal font-montserrat">
                        {t("statsSection.title")}
                    </h3>
                    <div className="flex-1 w-full">

                        <p className={cn(" text-[#173049] text-sm md:text-base font-normal")}
                        >
                            {t("statsSection.description")}
                        </p>
                        <ConsultingNumber className="flex flex-col max-h-[297px] w-full mt-4 md:mt-8">
                            <Separator className="w-full" />
                            <ConsultingNumberTitle
                                className={cn(
                                    "mt-6 mb-4 md:mt-0 md:mb-0 text-[#091622] text-5xl md:text-[100px] lg:text-[120px]/[146.28px] font-bold font-montserrat"
                                )}
                                title={t("statsSection.stats3.number")}
                            />
                            <ConsultingNumberContent className="flex flex-col gap-1">
                                <ConsultingNumberContentTitle
                                    className="text-[#091622] text-xl/7  lg:text-5xl/[67.20px] font-bold"
                                    title={t("statsSection.stats3.title")}
                                />

                                <ConsultingNumberContentDescription
                                    className="md:w-[279px] text-[#173049] text-sm md:text-base/normal font-medium "
                                    content={t("statsSection.stats3.description")}
                                />
                            </ConsultingNumberContent>
                        </ConsultingNumber>
                    </div>
                </div>
                <div className="containerConssulab">
                    <ConsultingNumber className="flex flex-col max-h-[297px] md:max-w-[40.6%]">
                        <Separator className="w-full" />
                        <ConsultingNumberTitle
                            className={cn(
                                "mt-6 mb-4 md:mt-0 md:mb-0 text-[#091622] text-5xl md:text-[100px] lg:text-[120px]/[146.28px] font-bold font-montserrat"
                            )}
                            title={t("statsSection.stats1.number")}
                        />
                        <ConsultingNumberContent className="flex flex-col gap-1">
                            <ConsultingNumberContentTitle
                                className="text-[#091622] text-xl/7  lg:text-5xl/[67.20px] font-bold"
                                title={t("statsSection.stats1.title")}
                            />

                            <ConsultingNumberContentDescription
                                className="md:w-[279px] text-[#173049] text-sm md:text-base/normal font-medium "
                                content={t("statsSection.stats1.description")}
                            />
                        </ConsultingNumberContent>
                    </ConsultingNumber>
                </div>
                <div className="containerConssulab flex flex-col md:flex-row gap-8 md:justify-end">
                    <ConsultingNumber className="flex flex-col max-h-[297px]">
                        <Separator className="w-full " />
                        <ConsultingNumberTitle
                            className={cn(
                                "mt-6 mb-4 md:mt-0 md:mb-0 text-[#091622] text-5xl md:text-[100px] lg:text-[120px]/[146.28px] font-bold font-montserrat"
                            )}
                            title={t("statsSection.stats2.number")}
                        />
                        <ConsultingNumberContent className="flex flex-col gap-1">
                            <ConsultingNumberContentTitle
                                className="text-[#091622] text-xl/7  lg:text-5xl/[67.20px] font-bold"
                                title={t("statsSection.stats2.title")}
                            />

                            <ConsultingNumberContentDescription
                                className="md:w-[279px] text-[#173049] text-sm md:text-base/normal font-medium "
                                content={t("statsSection.stats2.description")}
                            />
                        </ConsultingNumberContent>
                    </ConsultingNumber>
                    <Link href={`/${tpathname("about-us")}`} passHref className="group">
                        <Card className="hover:shadow-gray-300 shadow-none rounded-none relative w-full lg:w-[488px] bg-white h-[209px] lg:h-[297px] flex-col justify-start items-start inline-flex self-end">
                            <CardContent className="rounded-none">
                                <CardHeader className="pl-0  md:pb-10 pb-8 font-montserrat text-[#173049] text-lg font-bold leading-[25.20px] m-0">
                                    {t("statsSection.card.title")}
                                </CardHeader>
                                <CardDescription className="font-inter text-[#091622]  font-medium leading-[27px] w-full md:w-[270px]  text-sm/[21px] md:text-xs/[21px] lg:text-lg/[27px]">
                                    {t("statsSection.card.description")}
                                </CardDescription>
                                <Button
                                    variant={"ghost"}
                                    className=" rounded-none absolute bottom-4 right-4 w-10 h-10 p-2 bg-[#c2daf4] group-hover:bg-[#091622] justify-start items-center gap-2.5 inline-flex transition-colors duration-500 ease-in-out"
                                >
                                    <FiArrowRight className="w-6 h-6 text-black group-hover:text-[#ebedf0]" />
                                </Button>
                            </CardContent>
                        </Card>
                    </Link>
                </div>
            </section>

            {/* nosso serviços */}
            <section className=" w-full bg-[#091622] py-10 lg:py-72">
                <div className="containerConssulab flex flex-col justify-start ">
                    <h4 className="text-white text-base lg:text-lg font-bold leading-[25.20px] mb-6 font-montserrat ">
                        {t("servicesSection.title")}
                    </h4>
                    <h5 className="text-white text-lg lg:text-5xl font-bold lg:leading-[67.20px] font-montserrat">
                        {t("servicesSection.subtitle")}
                    </h5>
                </div>
                <div className="containerConssulab mt-10 lg:mt-[84px]">
                    {loading && renderLoading()}
                    {error && renderError(error.message)}
                    {!loading && !error && services.length > 0 && (
                        <ServiceList
                            className=""
                            variant="dark"
                            title={t("servicesSection.titleService")}
                            services={services}
                        />
                    )}
                    {!loading && !error && services.length === 0 && (
                        <p className="text-center text-gray-500">
                            {t("servicesSection.noServicesMessage")}
                        </p>
                    )}
                </div>
            </section>

            {/* section CEO  */}
            <section className="w-full flex flex-col lg:flex-row">
                <div
                    className={
                        "flex flex-col mt-[72px] lg:mt-0 lg:justify-end flex-1 w-full h-auto lg:min-h-[670px]"
                    }
                >
                    <div
                        style={{ marginLeft: `${leftMargin}px` }}
                        className="space-y-8 my-8 relative"
                    >
                        <p
                            className={cn(" text-[#4f7faf] text-[100px] lg:text-[276px] font-bold leading-none opacity-50 absolute top-0 left-0 -translate-y-1/4 lg:-translate-y-1/2 ", cormorant_Garamond.className)
                            }
                        >
                            “
                        </p>

                        <p className="text-[#173049] text-base/[24px] md:text-2xl lg:text-[28px] font-bold leading-tight md:leading-[39.20px] lg:max-w-[488px] font-montserrat ">
                            {t("quoteSection.quote")}
                        </p>
                        <p className="text-[#173049] text-base font-normal leading-normal lg:max-w-[488px]  mb-10 font-inter">
                            {t("quoteSection.description")}
                        </p>
                    </div>
                </div>
                <figure className="flex flex-1 w-full max-h-[433px] min-h-[433px] md:min-h-[670px] relative">
                    <Image
                        src={CEO}
                        alt="CEO da Consullab"
                        width={600}
                        height={670}
                        style={{ width: "auto", height: "auto" }}
                        className="w-full object-bottom object-cover hidden lg:block"
                    />
                    <Image
                        src={CEOMobile}
                        alt="CEO da Consullab"
                        width={600}
                        height={670}
                        style={{ width: 600, height: 670 }}
                        className="w-full object-top object-cover lg:hidden block "
                    />
                    <figcaption className="absolute bottom-3 left-3 md:bottom-10 md:left-10 z-0 px-4 py-4 lg:px-6 lg:py-8  bg-white/20 shadow-inner border border-[#e0dfe6]/40 backdrop-blur-[100px] justify-center items-center inline-flex w-[173px] lg:w-[344px]">
                        <div className="grow shrink basis-0 self-stretch relative">
                            <div className="space-y-2">
                                <p className="font-montserrat text-[#091622] text-sn lg:text-sm font-semibold leading-[21px]">
                                    CONSULLAB
                                </p>
                                <p className="font-montserrat text-white text-lg lg:text-[32px] font-bold leading-[44.80px] mb-2 truncate">
                                    {t("ceoSection.name")}
                                </p>
                                <p className="font-inter text-[#e0dfe6] text-xs lg:text-base font-normal  leading-normal">
                                    {t("ceoSection.title")}
                                </p>
                            </div>
                        </div>
                    </figcaption>
                </figure>
            </section>

            {/* Our Team   */}
            <section className=" bg-[#091622] py-10 lg:py-[72px]">
                <div className="containerConssulab">
                    <div>
                        <h4 className="text-white text-sm lg:text-base md:text-lg font-bold leading-[21px] md:leading-[25.20px] font-montserrat ">
                            {t("teamSection.title")}
                        </h4>
                        <p className="text-white  text-lg sm:text-3xl md:text-4xl  lg:text-5xl font-bold lg:leading-[67.2px] mt-6 font-montserrat">
                            {t("teamSection.subtitle")}
                        </p>
                    </div>
                    <div className="flex md:items-end md:justify-end">
                        <div className="mt-4 lg:mt-[72px] flex flex-col gap-4 lg:gap-6 max-w-full md:max-w-[50%]">
                            <p className="text-[#e0dfe6] text-sm md:text-base font-normal leading-normal font-inter">
                                {t("teamSection.description1")}
                            </p>
                            <p className="text-[#e0dfe6] text-sm md:text-base font-normal leading-normal font-inter mb-2 lg:mb-0">
                                {t("teamSection.description2")}
                            </p>
                            <Link href={`/${tpathname("team.team")}`} passHref className="sm:hidden block">
                                <Button
                                    variant={"ghost"}
                                    className="flex items-center justify-center bg-[#4f7faf] sm:ring-1 sm:ring-[#4f7faf] sm:bg-transparent sm:text-[#4f7faf] text-slate-950   w-full sm:w-[258px] h-12 relative gap-x-6 sm:p-0 sm:m-0 overflow-hidden rounded-none"
                                >
                                    <span className="sm:flex items-center justify-center size-6 sm:size-12 sm:mr-4 left-0 top-0  sm:absolute sm:bg-[#4f7faf] h-full">
                                        <FiPlus className="w-6 h-6 sm:text-slate-950 translate-y-1 md:translate-y-0" />
                                    </span>
                                    <span className="sm:translate-x-4 ">
                                        {" "}
                                        {t("teamSection.cta")}
                                    </span>
                                </Button>
                            </Link>
                            <Link href={`/${tpathname("team.team")}`} passHref className="hidden sm:block">
                                <button
                                    className="bg-transparent text-center w-full sm:w-[258px] h-12 ring-1 ring-[#4f7faf] relative text-black text-xl font-semibold group"
                                    type="button"
                                >
                                    <div className="bg-[#4F7FAF] h-full w-12 flex items-center justify-start absolute left-0 top-0 group-hover:w-full z-0 duration-500 ">
                                        <FiPlus className="ml-3" />
                                    </div>
                                    <p className="translate-x-6 z-20  group-hover:text-[#091622] text-[#4f7faf] text-base font-semibold leading-normal">
                                        {t("teamSection.cta")}
                                    </p>
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Blog sction */}
            <section className="containerConssulab mt-10  lg:mt-[83px]">
                <Separator className="w-full " />
                <div className="w-full h-full py-8 lg:py-72 gap-y-6">
                    <h5 className="text-[#091622] text-sm sm:text-lg font-bold leading-[21px] sm:leading-[25.20px] font-montserrat">
                        {t("blogSection.title")}
                    </h5>
                    <p className="text-[#091622] text-xl sm:text-5xl font-bold leading-7 sm:leading-[67.20px] mt-6 font-montserrat">
                        {t("blogSection.subtitle")}
                    </p>
                </div>
            </section>

            {/* Blogs*/}

            <LatestNewsSection />


            <section className="flex flex-col-reverse lg:flex-row gap-6 py-10 lg:py-72 containerConssulab">
                <div className="flex md:flex-1">
                    <Link href={"/blog"} className="w-full group">
                        <Card className="rounded-none w-full  h-[297px] bg-white shadow relative">
                            <CardHeader className="space-y-8">
                                <CardTitle className="w-auto max-w-[279px] text-[#091622] text-lg font-bold leading-[25.20px] font-montserrat">
                                    {t("blogSection.card.title")}
                                </CardTitle>
                                <CardDescription className="text-[#091622] text-sm md:text-lg font-medium leading-[27px] mt-8">
                                    {t("blogSection.card.description")}
                                </CardDescription>
                            </CardHeader>
                            <CardFooter className="flex justify-between">
                                <Button
                                    variant={"ghost"}
                                    className=" w-10 h-10  absolute bottom-8 right-8 p-2 bg-[#c2daf4] group-hover:bg-[#091622] rounded-none justify-start items-center gap-2.5 inline-flex"
                                >
                                    <FiArrowRight className="w-6 h-6 text-gray-950  group-hover:text-[#c2daf4] " />
                                </Button>
                            </CardFooter>
                        </Card>
                    </Link>
                </div>
                <div className="flex md:flex-1">
                    <Image src={Blog} alt="Blog da consullab" className="w-full" />
                </div>
            </section>
        </main>
    );
}
