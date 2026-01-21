import { Skeleton } from "@/components/ui/skeleton"

export default function BlogSkeleton() {
    return (
        <div className="containerConssulab animate-pulse margin-top">
            {/* Header */}
            <div className="space-y-8 py-12">
                <Skeleton className="h-8 w-48 mx-auto" />
                <Skeleton className="h-12 w-3/4 mx-auto" />
                <Skeleton className="h-6 w-40 mx-auto" />
            </div>

            {/* Cover Image */}
            <Skeleton className="w-full h-[400px] rounded-lg" />

            {/* Content */}
            <div className="mt-12 space-y-6">
                <Skeleton className="h-8 w-64" />
                <div className="space-y-4">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </div>
                <div className="space-y-4">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                </div>
                <div className="space-y-4">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                </div>
            </div>

            {/* Author */}
            <div className="mt-8 flex items-center space-x-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-24" />
                </div>
            </div>

            {/* Share Section */}
            <div className="mt-12 space-y-4">
                <Skeleton className="h-px w-full" />
                <Skeleton className="h-6 w-48" />
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {[...Array(5)].map((_, i) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                        <Skeleton key={i} className="h-12" />
                    ))}
                </div>
                <Skeleton className="h-px w-full" />
            </div>

            {/* Related Articles */}
            <div className="mt-16 space-y-8">
                <Skeleton className="h-8 w-64" />
                <div className="grid md:grid-cols-2 gap-8">
                    {[...Array(2)].map((_, i) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                        <div key={i} className="space-y-4">
                            <Skeleton className="h-6 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                            <Skeleton className="h-40 w-full rounded-lg" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Back to All News */}
            <div className="mt-12 flex justify-center">
                <Skeleton className="h-10 w-40" />
            </div>
        </div>
    )
}