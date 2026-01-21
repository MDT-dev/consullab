"use client";
import React from "react";
import { CardTeam } from "./TopicSection";
import type { Member } from "@/types/TeamType";
import { cn } from "@/lib/utils";
import { getColSpanClass } from "@/utils/AddColSpan";
import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { useTypedTranslations } from "@/hooks/useTypedTranslations";

export const TeamMember = ({ members }: { members: Member[] }) => {
    if (!members || members.length === 0) {
        return (
            <div className="text-center text-white py-8">
                Nenhum membro da equipe encontrado.
            </div>
        );
    }

    const t = useTypedTranslations("pathnames");

    return (
        <div className="flex justify-center items-center flex-col sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8 lg:mt-16">
            {members.map(({ avatar, id, memberSlug, name, role }, index) => (
                <CardTeam
                    key={id}
                    className={cn(
                        "transition-transform hover:scale-105 ",
                        getColSpanClass(index)
                    )}
                    title={role}
                    src={avatar?.url}
                    href={`/${t("team.team")}/${memberSlug}`}
                >
                    {name}
                </CardTeam>
            ))}
        </div>
    );
};
