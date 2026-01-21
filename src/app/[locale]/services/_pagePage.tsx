"use client";

import React from "react";
import { FiArrowDown } from "react-icons/fi";
import Image from "next/image";
import ServiceJustice from "@public/assets/servicoJustice.png";
import ServiceList from "@/components/ServiceList";
import { useTypedTranslations } from "@/hooks/useTypedTranslations";
import { useLocale } from "next-intl";
import { Separator } from "@/components/ui/separator";
import { useQuery } from "@apollo/client";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { GET_SERVICES } from "@/lib/queries";

interface Service {
    id: string;
    title: string;
    number: string;
    href: string;
}

export const Servico = ({ params }: { params: { locale: string } }) => {
    const t = useTypedTranslations("services");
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
            setServices(
                data.services.map((service, index) => ({
                    id: service.id,
                    title: service.name,
                    number: String(index + 1),
                    href: `/servicos/${service.slug}`,
                }))
            );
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
        <main className="containerConssulab top-margin">
            <h1 className="mt-16 text-[#091622] text-[28px] sm:text-5xl font-bold leading-[39.20px] sm:leading-[76.80px] ">
                {t("title")}
            </h1>
            <Separator className="mt-10 lg:mt-[77px]" />
            <section className="w-full flex flex-col gap-y-10 md:gap-y-0 md:flex-row mt-4 lg:font-montserrat lg:mt-8">
                <span className="flex-1">
                    <p className="w-full max-w-[280px] text-[#091622] text-base font-normal leading-normal font-inter">
                        {t("subtitle")}
                    </p>
                </span>
                <span className="flex flex-col">
                    <p className="w-full md:w-[479px] text-[#091622] text-xl font-normal leading-[30px] font-inter">
                        {t("description")}
                    </p>
                    <span className="self-end mt-6 lg:mt-72 w-10 h-10 p-2 border border-[#091622] justify-start items-center inline-flex">
                        <FiArrowDown className="w-6 h-6 relative" />
                    </span>
                </span>
            </section>
            <section id="AllServices1" className="mt-10 lg:my-72">
                <Image
                    className="w-full h-full object-cover"
                    src={ServiceJustice}
                    alt={t("imageAlt")}
                />
            </section>
            <div>
                {loading && renderLoading()}
                {error && renderError(error.message)}
                {!loading && !error && (
                    <ServiceList
                        className="mb-10 lg:mb-[120px]"
                        variant="default"
                        title={t("listTitle")}
                        services={services}
                    />
                )}
            </div>
        </main>
    );
};


