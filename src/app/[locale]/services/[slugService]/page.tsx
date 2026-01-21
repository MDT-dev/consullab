import type React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { FiArrowDown } from "react-icons/fi";
import { Separator } from "@/components/ui/separator";
import DiagnosticList from "@/components/DiagnosticList";
import { AdvancedNewsComponent } from "@/components/news";
import { Link } from "@/i18n/routing";
import { ListService } from "@/components/ListService";
import type { Metadata, ResolvingMetadata } from "next";
import { createApolloClient } from "@/lib/appolo-client";

import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import ServiceNotFound from "@/components/serviceNotFound";
import { GET_ALL_SERVICES, GET_SERVICE_DETAILS } from "@/lib/queries";
import { GenerateMetadata } from "@/lib/metadata";

type Props = {
    params: { locale: string; slugService: string };
    searchParams: { [key: string]: string | string[] | undefined };
};

interface ServiceDetailsProps {
    services: {
        name: string;
        serviceImage: {
            url: string;
        };
        description: string;
        areasFocusTitle: string;
        areasFocus: {
            title: string;
            descriptions: string[];
        }[];
        post: {
            createdAt: string;
            title: string;
            subtitle: string;
            slug: string;
        }[];
    }[];
}


export async function generateMetadata(
    { params }: Props,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const { locale, slugService } = params;
    const client = createApolloClient();

    try {
        const { data } = await client.query<ServiceDetailsProps>({
            query: GET_SERVICE_DETAILS,
            variables: { slug: slugService, locale },
        });

        const service = data.services[0];

        if (!service) {
            return {
                title: "Service Not Found",
                description: "The requested service does not exist.",
            };
        }

        return GenerateMetadata({
            title: `${service.name} | Serviço`,
            description: service.description,
            path: `/services/${params.slugService}`,
            locale: params.locale,
            keywords: [
                service.name.toLowerCase(),
                "serviços consullab",
                service.areasFocusTitle,
                service.description.substring(0, 5)
            ],
            imageUrl: service.serviceImage.url
        });


    } catch (error) {
        console.error("Error fetching service metadata:", error);
        return {
            title: "Error",
            description: "An error occurred while fetching service details.",
        };
    }
}

export async function generateStaticParams() {
    const client = createApolloClient();
    const { data } = await client.query({ query: GET_ALL_SERVICES });

    return data.services.map((service: { slug: string }) => ({
        slugService: service.slug,
    }));
}

export default async function ServiceDetails({
    params,
}: Props): Promise<React.ReactNode> {
    // Habilitar renderização estática
    unstable_setRequestLocale(params.locale);
    const { locale } = params
    const client = createApolloClient();
    const t = await getTranslations("servicesDetails1");
    const tPathNames = await getTranslations({ locale, namespace: "pathnames" });

    try {

        const { data } = await client.query<ServiceDetailsProps>({
            query: GET_SERVICE_DETAILS,
            variables: { slug: params.slugService, locale: params.locale },
        });

        const serviceData = data.services[0];

        if (!serviceData) {
            return <ServiceNotFound />;
        }

        const newsItems = serviceData.post.map((post) => ({
            date: new Date(post.createdAt).toLocaleDateString(),
            content: post.title,
            url: `/blog/${post.slug}`,
        }));

        return (
            <main className="flex flex-col top-margin">
                <section className="containerConssulab flex flex-col">
                    <Breadcrumb>
                        <BreadcrumbList className="text-[10px] md:text-base">
                            <BreadcrumbItem>
                                <BreadcrumbLink asChild href={`/${tPathNames("services")}`}>
                                    <Link href={`/${tPathNames("services")}`}>{t("breadcrumb.services")}</Link>
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator>•</BreadcrumbSeparator>
                            <BreadcrumbItem>
                                <BreadcrumbPage className="font-inter uppercase">
                                    {serviceData.name}
                                </BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>

                    <header className="w-full flex justify-between">
                        <h1 className="w-[175px] font-montserrat sm:w-[814px] text-[#091622] text-2xl lg:text-5xl font-bold leading-normal lg:leading-[76.80px] mt-8">
                            {serviceData.name}
                        </h1>
                        <FiArrowDown className="self-end w-6 h-6 p-1 ring-1 ring-[#091622] justify-center items-center inline-flex" />
                    </header>

                    <figure className="w-full h-[394px] sm:h-[720px] bg-[#152232]/20 mt-16 flex justify-center items-center">
                        <Image
                            className="w-full h-full object-cover bg-left-top bg-no-repeat"
                            src={serviceData.serviceImage?.url ?? ""}
                            alt={serviceData.name}
                            width={1200}
                            height={720}
                        />
                    </figure>

                    <section className="flex flex-col md:flex-row mt-8 space-y-6 lg:space-y-0">
                        <h2 className="font-inter flex flex-1 text-[#091622] text-lg font-normal leading-[27px]">
                            {t("diagnostics.descriptionLabel")}
                        </h2>
                        <p className="font-inter flex flex-1 max-w-[488px] text-[#091622] text-lg font-normal leading-[27px]">
                            {serviceData.description}
                        </p>
                    </section>

                    <Separator className="flex border-b border-[#e0dfe6] w-full mt-[99px]" />

                    <h3 className="w-[175px] font-inter text-[#091622] text-base font-medium leading-normal mt-6 mb-6 lg:mb-12">
                        {t("diagnostics.areasLabel")}
                    </h3>

                    <h4 className=" text-[#091622] text-lg lg:text-[32px] font-bold font-montserrat lg:leading-[44.80px] leading-[25.20px]">
                        {serviceData.areasFocusTitle}
                    </h4>

                    <section className="flex-col justify-start items-start space-y-72 inline-flex mt-12">
                        <DiagnosticList
                            diagnostics={serviceData.areasFocus.map((area, index) => ({
                                id: `area-${index}`,
                                number: `0${index + 1}`,
                                title: area.title,
                                description: area.descriptions,
                            }))}
                        />
                    </section>
                </section>

                <section className="containerConssulab mt-72">
                    <AdvancedNewsComponent
                        BackToBegin={t("news.BackToBegin")}
                        ViewAllNews={t("news.ViewAllNews")}
                        title={t("news.title")}
                        news={newsItems}
                        itemsPerPage={2}
                    />
                </section>

                <section className="flex flex-col bg-white mt-72 py-72">
                    <ListService params={params} currentServiceSlug={params.slugService} />
                    <Link href={`/${tPathNames("services")}#AllServices`} className="self-center">
                        <Button
                            variant="outline"
                            type="button"
                            className="mt-24 bg-white rounded-none h-10 w-[181px] px-4 py-2 border border-[#091622] self-center gap-2.5 inline-flex text-[#091622] text-base font-semibold leading-normal"
                        >
                            {t("buttons.viewAllNews")}
                        </Button>
                    </Link>
                </section>
            </main>
        );
    } catch (error) {
        console.error("Error fetching service details:", error);
        return <ServiceNotFound />;
    }
}
