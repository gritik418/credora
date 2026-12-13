"use client";

import { Search, X } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const DiscoverSearch = ({ value, onChange }: Props) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/3 px-4 py-3 transition focus-within:border-white/20">
      <Search size={19} className="shrink-0 text-white/40" />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search posts, projects, skills, hashtags..."
        className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
      />

      {value && (
        <button
          onClick={() => onChange("")}
          className="text-white/40 transition hover:text-white"
          aria-label="Clear search"
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
};

export default DiscoverSearch;
