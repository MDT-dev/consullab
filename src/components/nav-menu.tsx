"use client"

import * as React from "react"
import { Menu, Transition } from "@headlessui/react"
import { ChevronDown } from 'lucide-react'
import { Link } from "@/i18n/routing"
import { cn } from "@/lib/utils"

interface NavMenuProps {
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    t: any

    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    tpathname: any
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    getLinkClass: any
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    services: Array<any>
}

export default function NavMenu({ t, tpathname, getLinkClass, services }: NavMenuProps) {
    return (
        <div className="flex items-center gap-8">
            <Link
                href="/"
                className={cn(
                    "text-sm font-medium text-gray-700 hover:text-gray-900",
                    getLinkClass("/")
                )}
            >
                {t("menu.home")}
            </Link>

            <Menu as="div" className="relative">
                {({ open }) => (
                    <>
                        <Menu.Button className="group inline-flex items-center text-sm font-medium text-gray-700 hover:text-gray-900">
                            {t("menu.services.label")}
                            <ChevronDown
                                className={cn(
                                    "ml-1 h-4 w-4 transition-transform duration-200",
                                    open ? "rotate-180 transform" : ""
                                )}
                                aria-hidden="true"
                            />
                        </Menu.Button>

                        <Transition
                            show={open}
                            as={React.Fragment}
                            enter="transition ease-out duration-200"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="transition ease-in duration-150"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <Menu.Items static className="absolute left-0 right-0 z-10 mt-1 w-screen bg-white border-t border-gray-200">
                                <div className="max-w-[1440px] mx-auto py-4">
                                    <div className="grid gap-2">
                                        {services.map((service) => (
                                            <Menu.Item key={service.slug}>
                                                {({ active }) => (
                                                    <Link
                                                        href={`/${tpathname("services")}/${service.slug}`}
                                                        className={cn(
                                                            "block px-4 py-2 text-sm text-gray-700",
                                                            active && "bg-gray-50"
                                                        )}
                                                    >
                                                        {service.name}
                                                    </Link>
                                                )}
                                            </Menu.Item>
                                        ))}
                                    </div>
                                </div>
                            </Menu.Items>
                        </Transition>
                    </>
                )}
            </Menu>

            <Menu as="div" className="relative">
                {({ open }) => (
                    <>
                        <Menu.Button className="group inline-flex items-center text-sm font-medium text-gray-700 hover:text-gray-900">
                            {t("menu.team.label")}
                            <ChevronDown
                                className={cn(
                                    "ml-1 h-4 w-4 transition-transform duration-200",
                                    open ? "rotate-180 transform" : ""
                                )}
                                aria-hidden="true"
                            />
                        </Menu.Button>

                        <Transition
                            show={open}
                            as={React.Fragment}
                            enter="transition ease-out duration-200"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="transition ease-in duration-150"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <Menu.Items static className="absolute left-0 right-0 z-10 mt-1 w-screen bg-white border-t border-gray-200">
                                <div className="max-w-[1440px] mx-auto py-4">
                                    <div className="grid gap-2">
                                        <Menu.Item>
                                            {({ active }) => (
                                                <Link
                                                    href={`/${tpathname("team.team")}`}
                                                    className={cn(
                                                        "block px-4 py-2 text-sm text-gray-700",
                                                        active && "bg-gray-50"
                                                    )}
                                                >
                                                    {t("menu.team.label")}
                                                </Link>
                                            )}
                                        </Menu.Item>
                                        <Menu.Item>
                                            {({ active }) => (
                                                <Link
                                                    href={`/${tpathname("team.team")}/${tpathname("team.careers")}`}
                                                    className={cn(
                                                        "block px-4 py-2 text-sm text-gray-700",
                                                        active && "bg-gray-50"
                                                    )}
                                                >
                                                    {t("menu.team.sections.items.careers")}
                                                </Link>
                                            )}
                                        </Menu.Item>
                                    </div>
                                </div>
                            </Menu.Items>
                        </Transition>
                    </>
                )}
            </Menu>

            <Link
                href={`/${tpathname("about-us")}`}
                className={cn(
                    "text-sm font-medium text-gray-700 hover:text-gray-900",
                    getLinkClass(`/${tpathname("about-us")}`)
                )}
            >
                {t("menu.about_us")}
            </Link>

            <Link
                href="/blog"
                className={cn(
                    "text-sm font-medium text-gray-700 hover:text-gray-900",
                    getLinkClass("/blog")
                )}
            >
                {t("menu.blog")}
            </Link>
        </div>
    )
}

