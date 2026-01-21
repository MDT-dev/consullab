"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { useRouter, usePathname } from "@/i18n/routing";
import Image from "next/image";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetClose,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { FiMenu } from "react-icons/fi";
import { useTypedTranslations } from "@/hooks/useTypedTranslations";
import { useLocale } from "next-intl";
import Language from "@public/assets/portugal.svg";
import English from "@public/assets/English.svg";
import { getCookie, setCookie } from "cookies-next";
import { getServices } from "@/services/services";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import LogoHeader from "@public/assets/Logo Consullab.svg";
import { Link } from "@/i18n/routing";
import { IoClose } from "react-icons/io5";
import { cn } from "@/lib/utils";

type TypeLocale = "pt" | "en";

interface Service {
    name: string;
    slug: string;
}

interface MobileNavigationProps {
    initialServices: Service[];
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({
    initialServices,
}) => {
    const [open, setOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();
    const locale = useLocale();
    const [currentLocale, setCurrentLocale] = useState(locale);
    const t = useTypedTranslations("header");
    const tPathNames = useTypedTranslations("pathnames");
    const [services, setServices] = useState(initialServices);
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const languages = useMemo(
        () => [
            { code: "pt", name: t("menu.languages.options.pt"), flag: Language },
            { code: "en", name: t("menu.languages.options.en"), flag: English },
        ],
        [t]
    );

    const menuItems = useMemo(
        () => [
            { title: t("menu.home"), href: "/" },
            {
                title: t("menu.services.label"),
                items: services.map((service) => ({
                    name: service.name,
                    href: `/${tPathNames("services")}/${service.slug}`,
                })),
            },
            {
                title: t("menu.team.label"),
                items: [
                    {
                        name: t("menu.team.label"),
                        href: `/${tPathNames("team.team")}/#${tPathNames("team.id")}`,
                    },
                    {
                        name: t("menu.team.sections.items.careers"),
                        href: `/${tPathNames("team.team")}/${tPathNames("team.careers")}`,
                    },
                ],
            },
            { title: t("menu.about_us"), href: `/${tPathNames("about-us")}` },
            { title: t("menu.blog"), href: "/blog" },
        ],
        [t, tPathNames, services]
    );

    useEffect(() => {
        const savedLocale = getCookie("NEXT_LOCALE");
        if (savedLocale && savedLocale !== currentLocale) {
            setCurrentLocale(savedLocale as TypeLocale);
            router.replace(pathname, { locale: savedLocale as TypeLocale });
        }
    }, [currentLocale, pathname, router]);

    useEffect(() => {
        const fetchServices = async () => {
            const newServices = await getServices(currentLocale as TypeLocale);
            setServices(newServices);
        };
        fetchServices();
    }, [currentLocale]);

    const handleLanguageChange = useCallback(
        (newLocale: TypeLocale) => {
            setCurrentLocale(newLocale);
            setCookie("NEXT_LOCALE", newLocale, { maxAge: 365 * 24 * 60 * 60 });
            router.replace(pathname, { locale: newLocale });
        },
        [router, pathname]
    );

    const closeSheet = useCallback(() => setOpen(false), []);

    const handleNavigation = useCallback(
        (href: string) => {
            router.push(href);
            closeSheet();
        },
        [router, closeSheet]
    );

    const activeLinkClass =
        "border-b-2 border-[#CB935D] text-[#CB935D] hover:text-[#CB935D]";
    const inactiveLinkClass = "border-transparent hover:text-[#CB935D]";

    const activeStates = useMemo(() => {
        return menuItems.map((item) => {
            if (item.items) {
                return item.items.some(
                    (subItem) =>
                        pathname === subItem.href || pathname.startsWith(`${subItem.href}/`)
                );
            }
            return pathname === item.href || pathname.startsWith(`${item.href}/`);
        });
    }, [menuItems, pathname]);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button
                    className="md:hidden flex flex-row gap-x-2 p-0"
                    size="sm"
                    variant="ghost"
                >
                    Menu
                    <FiMenu className="h-6 w-6" />
                </Button>
            </SheetTrigger>
            <SheetContent
                side="top"
                className="p-0 bg-white/40 shadow-inner border border-[#e0dfe6]/40 backdrop-blur-[100px]"
            >
                <SheetTitle className="sr-only">Menu consullab</SheetTitle>
                <SheetDescription className="sr-only">Consullab Menu</SheetDescription>
                <div className="flex flex-col h-full ">
                    <header className="w-full border-[#e0dfe6]/40 border h-72">
                        <div className="containerConssulab h-full  flex items-center justify-between ">
                            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                                <Link href="/" passHref>
                                    <Image
                                        priority
                                        src={LogoHeader}
                                        className="h-[46.02px] w-[98px] lg:h-[54px] lg:w-[115px]"
                                        alt="Logo da Consullab"
                                    />
                                </Link>
                            </h1>
                            <SheetClose asChild>
                                <Button
                                    className="text-center text-[#54371b] text-base font-semibold font-montserrat leading-normal p-0 gap-2"
                                    variant={"link"}
                                    size={"lg"}
                                >
                                    Fechar <IoClose className="w-6 h-6 relative" />
                                </Button>
                            </SheetClose>
                        </div>
                    </header>

                    <div className="containerConssulab flex-grow overflow-y-auto">
                        <nav className="flex flex-col space-y-1 py-20">
                            {menuItems.map((item, index) => (
                                // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                                <div key={index} className="">
                                    {item.items ? (
                                        <>
                                            <button
                                                type="button"
                                                className={cn(
                                                    "w-full px-4 py-3 flex gap-2 items-center text-left text-[#54371b] text-lg font-normal font-inter uppercase"
                                                )}
                                                onClick={() =>
                                                    setOpenIndex(openIndex === index ? null : index)
                                                }
                                                aria-expanded={openIndex === index}
                                            >
                                                <span
                                                    className={cn(
                                                        "flex gap-2 px-2",
                                                        activeStates[index]
                                                            ? activeLinkClass
                                                            : inactiveLinkClass
                                                    )}
                                                >
                                                    {item.title}

                                                    <motion.span
                                                        animate={{ rotate: openIndex === index ? 180 : 0 }}
                                                        transition={{ duration: 0.3 }}
                                                    >
                                                        <ChevronDown className="w-5 h-5" />
                                                    </motion.span>
                                                </span>
                                            </button>
                                            <AnimatePresence>
                                                {openIndex === index && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                                    >
                                                        <ul className="py-2">
                                                            {item.items.map((subItem, subIndex) => (
                                                                // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                                                                <li key={subIndex}>
                                                                    <Button
                                                                        variant="ghost"
                                                                        className={cn(
                                                                            "w-full justify-start pl-8 text-[#3b2510] hover:bg-gray-100/20 transition-colors duration-200 truncate",
                                                                            pathname === subItem.href ||
                                                                                pathname.startsWith(`${subItem.href}/`)
                                                                                ? activeLinkClass
                                                                                : inactiveLinkClass
                                                                        )}
                                                                        onClick={() =>
                                                                            handleNavigation(subItem.href)
                                                                        }
                                                                    >
                                                                        {subItem.name}
                                                                    </Button>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </>
                                    ) : (
                                        <button
                                            type="button"
                                            className={
                                                "w-full px-4 py-3 flex gap-2 items-center text-left text-[#54371b] text-lg font-normal font-inter uppercase"
                                            }
                                            onClick={() => handleNavigation(item.href)}
                                        >
                                            <span
                                                className={cn(
                                                    "flex gap-2 px-2",
                                                    activeStates[index]
                                                        ? activeLinkClass
                                                        : inactiveLinkClass
                                                )}
                                            >
                                                {item.title}
                                            </span>
                                        </button>
                                    )}
                                </div>
                            ))}
                            <button
                                type="button"
                                className="w-full text-[#3b2510] px-4 py-3 flex gap-2 items-center text-left uppercase"
                                onClick={() =>
                                    setOpenIndex(
                                        openIndex === menuItems.length ? null : menuItems.length
                                    )
                                }
                                aria-expanded={openIndex === menuItems.length}
                            >
                                <span className="sr-only text-lg font-semibold">
                                    {t("menu.languages.label")}
                                </span>
                                {locale === "pt" ? (
                                    <>
                                        <Image
                                            style={{ width: "auto", height: "auto" }}
                                            alt="pt"
                                            src={languages[0].flag}
                                        />{" "}
                                        {languages[0].name}
                                    </>
                                ) : (
                                    <>
                                        <Image
                                            style={{ width: "auto", height: "auto" }}
                                            alt="en"
                                            src={languages[1].flag}
                                        />{" "}
                                        {languages[1].name}
                                    </>
                                )}
                                <motion.span
                                    animate={{ rotate: openIndex === menuItems.length ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <ChevronDown className="w-5 h-5" />
                                </motion.span>
                            </button>

                            <AnimatePresence>
                                {openIndex === menuItems.length && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <ul className="py-2">
                                            {languages.map((lang) => (
                                                <li key={lang.code}>
                                                    <Button
                                                        variant="ghost"
                                                        className="text-[#3b2510] w-full justify-start pl-8 hover:bg-gray-100/10 transition-colors duration-200"
                                                        onClick={() =>
                                                            handleLanguageChange(lang.code as TypeLocale)
                                                        }
                                                    >
                                                        <Image
                                                            src={lang.flag}
                                                            alt={`idioma ${lang.code}`}
                                                            width={24}
                                                            height={24}
                                                            className="mr-2"
                                                            style={{ width: "auto", height: "auto" }}
                                                        />
                                                        {lang.name}
                                                    </Button>
                                                </li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="px-3 justify-start items-start gap-10 inline-flex p-3 mt-8">
                                <Link
                                    href={"https://www.facebook.com"}
                                    className="text-[#54371b] text-base font-bold font-serif underline leading-snug hover:no-underline"
                                >
                                    Instagram
                                </Link>
                                <Link
                                    href={"https://www.linkedin.com"}
                                    className="text-[#54371b] text-base font-bold font-serif underline hover:no-underline leading-snug"
                                >
                                    LinkedIn
                                </Link>
                            </div>
                        </nav>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
};

export default MobileNavigation;
