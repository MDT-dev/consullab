"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Link } from "@/i18n/routing";

interface MenuItem {
    title: string;
    items: { name: string; href: string }[];
}

interface AnimatedMenuProps {
    menuItems: MenuItem[];
}

export default function AnimatedMenu({ menuItems }: AnimatedMenuProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="w-full max-w-md bg-white rounded-lg shadow-xl overflow-hidden">
            {menuItems.map((item, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                <div key={index} className=" ">
                    <button
                        type="button"
                        className="w-full px-4 py-3 flex justify-between items-center text-left"
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        aria-expanded={openIndex === index}
                    >
                        <span className="text-lg font-semibold">{item.title}</span>
                        <motion.span
                            animate={{ rotate: openIndex === index ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ChevronDown className="w-5 h-5" />
                        </motion.span>
                    </button>
                    <AnimatePresence>
                        {openIndex === index && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                            >
                                <ul className="bg-gray-50 py-2">
                                    {item.items.map((subItem, subIndex) => (
                                        // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                                        <li key={subIndex}>
                                            <Link href={subItem.href} passHref >
                                                {/* biome-ignore lint/a11y/useValidAnchor: <explanation> */}
                                                <motion.a
                                                    className="block px-6 py-2 text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                                                    whileHover={{ x: 5 }}
                                                    transition={{ type: "spring", stiffness: 300 }}
                                                >
                                                    {subItem.name}
                                                </motion.a>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
    );
}
