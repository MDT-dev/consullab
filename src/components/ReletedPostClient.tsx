"use client";

import type { Post } from "@/types/BlogPost";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { IoArrowForward } from "react-icons/io5";
import { motion } from "framer-motion";
import { formatDate } from "@/lib/FormatDate";
import { useTypedTranslations } from "@/hooks/useTypedTranslations";

interface RelatedPostsClientProps {
    posts: Post[];
    locale: string;
}

export function RelatedPostsClient({ posts, locale }: RelatedPostsClientProps) {
    const t = useTypedTranslations("DetailsBlog");
    return (
        <section className="containerConssulab flex flex-col md:flex-row justify-between mt-16 md:mt-24 lg:mt-32 gap-8">
            {posts.map((post, index) => (
                <motion.div
                    key={post?.slug}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                    <Card className="shadow-none rounded-none border-none ring-0 bg-transparent">
                        <CardContent className="flex-col justify-start items-start gap-12 flex ">
                            <CardHeader className=" flex-col justify-start items-start gap-6 flex p-0">
                                <CardDescription className="text-[#091622] tex-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[32px] font-medium p-0">
                                    {post?.subtitle}
                                </CardDescription>
                                <p className="italic text-[#cb935d] text-xl font-normal leading-7">
                                    {formatDate(post?.createdAt, locale)}
                                </p>
                            </CardHeader>

                            <Link
                                href={`/blog/${post?.slug}`}
                                className="h-10 px-4 py-2 border border-[#091622] justify-center items-center gap-2.5 inline-flex group"
                            >
                                <Button
                                    variant={"ghost"}
                                    className="rounded-none w-[110px] text-[#091622] text-base font-semibold font-montserrat leading-normal"
                                >
                                    {t("read_article")}
                                </Button>
                                <IoArrowForward className="w-6 h-6 relative group-hover:translate-x-2 transition-all duration-500" />
                            </Link>
                            <CardFooter className="p-0">
                                <Image
                                    alt="Blog da consullab"
                                    className="h-[295px]"
                                    src={post?.coverImage?.url}
                                    width={post?.coverImage?.width}
                                    height={post?.coverImage?.height}
                                />
                            </CardFooter>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}
        </section>
    );
}
