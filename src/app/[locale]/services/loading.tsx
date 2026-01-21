import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
    return (
        <div className="containerConssulab">
            <Skeleton className="h-10 w-3/4 mb-6" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                    <Skeleton key={i} className="h-40" />
                ))}
            </div>
        </div>
    )
}