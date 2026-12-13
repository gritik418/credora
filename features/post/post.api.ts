import baseApi from "@/store/api/base-api";
import {
  CreatePostResponseDto,
  GetPublicPostsResponseDto,
} from "./post.interface";

const postApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPublicPosts: build.query<GetPublicPostsResponseDto, void>({
      query: () => ({
        url: `/posts`,
        method: "GET",
      }),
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
