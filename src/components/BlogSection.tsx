import { Link } from "@/i18n/routing";
import { Separator } from "./Separator";
import { formatDate } from "@/lib/FormatDate";
import { IoChevronForward } from "react-icons/io5";
import Image from "next/image";
import { useTypedTranslations } from "@/hooks/useTypedTranslations";
import { Button } from "./ui/button";
import { ChevronRight } from "lucide-react";
import { Form } from "react-hook-form";

interface postsProps {
    slug: string;
    title: string;
    subtitle: string;
    createdAt: string;
    coverImage?: { // Tornar opcional
        url: string;
    };
    author: {
        name: string;
    };
    locale: string;
}

export const BlogSection = ({
    postsProps: { author, coverImage, createdAt, locale, slug, subtitle, title },
}: {
    postsProps: postsProps;
}) => {
    const t = useTypedTranslations("blog");

    return (
        <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-8">
            <div className="flex-1 md:h-[254px] w-full flex flex-col justify-start items-start ">
                <div className="space-y-4">
                    <h2 className="text-primary text-2xl md:text-3xl font-bold font-montserrat leading-tight">
                        {title}
                    </h2>
                    <p className="text-[#cb935d] italic text-lg md:text-xl font-medium font-montserrat leading-normal">
                        {formatDate(createdAt, locale)}
                    </p>
                </div>
                <Link className="lg:mt-auto mt-6 w-full md:w-auto" href={`/blog/${slug}`} passHref>
                    <Button
                        variant="outline"
                        className="group w-full rounded-none border border-black" >
                        <span className="mr-2">LER ARTIGO</span>
                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                </Link>
            </div>
            <div className="w-full md:w-[488px] h-[254px] relative  overflow-hidden">
                <Image
                    src={coverImage?.url ?? ""}
                    alt={`Imagem de capa para o artigo: ${title}`}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-300 group-hover:scale-105"
                />
            </div>
        </div>
    );
};
