'use client'

import React, { useState, useCallback, ReactNode, useEffect } from 'react'
import Image, { StaticImageData } from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { useSwipeable } from 'react-swipeable'

const animate = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 },
    transition: { duration: 0.3 }
}

const itemVariants = {
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 50 },
    transition: { duration: 0.5 }
}

interface Testimonial {
    name: string
    role: string
    image: string | StaticImageData
    id: number
    quote: string
}

interface PartnersProps {
    testimonials: Testimonial[]
    title: string
    subtitle: string
}

const useTestimonialSlider = (testimonials: Testimonial[]) => {
    const [currentIndex, setCurrentIndex] = useState(0)

    const next = useCallback(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    }, [testimonials.length])

    const prev = useCallback(() => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
    }, [testimonials.length])

    return {
        currentIndex,
        currentTestimonial: testimonials[currentIndex],
        next,
        prev,
    }
}

export function PartnersSection({ testimonials, title, subtitle }: PartnersProps) {
    const { currentIndex, currentTestimonial, next, prev } = useTestimonialSlider(testimonials)

    // Configurações de swipe usando react-swipeable
    const handlers = useSwipeable({
        onSwipedLeft: () => {
            if (currentIndex < testimonials.length - 1) {
                next()
            }
        },
        onSwipedRight: () => {
            if (currentIndex > 0) {
                prev()
            }
        },
        trackMouse: true, // Opcional: permite usar o mouse para testes em desktop
    })

    return (
        <div className="containerConssulab flex-col justify-start items-start inline-flex" {...handlers}>
            <Separator className="flex w-full border border-[#c2daf4]" />
            <p className="mt-6 lg:mt-8 mb-5 lg:mb-8 w-[194px] text-[#091622] text-base font-medium leading-normal font-montserrat">
                {title}oi
            </p>

            <div className="flex flex-col md:flex-row w-full mb-72 bg-blue-700">
                <div className="relative flex flex-col gap-y-2 w-full h-full justify-between">
                    {/* Botões de navegação - não animados */}
                    <div className="flex justify-between translate-y-12 z-50">
                        <div className="flex-1 w-auto md:flex gap-2 justify-end hidden">
                            <Button
                                variant="outline"
                                size="icon"
                                className="border border-black rounded-none w-10 h-10 flex items-center justify-center"
                                onClick={prev}
                                disabled={currentIndex === 0}
                            >
                                <FiArrowLeft />
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="border border-black rounded-none w-10 h-10 flex items-center justify-center"
                                onClick={next}
                                disabled={currentIndex === testimonials.length - 1}
                            >
                                <FiArrowRight />
                            </Button>
                        </div>
                    </div>

                    {/* Área animada do conteúdo */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentTestimonial.id}
                                className="overflow-hidden"
                                {...itemVariants}
                            >
                                <Image
                                    src={currentTestimonial.image}
                                    alt="partner consullab"
                                    objectFit="cover"
                                    priority
                                />
                            </motion.div>
                        </AnimatePresence>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentTestimonial.id}
                                className="hidden md:flex flex-col justify-between w-full h-full"
                                {...animate}
                            >
                                <div className="space-y-2">
                                    <div className="text-[#091622] text-xl md:text-[32px] font-bold leading-[44.80px] font-montserrat">
                                        {currentTestimonial.name.split(' ').map((word, index) => (
                                            <p key={index}>{word}</p>
                                        ))}
                                    </div>
                                    <p className="text-[#cb935d] text-sm md:text-base font-bold leading-normal italic font-inter">
                                        {currentTestimonial.role}
                                    </p>
                                </div>

                                <p className="italic w-full text-[#091622] text-lg md:text-xl leading-tight md:leading-[33.60px] font-inter mt-4 self-end">
                                    "{currentTestimonial.quote}"
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        <div className="w-full grid md:hidden">
                            <div className="space-y-2">
                                <div className="text-[#091622] text-xl md:text-[32px] font-bold leading-[44.80px] font-montserrat">
                                    {currentTestimonial.name}
                                </div>
                                <p className="text-[#cb935d] text-sm md:text-base font-bold leading-normal italic font-inter">
                                    {currentTestimonial.role}
                                </p>
                            </div>

                            <p className="italic w-full text-[#091622] text-lg md:text-xl leading-tight md:leading-[33.60px] font-inter mt-4 self-end">
                                "{currentTestimonial.quote}"
                            </p>
                        </div>
                    </div>

                    {/* Botões de navegação para dispositivos móveis */}
                    <motion.div
                        key={currentTestimonial.id}
                        className="md:hidden flex gap-2 justify-center mt-4"
                    >
                        <Button
                            variant="outline"
                            size="icon"
                            className="border border-black rounded-none w-10 h-10 flex items-center justify-center"
                            onClick={prev}
                            disabled={currentIndex === 0}
                        >
                            <FiArrowLeft />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            className="border border-black rounded-none w-10 h-10 flex items-center justify-center"
                            onClick={next}
                            disabled={currentIndex === testimonials.length - 1}
                        >
                            <FiArrowRight />
                        </Button>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
