// lib/queries.ts
import { gql } from "@apollo/client";

export const GET_SERVICES = gql`
  query MyQuery($locale: Locale!) {
    services(locales: [$locale]) {
      id
      name
      slug
    }
  }
`;
export const GET_ALL_POSTS = gql`
  query GetAllPosts($locale: Locale!, $first: Int!, $skip: Int!) {
    posts(
      locales: [$locale, pt]
      orderBy: createdAt_DESC
      first: $first
      skip: $skip
    ) {
      id
      slug
      title
      subtitle
      createdAt
      locale
      coverImage {
        url
      }
      author {
        name
      }
    }
  }
`;
export const GET_POST_BY_SLUG = gql`
  query GetPostBySlug($slug: String!, $locale: Locale!) {
    post(where: { slug: $slug }, locales: [$locale, pt]) {
      id
      title
      subtitle
      slug
      coverImage {
        url
      }
      author {
        name
      }
      content {
        html
      }
      createdAt
    }
  }
`;

export const GET_ALL_POSTS_SLUG_PARAMS = gql`
query GetPostsSlug1 {
  posts{
    slug
  }  
}
`;

export const GET_SERVICE_DETAILS = gql`
  query GetServiceDetails($slug: String!, $locale: Locale!) {
    services(locales: [$locale, pt], where: { slug: $slug }) {
      name
      serviceImage {
        url
      }
      description
      areasFocusTitle
      areasFocus {
        title
        descriptions
      }
      post {
        createdAt
        title
        subtitle
        slug
      }
    }
  }
`;
export const GET_ALL_SERVICES = gql`
  query GetAllServices {
    services {
      slug
    }
  }
`;

export const GET_SERVICES2 = gql`
  query GetServices($locale: Locale!) {
    services(locales: [$locale]) {
      id
      name
      slug
    }
  }
`;

export const GET_ALL_MEMBER = gql`
  query GetMember($locale: Locale!) {
    members(locales: [$locale, pt]) {
      id
      name
      role
      avatar {
        url
      }
      memberSlug
    }
  }
`;

export const GET_MEMBERS_SLUG = gql`
  query GetAllMembers {
    members {
      memberSlug
    }
  }
`;
export const GET_TEAM_MEMBER = gql`
  query GetTeamMember($memberSlug: String!, $locale: Locale!) {
     member(where: { memberSlug: $memberSlug }, locales: [$locale,pt]) {
      role
      avatar {
        url
    }
      memberSlug
      id
      name
      facebook
      linkedin
      span
    bio {
      html
    }
    expertises
      
    }
      }
`;

export const GET_ALL_CAREERS = gql`
  query GetCareers( $locale: Locale!) {
     careers( locales: [$locale,pt]) {

    id
    name
    slug
      
    }
      }
`;

export const GET_CAREER = gql`
  query GetCareer($slug: String!, $locale: Locale!) {
     career(where: { slug: $slug }, locales: [$locale,pt]) {

    id
    name
    mode
    slug
     descriptions {
      html
    }
    linkToGoogle
      
    }
      }
`;

export const GET_SLUG_CAREER = gql`
  query GetCareersSlug {
     careers {
        slug
    }
  }
`;

export const GET_ALL_PARTNERS = gql`
  query GetAllPartners($locale: Locale!) {
    partners(locales: [$locale, pt]) {
      id
      image {
        url
      }
      name
      saying
    }
  }
`;

export const GET_LATEST_POSTS = gql`
  query GetLatestPosts($locale: Locale!) {
    posts(
      locales: [$locale,pt]
      orderBy: createdAt_DESC
      first: 2
    ) {
      slug
      title
      createdAt
    }
  }
`;

export const GET_RELATED_POSTS = gql`
  query GetRelatedPosts($slug: String!, $locale: Locale!) {
    posts(
      where: { slug_not: $slug }
      orderBy: createdAt_DESC
      first: 2
      locales: [$locale,pt]
    ) {
      slug
      title
      subtitle
      createdAt
      coverImage {
        url
        width
        height
      }
    }
  }
`;

export const SPECIALIZATION_QUERY = gql`
  query SpecializationService($locale: Locale!) {
    specializationMenus(locales: [$locale, pt]) {
      id
      service {
        slug
      }
      altNameMenu
    }
  }
`;
