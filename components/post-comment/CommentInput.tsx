"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { CommentAuthor } from "@/features/post-comment/post-comment.interface";

interface Props {
  author?: CommentAuthor;
  placeholder?: string;
  buttonLabel?: string;
  isLoading?: boolean;
  onSubmit: (content: string) => Promise<void> | void;
  onCancel?: () => void;
}

export default function CommentInput({
  author,
  placeholder = "Write a comment...",
  buttonLabel = "Comment",
  isLoading = false,
  onSubmit,
  onCancel,
}: Props) {
  const [content, setContent] = useState<string>("");

  const handleSubmit = async () => {
    const value = content.trim();

    if (!value || isLoading) return;

    await onSubmit(value);
    setContent("");
  };

  return (
    <div className="flex gap-3">
      {author && (
        <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white/10">
          {author.avatar ? (
            <img
              src={author.avatar}
              alt={author.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm font-semibold">
              {author.name?.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="rounded-xl border border-credora-border bg-black/20 p-3 focus-within:border-white/30">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={placeholder}
            rows={2}
            maxLength={10000}
            className="w-full resize-none bg-transparent text-sm text-white outline-none placeholder:text-white/40"
          />

          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-white/40">
              {content.length}/10000
            </span>

            <div className="flex items-center gap-2">
              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="rounded-lg px-3 py-2 text-xs text-white/50 hover:bg-white/5"
                >
                  Cancel
                </button>
              )}

              <button
                type="button"
                onClick={handleSubmit}
                disabled={!content.trim() || isLoading}
                className="flex items-center cursor-pointer gap-2 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={13} />
                {isLoading ? "Sending..." : buttonLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
