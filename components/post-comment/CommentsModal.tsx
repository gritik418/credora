"use client";

import { useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import CommentInput from "./CommentInput";
import CommentItem from "./CommentItem";
import { PostComment } from "@/features/post/post.interface";
import { CommentAuthor } from "@/features/post-comment/post-comment.interface";

interface Props {
  isOpen: boolean;
  onClose: () => void;

  comments: PostComment[];
  currentUser: CommentAuthor;

  onCreateComment: (content: string) => Promise<void> | void;
  onReply: (content: string, parentId: string) => Promise<void> | void;

  onEdit?: (comment: PostComment) => void;
  onDelete?: (comment: PostComment) => void;

  isLoading?: boolean;
  isReplyLoading?: boolean;
  isSubmitting?: boolean;
}

export default function CommentsModal({
  isOpen,
  onClose,
  comments,
  currentUser,
  onCreateComment,
  onReply,
  onEdit,
  onDelete,
  isLoading = false,
  isReplyLoading = false,
  isSubmitting = false,
}: Props) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-credora-border bg-[#111111] shadow-2xl sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-credora-border px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-white">Comments</h2>

            <p className="mt-0.5 text-xs text-white/40">
              {comments.length} conversations
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
          >
            <X size={19} />
          </button>
        </div>

        {/* Comments */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-white/20 border-t-white" />
              <p className="mt-3 text-sm text-white/40">Loading comments...</p>
            </div>
          ) : comments.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/5">
                <MessageCircle size={25} className="text-white/40" />
              </div>

              <h3 className="text-base font-semibold text-white">
                No comments yet
              </h3>

              <p className="mt-1 text-sm text-white/40">
                Start the conversation. Share your thoughts!
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {comments.map((comment) => (
                <CommentItem
                  key={comment.id}
                  comment={comment}
                  currentUser={currentUser}
                  onReply={onReply}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  isReplyLoading={isReplyLoading}
                />
              ))}
            </div>
          )}
        </div>

        {/* Create comment */}
        <div className="border-t border-credora-border bg-[#111111] p-4 sm:p-5">
          <CommentInput
            author={currentUser}
            placeholder="Share your thoughts..."
            buttonLabel="Comment"
            isLoading={isSubmitting}
            onSubmit={onCreateComment}
          />
        </div>
      </div>
    </div>
  );
}
