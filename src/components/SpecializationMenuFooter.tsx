'use client'

import { useTypedTranslations } from "@/hooks/useTypedTranslations";
import { Link } from "@/i18n/routing";
import { createApolloClient } from "@/lib/appolo-client";
import { SPECIALIZATION_QUERY } from "@/lib/queries";
import { useState, useEffect, use } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

// Types
type SpecializationMenuItem = {
    id: string;
    service: {
        slug: string;
    };
    altNameMenu: string;
};

async function getSpecializationMenus(locale: string) {
    const client = createApolloClient();
    try {
        const { data, loading, errors } = await client.query({
            query: SPECIALIZATION_QUERY,
            variables: {
                locale: locale
            },
        });

        return data.specializationMenus as SpecializationMenuItem[];
    } catch (error) {
        console.error("Error fetching specialization menus:", error);
        throw error;
    }

}

function ErrorFallback({ error, resetErrorBoundary }: { error: Error; resetErrorBoundary: () => void }) {
    return (
        // biome-ignore lint/a11y/useSemanticElements: <explanation>
        <div role="alert">
            <p>Something went wrong:</p>
            <pre>{error.message}</pre>
            <button type="button" onClick={resetErrorBoundary}>Try again</button>
        </div>
    )
}

function SpecializationMenuContent({ locale }: { locale: string }) {
    const [specializationMenus, setSpecializationMenus] = useState<SpecializationMenuItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);
    const tpathname = useTypedTranslations("pathnames");

    useEffect(() => {
        async function fetchData() {
            try {
                const data = await getSpecializationMenus(locale);
                setSpecializationMenus(data);
            } catch (err) {
                setError(err instanceof Error ? err : new Error('An unknown error occurred'));
            } finally {
                setIsLoading(false);
            }
        }
        fetchData();
    }, [locale]);

    if (isLoading) {
        return <p className="text-white">Loading...</p>;
    }

    if (error) {
        throw error;
    }

    return (
        <div className="flex-col gap-4 flex">
            {specializationMenus.map((item) => (
                <Link
                    key={item.id}
                    href={`/${tpathname("services")}/${item.service.slug}`}
                    className="font-inter text-white text-sm md:text-base font-normal leading-normal no-underline hover:underline"
                >
                    {item.altNameMenu}
                </Link>
            ))}
        </div>
    );
}

export function SpecializationMenu({ params }: { params: { locale: string } }) {
    return (
        <ErrorBoundary FallbackComponent={ErrorFallback}>
            <SpecializationMenuContent locale={params?.locale} />
        </ErrorBoundary>
    );
}



export const revalidate = 3600;