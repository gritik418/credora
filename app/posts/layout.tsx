import PostsProvider from "@/components/posts/PostsProvider";
import PostsRightSidebar from "@/components/posts/PostsRightSidebar";
import PostsSidebar from "@/components/posts/PostsSidebar";
import React from "react";

export default function PostsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <PostsProvider>
      <div className="h-screen pt-18 bg-post-bg text-post-text">
        <div className="mx-auto h-[calc(100vh-72px)] flex max-w-375">
          <PostsSidebar />

          <main className="min-w-0 flex-1 overflow-y-scroll">{children}</main>

          <PostsRightSidebar />
        </div>
      </div>
    </PostsProvider>
  );
}
