"use client";

import NetworkPosts from "./NetworkPosts";

const NetworkMain = () => {
  return (
    <main className="mx-auto w-full max-w-220 px-5 py-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Your Network
        </h1>

        <p className="text-sm text-white/45">
          Stay updated with projects, achievements, and conversations from your
          connections.
        </p>
      </div>

      <div className="mt-7 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">
            From your connections
          </h2>

          <span className="text-xs text-white/35">Latest</span>
        </div>

        <NetworkPosts />
      </div>
    </main>
  );
};

export default NetworkMain;
