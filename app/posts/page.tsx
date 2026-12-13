"use client";

import PostsMain from "@/components/posts/feed/PostsMain";
import PostsRightSidebar from "@/components/posts/feed/PostsRightSidebar";
import PostsSidebar from "@/components/posts/feed/PostsSidebar";

const PostsPage = () => {
  return (
    <div className="h-screen pt-18 bg-post-bg text-post-text">
      <div className="mx-auto h-[calc(100vh-72px)] flex max-w-375">
        <PostsSidebar />

        <main className="min-w-0 flex-1 overflow-y-scroll">
          <PostsMain />
        </main>

        <PostsRightSidebar />
      </div>
    </div>
  );
};

export default PostsPage;
