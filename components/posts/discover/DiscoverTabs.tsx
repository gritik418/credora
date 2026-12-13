"use client";

export type DiscoverTab =
  | "ALL"
  | "POSTS"
  | "PROJECTS"
  | "HASHTAGS"
  | "ACHIEVEMENTS";

interface Props {
  activeTab: DiscoverTab;
  onChange: (tab: DiscoverTab) => void;
}

const tabs: { label: string; value: DiscoverTab }[] = [
  { label: "All", value: "ALL" },
  { label: "Posts", value: "POSTS" },
  { label: "Projects", value: "PROJECTS" },
  { label: "Achievements", value: "ACHIEVEMENTS" },
  { label: "Hashtags", value: "HASHTAGS" },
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
