"use client";

import { useGetPublicPostsQuery } from "@/features/post/post.api";
import { useEffect, useState } from "react";
import PostCard from "../card/PostCard";
import CreatePost from "../create/CreatePost";
import FeedHeader from "./FeedHeader";

import { Post } from "@/features/post/post.interface";
import PostSkeleton from "../PostSkeleton";

const LIMIT = 10;

const PostsMain = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching, isError } = useGetPublicPostsQuery({
    limit: LIMIT,
    page,
  });

  useEffect(() => {
    if (data?.data?.posts) {
      setPosts(data.data.posts);
    }
  }, [data]);

  return (
    <section className="mx-auto w-full max-w-180 px-5 py-8">
      <FeedHeader />

      <CreatePost />

      <div className="mt-6 space-y-4">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <PostSkeleton key={index} />
          ))
        ) : isError ? (
          <div className="rounded-2xl border border-white/10 p-8 text-center">
            <p className="text-sm text-white/60">
              Failed to load posts. Please try again.
            </p>
          </div>
        ) : posts.length > 0 ? (
          <>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}

            {isFetching && (
              <div className="space-y-4">
                <PostSkeleton />
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-white/10 p-10 text-center">
            <h3 className="text-base font-semibold text-white">No posts yet</h3>
            <p className="mt-2 text-sm text-white/50">
              Be the first to share something with the community.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default PostsMain;
