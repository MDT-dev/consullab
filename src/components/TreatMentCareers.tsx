"use client";

import type React from "react";
import { ErrorBoundary } from "react-error-boundary";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { IoIosArrowForward } from "react-icons/io";
import { useTypedTranslations } from "@/hooks/useTypedTranslations";

function ErrorFallback({
    error,
    resetErrorBoundary,
}: {
    error: Error;
    resetErrorBoundary: () => void;
}) {
    return (
        <div className="text-center text-white py-8">
            <p>Erro ao carregar as Carreiras : {error.message}</p>
            <Button onClick={resetErrorBoundary} className="mt-4">
                Tentar novamente
            </Button>
        </div>
    );
}

export function CarrersErrorBoundary({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ErrorBoundary FallbackComponent={ErrorFallback}>{children}</ErrorBoundary>
    );
}

export function CarrersClient({ careers }: {
    careers: {
        id: string;
        name: string;
        slug: string;
    }[]
}) {
    const tpathname = useTypedTranslations("pathnames");
    return (
        <nav className="flex-col justify-start items-start gap-6 inline-flex w-full max-w-[800px]">
            {careers.map((job) => (
                <Link
                    key={job?.id}
                    href={`/${tpathname("team.team")}/${tpathname("team.careers")}/${job?.slug}`}
                    className="flex justify-between items-center w-full 
            relative py-2 pr-3 overflow-hidden group   hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-200 transition-all ease-out duration-300
            "
                >
                    <span className="absolute right-0 w-10 h-full top-0 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 -skew-x-12 group-hover:-translate-x-36 ease" />
                    <p className="relative text-[#173049] font-inter text-sm lg:text-lg font-normal leading-[27px]">
                        {job?.name}
                    </p>
                    <IoIosArrowForward className="w-6 h-6 relative group-hover:translate-x-2 duration-500" />
                </Link>
            ))}
        </nav>
    );
}
