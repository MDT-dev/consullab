'use client'

import Image from 'next/image'
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"
import { usePartners } from "../hooks/usePartners"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export function PartnerCarousel({ params }: { params: { locale: string } }) {
    const { partners, loading, error } = usePartners(params.locale);

    if (loading) {
        return <CarouselSkeleton />;
    }

    if (error) {
        return (
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>Failed to load partners. Please try again later.</AlertDescription>
            </Alert>
        );
    }

    return (
        <Carousel className="w-full">
            <CarouselContent className="-ml-4">
                {partners.map(({ id, image, name, saying }) => (
                    <CarouselItem key={id} className="pl-4 w-full sm:w-1/2 md:w-full">
                        <div className="flex flex-col md:flex-row w-full gap-4 md:gap-8 h-full">
                            <figure className="w-full md:w-1/2 aspect-square bg-gray-200">
                                <Image
                                    className="w-full h-full object-cover"
                                    alt={name}
                                    src={image.url}
                                    width={488}
                                    height={488}
                                />
                            </figure>
                            <div className="flex flex-col justify-between w-full md:w-1/2 h-full pt-4 md:pt-0">
                                <div className="space-y-2">
                                    <h3 className="text-[#091622] text-xl sm:text-2xl md:text-[32px] font-bold leading-tight font-montserrat">
                                        {name.split(' ').map((word, index) => (
                                            <span key={word} className="md:block">{word}{index === 0 && ' '}</span>
                                        ))}
                                    </h3>
                                    <p className="text-[#cb935d] text-sm sm:text-base font-bold italic font-inter">
                                        Partner
                                    </p>
                                </div>
                                <p className="italic w-full text-[#091622] text-md sm:text-xl leading-tight md:leading-[33.60px] font-inter mt-4">
                                    "{saying}"
                                </p>
                            </div>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <div className="hidden md:block">
                <CarouselPrevious className="absolute top-6 right-16 border border-black rounded-none w-10 h-10" />
                <CarouselNext className="absolute top-6 right-0 border border-black rounded-none w-10 h-10" />
            </div>
        </Carousel>
    )
}

function CarouselSkeleton() {
    return (
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="flex flex-col md:flex-row w-full gap-4 md:gap-8 h-full">
                <Skeleton className="w-full md:w-1/2 aspect-square rounded-md" />
                <div className="flex flex-col justify-between w-full md:w-1/2 h-full pt-4 md:pt-0 space-y-4">
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </div>
                    <Skeleton className="h-24 w-full" />
                </div>
            </div>
        </div>
    )
}