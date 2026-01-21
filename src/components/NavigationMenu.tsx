import React from "react";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger
} from "@/components/ui/navigation-menu";
import { ListItem } from "@/components/ListItem";
import type { Service } from "./header";

const NavigationMenuComponent = React.memo(
    ({
        t,
        tpathname,
        getLinkClass,
        services,
    }: {
        // biome-ignore lint/suspicious/noExplicitAny: <explanation>
        t: any;
        // biome-ignore lint/suspicious/noExplicitAny: <explanation>
        tpathname: any;
        getLinkClass: (path: string) => string;
        services: Service[];
    }) => (
        <NavigationMenu className="hidden md:block">
            <NavigationMenuList>
                <NavigationMenuItem className="hover:bg-none">
                    <Link href="/" legacyBehavior passHref>
                        <NavigationMenuLink
                            className={cn(
                                "font-inter rounded-none hover:bg-transparent focus:bg-transparent",
                                getLinkClass("/")
                            )}
                        >
                            {t("menu.home")}
                        </NavigationMenuLink>
                    </Link>
                </NavigationMenuItem>
                <ServicesMenuItem
                    t={t}
                    tpathname={tpathname}
                    getLinkClass={getLinkClass}
                    services={services}
                />
                <TeamMenuItem t={t} tpathname={tpathname} getLinkClass={getLinkClass} />
                <AboutUsMenuItem
                    t={t}
                    tpathname={tpathname}
                    getLinkClass={getLinkClass}
                />
                <BlogMenuItem t={t} getLinkClass={getLinkClass} />
            </NavigationMenuList>
        </NavigationMenu>
    )
);

const ServicesMenuItem = React.memo(
    ({
        t,
        tpathname,
        getLinkClass,
        services,
    }: {
        // biome-ignore lint/suspicious/noExplicitAny: <explanation>
        t: any;
        // biome-ignore lint/suspicious/noExplicitAny: <explanation>
        tpathname: any;
        getLinkClass: (path: string) => string;
        services: Service[];
    }) => (
        <NavigationMenuItem className="hover:bg-transparent focus:bg-transparent">
            <NavigationMenuTrigger
                className={cn(
                    "text-sm rounded-none font-inter focus:bg-transparent group-hover:bg-transparent",
                    getLinkClass(`/${tpathname("services")}`)
                )}
            >
                {t("menu.services.label")}
            </NavigationMenuTrigger>
            <NavigationMenuContent>
                <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                    <li className="row-span-3">
                        <Link
                            className="flex h-full w-full select-none flex-col justify-start rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                            href={`/${tpathname("services")}`}
                        >
                            <div className="text-[#091622] mb-2 mt-4 text-lg font-medium">
                                {t("menu.services.label")}
                            </div>
                            <p className="text-sm leading-tight text-[#8C8A97]">
                                {t("menu.services.description")}
                            </p>
                        </Link>
                    </li>
                    <div className="flex flex-col">
                        <span className="text-[#8c8996] text-base font-semibold leading-normal">
                            {t("menu.services.sections.title")}
                        </span>
                        <br />
                        <div>
                            {services.map((service) => (
                                <ListItem
                                    key={service.slug}
                                    href={`/${tpathname("services")}/${service.slug}`}
                                    title={service.name}
                                />
                            ))}
                        </div>
                    </div>
                </ul>
            </NavigationMenuContent>
        </NavigationMenuItem>
    )
);

const TeamMenuItem = React.memo(
    ({
        t,
        tpathname,
        getLinkClass,
    }: {
        // biome-ignore lint/suspicious/noExplicitAny: <explanation>
        t: any;
        // biome-ignore lint/suspicious/noExplicitAny: <explanation>
        tpathname: any;
        getLinkClass: (path: string) => string;
    }) => (
        <NavigationMenuItem>
            <NavigationMenuTrigger
                className={cn(
                    "text-sm font-inter rounded-none focus:bg-transparent group-hover:bg-transparent",
                    getLinkClass(`/${tpathname("team.team")}`)
                )}
            >
                {t("menu.team.label")}
            </NavigationMenuTrigger>
            <NavigationMenuContent>
                <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                    <li className="row-span-3">
                        <Link href={`/${tpathname("team.team")}`} legacyBehavior passHref>
                            {/* biome-ignore lint/a11y/useValidAnchor: <explanation> */}
                            <a className="flex h-full w-full select-none flex-col justify-start rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md">
                                <div className="text-[#091622] text-[32px] leading-[44.80px] mb-2 mt-4 text-lg font-medium">
                                    {t("menu.team.label")}
                                </div>
                                <p className="text-sm leading-tight text-[#8C8A97]">
                                    {t("menu.team.description")}
                                </p>
                            </a>
                        </Link>
                    </li>
                    <div className="flex flex-col">
                        <span className="text-[#8c8996] text-base font-semibold leading-normal">
                            {t("menu.team.sections.title")}
                        </span>
                        <ListItem
                            href={`/${tpathname("team.team")}/#${tpathname("team.id")}`}
                            title={t("menu.team.label")}
                        />
                        <ListItem
                            href={`/${tpathname("team.team")}/${tpathname("team.careers")}`}
                            title={t("menu.team.sections.items.careers")}
                        />
                    </div>
                </ul>
            </NavigationMenuContent>
        </NavigationMenuItem>
    )
);

const AboutUsMenuItem = React.memo(
    ({
        t,
        tpathname,
        getLinkClass,
    }: {
        // biome-ignore lint/suspicious/noExplicitAny: <explanation>
        t: any;
        // biome-ignore lint/suspicious/noExplicitAny: <explanation>
        tpathname: any;
        getLinkClass: (path: string) => string;
    }) => (
        <NavigationMenuItem>
            <Link href={`/${tpathname("about-us")}`} passHref legacyBehavior>
                <NavigationMenuLink
                    className={cn(
                        "font-inter rounded-none hover:bg-transparent focus:bg-transparent",
                        getLinkClass(`/${tpathname("about-us")}`)
                    )}
                >
                    {t("menu.about_us")}
                </NavigationMenuLink>
            </Link>
        </NavigationMenuItem>
    )
);

const BlogMenuItem = React.memo(
    ({
        t,
        getLinkClass,
    }: {
        // biome-ignore lint/suspicious/noExplicitAny: <explanation>
        t: any;
        getLinkClass: (path: string) => string;
    }) => (
        <NavigationMenuItem>
            <Link href="/blog" passHref legacyBehavior>
                <NavigationMenuLink
                    className={cn(
                        "font-inter rounded-none hover:bg-transparent focus:bg-transparent",
                        getLinkClass("/blog")
                    )}
                >
                    {t("menu.blog")}
                </NavigationMenuLink>
            </Link>
        </NavigationMenuItem>
    )
);

export { NavigationMenuComponent as NavigationMenu };
