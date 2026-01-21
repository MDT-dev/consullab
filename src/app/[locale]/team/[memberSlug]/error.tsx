'use client'

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function ErrorComponent({ error }: { error: Error }) {
    const router = useRouter();

    return (
        <div className="w-full bg-[#091622] py-[72px] mt-[126px] text-white">
            <div className="containerConssulab flex flex-col items-center">
                <h1 className="text-3xl font-bold mb-4">Oops! Something went wrong.</h1>
                <p className="text-xl mb-8">{error.message}</p>
                <Button onClick={() => router.back()} variant="outline">
                    Go Back
                </Button>
            </div>
        </div>
    );
}