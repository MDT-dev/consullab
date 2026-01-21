import React from "react";
import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import { notFound } from "next/navigation";
import type { Metadata, ResolvingMetadata } from "next";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { createApolloClient } from "@/lib/appolo-client";
import { GET_MEMBERS_SLUG, GET_TEAM_MEMBER } from "@/lib/queries";
import ErrorComponent from "./error";

interface TeamMember {
    member: {
        role: string;
        avatar: {
            url: string;
        };
        memberSlug: string;
        id: string;
        name: string;
        facebook: string;
        linkedin: string;
        bio: {
            html: string;
        };
        expertises: string[];
    };
}

interface SlugTeamMember {
    members: {
        memberSlug: string;
    }[];
}

async function getTeamMember(
    memberSlug: string,
    locale: string
): Promise<TeamMember["member"]> {
    const client = createApolloClient();
    const { data, errors } = await client.query<TeamMember>({
        query: GET_TEAM_MEMBER,
        variables: { memberSlug, locale },
    });

    if (errors) {
        throw new Error("Failed to fetch team member data");
    }

    if (!data.member) {
        notFound();
    }

    return data.member;
}

export async function generateMetadata(
    { params }: { params: { memberSlug: string; locale: string } },
    parent: ResolvingMetadata
): Promise<Metadata> {
    const member = await getTeamMember(params.memberSlug, params.locale);

    return {
        title: `${member.name}-${member.role} - | Equipa - Consullab`,
        description: member.bio.html.replace(/<[^>]+>/g, "").substring(0, 150),
        openGraph: {
            title: `${member.name} | Equipa`,
            description: member.bio.html.replace(/<[^>]+>/g, "").substring(0, 150),
            images: [{ url: member.avatar.url }],
        },
    };
}

export async function generateStaticParams() {
    const client = createApolloClient();
    const { data } = await client.query<SlugTeamMember>({
        query: GET_MEMBERS_SLUG,
    });

    return data.members.map((slug) => ({
        memberSlug: slug.memberSlug,
    }));
}


export default async function TeamMemberPage({
    params,
}: {
    params: { memberSlug: string; locale: string };
}) {
    // Habilitar renderização estática
    unstable_setRequestLocale(params.locale);
    const t = await getTranslations("DetailsTeam");

    let member: TeamMember["member"];
    try {
        member = await getTeamMember(params.memberSlug, params.locale);
    } catch (error) {
        return <ErrorComponent error={error as Error} />;
    }

    return (
        <main className="w-full flex flex-col">
            <section className="w-full bg-[#091622] py-[72px] mt-[126px]">
                <div className="containerConssulab flex flex-col">
                    <Link
                        href="/equipa"
                        className="text-white max-w-[200px] truncate items-center justify-center text-lg font-bold leading-[25.20px] gap-2 flex"
                    >
                        <FiArrowLeft className="text-white" />
                        <span>{t("buttonText")}</span>
                    </Link>


                    <div className="flex flex-col w-full md:flex-row gap-8 mt-[72px]">
                        <article className="flex-1 flex flex-col">
                            <h1 className="text-[#e0dfe6] text-[28px] md:text-3xl lg:text-5xl font-bold lg:leading-[67.20px] font-montserrat">
                                {member?.name}
                            </h1>
                            <nav>
                                <ul className="h-[25px] justify-start items-start gap-10 inline-flex">
                                    <Link
                                        className="text-white text-lg font-bold font-cormorantGaramond underline hover:no-underline leading-[25.20px]"
                                        href={member.facebook}
                                    >
                                        <li>Facebook</li>
                                    </Link>
                                    <Link
                                        className="text-white text-lg font-bold font-cormorantGaramond underline hover:no-underline leading-[25.20px]"
                                        href={member.linkedin}
                                    >
                                        <li>Linkedin</li>
                                    </Link>
                                </ul>
                            </nav>

                            <div
                                className="mt-[14px] w-full text-[#e0dfe6] text-sm md:text-base font-normal leading-normal font-inter"
                                // biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
                                dangerouslySetInnerHTML={{ __html: member.bio.html }}
                            />

                            <h2 className="mt-10 text-[#e0dfe6] text-[28px] md:text-3xl lg:text-5xl font-bold lg:leading-[67.20px] font-montserrat">
                                {t("expertise")}
                            </h2>

                            {member.expertises.map((exp, index) => (
                                <div
                                    key={exp}
                                    className="mt-8 gap-4 justify-between items-center inline-flex border-t border-white"
                                >
                                    <div className="mt-4 text-[#e0dfe6] text-base md:text-lg lg:text-2xl font-bold lg:leading-[33.60px] font-montserrat">
                                        {exp}
                                    </div>
                                    <div className="mt-4 text-right text-[#e0dfe6] text-base md:text-lg lg:text-2xl font-bold leading-[33.60px] font-montserrat">
                                        {String(index + 1).padStart(2, "0")}
                                    </div>
                                </div>
                            ))}
                        </article>

                        <figure className="flex-1">
                            <Image
                                src={member.avatar.url}
                                alt={`${member.name} - ${member.role}`}
                                title={`${member.name} - ${member.role}`}
                                width={500}
                                height={500}
                                className="bg-cover bg-center w-full"
                            />
                        </figure>
                    </div>
                </div>
            </section>
        </main>
    );
}
