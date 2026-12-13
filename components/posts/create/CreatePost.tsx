"use client";

import { selectCurrentUser } from "@/features/auth/auth.selectors";
import { getInitials } from "@/lib/string.utils";
import { useAppSelector } from "@/store/hooks";
import { useState } from "react";

import { BriefcaseBusiness, Image as ImageIcon, Trophy } from "lucide-react";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { toast } from "react-toastify";

import { useCreatePostMutation } from "@/features/post/post.api";
import {
  CreatePostResponseDto,
  PostStatus,
  PostType,
} from "@/features/post/post.interface";
import CreatePostModal from "./CreatePostModal";

const normalizeServerErrors = (
  errors: unknown,
): Record<string, string> | undefined => {
  if (!errors) return undefined;

  if (Array.isArray(errors)) {
    const mapped: Record<string, string> = {};
    for (const item of errors) {
      if (item && typeof item === "object" && "message" in item) {
        const path = Array.isArray((item as { path?: unknown[] }).path)
          ? (item as { path: (string | number)[] }).path.join(".")
          : typeof (item as { field?: unknown }).field === "string"
            ? (item as { field: string }).field
            : "";
        const message = (item as { message?: unknown }).message;
        if (path && typeof message === "string" && !mapped[path]) {
          mapped[path] = message;
        }
      }
    }
    return Object.keys(mapped).length > 0 ? mapped : undefined;
  }

  if (typeof errors === "object") {
    const mapped: Record<string, string> = {};
    const flatten = (obj: Record<string, unknown>, prefix = "") => {
      for (const [key, val] of Object.entries(obj)) {
        const fullKey = prefix ? `${prefix}.${key}` : key;
        if (typeof val === "string" && val) {
          mapped[fullKey] = val;
        } else if (val && typeof val === "object" && !Array.isArray(val)) {
          flatten(val as Record<string, unknown>, fullKey);
        }
      }
    };
    flatten(errors as Record<string, unknown>);
    return Object.keys(mapped).length > 0 ? mapped : undefined;
  }

  return undefined;
};

const CreatePost = () => {
  const user = useAppSelector(selectCurrentUser);
  const [createPost, { isLoading }] = useCreatePostMutation();

  const [open, setOpen] = useState(false);
  const [initialType, setInitialType] = useState<PostType>(PostType.POST);

  if (!user) return null;

  const openComposer = (type: PostType) => {
    setInitialType(type);
    setOpen(true);
  };

  const handleCreate = async (data: FormData, status: PostStatus) => {
    if (isLoading) return;

    try {
      const result = await createPost(data).unwrap();

      if (result.success) {
        toast.success(
          result.message ||
            (status === PostStatus.DRAFT
              ? "Post saved as draft."
              : "Post created successfully."),
        );
        return;
      }

      const message = result.message || "Failed to create post.";
      toast.error(message);
      throw new Error(message);
    } catch (error: unknown) {
      if (error && typeof error === "object" && "data" in error) {
        const response = (error as FetchBaseQueryError).data as
          | (Omit<CreatePostResponseDto, "message"> & {
              message?: string | string[];
            })
          | string
          | undefined;

        const rawMessage =
          typeof response === "object" && response !== null
            ? response.message
            : response;

        const message = Array.isArray(rawMessage)
          ? rawMessage[0] || "Something went wrong."
          : typeof rawMessage === "string" && rawMessage
            ? rawMessage
            : "Something went wrong.";

        toast.error(message);

        const err = new Error(message) as Error & {
          fieldErrors?: Record<string, string>;
        };
        const fieldErrors =
          typeof response === "object" && response !== null
            ? normalizeServerErrors(response.errors)
            : undefined;
        if (fieldErrors) {
          err.fieldErrors = fieldErrors;
        }
        throw err;
      }

      if (
        error &&
        typeof error === "object" &&
        "status" in error &&
        (error as FetchBaseQueryError).status === "FETCH_ERROR"
      ) {
        const message = "Network Error. Please check your connection.";
        toast.error(message);
        throw new Error(message);
      }

      if (error instanceof Error) {
        throw error;
      }

      const message = "Something went wrong.";
      toast.error(message);
      throw new Error(message);
    }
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
              onClick={() => openComposer(PostType.POST)}
              className="flex min-h-11 flex-1 items-center rounded-xl border border-credora-border bg-black/20 px-4 text-left text-sm text-credora-text-muted transition hover:border-credora-border-hover hover:bg-white/2.5"
            >
              What are you working on?
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-credora-border pt-4">
            <button
              type="button"
              onClick={() => openComposer(PostType.PROJECT)}
              className="flex items-center cursor-pointer gap-2 rounded-lg px-3 py-2 text-xs font-medium text-credora-text-secondary transition hover:bg-white/4 hover:text-credora-text"
            >
              <BriefcaseBusiness size={15} className="text-blue-400" />
              Project
            </button>

            <button
              type="button"
              onClick={() => openComposer(PostType.ACHIEVEMENT)}
              className="flex items-center cursor-pointer gap-2 rounded-lg px-3 py-2 text-xs font-medium text-credora-text-secondary transition hover:bg-white/4 hover:text-credora-text"
            >
              <Trophy size={15} className="text-amber-500" />
              Achievement
            </button>

            <button
              type="button"
              onClick={() => openComposer(PostType.POST)}
              className="flex items-center cursor-pointer gap-2 rounded-lg px-3 py-2 text-xs font-medium text-credora-text-secondary transition hover:bg-white/4 hover:text-credora-text"
            >
              <ImageIcon size={15} className="text-indigo-400" />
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
