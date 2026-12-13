"use client";

import { TrendingUp } from "lucide-react";

interface Hashtag {
  id: string;
  name: string;
  postCount: number;
}

interface Props {
  hashtags: Hashtag[];
  onSelect: (hashtag: string) => void;
}

const TrendingHashtags = ({ hashtags, onSelect }: Props) => {
  if (!hashtags.length) return null;

  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <TrendingUp size={17} className="text-emerald-400" />
        <h2 className="text-sm font-semibold text-white">Trending hashtags</h2>
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-none">
        {hashtags.map((hashtag) => (
          <button
            key={hashtag.id}
            onClick={() => onSelect(hashtag.name)}
            className="shrink-0 rounded-xl border border-white/10 bg-white/3 px-3.5 py-2.5 text-left transition hover:border-white/20 hover:bg-white/6"
          >
            <p className="text-sm font-medium text-white">
              #{hashtag.name.replace(/^#/, "")}
            </p>
            <p className="mt-1 text-xs text-white/40">
              {hashtag.postCount} posts
            </p>
          </button>
        ))}
      </div>
    </section>
  );
};

export default TrendingHashtags;
