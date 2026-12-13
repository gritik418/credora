"use client";

const PostSkeleton = () => {
  return (
    <article className="animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-5">
      {/* Author header */}
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 shrink-0 rounded-full bg-white/10" />

        <div className="flex-1 space-y-2">
          <div className="h-3.5 w-32 rounded-md bg-white/10" />
          <div className="h-3 w-24 rounded-md bg-white/6" />
        </div>

        <div className="h-7 w-7 rounded-lg bg-white/6" />
      </div>

      {/* Post content */}
      <div className="mt-5 space-y-2.5">
        <div className="h-3 w-full rounded-md bg-white/8" />
        <div className="h-3 w-[90%] rounded-md bg-white/8" />
        <div className="h-3 w-[65%] rounded-md bg-white/8" />
      </div>

      {/* Project / achievement details */}
      <div className="mt-5 rounded-xl border border-white/6 bg-white/2 p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-white/10" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-36 rounded-md bg-white/10" />
            <div className="h-3 w-24 rounded-md bg-white/6" />
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <div className="h-3 w-full rounded-md bg-white/6" />
          <div className="h-3 w-[80%] rounded-md bg-white/6" />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <div className="h-6 w-16 rounded-full bg-white/8" />
          <div className="h-6 w-20 rounded-full bg-white/8" />
          <div className="h-6 w-14 rounded-full bg-white/8" />
        </div>
      </div>

      {/* Hashtags */}
      <div className="mt-4 flex gap-2">
        <div className="h-3 w-16 rounded-md bg-white/6" />
        <div className="h-3 w-20 rounded-md bg-white/6" />
      </div>

      {/* Engagement stats */}
      <div className="mt-5 flex items-center justify-between border-t border-white/6 pt-4">
        <div className="h-3 w-24 rounded-md bg-white/8" />
        <div className="h-3 w-20 rounded-md bg-white/8" />
      </div>

      {/* Actions */}
      <div className="mt-4 flex gap-3 border-t border-white/6 pt-4">
        <div className="h-9 flex-1 rounded-lg bg-white/6" />
        <div className="h-9 flex-1 rounded-lg bg-white/6" />
        <div className="h-9 flex-1 rounded-lg bg-white/6" />
      </div>
    </article>
  );
};

export default PostSkeleton;
