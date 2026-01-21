"use client"

import { motion } from 'framer-motion'
import { useRouter, usePathname, Link } from '@/i18n/routing'
import { Separator } from '@/components/Separator'
import { cn } from '@/lib/utils'

interface Service {
    id?: string
    title: string
    number: string
    href?: string
}

interface ServiceListProps {
    title: string
    className?: string
    services: Service[]
    variant?: 'light' | 'dark' | 'default'
    OnlyList?: boolean
}

const ServiceList: React.FC<ServiceListProps> = ({ className, title, services, variant = 'default', OnlyList = false }) => {
    const asPath = usePathname()

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    }

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
        },
    }

    const getColors = () => {
        switch (variant) {
            case 'dark':
                return {
                    bg: 'bg-transparent',
                    text: 'text-white',
                    border: 'border-gray-700',
                    hover: 'group-hover:text-[#cb935d]',
                }
            default:
                return {
                    bg: 'bg-transparent',
                    text: 'text-[#091622]',
                    border: 'border-[#e0dfe6]',
                    hover: 'group-hover:text-[#cb935d]',
                }
        }
    }

    const colors = getColors()

    const filteredServices = services.filter((service) => service.href !== asPath)

    const ServiceItem = ({ service }: { service: Service }) => {
        const content = (
            <div className="flex justify-between items-start">
                <h3 className={`${colors.text} uppercase text-base sm:text-xl font-medium pr-4 ${!OnlyList && colors.hover} transition-colors duration-300`}>
                    {service.title}
                </h3>
                <span className={`${colors.text} text-base sm:text-xl font-medium ${!OnlyList && colors.hover} transition-colors duration-300 font-montserrat`}>
                    {service.number.padStart(2, '0')}
                </span>
            </div>
        )

        return OnlyList ? (
            <div className="group">{content}</div>
        ) : (
            <Link href={service.href ?? ""} className="group">
                {content}
            </Link>
        )
    }

    return (
        <motion.div
            className={cn(`w-full ${colors.bg}`, className)}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <motion.div variants={itemVariants} className="flex flex-col gap-6">
                    <Separator className={`w-full border-${colors.border}`} />
                    <h2 className={`${colors.text} text-sm sm:text-base font-semibold uppercase`}>
                        {title}
                    </h2>
                </motion.div>

                <motion.div variants={itemVariants} className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {filteredServices.map((service) => (
                        <motion.div key={service.id} variants={itemVariants} className="flex flex-col gap-4">
                            <Separator className='border-[#e0dfe6] w-full' />
                            <ServiceItem service={service} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </motion.div>
    )
}

export default ServiceList