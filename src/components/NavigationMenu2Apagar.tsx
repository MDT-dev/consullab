'use client'

import * as React from 'react'
import { Link } from '@/i18n/routing'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import type { Service } from './header'

const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '#', hasSubmenu: true },
    { name: 'Team', href: '/team', hasSubmenu: true },
    { name: 'Blog', href: '/blog' },
    { name: 'About Us', href: '/about' },
]

const NavLink = React.memo(({ item, className }: { item: typeof navItems[0], className: string }) => (
    <Link
        href={item.href}
        className={className}
    >
        {item.name}
    </Link>
))
NavLink.displayName = 'NavLink'



const ServicesSubmenu = React.memo(({ t, tpathname, getLinkClass, services }: {

    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    t: any
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    tpathname: any;
    getLinkClass: (path: string) => string;
    services: Service[];
}) => (
    <div className='w-full px-5 xl:px-28 mx-auto max-w-max-width-consullab'>
        <ul className="flex gap-6 p-6  bg-white ">
            <li className="">
                <Link
                    className="flex h-full w-full select-none flex-col justify-start rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                    href={`/${tpathname("services")}`}
                >
                    <div className="mb-2 mt-4 text-lg font-medium">
                        {t("menu.services.label")}
                    </div>
                    <p className="text-sm leading-tight text-muted-foreground">
                        {t("menu.services.description")}
                    </p>
                </Link>
            </li>
            <li className="w-full">
                <span className="text-sm font-medium leading-none w-full">
                    {t("menu.services.sections.title")}
                </span>
                <div className='flex justify-center items-center'>
                    <ul className="mt-3 grid grid-cols-2 gap-3 w-full">
                        {services.map((service) => (
                            <li key={service.slug}>
                                <Link
                                    href={`/${tpathname("services")}/${service.slug}`}
                                    className="text-sm text-muted-foreground hover:text-primary"
                                >
                                    {service.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </li>
        </ul>
    </div>
))
ServicesSubmenu.displayName = 'ServicesSubmenu'



const TeamSubmenu = React.memo(({ t, tpathname }: { t: (key: string) => string, tpathname: (path: string) => string }) => (
    <div className='w-full px-5 xl:px-28 mx-auto max-w-max-width-consullab'>
        <ul className="grid gap-6 p-6 md:grid-cols-[1fr_1fr] bg-white">
            <li className="">
                <Link href={`/${tpathname("team.team")}`} className="flex h-full w-full select-none flex-col justify-start rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md">
                    <div className="mb-2 mt-4 text-lg font-medium">
                        {t("menu.team.label")}
                    </div>
                    <p className="text-sm leading-tight text-muted-foreground">
                        {t("menu.team.description")}
                    </p>
                </Link>
            </li>
            <li className="col-span-1">
                <span className="text-sm font-medium leading-none">
                    {t("menu.team.sections.title")}
                </span>
                <ul className="mt-3 grid gap-3">
                    <li>
                        <Link href={`/${tpathname("team.team")}/#${tpathname("team.id")}`} className="text-sm text-muted-foreground hover:text-primary">
                            {t("menu.team.label")}
                        </Link>
                    </li>
                    <li>
                        <Link href={`/${tpathname("team.team")}/${tpathname("team.careers")}`} className="text-sm text-muted-foreground hover:text-primary">
                            {t("menu.team.sections.items.careers")}
                        </Link>
                    </li>
                </ul>
            </li>
        </ul>
    </div>
))
TeamSubmenu.displayName = 'TeamSubmenu'




const NavItems = React.memo(({
    t,
    tpathname,
    getLinkClass,
    services,
}: {

    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    t: any
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    tpathname: any;
    getLinkClass: (path: string) => string;
    services: Service[];
}) => {

    const ServicesPopoverContent = React.useMemo(() => (
        <PopoverContent side='bottom' align="start" className="w-screen p-0 bg-transparent mt-6 shadow-none border-none">
            <ServicesSubmenu t={t} tpathname={tpathname} getLinkClass={getLinkClass} services={services} />
        </PopoverContent>
    ), [t, tpathname, getLinkClass, services])

    const TeamPopoverContent = React.useMemo(() => (
        <PopoverContent side='bottom' align="start" className="w-screen p-0 bg-transparent mt-6  shadow-none border-none">
            <TeamSubmenu t={t} tpathname={tpathname} />
        </PopoverContent>
    ), [t, tpathname])

    return (
        <nav className="flex items-center space-x-4 lg:space-x-6">
            {navItems.map((item) =>
                item.hasSubmenu ? (
                    <Popover key={item.name}>
                        <PopoverTrigger asChild>
                            <Button
                                variant="ghost"
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-primary",
                                    getLinkClass(item.name === 'Services' ? `/${tpathname("services")}` : `/${tpathname("team.team")}`)
                                )}
                            >
                                {t(`menu.${item.name.toLowerCase()}.label`)}
                            </Button>
                        </PopoverTrigger>
                        {item.name === 'Services' ? ServicesPopoverContent : TeamPopoverContent}
                    </Popover>
                ) : (
                    <NavLink
                        key={item.name}
                        item={item}
                        className={cn(
                            "text-sm font-medium text-muted-foreground transition-colors hover:text-primary",
                            getLinkClass(item.href)
                        )}
                    />
                )
            )}
        </nav>
    )
})

NavItems.displayName = 'NavItems'

export default NavItems

