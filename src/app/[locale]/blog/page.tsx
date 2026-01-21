import { BlogPageMain } from "./_blogPage";
import { GenerateMetadata } from "@/lib/metadata";
import { getTranslations } from "next-intl/server";



export async function generateMetadata({ params }: { params: { locale: string } }) {
    const t = await getTranslations({ params, namespace: "Metadata" });

    return GenerateMetadata({
        title: t("blogTitle"),
        description: t("blogDescription"),
        locale: params.locale,
        path: "/blog",
    });
}

const BlogPage: React.FC<{ params: { locale: string } }> = ({ params }) => {


    return (
        <BlogPageMain params={params} />
    );
};

export default BlogPage;
