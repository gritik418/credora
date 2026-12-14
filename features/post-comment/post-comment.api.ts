import baseApi from "@/store/api/base-api";
import { GetPostCommentsRequestDto } from "./post-comment.interface";

const postCommentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCommentsForPost: builder.query<any, GetPostCommentsRequestDto>({
      query: ({ postId, pagination }) => {
        const params = new URLSearchParams();
        if (pagination?.limit) params.set("limit", pagination.limit.toString());
        if (pagination?.page) params.set("page", pagination.page.toString());

        return { url: `/posts/${postId}/comments`, params };
      },
    }),
  }),
});

export const { useGetCommentsForPostQuery } = postCommentApi;

export default postCommentApi;
