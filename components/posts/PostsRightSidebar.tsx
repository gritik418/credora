"use client";

import TrendingHashtags from "./TrendingHashtags";

const PostsRightSidebar = () => {
  return (
    <aside className="hidden w-72.5 shrink-0 border-l border-post-border px-5 py-8 xl:block">
      <div className="sticky top-23 space-y-4">
        <TrendingHashtags />
      </div>
    </aside>
  );
};

export default PostsRightSidebar;
