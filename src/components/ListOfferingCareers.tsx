import { useMessages, useTranslations } from "next-intl";
import React from "react";
import ServiceList from "./ServiceList";

interface ICareerMessagesOfferings {
    career: {
        offerings: {
            items: Record<string, { title: string; number: string }>;
        };
    };
}


export const ListOfferingCareers = () => {
    const tItems = useTranslations("career.offerings.items");
    const t = useTranslations("career");
    // Agora,  tipar o retorno de useMessages

    //#region [messagesOfferings]
    const messagesOfferings =
        useMessages() as unknown as ICareerMessagesOfferings | null;
    const keysItems = messagesOfferings?.career?.offerings?.items
        ? Object.keys(messagesOfferings.career.offerings.items)
        : [];

    const services = keysItems.map((key, index) => ({
        id: index.toString(),
        title: tItems(`${key}.title`),
        number: tItems(`${key}.number`),
    }));
    //#endregion
    return <ServiceList OnlyList title={t("offerings.title")} services={services} />;
};