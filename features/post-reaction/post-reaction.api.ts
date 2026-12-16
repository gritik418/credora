import baseApi from "@/store/api/base-api";
import {
  AddPostReactionRequestDto,
  PostReactionResponseDto,
  RemovePostReactionRequestDto,
} from "./post-reaction.interface";

const postReactionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addPostReaction: builder.mutation<
      PostReactionResponseDto,
      AddPostReactionRequestDto
    >({
      query: ({ postId, data }) => ({
        url: `/post-reaction/${postId}`,
        method: "POST",
        body: data,
      }),
    }),
    removePostReaction: builder.mutation<
      PostReactionResponseDto,
      RemovePostReactionRequestDto
    >({
      query: ({ postId }) => ({
        url: `/post-reaction/${postId}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const { useAddPostReactionMutation, useRemovePostReactionMutation } =
  postReactionApi;

export default postReactionApi;
