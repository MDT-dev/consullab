import React from "react"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/NavigationMenu1"
import { Link } from "@/i18n/routing"
import { cn } from "@/lib/utils"

const MainNavigation = ({
    t,
    tpathname,
    getLinkClass,
    services,
}: {
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    t: any
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    tpathname: any
    getLinkClass: (path: string) => string
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    services: any[]
}) => {
    return (
        <div className="w-full bg-background">
            <div className="max-w-[1440px] mx-auto px-4">
                <NavigationMenu>
                    <NavigationMenuList>
                        <NavigationMenuItem>
                            <NavigationMenuTrigger>{t("menu.services.label")}</NavigationMenuTrigger>
                            <NavigationMenuContent>
                                <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                                    <li className="row-span-3">
                                        <NavigationMenuLink asChild>
                                            <Link
                                                className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                                                href={`/${tpathname("services")}`}
                                            >
                                                <div className="mb-2 mt-4 text-lg font-medium">
                                                    {t("menu.services.label")}
                                                </div>
                                                <p className="text-sm leading-tight text-muted-foreground">
                                                    {t("menu.services.description")}
                                                </p>
                                            </Link>
                                        </NavigationMenuLink>
                                    </li>
                                    <li className="col-span-2 md:col-span-1">
                                        <NavigationMenuLink asChild>
                                            <Link href={`/${tpathname("services")}`} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                                                <div className="text-sm font-medium leading-none">{t("menu.services.sections.title")}</div>
                                                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                    {t("menu.services.sections.description")}
                                                </p>
                                            </Link>
                                        </NavigationMenuLink>
                                    </li>
                                    {services.map((service) => (
                                        <li key={service.slug}>
                                            <NavigationMenuLink asChild>
                                                <Link
                                                    href={`/${tpathname("services")}/${service.slug}`}
                                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                >
                                                    <div className="text-sm font-medium leading-none">{service.name}</div>
                                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                        {service.description}
                                                    </p>
                                                </Link>
                                            </NavigationMenuLink>
                                        </li>
                                    ))}
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavigationMenuTrigger>{t("menu.team.label")}</NavigationMenuTrigger>
                            <NavigationMenuContent>
                                <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                                    <li className="row-span-3">
                                        <NavigationMenuLink asChild>
                                            <Link
                                                className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                                                href={`/${tpathname("team.team")}`}
                                            >
                                                <div className="mb-2 mt-4 text-lg font-medium">
                                                    {t("menu.team.label")}
                                                </div>
                                                <p className="text-sm leading-tight text-muted-foreground">
                                                    {t("menu.team.description")}
                                                </p>
                                            </Link>
                                        </NavigationMenuLink>
                                    </li>
                                    <li className="col-span-2 md:col-span-1">
                                        <NavigationMenuLink asChild>
                                            <Link
                                                href={`/${tpathname("team.team")}/#${tpathname("team.id")}`}
                                                className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                            >
                                                <div className="text-sm font-medium leading-none">{t("menu.team.label")}</div>
                                                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                    {t("menu.team.sections.description")}
                                                </p>
                                            </Link>
                                        </NavigationMenuLink>
                                    </li>
                                    <li className="col-span-2 md:col-span-1">
                                        <NavigationMenuLink asChild>
                                            <Link
                                                href={`/${tpathname("team.team")}/${tpathname("team.careers")}`}
                                                className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                            >
                                                <div className="text-sm font-medium leading-none">{t("menu.team.sections.items.careers")}</div>
                                                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                    {t("menu.team.sections.items.careers_description")}
                                                </p>
                                            </Link>
                                        </NavigationMenuLink>
                                    </li>
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <Link href={`/${tpathname("about-us")}`} legacyBehavior passHref>
                                <NavigationMenuLink className={cn(
                                    "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50",
                                    getLinkClass(`/${tpathname("about-us")}`)
                                )}>
                                    {t("menu.about_us")}
                                </NavigationMenuLink>
                            </Link>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <Link href="/blog" legacyBehavior passHref>
                                <NavigationMenuLink className={cn(
                                    "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50",
                                    getLinkClass("/blog")
                                )}>
                                    {t("menu.blog")}
                                </NavigationMenuLink>
                            </Link>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
            </div>
        </div>
    )
}

export default MainNavigation

