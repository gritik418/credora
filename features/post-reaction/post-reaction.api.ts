import baseApi from "@/store/api/base-api";
import {
  AddPostReactionRequestDto,
  AddPostReactionResponseDto,
} from "./post-reaction.interface";

const postReactionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addPostReaction: builder.mutation<
      AddPostReactionResponseDto,
      AddPostReactionRequestDto
    >({
      query: ({ postId, data }) => ({
        url: `/post-reaction/${postId}`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useAddPostReactionMutation } = postReactionApi;

export default postReactionApi;
