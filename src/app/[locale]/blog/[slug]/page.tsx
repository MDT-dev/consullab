import { notFound } from "next/navigation";
import { createApolloClient as apolloClient } from "@/lib/appolo-client"; // Importa o Apollo Client configurado
import BlogPost from "./BlogPost";
import type { IBlogPost } from "@/types/BlogPost";
import { Suspense } from "react";
import Skeleton from "@/components/BlogSkeleton";
import { gql } from "@apollo/client"; // Importa o gql do Apollo Client
import { unstable_setRequestLocale } from 'next-intl/server';
import { GET_ALL_POSTS_SLUG_PARAMS, GET_POST_BY_SLUG } from "@/lib/queries";
import { GenerateMetadata } from "@/lib/metadata";



interface Props {
  params: { locale: "pt" | "en"; slug: string };
}

interface GetPostBySlug {
  posts: {
    slug: string;
  }[];
}

export async function generateStaticParams() {
  const allPosts = await getAllPosts();

  // Retorna objetos com o parâmetro esperado `slug`
  return allPosts.map((post) => ({
    slug: post.slug,
  }));
}

async function getAllPosts() {
  const client = apolloClient();
  const { data } = await client.query<GetPostBySlug>({
    query: GET_ALL_POSTS_SLUG_PARAMS,
  });

  return data.posts;
}





export async function generateMetadata({ params }: Props) {
  const post = await getPost(params.slug, params.locale);
  if (!post) return { title: "Post not found" };
  return GenerateMetadata({
    title: post.title,
    description: post.subtitle,
    // publishedTime: post.publishedAt,
    // modifiedTime: post.updatedAt,
    author: {
      name: post.author.name,
      url: `/equipa/${post.author.name}`,
    },
    keywords: [post.title],
    locale: params.locale,
    path: `/blog/${post.slug}`,
    imageUrl: post.coverImage.url,
  });
}

async function getPost(slug: string, locale: string) {
  try {
    const { data } = await apolloClient().query<{ post: IBlogPost }>({
      query: GET_POST_BY_SLUG,
      variables: { slug, locale },
    });
    return data.post;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export default async function BlogPostPage({ params }: Props) {
  // Habilitar renderização estática
  unstable_setRequestLocale(params.locale);

  const post = await getPost(params.slug, params.locale);
  if (!post) notFound();

  return (
    <Suspense fallback={<Skeleton />}>
      <BlogPost post={post} locale={params.locale} />
    </Suspense>
  );
}
