"use client";

import { DiscoverPostsType } from "@/features/post/post.interface";

interface Props {
  activeTab: DiscoverPostsType;
  onChange: (tab: DiscoverPostsType) => void;
}

const tabs: { label: string; value: DiscoverPostsType }[] = [
  { label: "All", value: DiscoverPostsType.ALL },
  { label: "Posts", value: DiscoverPostsType.POSTS },
  { label: "Projects", value: DiscoverPostsType.PROJECTS },
  { label: "Achievements", value: DiscoverPostsType.ACHIEVEMENTS },
  { label: "Hashtags", value: DiscoverPostsType.HASHTAGS },
];

const DiscoverTabs = ({ activeTab, onChange }: Props) => {
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-none">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={`shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition ${
            activeTab === tab.value
              ? "bg-white text-black"
              : "border border-white/10 bg-white/3 text-white/55 hover:bg-white/[0.07] hover:text-white"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default DiscoverTabs;
