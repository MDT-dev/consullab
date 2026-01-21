import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { IoChevronBack } from "react-icons/io5";
import { createApolloClient } from "@/lib/appolo-client";
import { GET_CAREER, GET_SLUG_CAREER } from "@/lib/queries";
import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import ErrorCareer from "./error";
import CareerDescription from "@/components/CareersDescription";
import { GenerateMetadata } from "@/lib/metadata";

interface ICareer {
    career: {
        name: string;
        mode: string;
        descriptions: {
            html: string;
        }
        linkToGoogle: string;
    }
}

interface SlugCareer {
    careers: {
        slug: string
    }[]
}

async function getCareer(
    slug: string,
    locale: string
): Promise<ICareer["career"]> {
    const client = createApolloClient();
    const { data, errors } = await client.query<ICareer>({
        query: GET_CAREER,
        variables: { slug, locale },
    });

    if (errors) {
        throw new Error("Failed to fetch Careers");
    }

    if (!data.career) {
        notFound();
    }

    return data.career;
}

// export async function generateMetadata(
//     { params }: { params: { slug: string; locale: string } },
//     parent: ResolvingMetadata
// ): Promise<Metadata> {
//     const career = await getCareer(params.slug, params.locale);

//     return {
//         title: `${career.name}`,
//         description: career.descriptions.html.substring(0, 160),
//         openGraph: {
//             title: `${career.name}`,
//             description: career.descriptions.html.substring(0, 160),
//             images: [{ url: "https://consullab.vercel.app/_next/static/media/Logo%20Consullab.a4242884.svg" }],
//         },
//     };
// }

export async function generateMetadata(
    { params }: { params: { slug: string; locale: string } },
    parent: ResolvingMetadata
) {
    const career = await getCareer(params.slug, params.locale);
    if (!career) return { title: "Post not found" };
    return GenerateMetadata({
        title: career.name,
        description: career.descriptions.html.replace(/<[^>]+>/g, "").substring(0, 140),
        // publishedTime: career.publishedAt,
        // modifiedTime: career.updatedAt,
        keywords: [career.mode, career.name],
        locale: params.locale,
        path: `/equipa/carreira/${params.slug}`
    });
}



export async function generateStaticParams() {
    const client = createApolloClient();
    const { data } = await client.query<SlugCareer>({
        query: GET_SLUG_CAREER,
    });

    return data.careers.map((career) => ({
        slug: career.slug,
    }));
}

export default async function CareersPage({ params }: { params: { slug: string, locale: string } }) {
    unstable_setRequestLocale(params.locale);
    const t = await getTranslations("job_opportunities");
    let career: ICareer["career"];

    try {
        career = await getCareer(params.slug, params.locale);
    } catch (error) {
        return <ErrorCareer error={error as Error} reset={() => getCareer(params.slug, params.locale)} />
    }
    return (
        <main className="containerConssulab flex flex-col">
            <section className="top-margin max-w-[800px] w-full flex-col self-center flex justify-center items-center gap-4 md:gap-8">
                <Link
                    href="/equipa/carreira"
                    className="justify-start items-center gap-2.5 inline-flex"
                >
                    <IoChevronBack className="w-6 h-6" />
                    <Button
                        variant="link"
                        className="font-montserrat text-[#091622] text-sm md:text-base font-semibold leading-normal"
                    >
                        {t("buttonText1")}
                    </Button>
                </Link>
                <div className="self-stretch flex-col justify-start items-center gap-4 flex">
                    <h1 className="font-montserrat self-stretch text-center text-[#091622] text-[28px] md:text-5xl font-bold">
                        {career.name}
                    </h1>
                    <p className="italic font-montserrat self-stretch text-center text-[#cb935d] text-base md:text-xl font-normal leading-7">
                        {career.mode}
                    </p>
                </div>
            </section>

            <section className="mb-10 lg:mb-72 mt-10 lg:mt-[135px] self-center max-w-[1008px] flex-col justify-start items-start gap-8 inline-flex">
                <CareerDescription html={career.descriptions.html} />

                <Link
                    href={career?.linkToGoogle}
                    className="self-center lg:mt-8">
                    <Button
                        variant="ghost"
                        className="w-full sm:w-auto text-base font-semibold font-montserrat leading-normal h-10 px-4 py-2 justify-center items-center gap-2.5 inline-flex rounded-none hover:text-white relative overflow-hidden group bg-gradient-to-r from-gray-700 to-black hover:bg-gradient-to-r hover:from-gray-600 hover:to-black text-white transition-all ease-out duration-300"
                    >
                        <span className="absolute right-0 w-10 h-full top-0 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 -skew-x-12 group-hover:-translate-x-36 ease" />
                        {t("buttonText2")}
                    </Button>
                </Link>
            </section>
        </main>
    );
}