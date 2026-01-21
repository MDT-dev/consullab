// env.d.ts
declare namespace NodeJS {
  interface ProcessEnv {
    NEXT_PUBLIC_CONTENTFUL_SPACE_ID: string;
    NEXT_PUBLIC_CONTENTFUL_ENVIRONMENT: string;
    NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN: string;
    NEXT_PUBLIC_HYGRAPH_API_URL: string;
  }
}
