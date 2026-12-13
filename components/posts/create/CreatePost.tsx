"use client";

import { useState } from "react";
import { selectCurrentUser } from "@/features/auth/auth.selectors";
import { getInitials } from "@/lib/string.utils";
import { useAppSelector } from "@/store/hooks";

import {
  BriefcaseBusiness,
  Image,
  Lightbulb,
  Plus,
  Trophy,
} from "lucide-react";

import CreatePostModal from "./CreatePostModal";
import { PostType, PostFormData } from "./post.types";

const CreatePost = () => {
  const user = useAppSelector(selectCurrentUser);

  const [open, setOpen] = useState(false);
  const [initialType, setInitialType] = useState<PostType>("POST");

  if (!user) return null;

  const openComposer = (type: PostType) => {
    setInitialType(type);
    setOpen(true);
  };

  const handleCreate = async (
    data: PostFormData,
    status: "PUBLISHED" | "DRAFT",
  ) => {
    // Temporary UI implementation.
    // Connect your create post mutation here later.
    console.log("Post data:", data);
    console.log("Post status:", status);
  };

  return (
    <>
      <div
        className="relative overflow-hidden rounded-2xl border p-5"
        style={{
          background:
            "linear-gradient(135deg, rgba(99,102,241,0.09), rgba(11,11,15,0.95) 45%, rgba(59,130,246,0.06))",
          borderColor: "var(--credora-border)",
        }}
      >
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-credora-violet opacity-8 blur-3xl" />

        <div className="relative">
          <div className="flex gap-3">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="h-10 w-10 shrink-0 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-credora-gradient-primary text-sm font-semibold text-white">
                {getInitials(user.name)}
              </div>
            )}

            <button
              type="button"
              onClick={() => openComposer("POST")}
              className="flex min-h-11 flex-1 items-center rounded-xl border border-credora-border bg-black/20 px-4 text-left text-sm text-credora-text-muted transition hover:border-credora-border-hover hover:bg-white/2.5"
            >
              What are you working on?
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-credora-border pt-4">
            <button
              type="button"
              onClick={() => openComposer("PROJECT")}
              className="flex items-center cursor-pointer gap-2 rounded-lg px-3 py-2 text-xs font-medium text-credora-text-secondary transition hover:bg-white/4 hover:text-credora-text"
            >
              <BriefcaseBusiness size={15} className="text-blue-400" />
              Project
            </button>

            <button
              type="button"
              onClick={() => openComposer("ACHIEVEMENT")}
              className="flex items-center cursor-pointer gap-2 rounded-lg px-3 py-2 text-xs font-medium text-credora-text-secondary transition hover:bg-white/4 hover:text-credora-text"
            >
              <Trophy size={15} className="text-amber-500" />
              Achievement
            </button>

            <button
              type="button"
              onClick={() => openComposer("POST")}
              className="flex items-center cursor-pointer gap-2 rounded-lg px-3 py-2 text-xs font-medium text-credora-text-secondary transition hover:bg-white/4 hover:text-credora-text"
            >
              <Image size={15} className="text-indigo-400" />
              Media
            </button>
          </div>
        </div>
      </div>

      <CreatePostModal
        open={open}
        onClose={() => setOpen(false)}
        initialType={initialType}
        onCreate={handleCreate}
      />
    </>
  );
};

export default CreatePost;
