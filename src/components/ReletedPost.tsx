import { createApolloClient as getClient } from '@/lib/appolo-client';
import { GET_RELATED_POSTS } from '@/lib/queries';
import type { Post } from '@/types/BlogPost';
import { RelatedPostsClient } from '@/components/ReletedPostClient';

interface RelatedPostsProps {
    currentSlug: string;
    locale: string;
}

export default async function RelatedPosts({ currentSlug, locale }: RelatedPostsProps) {
    const { data } = await getClient().query({
        query: GET_RELATED_POSTS,
        variables: { slug: currentSlug, locale },
    });

    const relatedPosts: Post[] = data.posts;

    return <RelatedPostsClient locale={locale} posts={relatedPosts} />;
}