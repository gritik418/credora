"use client";

import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

import { useGetNetworkPostsQuery } from "@/features/post/post.api";
import { Post } from "@/features/post/post.interface";

import PostCard from "../card/PostCard";
import PostSkeleton from "../PostSkeleton";
import { Users } from "lucide-react";

const LIMIT = 10;

const NetworkPosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const { currentData, isLoading, isFetching, isError, refetch } =
    useGetNetworkPostsQuery({
      page,
      limit: LIMIT,
    });

  useEffect(() => {
    if (!currentData?.data) return;

    const { posts: newPosts, meta } = currentData.data;

    setTotalPages(meta.totalPages);

    setPosts((previous) => {
      if (page === 1) return newPosts;

      const existingIds = new Set(previous.map((post) => post.id));

      return [
        ...previous,
        ...newPosts.filter((post) => !existingIds.has(post.id)),
      ];
    });
  }, [currentData, page]);

  const fetchNextPage = () => {
    if (!isFetching && page < totalPages) {
      setPage((previous) => previous + 1);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <PostSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError && posts.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 px-5 py-12 text-center">
        <p className="text-sm text-red-400">Unable to load network posts.</p>

        <button
          onClick={() => refetch()}
          className="mt-3 rounded-lg bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15"
        >
          Try again
        </button>
      </div>
    );
  }

  if (posts.length === 0 && !isFetching) {
    return (
      <div className="rounded-2xl border border-white/10 px-5 py-12 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5">
          <Users size={26} className="text-white/40" />
        </div>

        <h3 className="mt-4 font-semibold text-white">Your network is quiet</h3>

        <p className="mx-auto mt-2 max-w-xs text-sm text-white/40">
          Posts from your connections will appear here. Connect with people to
          see what they are sharing.
        </p>
      </div>
    );
  }

  return (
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
        <p className="py-8 text-center text-xs text-white/35">
          You've reached the end.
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
  );
};

export default NetworkPosts;
