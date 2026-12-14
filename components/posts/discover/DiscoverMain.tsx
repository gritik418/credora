"use client";

import { useEffect, useState } from "react";

import DiscoverPosts from "./DiscoverPosts";
import DiscoverSearch from "./DiscoverSearch";
import DiscoverTabs from "./DiscoverTabs";
import { DiscoverPostsType } from "@/features/post/post.interface";
import { useSearchParams } from "next/navigation";

const DiscoverMain = () => {
  const searchParams = useSearchParams();

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<DiscoverPostsType>(
    DiscoverPostsType.ALL,
  );

  useEffect(() => {
    const type = searchParams.get("type");
    const search = searchParams.get("search");

    setActiveTab((type as DiscoverPostsType) ?? DiscoverPostsType.ALL);
    setSearch(search || "");
  }, [searchParams]);

  return (
    <main className="mx-auto w-full max-w-220 px-5 py-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Discover
        </h1>
        <p className="text-sm text-white/45">
          Explore projects, ideas, and conversations from the community.
        </p>
      </div>

      <div className="mt-6 space-y-5">
        <DiscoverSearch value={search} onChange={setSearch} />

        <DiscoverTabs activeTab={activeTab} onChange={setActiveTab} />

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">
              {search ? "Search results" : `Explore ${activeTab.toLowerCase()}`}
            </h2>

            <span className="text-xs text-white/35">
              {search ? `Searching: ${search}` : "Latest"}
            </span>
          </div>

          <DiscoverPosts search={search} activeTab={activeTab} />
        </section>
      </div>
    </main>
  );
};

export default DiscoverMain;
