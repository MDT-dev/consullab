"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { CookieIcon } from "lucide-react";

export function CookieConsent() {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (!localStorage.getItem("cookieConsent")) {
                setShowBanner(true);
            }
        }, 2000); // Show banner after 2 seconds

        return () => clearTimeout(timer);
    }, []);

    const handleAccept = () => {
        localStorage.setItem("cookieConsent", "true");
        setShowBanner(false);
    };

    return (
        localStorage.getItem("cookieConsent") && (
            <AnimatePresence>
                {showBanner && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg"
                    >
                        <Card className="bg-gradient-to-r from-primaryConsullab via-[#091622] to-[#091622] text-white shadow-lg">
                            <CardHeader>
                                <CardTitle className="flex items-center space-x-2">
                                    <CookieIcon className="h-6 w-6" />
                                    <span>Cookie Policy</span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm">
                                    We use cookies to enhance your browsing experience, serve
                                    personalized ads or content, and analyze our traffic. By
                                    clicking "Accept", you consent to our use of cookies.
                                </p>
                            </CardContent>
                            <CardFooter className="justify-between">
                                <Button
                                    variant="link"
                                    className="text-white hover:text-gray-200"
                                    onClick={() => setShowBanner(false)}
                                >
                                    Decline
                                </Button>
                                <Button
                                    variant="secondary"
                                    className="bg-white text-[#091622] hover:bg-gray-100"
                                    onClick={handleAccept}
                                >
                                    Accept
                                </Button>
                            </CardFooter>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        )
    );
}
