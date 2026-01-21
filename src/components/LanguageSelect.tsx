import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

type Language = {
    code: string;
    name: string;
    flag: string;
};

type TypeLocale = "en" | "pt";

const LanguageSelect = React.memo(({ currentLocale, languages, onLanguageChange, t }: {
    currentLocale: TypeLocale;
    languages: Language[];
    onLanguageChange: (locale: TypeLocale) => void;
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    t: any;
}) => (
    <Select
        value={currentLocale}
        onValueChange={onLanguageChange}
    >
        <SelectTrigger className=" lg:w-full font-inter rounded-none border-none shadow-none">
            <SelectValue placeholder="Selecione o idioma " />
        </SelectTrigger>
        <SelectContent className="w-[200px] bg-white/40 shadow-inner border-b border-[#e0dfe6]/40 backdrop-blur-[100px]">
            <SelectGroup>
                <SelectLabel
                    className={cn("hover:text-[#CB935D] gap-2 font-inter")}
                >
                    {t("menu.languages.label")}
                </SelectLabel>
                {languages.map((lang) => (
                    <SelectItem
                        key={lang.code}
                        value={lang.code}
                        className="inline-flex gap-2 items-center"
                    >
                        <span className="text-[#091622] text-sm font-normal uppercase leading-[21px] flex items-center justify-center space-x-2 w-full">
                            <Image
                                src={lang.flag}
                                alt={`idioma ${lang.code}`}
                                width={24}
                                height={24}
                            />
                            <b className="hidden lg:flex font-inter">
                                {lang.name}
                            </b>
                        </span>
                    </SelectItem>
                ))}
            </SelectGroup>
        </SelectContent>
    </Select>
));

export { LanguageSelect };

