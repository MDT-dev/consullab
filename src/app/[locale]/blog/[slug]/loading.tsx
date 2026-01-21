// app/blog/[slug]/loading.tsx
import Skeleton from "@/components/BlogSkeleton"; // Componente de loading

export default function Loading() {
    return <Skeleton />; // Exibe o skeleton enquanto os dados estão carregando
}
