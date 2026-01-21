import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import React from "react";
import Image from "next/image";
import Location from "@public/assets/location.jpg";
import { SociolMedium } from "@/components/TopicSection";
import { useTypedTranslations } from "@/hooks/useTypedTranslations";
import { Separator } from "@/components/Separator";

export const Contacts = () => {
    const t = useTypedTranslations("Contacts");
    return (
        <main className="containerConssulab flex flex-col bg-[#f4f4f4]">
            <h1 className=" top-margin text-[#091622] text-5xl font-bold leading-[67.20px]">
                {t("title")}
            </h1>
            <section className="flex flex-col lg:flex-row justify-between items-center mt-10 lg:mt-[95px] mb-[72px] gap-4">
                <div className="flex-1  max-w-[696px] w-full">
                    <div className="">
                        <Separator className=" border border-[#e0dfe6]" />
                        <p className=" text-[#091622] uppercase font-inter text-base font-normal leading-normal mb-6 mt-6 lg:mt-10">
                            LUANDA
                        </p>
                        <div className=" flex-col justify-start items-start gap-2 inline-flex">
                            <p className="self-stretch font-montserrat text-[#091622] text-lg font-bold leading-[25.20px]">
                                {t("location")}
                            </p>
                            <Link
                                href={"tel:+244924931394"}
                                className="font-montserrat self-stretch text-[#091622] text-lg font-bold leading-[25.20px]"
                            >
                                +244 924 931 394
                            </Link>
                            <Link
                                href={"mailto:suporte.lgc@consulting.ao"}
                                className="font-montserrat self-stretch text-[#091622] text-lg font-bold leading-[25.20px]"
                            >
                                suporte.lgc@consulting.ao
                            </Link>
                        </div>
                    </div>
                    <div className="mt-6 lg:mt-[144px] invisible sr-only lg:not-sr-only">
                        <Separator className="border border-[#e0dfe6]" />
                        <p className="font-inter text-[#091622] text-base font-normal leading-normal mb-6 mt-6 lg:mt-10">
                            BENGUELA
                        </p>
                        <div className=" flex-col justify-start items-start gap-2 inline-flex">
                            <p className="font-montserrat self-stretch text-[#091622] text-lg font-bold leading-[25.20px]">
                                {t("location")}
                            </p>
                            <Link
                                href={"tel:+244924931394"}
                                className="font-montserrat self-stretch text-[#091622] text-lg font-bold leading-[25.20px]"
                            >
                                +244 924 931 394
                            </Link>
                            <Link
                                href={"mailto:suporte.lgc@consulting.ao"}
                                className="font-montserrat self-stretch text-[#091622] text-lg font-bold leading-[25.20px]"
                            >
                                suporte.lgc@consulting.ao
                            </Link>
                        </div>
                    </div>
                </div>
                <Separator className="w-full lg:sr-only my-6 lg:mt-0 max-w-[696px]" />
                <iframe title="localização da consullab" className="w-full max-w-[696px] lg:w-[489px] border" src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3799.0078979350246!2d13.236126075016248!3d-8.80915289124363!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zOMKwNDgnMzMuMCJTIDEzwrAxNCcxOS4zIkU!5e1!3m2!1spt-PT!2sao!4v1730139102820!5m2!1spt-PT!2sao" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                    style={{
                        maxWidth: 696,
                        width: "100%",
                        height: 514
                    }}
                />
            </section>

            <div className=" border border-[#e0dfe6] " />

            <section className="flex  mt-10">
                <h2 className="flex-1 text-[#091622] text-base font-normal leading-normal">
                    {t("subtitle")}
                </h2>
                <div className="flex-1 flex-col justify-start items-start gap-10 inline-flex">
                    <SociolMedium
                        title="Instagram"
                        hrf="https://www.instagram.com/lglgc"
                    />
                    <SociolMedium
                        title="LinkedIn"
                        hrf="https://www.linkedin.com/company/lglgc"
                    />
                </div>
            </section>
        </main>
    );
};

