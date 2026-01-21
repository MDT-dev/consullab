import { gql } from "@apollo/client";
import { createApolloClient } from "@/lib/appolo-client";
import type { IBlogPost } from "@/types/BlogPost";
import { GET_POST_BY_SLUG } from "./queries";

export async function getPost(
	slug: string,
	locale: string,
): Promise<IBlogPost | null> {
	const client = createApolloClient();
	const { data } = await client.query<{ post: IBlogPost }>({
		query: GET_POST_BY_SLUG,
		variables: { slug }, // Usando "locales" como array
	});
	return data.post || null;
}
