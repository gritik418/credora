import baseApi from "@/store/api/base-api";
import {
  BasePostResponseDto,
  CreatePostResponseDto,
  DiscoverPostsRequestDto,
  GetDiscoverPostsResponseDto,
  GetNetworkPostsResponseDto,
  GetPublicPostsResponseDto,
  GetTrendingHashtagsResponseDto,
  UpdateCommentPermissionRequestDto,
  UpdatePostVisibilityRequestDto,
} from "./post.interface";
import { PaginationQueryDto } from "@/common/interfaces/pagination.interface";
import UpdateCommentPermissionSchema from "./schemas/update-comment-permission.schema";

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
    getNetworkPosts: build.query<
      GetNetworkPostsResponseDto,
      PaginationQueryDto
    >({
      query: (pagination) => {
        const params = new URLSearchParams();
        if (pagination?.limit) params.set("limit", pagination.limit.toString());
        if (pagination?.page) params.set("page", pagination.page.toString());

        return {
          url: `/posts/network`,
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
    movePostToTrash: build.mutation<BasePostResponseDto, string>({
      query: (postId) => ({
        url: `/posts/${postId}/trash`,
        method: "PATCH",
      }),
      invalidatesTags: ["Post"],
    }),
    archivePost: build.mutation<BasePostResponseDto, string>({
      query: (postId) => ({
        url: `/posts/${postId}/archive`,
        method: "PATCH",
      }),
      invalidatesTags: ["Post"],
    }),
    updatePostVisibility: build.mutation<
      BasePostResponseDto,
      UpdatePostVisibilityRequestDto
    >({
      query: ({ postId, data }) => ({
        url: `/posts/${postId}/visibility`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Post"],
    }),
    updateCommentPermission: build.mutation<
      BasePostResponseDto,
      UpdateCommentPermissionRequestDto
    >({
      query: ({ postId, data }) => ({
        url: `/posts/${postId}/comment-permission`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Post"],
    }),
  }),
});

export const {
  useDiscoverPostsQuery,
  useCreatePostMutation,
  useGetPublicPostsQuery,
  useArchivePostMutation,
  useGetNetworkPostsQuery,
  useMovePostToTrashMutation,
  useGetTrendingHashtagsQuery,
  useUpdatePostVisibilityMutation,
  useUpdateCommentPermissionMutation,
} = postApi;

export default postApi;
