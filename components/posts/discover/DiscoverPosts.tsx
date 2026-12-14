"use client";

import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

import { useDiscoverPostsQuery } from "@/features/post/post.api";
import { DiscoverPostsType, Post } from "@/features/post/post.interface";

import PostCard from "../card/PostCard";
import PostSkeleton from "../PostSkeleton";

const LIMIT = 10;

interface Props {
  search: string;
  activeTab: DiscoverPostsType;
}

const DiscoverPosts = ({ search, activeTab }: Props) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const { currentData, isLoading, isFetching, isError } = useDiscoverPostsQuery(
    {
      pagination: { page, limit: LIMIT },
      query: { type: activeTab, search },
    },
  );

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

  const normalizedSearch = search.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const isProject = post.type === "PROJECT";

    if (activeTab === "POSTS" && post.type !== "POST") return false;
    if (activeTab === "PROJECTS" && !isProject) return false;
    if (activeTab === "HASHTAGS" && !post.hashtags?.length) return false;

    if (!normalizedSearch) return true;

    const searchableContent = [
      post.content ?? "",
      post.project?.title ?? "",
      post.project?.description ?? "",
      ...(post.project?.skills ?? []),
      ...(post.project?.tools ?? []),
      ...(post.hashtags ?? []).map((item) => item.hashtag.name),
    ]
      .join(" ")
      .toLowerCase();

    return searchableContent.includes(normalizedSearch.replace(/^#/, ""));
  });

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
      <p className="py-10 text-center text-sm text-red-400">
        Unable to load posts. Please try again.
      </p>
    );
  }

  if (!filteredPosts.length && !isFetching) {
    return (
      <div className="rounded-2xl border border-white/10 px-5 py-12 text-center">
        <p className="font-medium text-white">No results found</p>
        <p className="mt-2 text-sm text-white/40">
          Try another search or explore different categories.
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
          You&apos;ve reached the end.
        </p>
      }
      scrollThreshold={0.8}
    >
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </InfiniteScroll>
  );
};

export default DiscoverPosts;
