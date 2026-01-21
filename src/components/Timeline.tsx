'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface TimelineItem {
    year: string
    description: string
}

interface TimelineProps {
    items: TimelineItem[]
}

const TimelineItemComponent: React.FC<TimelineItem & { index: number }> = React.memo(({ year, description, index }) => {
    const isEven = index % 2 === 0

    return (
        <motion.div
            className={`flex items-center mb-16 last:mb-0 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
        >
            <div className={cn("w-full md:w-1/2  text-left pl-8 md:pl-0 relative",
                isEven ? 'md:text-left pl-2 md:pr-8 ' : 'md:text-left md:pl-8',
                isEven ? 'border-l border-[#cb935d]' : 'border-r border-[#cb935d]'

            )}>
                <h3 className={cn("text-[#cb935d] text-[28px] font-bold font-montserrat leading-[39.20px]", isEven && ' pl-6')}>{year}</h3>
                <p className={cn(" text-[#274a6d] text-base font-normal font-leading-normal",
                    isEven && ' pl-6'
                )}>{description}</p>


            </div>
            <motion.div
                className="w-4 h-4 bg-[#cb935d] rounded-full z-10 absolute md:static right-0 md:right-auto"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.2 + 0.3 }}
            />
            <div className={`w-full md:w-1/2 ${isEven ? 'md:pl-8' : 'md:pr-8'} hidden md:block`} />
        </motion.div>
    )
})

TimelineItemComponent.displayName = 'TimelineItemComponent'

export const Timeline: React.FC<TimelineProps> = ({ items }) => {
    return (
        <div className="w-full lg:w-[872px] mx-auto p-4 relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#cb935d] transform -translate-x-1/2 hidden md:block" />
            <div className="absolute right-4 top-0 bottom-0 w-px bg-[#cb935d] md:hidden" />
            {items.map((item, index) => (
                <TimelineItemComponent
                    key={`${item.year}-${index}`}
                    year={item.year}
                    description={item.description}
                    index={index}
                />
            ))}
        </div>
    )
}
