"use client";

import DiscoverMain from "@/components/posts/discover/DiscoverMain";
import PostsMain from "@/components/posts/feed/PostsMain";
import PostsRightSidebar from "@/components/posts/PostsRightSidebar";
import PostsSidebar from "@/components/posts/PostsSidebar";

const PostsDiscoverPage = () => {
  return (
    <div className="h-screen pt-18 bg-post-bg text-post-text">
      <div className="mx-auto h-[calc(100vh-72px)] flex max-w-375">
        <PostsSidebar />

        <main className="min-w-0 flex-1 overflow-y-scroll">
          <DiscoverMain />
        </main>

        <PostsRightSidebar />
      </div>
    </div>
  );
};

export default PostsDiscoverPage;
