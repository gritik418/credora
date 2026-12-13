import baseApi from "@/store/api/base-api";
import {
  CreatePostResponseDto,
  GetPublicPostsResponseDto,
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
  }),
});

export const { useGetPublicPostsQuery, useCreatePostMutation } = postApi;

export default postApi;
