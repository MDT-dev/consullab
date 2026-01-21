'use client'

import * as React from 'react'
import Link from 'next/link'
import { Phone, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'

const TopBar = () => {
    return (
        <div className="w-full bg-[#14212B] text-white py-2">
            <div className="w-full px-5 xl:px-28 mx-auto max-w-[90rem] flex justify-end gap-8">
                <a href="tel:+244931931182" className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4" />
                    + 244 931 931 182
                </a>
                <a href="mailto:geral@consullab.co.so" className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4" />
                    geral@consullab.co.so
                </a>
            </div>
        </div>
    )
}

const services = [
    {
        title: 'Web Development',
        description: 'Description for Web Development',
        href: '/services/web',
    },
    {
        title: 'Mobile Development',
        description: 'Description for Mobile Development',
        href: '/services/mobile',
    },
    {
        title: 'UI/UX Design',
        description: 'Description for UI/UX Design',
        href: '/services/design',
    },
]

export default function Header1() {
    const [isServiceOpen, setIsServiceOpen] = React.useState(false)

    return (
        <header className="sticky top-0 z-50 w-full bg-white border-b">
            <TopBar />
            <div className="relative">
                <nav className="w-full px-5 xl:px-28 mx-auto max-w-[90rem]">
                    <div className="flex h-20 items-center justify-between">
                        <Link href="/" className="flex items-center">
                            <img
                                src="/placeholder.svg?height=40&width=150"
                                alt="Consullab"
                                className="h-10"
                            />
                        </Link>

                        <div className="hidden md:flex items-center gap-8">
                            <Link
                                href="/"
                                className="text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                Home
                            </Link>
                            <div
                                onMouseEnter={() => setIsServiceOpen(true)}
                                onMouseLeave={() => setIsServiceOpen(false)}
                                className="relative"
                            >
                                <button
                                    type='button'
                                    className={cn(
                                        "text-gray-600 hover:text-gray-900 transition-colors",
                                        isServiceOpen && "text-gray-900"
                                    )}
                                >
                                    Service
                                </button>
                                {isServiceOpen && (
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-screen">
                                        <div className="w-full px-5 xl:px-28 mx-auto max-w-[90rem]">
                                            <div className="bg-white rounded-lg shadow-lg border p-6">
                                                <div className="grid grid-cols-3 gap-8">
                                                    {services.map((service) => (
                                                        <Link
                                                            key={service.title}
                                                            href={service.href}
                                                            className="group p-4 hover:bg-gray-50 rounded-lg transition-colors"
                                                        >
                                                            <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600">
                                                                {service.title}
                                                            </h3>
                                                            <p className="text-sm text-gray-500">
                                                                {service.description}
                                                            </p>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <Link
                                href="/team"
                                className="text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                Team
                            </Link>
                            <Link
                                href="/blog"
                                className="text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                Blog
                            </Link>
                            <Link
                                href="/about"
                                className="text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                About Us
                            </Link>
                        </div>

                        <button type='button' className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
                            <img
                                src="/placeholder.svg?height=20&width=30"
                                alt="English"
                                className="h-5 rounded"
                            />
                            <span>ENGLISH</span>
                        </button>
                    </div>
                </nav>
            </div>
        </header>
    )
}

