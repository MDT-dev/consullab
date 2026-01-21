import { useQuery } from "@apollo/client";
import { GET_LATEST_POSTS } from "@/lib/queries";
import { format } from "date-fns";

export interface Post {
	slug: string;
	title: string;
	createdAt: string;
}

export type Locale = "en" | "pt"; // Add more locales as needed

export function useLatestPosts(locale: Locale) {
	const { data, loading, error } = useQuery<{ posts: Post[] }>(
		GET_LATEST_POSTS,
		{
			variables: { locale },
		},
	);

	const formattedPosts =
		data?.posts.map((post) => ({
			...post,
			createdAt: format(new Date(post.createdAt), "MM/d/yyyy"),
		})) || [];

	return {
		posts: formattedPosts,
		loading,
		error,
	};
}
