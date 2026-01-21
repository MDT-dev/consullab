import Image from "next/image";
import Logo from "@public/assets/Logo Consullab.svg";
import { Link } from "@/i18n/routing";
import { useTypedTranslations } from "@/hooks/useTypedTranslations";
import { SpecializationMenu } from "./SpecializationMenuFooter";
import { useTranslations } from "next-intl";




export function Footer({ params }: { params: { locale: string } }) {
    const t = useTypedTranslations("footer");
    const tpathname = useTypedTranslations("pathnames");
    const Data1 = [
        {
            id: "1",
            title: t("menu.home"),
            link: "/"
        },

        {
            id: "2",
            title: t("menu.services"),
            link: `/${tpathname("services")}`
        },
        {
            id: "3",
            title: t("menu.about"),
            link: `/${tpathname("about-us")}`
        },
        {
            id: "4",
            title: t("menu.blog"),
            link: "/blog"
        },
        {
            id: "5",
            title: t("menu.contact"),
            link: `/${tpathname("contact")}`
        }


    ]
    const Data2 = [
        {
            id: "1",
            title: "+244 933 692 481",
            link: "tel:+244933692481"
        },

        {
            id: "2",
            title: "geral@consullab.co.ao",
            link: "emailto:geral@consullab.co.ao"
        },

        {
            id: "3",
            title: "Facebook",
            link: "https://web.facebook.com"
        },

        {
            id: "4",
            title: "LinkedIn",
            link: "https://linkedin.com"
        }
    ]
    return (
        <footer className="bg-[#3a658f] pt-16 space-y-10 lg:space-y-20">
            <section className="containerConssulab  w-full gap-8 flex flex-col lg:flex-row">
                <Link href={"/"} className="">
                    <Image
                        priority
                        className="w-[115px] h-[54px] lg:w-[311px] lg:h-36"
                        src={Logo}
                        alt="Logo da Consullab"
                    />
                </Link>
                <div className="w-full grid  grid-cols-2 md:flex justify-between flex-wrap gap-[18px] md:gap-16">

                    <div className="flex-col gap-8 flex">
                        <h1 className="text-white text-base md:text-[28px] font-bold leading-[39.20px] font-montserrat">
                            {t("menu.title")}
                        </h1>
                        <div className=" flex-col gap-4 flex">
                            {Data1.map((link) => (
                                <Link
                                    key={link.id}
                                    href={link.link}
                                    className="font-inter text-white text-sm md:text-base font-normal leading-normal no-underline hover:underline"
                                >
                                    {link.title}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="flex-col gap-8 flex">
                        <h1 className="text-white text-base md:text-[28px] font-bold leading-[39.20px] font-montserrat">
                            {t("specialization.title")}
                        </h1>
                        <div className="flex-col gap-4 flex">
                            <SpecializationMenu params={params} />
                        </div>
                    </div>

                    <div className="flex-col gap-8 flex">
                        <h1 className="text-white text-base md:text-[28px] font-bold leading-[39.20px] font-montserrat">
                            {t("contact.title")}
                        </h1>
                        <div className="h-36 flex-col gap-4 flex">
                            {Data2.map((link) => (
                                <Link
                                    key={link.id}
                                    href={link.link}
                                    className="font-inter text-white text-sm md:text-base font-normal leading-normal no-underline hover:underline"
                                >
                                    {link.title}
                                </Link>
                            ))}


                        </div>
                    </div>

                    <div className="flex-col gap-8 flex">
                        <h1 className="text-white text-base md:text-[28px] font-bold leading-[39.20px] font-montserrat">
                            {t("legal.title")}
                        </h1>
                        <div className="flex-col gap-4 flex">
                            <Link
                                href={`/${tpathname("privacyPolicy")}`}
                                className="truncate font-inter text-white text-sm md:text-base font-normal underline leading-normal hover:no-underline"
                            >
                                {t("legal.privacyPolicy")}
                            </Link>
                            <Link
                                href={`/${tpathname("termsConditions")}`}
                                className="truncate font-inter text-white text-sm md:text-base font-normal underline leading-normal hover:no-underline"
                            >
                                {t("legal.termsConditions")}
                            </Link>
                        </div>
                    </div>

                </div>
            </section>
            <section className="containerConssulab ">
                <div className="gap-8 flex border-t border-white pb-10 items-end justify-end">
                    <p className="text-[#c2daf4] text-sm font-normal leading-[21px] mt-6 ">
                        {t("developedBy")}
                    </p>
                </div>
            </section>
        </footer>
    );
}


