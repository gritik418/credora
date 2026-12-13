"use client";

import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

import { useGetPublicPostsQuery } from "@/features/post/post.api";
import { Post } from "@/features/post/post.interface";

import PostCard from "../card/PostCard";
import CreatePost from "../create/CreatePost";
import FeedHeader from "./FeedHeader";
import PostSkeleton from "../PostSkeleton";

const LIMIT = 10;

const PostsMain = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const { currentData, isLoading, isFetching, isError } =
    useGetPublicPostsQuery({ limit: LIMIT, page });

  useEffect(() => {
    if (!currentData?.data) return;

    const { posts: newPosts, meta } = currentData.data;

    setTotalPages(meta.totalPages);

    setPosts((prev) => {
      if (page === 1) return newPosts;

      const existingIds = new Set(prev.map((post) => post.id));
      const uniquePosts = newPosts.filter((post) => !existingIds.has(post.id));

      return [...prev, ...uniquePosts];
    });
  }, [currentData, page]);

  const fetchNextPage = () => {
    if (!isFetching && page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <section className="mx-auto w-full max-w-180 px-5 py-8">
      <FeedHeader />

      <CreatePost />

      <div className="mt-6">
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <PostSkeleton key={index} />
            ))}
          </div>
        ) : isError && posts.length === 0 ? (
          <div className="rounded-2xl border border-white/10 p-8 text-center">
            <p className="text-sm text-white/60">
              Failed to load posts. Please try again.
            </p>
          </div>
        ) : posts.length > 0 ? (
          <InfiniteScroll
            dataLength={posts.length}
            next={fetchNextPage}
            hasMore={page < totalPages}
            loader={
              <div className="mt-4">
                <PostSkeleton />
              </div>
            }
            endMessage={
              <p className="py-8 text-center text-sm text-white/40">
                You&apos;re all caught up!
              </p>
            }
            scrollThreshold={0.8}
          >
            <div className="space-y-4">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </InfiniteScroll>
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
