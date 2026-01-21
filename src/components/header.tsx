"use client";

import React, { useCallback, useMemo } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { setCookie, getCookie } from "cookies-next";
import { useTypedTranslations } from "@/hooks/useTypedTranslations";
import { cn } from "@/lib/utils";
import { useActiveLinkClass } from "@/lib/router";
import dynamic from "next/dynamic";
import { AiOutlinePhone } from "react-icons/ai";
import { VscMail } from "react-icons/vsc";
import LogoHeader from "@public/assets/Logo Consullab.svg";
import Language from "@public/assets/portugal.svg";
import English from "@public/assets/English.svg";
import { useServices } from "@/hooks/useService";
import { NavigationMenu } from "./NavigationMenu";
import { LanguageSelect } from "./LanguageSelect";
import { FaSpinner } from "react-icons/fa";
import AdvancedMenu from '@/components/menu';
import NavMenu from "./nav-menu";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import NavItems from "./NavigationMenu2Apagar";
import Header1 from "./meuapagarheader";
const DynamicMobileNavigation = dynamic(() => import('./mobileNavegation'), {
    loading: () => <div className="flex items-center justify-center  gap-2">
        <span className="animate w-6 h-3 bg-gray-200 animate-pulse" />
        <div className="flex flex-col gap-[1px]">
            {Array(3).fill(0).map((_, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                <span key={index} className="animate w-6 h-1 bg-gray-200 animate-pulse" />
            ))}
        </div>
    </div>,
    ssr: false
});

type TypeLocale = "en" | "pt";

export type Service = {
    name: string;
    slug: string;
};

export default function Header({ initialServices }: { initialServices: Service[] }) {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const t = useTypedTranslations("header");
    const tpathname = useTypedTranslations("pathnames");
    const { services } = useServices(initialServices, locale as TypeLocale);

    const handleLanguageChange = useCallback((newLocale: TypeLocale) => {
        setCookie("NEXT_LOCALE", newLocale, { maxAge: 365 * 24 * 60 * 60 });
        router.replace(pathname, { locale: newLocale });
    }, [pathname, router]);

    const languages = useMemo(() => [
        { code: "pt", name: t("menu.languages.options.pt"), flag: Language },
        { code: "en", name: t("menu.languages.options.en"), flag: English },
    ], [t]);

    const activeLinkClass = "border-b-2 border-[#CB935D] text-[#CB935D] hover:text-[#CB935D]";
    const inactiveLinkClass = "border-transparent hover:text-[#CB935D]";
    const getLinkClass = useCallback((path: string) =>
        useActiveLinkClass({
            targetPath: path,
            activeClass: activeLinkClass,
            inactiveClass: inactiveLinkClass,
        }), []);

    return (
        <header className=" fixed top-0 left-0 right-0 z-50 bg-white/40 shadow-inner border-b border-[#e0dfe6]/40 backdrop-blur-[100px]">
            <div className="w-full bg-primaryConsullab overflow-hidden">
                <div className="containerConssulab flex items-center justify-end h-10 gap-4 text-sm">
                    <ContactInfo icon={<AiOutlinePhone className="text-yellow-500" />} text="+ 244 931 931 182" href="tel:+244931931182" />
                    <ContactInfo icon={<VscMail className="text-yellow-500" />} text="geral@consullab.co.ao" href="mailto:geral@consullab.co.ao" />
                </div>
            </div>

            <div className="containerConssulab flex items-center justify-between gap-4 py-[17px]">
                <Logo />
                <div className="flex items-center gap-4">
                    {/* <NavigationMenu
                        t={t}
                        tpathname={tpathname}
                        getLinkClass={getLinkClass}
                        services={services}
                    /> */}
                    <NavItems
                        t={t}
                        tpathname={tpathname}
                        getLinkClass={getLinkClass}
                        services={services}
                    />
                    {/* <NavMenu t={t} tpathname={tpathname} getLinkClass={getLinkClass} services={services} /> */}
                    {/* <AdvancedMenu t={t} tpathname={tpathname} getLinkClass={getLinkClass} services={services} /> */}
                    <div className="hidden md:block">
                        <LanguageSelect
                            currentLocale={locale as TypeLocale}
                            languages={languages}
                            onLanguageChange={handleLanguageChange}
                            t={t}
                        />
                    </div>
                    <DynamicMobileNavigation initialServices={initialServices} />
                </div>
            </div>
        </header>
    );
}

const ContactInfo = React.memo(({ icon, text, href }: { icon: React.ReactNode, text: string, href: string }) => (
    <div className="flex items-center justify-center gap-2">
        {icon}
        <Link className="text-TonsCinza100 truncate font-inter" href={href}>
            {text}
        </Link>
    </div>
));

const Logo = React.memo(() => (
    <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        <Link href="/" passHref>
            <Image
                src={LogoHeader}
                className="h-[46.02px] w-[98px] lg:h-[54px] lg:w-[115px]"
                alt="Logo da Consullab"
                priority
            />
        </Link>
    </h1>
));

