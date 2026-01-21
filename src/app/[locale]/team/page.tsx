import React from "react";
import { FiArrowUp } from "react-icons/fi";
import Image from "next/image";
import TeamShortFig from "@public/assets/teamShortFig.jpg";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import BetterMember from "@public/assets/BetterMember.jpg";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import type { Member as ITeamMember } from "@/types/TeamType";
import { createApolloClient } from "@/lib/appolo-client";
import { GET_ALL_MEMBER } from "@/lib/queries";
import { TeamMember } from "@/components/TeamMember";
import { Suspense } from "react";
import {
    TeamMemberErrorBoundary,
    TeamMemberClient,
} from "@/components/TeamError";
import { GenerateMetadata } from "@/lib/metadata";


// app/[locale]/equipa/page.tsx
export async function generateMetadata({ params }: { params: { locale: string } }) {
    const { locale } = params
    const t = await getTranslations({ locale, namespace: "Metadata" });
    const tpathname = await getTranslations("pathnames");
    return GenerateMetadata({
        title: t("teamTitle"),
        description: t("teamDescription"),
        locale,
        path: `/${tpathname("team")}`,
    });
}


async function getTeamMembers({ locale }: { locale: string }) {
    const { data, errors } = await createApolloClient().query<{
        members: ITeamMember[];
    }>({
        query: GET_ALL_MEMBER,
        variables: { locale },
    });

    if (errors) {
        throw new Error("Failed to fetch team members");
    }

    return data.members;
}

function TeamMemberLoading() {
    return (
        <div className="text-center text-white py-8 ">
            Carregando membros da equipe...
        </div>
    );
}

export default async function TeamPage({
    params,
}: {
    params: { locale: string };
}) {
    unstable_setRequestLocale(params.locale);
    const t = await getTranslations("team");
    const tpathname = await getTranslations("pathnames");
    const teamMembers = await getTeamMembers({ locale: params.locale });
    return (
        <main className="w-full flex flex-col top-margin">
            <section className="containerConssulab flex flex-col">
                <h1 className="text-[#091622] max-w-[696px] font-montserrat text-[28px] md:text-5xl font-bold leading-[39.20px md:leading-[76.80px]">
                    {t("title")}
                </h1>

                <div className="flex flex-col  md:self-end mt-6 md:mt-[98px]">
                    <p className="font-inter w-full md:w-[488px] text-[#091622] text-sm md:text-base font-normal  leading-[21px] md:leading-normal">
                        {t("description")}
                    </p>
                    <Link href={`#${tpathname("team.id")}`} passHref>
                        <Button
                            id="nossa"
                            variant={"outline"}
                            className="font-montserrat text-[#091622] text-base font-semibold leading-normal mt-6 md:mt-10 bg-white w-full md:w-[194px] rounded-none h-10 px-4 py-2 border border-[#091622] justify-center items-center gap-2.5 inline-flex"
                        >
                            {t("buttonText")}
                            <FiArrowUp className="w-6 h-6 relative rotate-180 text-black" />
                        </Button>
                    </Link>
                </div>

                <h2 className="font-inter sm:mt-20 w-full max-w-[696px] text-[#091622] text-[28px] md:text-[40px] font-bold  md:leading-[64px] leading-[39.20px] mt-8">
                    {t("experiencedTeam.title")}
                </h2>
                <p className="font-inter mt-6 md:mt-32 md:self-end md:w-[488px] text-[#091622] text-sm md:text-base font-normal leading-[21px] md:leading-normal">
                    {t("experiencedTeam.description")}
                </p>
            </section>
            <section id={tpathname("team.id")} className="w-full bg-[#091622] py-[72px] mt-8 lg:mt-[72px] ">
                <div className="containerConssulab flex justify-between gap-x-6">
                    <div className="flex gap-8 ">
                        <Image
                            src={BetterMember}
                            alt="Equipa consullab"
                            className="h-[431px]  md:h-[594px] object-cover md:w-[488px]"
                        />
                        <div className="w-96 self-end hidden lg:grid">
                            <p className="text-white text-base font-medium leading-normal">
                                {t("privateSection.title")}
                            </p>
                            <p className="text-[#c6c4ce] text-sm lg:text-base font-normal leading-normal ">
                                {t("privateSection.description")}
                            </p>
                        </div>
                    </div>
                    <Image
                        src={TeamShortFig}
                        alt="Equipa consullab"
                        className="self-end lg:self-start h-[90px] object-cover md:h-[180px] w-[72px] md:w-[280px]"
                    />
                </div>
                <div className="containerConssulab lg:hidden flex flex-col gap-4 ">
                    <p className="text-white text-base font-medium leading-normal">
                        {t("privateSection.title")}
                    </p>
                    <p className="text-[#c6c4ce] text-sm lg:text-base font-normal leading-normal ">
                        {t("privateSection.description")}
                    </p>
                </div>
            </section>
            <section className="w-full  opacity-95 bg-[#091622]">
                <div className="containerConssulab mb-10 mt-0 lg:mb-0 lg:my-[72px]">
                    <div className="flex items-end justify-end">
                        <h3 className="w-96 text-right text-white text-[28px] lg:text-5xl font-bold  leading-[76.80px]  self-end">
                            {t("ourTeam.title")}
                        </h3>
                    </div>

                    {/* <TeamMember member={teamMembers} /> */}
                    <TeamMemberErrorBoundary>
                        <Suspense fallback={<TeamMemberLoading />}>
                            <TeamMemberClient members={teamMembers} />
                        </Suspense>
                    </TeamMemberErrorBoundary>

                </div>
            </section>
        </main>
    );
}

async function TeamMemberWrapper({ locale }: { locale: string }) {
    const teamMembers = await getTeamMembers({ locale });
    return <TeamMember members={teamMembers} />;
}

export const revalidate = 3600; // Revalidate every hour
