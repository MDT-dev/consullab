import React from "react";

export default function TeamMemberSkeleton() {
    return (
        <div className="w-full bg-[#091622] py-[72px] mt-[126px] animate-pulse">
            <div className="containerConssulab flex flex-col">
                <div className="w-[200px] h-[25px] bg-gray-300 rounded" />
                <div className="flex flex-col md:flex-row gap-8 mt-[72px]">
                    <div className="flex-1 flex flex-col">
                        <div className="h-12 bg-gray-300 rounded w-3/4" />
                        <div className="mt-4 h-6 bg-gray-300 rounded w-1/2" />
                        <div className="mt-[14px] h-40 bg-gray-300 rounded" />
                        <div className="mt-10 h-12 bg-gray-300 rounded w-1/2" />
                        <div className="mt-8 h-8 bg-gray-300 rounded" />
                        <div className="mt-8 h-8 bg-gray-300 rounded" />
                    </div>
                    <div className="flex-1">
                        <div className="w-full h-[500px] bg-gray-300 rounded" />
                    </div>
                </div>
            </div>
        </div>
    );
}