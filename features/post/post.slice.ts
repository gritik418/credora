import { createSlice } from "@reduxjs/toolkit";

interface PostState {}

const initialState: PostState = {};

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {},
});

export default postSlice;
