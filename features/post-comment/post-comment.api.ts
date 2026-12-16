import baseApi from "@/store/api/base-api";
import {
  CreatePostCommentRequestDto,
  CreatePostCommentResponseDto,
  DeletePostCommentRequestDto,
  DeletePostCommentResponseDto,
  GetPostCommentsRequestDto,
  GetPostCommentsResponseDto,
} from "./post-comment.interface";

const postCommentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCommentsForPost: builder.query<
      GetPostCommentsResponseDto,
      GetPostCommentsRequestDto
    >({
      query: ({ postId, pagination }) => {
        const params = new URLSearchParams();
        if (pagination?.limit) params.set("limit", pagination.limit.toString());
        if (pagination?.page) params.set("page", pagination.page.toString());

        return { url: `/posts/${postId}/comments`, params };
      },
      providesTags: ["PostComment"],
    }),
    createCommentForPost: builder.mutation<
      CreatePostCommentResponseDto,
      CreatePostCommentRequestDto
    >({
      query: ({ postId, data }) => ({
        url: `/posts/${postId}/comments`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["PostComment"],
    }),
    deleteComment: builder.mutation<
      DeletePostCommentResponseDto,
      DeletePostCommentRequestDto
    >({
      query: ({ postId, commentId }) => ({
        url: `/posts/${postId}/comments/${commentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["PostComment"],
    }),
  }),
});

export const {
  useDeleteCommentMutation,
  useGetCommentsForPostQuery,
  useCreateCommentForPostMutation,
} = postCommentApi;

export default postCommentApi;
