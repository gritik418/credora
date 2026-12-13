"use client";

import { useState } from "react";

import DiscoverSearch from "./DiscoverSearch";
import DiscoverTabs, { DiscoverTab } from "./DiscoverTabs";
import TrendingHashtags from "./TrendingHashtags";
import DiscoverPosts from "./DiscoverPosts";

const trendingHashtags = [
  { id: "1", name: "webdevelopment", postCount: 120 },
  { id: "2", name: "reactjs", postCount: 98 },
  { id: "3", name: "opensource", postCount: 76 },
  { id: "4", name: "typescript", postCount: 64 },
];

const DiscoverMain = () => {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<DiscoverTab>("ALL");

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

        {!search.trim() && activeTab === "ALL" && (
          <TrendingHashtags
            hashtags={trendingHashtags}
            onSelect={(hashtag) => {
              setSearch(`#${hashtag}`);
              setActiveTab("ALL");
            }}
          />
        )}

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">
              {search ? "Search results" : "Explore posts"}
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
