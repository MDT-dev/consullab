'use client'
import { Separator } from "@/components/ui/separator";
import { useLatestPosts } from "@/hooks/useLetestNews";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { SectionNews } from "./SectionNews";
import { useLocale } from "next-intl";



export function LatestNewsSection() {
    const locale = useLocale()
    const { posts, loading, error } = useLatestPosts(locale as "pt" | "en");

    if (loading) {
        return <BlogSectionSkeleton />;
    }

    if (error) {
        return (
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>Failed to load blog posts. Please try again later.</AlertDescription>
            </Alert>
        );
    }

    return (
        <section className="containerConssulab flex flex-col justify-normal items-start md:justify-end md:items-end gap-y-10 lg:gap-y-8">
            <Separator className="w-full mb-10" />
            {posts.map((post) => (
                <SectionNews
                    key={post.slug}
                    hrf={`/blog/${post.slug}`}
                    date={post.createdAt}
                    content={post.title}
                />

            ))}
        </section>
    );
}

function BlogSectionSkeleton() {
    return (
        <section className="containerConssulab flex flex-col justify-normal items-start md:justify-end md:items-end gap-y-10 lg:gap-y-8">
            <Separator className="w-full mb-10" />
            {[0, 1].map((_, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                <div key={index} className="w-full md:w-[70%] lg:w-[60%] flex flex-col gap-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-6 w-full" />
                </div>
            ))}
        </section>
    );
}