import { GraphQLClient } from "graphql-request";

const endpoint = process.env.NEXT_PUBLIC_HYGRAPH_API_URL || "";

export const graphqlClient = new GraphQLClient(endpoint);
