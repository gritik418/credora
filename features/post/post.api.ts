import baseApi from "@/store/api/base-api";
import {
  CreatePostResponseDto,
  DiscoverPostsRequestDto,
  GetDiscoverPostsResponseDto,
  GetPublicPostsResponseDto,
  GetTrendingHashtagsResponseDto,
} from "./post.interface";
import { PaginationQueryDto } from "@/common/interfaces/pagination.interface";

const postApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPublicPosts: build.query<GetPublicPostsResponseDto, PaginationQueryDto>({
      query: (pagination) => {
        const params = new URLSearchParams();
        if (pagination?.limit) params.set("limit", pagination.limit.toString());
        if (pagination?.page) params.set("page", pagination.page.toString());

        return {
          url: `/posts`,
          method: "GET",
          params,
        };
      },
      providesTags: ["Post"],
    }),
    createPost: build.mutation<CreatePostResponseDto, FormData>({
      query: (body) => ({
        url: "/posts",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Post"],
    }),
    getTrendingHashtags: build.query<GetTrendingHashtagsResponseDto, void>({
      query: () => ({
        url: "/posts/trending-hashtags",
      }),
    }),
    discoverPosts: build.query<
      GetDiscoverPostsResponseDto,
      DiscoverPostsRequestDto
    >({
      query: ({ pagination, query }) => {
        const params = new URLSearchParams();
        if (pagination?.limit) params.set("limit", pagination.limit.toString());
        if (pagination?.page) params.set("page", pagination.page.toString());
        if (query?.search) params.set("search", query.search);
        if (query?.type) params.set("type", query.type);

        return { url: "/posts/discover", params };
      },
    }),
  }),
});

export const {
  useDiscoverPostsQuery,
  useCreatePostMutation,
  useGetPublicPostsQuery,
  useGetTrendingHashtagsQuery,
} = postApi;

export default postApi;
