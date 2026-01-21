"use client";

import React from "react";
import { FiArrowDown } from "react-icons/fi";
import { Link } from "@/i18n/routing";
import { useTypedTranslations } from "@/hooks/useTypedTranslations";
import { useQuery } from "@apollo/client";
import { BlogSection } from "@/components/BlogSection";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { Separator } from "@/components/Separator";
import { GET_ALL_POSTS } from "@/lib/queries";

interface Post {
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    createdAt: string;
    locale: string;
    coverImage: {
        url: string;
    };
    author: {
        name: string;
    };
}

interface GetAllPostsData {
    posts: Post[];
}

interface GetAllPostsVars {
    locale: string;
    first: number;
    skip: number;
}

const POSTS_PER_PAGE = 5;

export const BlogPageMain: React.FC<{ params: { locale: string } }> = ({ params }) => {
    const t = useTypedTranslations("blog");
    const { data, loading, error, fetchMore } = useQuery<
        GetAllPostsData,
        GetAllPostsVars
    >(GET_ALL_POSTS, {
        variables: { locale: params.locale, first: POSTS_PER_PAGE, skip: 0 },
        // notifyOnNetworkStatusChange: true,
    });

    const handleLoadMore = () => {
        fetchMore({
            variables: {
                skip: data?.posts.length || 0,
                first: POSTS_PER_PAGE,
            },
            updateQuery: (prev, { fetchMoreResult }) => {
                if (!fetchMoreResult) return prev;
                return {
                    posts: [...prev.posts, ...fetchMoreResult.posts],
                };
            },
        });
    };

    if (error) {
        return (
            <Alert variant="destructive" className="top-margin">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{JSON.stringify(error)}</AlertDescription>
            </Alert>
        );
    }

    const featuredPost = data?.posts[0];
    const otherPosts = data?.posts.slice(1) || [];

    return (
        <main className="flex flex-col">
            {loading && !featuredPost ? (
                <Skeleton className="h-[720px] w-full mt-[126px]" />
            ) : featuredPost ? (
                <Link href={`/blog/${featuredPost.slug}`} className="block">
                    <section className="relative h-[680px] md:h-[720px] mt-[126px] flex flex-col justify-center items-end bg-cover bg-center w-full containerConssulab">
                        <Image
                            src={featuredPost.coverImage.url}
                            alt={featuredPost.title}
                            layout="fill"
                            objectFit="cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-[#152232]/60" />
                        <div className="relative z-10 md:ml-10 md:translate-y-64 translate-y-[400px] self-start">
                            <div className="w-10 h-10 md:p-2 border border-[#c6c4ce] flex items-center justify-center">
                                <FiArrowDown className="w-6 h-6 text-white" />
                            </div>
                        </div>
                        <div className="md:relative z-10 space-y-6 md:p-5">
                            <p className="text-[#e0dfe6] text-base font-bold uppercase leading-normal font-montserrat">
                                {t("title")}
                            </p>
                            <div className="flex gap-x-4">
                                {[...Array(4)].map((_, index) => (
                                    <div
                                        // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                                        key={index}
                                        className="w-full sm:w-[59px] md:w-[104px] h-[0px] border border-white"
                                    />
                                ))}
                            </div>
                            <h1 className="w-full md:w-[560px] text-white text-[28px] md:text-[32px] font-bold leading-[44.80px] md:leading-[51.20px] font-montserrat">
                                {featuredPost.title}
                            </h1>
                            <p className="text-[#c2daf4] text-base font-normal leading-normal font-inter">
                                {t("swipeToSeeMore")}
                            </p>
                        </div>
                    </section>
                </Link>
            ) : null}

            <section className="flex flex-col w-full my-10 lg:my-[144px] containerConssulab">
                <h2 className="text-[#091622] text-2xl md:text-5xl font-bold md:leading-[76.80px] mb-10 lg:mb-[85px] font-montserrat">
                    {t("titleNews")}
                </h2>
                <div className="space-y-8">
                    {loading && otherPosts.length === 0
                        ? [...Array(POSTS_PER_PAGE - 1)].map((_, index) => (
                            // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                            <Skeleton key={index} className="h-[200px] w-full" />
                        ))
                        : otherPosts.map((post) => (
                            <React.Fragment key={post.id}>
                                <Separator className="w-full h-[0px] border border-[#e0dfe6]" />
                                <BlogSection postsProps={post} />
                            </React.Fragment>
                        ))}
                </div>
                {data?.posts.length && data.posts.length % POSTS_PER_PAGE === 0 && (
                    <Button
                        variant={"outline"}
                        onClick={handleLoadMore}
                        className="text-[#091622] rounded-none text-base font-semibold leading-normal self-center h-10 px-4 py-2 border border-[#091622] gap-2.5 mt-[72px]"
                        disabled={loading}
                    >
                        {loading ? "loading..." : t("loadMore")}
                    </Button>
                )}
            </section>
        </main>
    );
};

