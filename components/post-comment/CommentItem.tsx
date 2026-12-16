"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  BadgeCheck,
  Loader2,
  MessageCircle,
  MoreHorizontal,
} from "lucide-react";
import CommentInput from "./CommentInput";
import { PostComment } from "@/features/post-comment/post-comment.interface";
import { useDeleteCommentMutation } from "@/features/post-comment/post-comment.api";
import { toast } from "react-toastify";

interface Props {
  postId: string;
  comment: PostComment;
  currentUser?: {
    id: string;
    name: string;
    username: string;
    isVerified: boolean;
    avatar: string | null;
  };
  onReply: (content: string, parentId: string) => Promise<void> | void;
  isReplyLoading?: boolean;
  depth?: number;
}

const MENU_WIDTH = 144;
const MENU_HEIGHT = 88;
const MENU_GAP = 6;
const VIEWPORT_PADDING = 8;

export default function CommentItem({
  postId,
  comment,
  currentUser,
  onReply,
  isReplyLoading = false,
  depth = 0,
}: Props) {
  const [showReply, setShowReply] = useState(false);
  const [showReplies, setShowReplies] = useState(true);
  const [showActions, setShowActions] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [deleteComment, { isLoading: isDeleteLoading }] =
    useDeleteCommentMutation();

  const [menuPosition, setMenuPosition] = useState({
    top: 0,
    left: 0,
  });

  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const isOwner = currentUser?.id === comment.author.id;
  const hasReplies = comment.replies?.length > 0;

  const date = new Date(comment.createdAt);

  useEffect(() => {
    setMounted(true);
  }, []);

  const closeMenu = useCallback(() => {
    setShowActions(false);
  }, []);

  const updateMenuPosition = useCallback(() => {
    const button = buttonRef.current;

    if (!button) return;

    const rect = button.getBoundingClientRect();

    const menuHeight = isOwner ? MENU_HEIGHT : 48;

    const left = Math.max(
      VIEWPORT_PADDING,
      Math.min(
        rect.right - MENU_WIDTH,
        window.innerWidth - MENU_WIDTH - VIEWPORT_PADDING,
      ),
    );

    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    const top =
      spaceBelow >= menuHeight + MENU_GAP || spaceBelow >= spaceAbove
        ? Math.min(
            rect.bottom + MENU_GAP,
            window.innerHeight - menuHeight - VIEWPORT_PADDING,
          )
        : Math.max(VIEWPORT_PADDING, rect.top - menuHeight - MENU_GAP);

    setMenuPosition({ top, left });
  }, []);

  const toggleActions = () => {
    if (showActions) {
      closeMenu();
      return;
    }

    updateMenuPosition();
    setShowActions(true);
  };

  const handleDeleteComment = async (commentId: string) => {
    try {
      const result = await deleteComment({
        postId,
        commentId,
      }).unwrap();

      if (result.success) {
        toast.success("Comment deleted successfully.");
      } else {
        toast.error(result.message || "Failed to delete comment.");
      }
    } catch (error: any) {
      if (error.status === "FETCH_ERROR") {
        toast.error("Network Error. Please check your connection.");
        return;
      }

      toast.error(error?.data?.message || "Something went wrong.");
    }
  };

  useEffect(() => {
    if (!showActions) return;

    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target as Node;

      if (
        buttonRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }

      closeMenu();
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    const handleScroll = () => {
      closeMenu();
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleScroll);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleScroll);
    };
  }, [showActions, closeMenu]);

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

              {/* More actions */}
              {isOwner && (
                <button
                  ref={buttonRef}
                  type="button"
                  onClick={toggleActions}
                  aria-label="Comment options"
                  aria-expanded={showActions}
                  className="shrink-0 cursor-pointer rounded-md p-1 text-white/40 transition hover:bg-white/10 hover:text-white"
                >
                  <MoreHorizontal size={17} />
                </button>
              )}
            </div>

            <p className="mt-2 whitespace-pre-wrap wrap-break-word text-sm leading-relaxed text-white/80">
              {comment.content}
            </p>
          </div>

          {/* Comment actions */}
          <div className="mt-2 flex items-center gap-4 px-1">
            <span className="text-[11px] text-white/35">
              {date.toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
              })}
            </span>

            {!comment.parentId && (
              <button
                type="button"
                onClick={() => setShowReply((prev) => !prev)}
                className="flex cursor-pointer items-center gap-1 text-xs font-medium text-white/50 hover:text-white"
              >
                <MessageCircle size={13} />
                Reply
              </button>
            )}

            {hasReplies && (
              <button
                type="button"
                onClick={() => setShowReplies((prev) => !prev)}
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

          {/* Nested replies */}
          {hasReplies && showReplies && (
            <div className="relative ml-1 mt-4 space-y-4 border-l-2 border-white/10 pl-4">
              {comment.replies.map((reply) => (
                <CommentItem
                  key={reply.id}
                  comment={reply}
                  currentUser={currentUser}
                  onReply={onReply}
                  isReplyLoading={isReplyLoading}
                  depth={depth + 1}
                  postId={postId}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Portal dropdown */}
      {mounted &&
        showActions &&
        isOwner &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              position: "fixed",
              top: menuPosition.top,
              left: menuPosition.left,
              width: MENU_WIDTH,
              zIndex: 2147483647,
              pointerEvents: "auto",
            }}
            className="rounded-lg border border-white/10 bg-[#171717] p-1 shadow-2xl"
          >
            {isOwner && (
              <button
                type="button"
                onClick={() => {
                  handleDeleteComment(comment.id);
                  closeMenu();
                }}
                disabled={isDeleteLoading}
                className="flex w-full cursor-pointer items-center rounded-md px-3 py-2 text-left text-xs text-red-400 transition hover:bg-white/10"
              >
                {isDeleteLoading ? (
                  <Loader2 className="animate-spin mx-auto" size={16} />
                ) : (
                  "Delete"
                )}
              </button>
            )}
          </div>,
          document.body,
        )}
    </div>
  );
}
