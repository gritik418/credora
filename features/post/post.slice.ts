import { createSlice } from "@reduxjs/toolkit";
import postApi from "./post.api";
import { Post } from "./post.interface";

interface PostState {
  publicPosts: Post[];
}

const initialState: PostState = {
  publicPosts: [],
};

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(
        postApi.endpoints.getPublicPosts.matchFulfilled,
        (state, action) => {
          if (action.payload.success && action.payload.data.posts) {
            state.publicPosts = action.payload.data.posts;
          } else {
            state.publicPosts = [];
          }
        },
      )
      .addMatcher(postApi.endpoints.getPublicPosts.matchRejected, (state) => {
        state.publicPosts = [];
      });
  },
});

export default postSlice;
