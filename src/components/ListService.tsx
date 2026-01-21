import { createApolloClient } from '@/lib/appolo-client'
import ServiceList from './ServiceList'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import { GET_SERVICES2 } from '@/lib/queries'

interface Service {
    id: string
    name: string
    slug: string
}

interface GetServicesData {
    services: Service[]
}

const getServices = cache(async (locale: string) => {
    const client = createApolloClient()

    try {
        const { data } = await client.query<GetServicesData>({
            query: GET_SERVICES2,
            variables: { locale },
        })

        if (!data || !data.services) {
            notFound()
        }

        return data.services
    } catch (error) {
        console.error('Failed to fetch services:', error)
        notFound()
    }
})

function getRandomServices(services: Service[], count: number, excludeSlug?: string): Service[] {
    const availableServices = excludeSlug
        ? services.filter(service => service.slug !== excludeSlug)
        : services;

    const shuffled = availableServices.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

export async function ListService({
    params: { locale },
    currentServiceSlug
}: {
    params: { locale: string },
    currentServiceSlug?: string
}) {
    const t = await getTranslations('servicesDetails1')
    const tpathname = await getTranslations('pathnames')
    const allServices = await getServices(locale)

    const randomServices = getRandomServices(allServices, 4, currentServiceSlug)

    const formattedServices = randomServices.map(({ id, name: title, slug: href }, index) => ({
        id,
        title,
        number: String(index + 1).padStart(2, "0"),
        href: `/${tpathname("services")}/${href}`,
    }))

    return (
        <div className="containerConssulab">
            <ServiceList
                className=""
                variant="default"
                title={t("serviceList.title")}
                services={formattedServices}
            />
        </div>
    )
}