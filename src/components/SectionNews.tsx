import { Link } from "@/i18n/routing";
import type { FC, HTMLAttributes } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Separator } from "./Separator";

interface TypeSectionNews extends HTMLAttributes<HTMLDivElement> {
    date: number | string;
    hrf: string
}

const SectionNews: FC<TypeSectionNews> = ({
    date,
    title,
    content,
    hrf,
    ...rest
}) => {
    return (

        <div
            className="flex  flex-col
             justify-start items-start gap-8  w-full md:w-[616px] group"
            {...rest}
        >
            <Link href={hrf} passHref className="w-full">
                <span className="h-px text-[#8c8996] text-sm sm:text-base font-semibold  leading-normal">
                    {date}
                </span>
                <div className="w-full flex flex-row justify-between gap-x-8">
                    <h2 className=" flex-grow line-clamp-2 sm:line-clamp-3 text-[#091622] text-xl sm:text-5xl font-bold md:leading-[67.20px]">
                        {content}
                    </h2>
                    <span aria-hidden className="w-10 h-10 group-hover:bg-[#091622] p-2 border  border-[#091622] justify-start items-center gap-2.5 flex transition-all duration-300 ">
                        <FiArrowRight className="w-6 h-6 relative group-hover:text-white" />
                    </span>
                </div>
                <Separator className="h-[0px] border border-[#e0dfe6] w-full mt-8" />
            </Link>
        </div>
    );
};

export { SectionNews };
