"use client";

import { useState } from "react";
import { BadgeCheck, MessageCircle, MoreHorizontal } from "lucide-react";
import CommentInput from "./CommentInput";
import { PostComment } from "@/features/post-comment/post-comment.interface";

interface Props {
  comment: PostComment;
  currentUser?: {
    id: string;
    name: string;
    username: string;
    isVerified: boolean;
    avatar: string | null;
  };
  onReply: (content: string, parentId: string) => Promise<void> | void;
  onEdit?: (comment: PostComment) => void;
  onDelete?: (comment: PostComment) => void;
  isReplyLoading?: boolean;
  depth?: number;
}

export default function CommentItem({
  comment,
  currentUser,
  onReply,
  onEdit,
  onDelete,
  isReplyLoading = false,
  depth = 0,
}: Props) {
  const [showReply, setShowReply] = useState(false);
  const [showReplies, setShowReplies] = useState(true);
  const [showActions, setShowActions] = useState(false);

  const isOwner = currentUser?.id === comment.author.id;
  const hasReplies = comment.replies?.length > 0;

  const date = new Date(comment.createdAt);

  return (
    <div className="relative">
      <div className="flex gap-3">
        {/* Avatar */}
        <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white/10">
          {comment.author.avatar ? (
            <img
              src={comment.author.avatar}
              alt={comment.author.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm font-semibold">
              {comment.author.name?.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        {/* Comment content */}
        <div className="min-w-0 flex-1">
          <div className="rounded-xl bg-white/4 p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-1.5">
                <span className="truncate text-sm font-semibold text-white">
                  {comment.author.name}
                </span>

                {comment.author.isVerified && (
                  <BadgeCheck size={14} className="shrink-0 text-blue-400" />
                )}

                <span className="truncate text-xs text-white/40">
                  @{comment.author.username}
                </span>
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowActions(!showActions)}
                  className="rounded-md p-1 text-white/40 hover:bg-white/10 hover:text-white"
                >
                  <MoreHorizontal size={17} />
                </button>

                {showActions && (
                  <div className="absolute right-0 top-8 z-20 min-w-32 rounded-lg border border-credora-border bg-[#171717] p-1 shadow-xl">
                    {isOwner && onEdit && (
                      <button
                        onClick={() => {
                          onEdit(comment);
                          setShowActions(false);
                        }}
                        className="w-full rounded-md px-3 py-2 text-left text-xs text-white hover:bg-white/10"
                      >
                        Edit
                      </button>
                    )}

                    {isOwner && onDelete && (
                      <button
                        onClick={() => {
                          onDelete(comment);
                          setShowActions(false);
                        }}
                        className="w-full rounded-md px-3 py-2 text-left text-xs text-red-400 hover:bg-white/10"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            <p className="mt-2 whitespace-pre-wrap wrap-break-word text-sm leading-relaxed text-white/80">
              {comment.content}
            </p>
          </div>

          {/* Actions */}
          <div className="mt-2 flex items-center gap-4 px-1">
            <span className="text-[11px] text-white/35">
              {date.toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
              })}
            </span>

            {!comment.parentId ? (
              <button
                type="button"
                onClick={() => setShowReply(!showReply)}
                className="flex items-center cursor-pointer gap-1 text-xs font-medium text-white/50 hover:text-white"
              >
                <MessageCircle size={13} />
                Reply
              </button>
            ) : null}

            {hasReplies && (
              <button
                type="button"
                onClick={() => setShowReplies(!showReplies)}
                className="text-xs font-medium text-blue-400 hover:text-blue-300"
              >
                {showReplies ? "Hide" : "View"} {comment.replies.length}{" "}
                {comment.replies.length === 1 ? "reply" : "replies"}
              </button>
            )}
          </div>

          {/* Reply input */}
          {showReply && (
            <div className="mt-3">
              <CommentInput
                placeholder={`Reply to @${comment.author.username}...`}
                buttonLabel="Reply"
                isLoading={isReplyLoading}
                onCancel={() => setShowReply(false)}
                onSubmit={async (content) => {
                  await onReply(content, comment.id);
                  setShowReply(false);
                }}
              />
            </div>
          )}

          {/* Replies */}
          {hasReplies && showReplies && (
            <div className="relative ml-1 mt-4 space-y-4 border-l-2 border-white/10 pl-4">
              {comment.replies.map((reply) => (
                <CommentItem
                  key={reply.id}
                  comment={reply}
                  currentUser={currentUser}
                  onReply={onReply}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  isReplyLoading={isReplyLoading}
                  depth={depth + 1}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
