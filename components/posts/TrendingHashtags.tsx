"use client";

import { useGetTrendingHashtagsQuery } from "@/features/post/post.api";
import {
  DiscoverPostsType,
  TrendingHashtagDto,
} from "@/features/post/post.interface";
import { Flame, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const TrendingHashtags = () => {
  const [hashtags, setHashtags] = useState<TrendingHashtagDto[]>([]);

  const { data } = useGetTrendingHashtagsQuery();

  useEffect(() => {
    if (data?.data?.trendingHashtags) {
      setHashtags(data.data.trendingHashtags);
    }
  });

  return (
    <div className="rounded-2xl border border-post-border bg-post-surface p-5">
      <div className="flex items-center gap-2">
        <TrendingUp size={15} className="text-post-blue" />

        <h3 className="text-sm font-semibold text-post-text">
          Trending hashtags
        </h3>
      </div>

      <div className="mt-4 space-y-3">
        {hashtags.map((hashtag, index) => {
          const params = new URLSearchParams();

          params.set("search", hashtag.name);
          params.set("type", DiscoverPostsType.HASHTAGS);

          return (
            <Link
              href={`/posts/discover?${params.toString()}`}
              key={hashtag.id}
              className="flex items-center gap-3"
            >
              <span className="w-4 text-[9px] text-post-text-faint">
                0{index + 1}
              </span>

              <div className="flex-1">
                <p className="text-[14px] font-medium text-post-text-secondary">
                  {hashtag.name.length > 18
                    ? hashtag.name.slice(0, 18) + "..."
                    : hashtag.name}
                </p>

                <p className="mt-0.5 text-[11px] text-post-text-faint">
                  {hashtag._count.posts} posts
                </p>
              </div>

              <Flame size={12} className="text-post-warning" />
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default TrendingHashtags;
