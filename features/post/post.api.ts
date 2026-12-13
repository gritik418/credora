import baseApi from "@/store/api/base-api";
import {
  CreatePostResponseDto,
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
  }),
});

export const {
  useCreatePostMutation,
  useGetPublicPostsQuery,
  useGetTrendingHashtagsQuery,
} = postApi;

export default postApi;
