'use client'

import React, { CSSProperties, useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, useInView, useAnimation } from 'framer-motion'

interface AnimatedItemProps {
    children: React.ReactNode
    index?: number
}
const outlineTextStyle: CSSProperties = {
    color: 'transparent',
    WebkitTextStroke: '1px #274A6D',
}

export const AnimatedSlogan: React.FC<AnimatedItemProps> = ({ children, index }) => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: false, amount: 0.5 })
    const controls = useAnimation()
    const { scrollY } = useScroll()
    const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up')
    const [lastScrollY, setLastScrollY] = useState(0)

    useEffect(() => {
        const unsubscribe = scrollY.onChange((latest) => {
            if (latest > lastScrollY) {
                setScrollDirection('down')
            } else if (latest < lastScrollY) {
                setScrollDirection('up')
            }
            setLastScrollY(latest)
        })

        return () => {
            unsubscribe()
        }
    }, [scrollY, lastScrollY])

    useEffect(() => {
        if (isInView) {
            controls.start('visible')
        } else {
            controls.start('hidden')
        }
    }, [isInView, controls, scrollDirection])

    const variants = {
        hidden: {
            x: scrollDirection === 'down' ? 100 : -100,
            opacity: 0
        },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 50,
                damping: 20,
                duration: 0.8
            }
        }
    }

    return (
        <motion.h2
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={variants}
            style={outlineTextStyle}
            className="containerConssulab text-center text-2xl lg:text-[70px] lg:leading-[112px] font-light mt-72 leading-[38.40px]"
        >
            {children}
        </motion.h2>
    )
}