"use client";

import { useEffect, useState } from "react";
import { MessageCircle, MessageCircleOff, Users, X } from "lucide-react";
import CommentInput from "./CommentInput";
import CommentItem from "./CommentItem";
import {
  CommentAuthor,
  PostComment,
} from "@/features/post-comment/post-comment.interface";
import { useGetCommentsForPostQuery } from "@/features/post-comment/post-comment.api";
import { PostCommentPermission } from "@/features/post/post.interface";
import { useAppSelector } from "@/store/hooks";
import { selectConnectedUserIds } from "@/features/connection/connection.selectors";

interface Props {
  authorId: string;
  commentPermission: PostCommentPermission;
  postId: string;
  isOpen: boolean;
  onClose: () => void;

  currentUser: CommentAuthor;

  onCreateComment: (content: string) => Promise<void> | void;
  onReply: (content: string, parentId: string) => Promise<void> | void;

  isReplyLoading?: boolean;
  isSubmitting?: boolean;
}

const LIMIT = 3;

export default function CommentsModal({
  authorId,
  commentPermission,
  postId,
  isOpen,
  onClose,
  currentUser,
  onCreateComment,
  onReply,
  isReplyLoading = false,
  isSubmitting = false,
}: Props) {
  const [comments, setComments] = useState<PostComment[]>([]);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [page, setPage] = useState<number>(1);

  const connections = useAppSelector(selectConnectedUserIds);

  const { data, isLoading } = useGetCommentsForPostQuery({
    postId: postId,
    pagination: {
      page: page,
      limit: LIMIT,
    },
  });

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

  useEffect(() => {
    if (data?.data?.comments) {
      if (page === 1) {
        setComments(data.data?.comments ?? []);
      } else {
        const uniqueComments = data.data?.comments?.filter(
          (comment) => !comments.some((c) => c.id === comment.id),
        );

        setComments((prevComments) => [...prevComments, ...uniqueComments]);
      }
    }
    if (data?.data?.meta?.totalPages) {
      setTotalPages(data.data.meta.totalPages);
    }
  }, [data]);

  if (!isOpen) return null;

  const isCommentAllowed =
    commentPermission === PostCommentPermission.CONNECTIONS
      ? connections.includes(authorId) || authorId === currentUser.id
      : commentPermission === PostCommentPermission.EVERYONE;

  return (
    <div
      className="fixed inset-0 z-100 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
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
              {comments?.length ?? 0} conversations
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full cursor-pointer p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
          >
            <X size={19} />
          </button>
        </div>

        {/* Comments */}
        {commentPermission !== PostCommentPermission.NO_ONE ? (
          isCommentAllowed ? (
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="h-7 w-7 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                  <p className="mt-3 text-sm text-white/40">
                    Loading comments...
                  </p>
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
                <div className="space-y-6 flex flex-col">
                  {comments.map((comment) => (
                    <CommentItem
                      postId={postId}
                      key={comment.id}
                      comment={comment}
                      currentUser={currentUser}
                      onReply={onReply}
                      isReplyLoading={isReplyLoading}
                    />
                  ))}

                  {totalPages > page && (
                    <button
                      onClick={() => setPage(page + 1)}
                      disabled={isLoading}
                      className="rounded-lg text-sm p-1 cursor-pointer items-center justify-center w-max mx-auto justify-self-center text-white/50 transition hover:bg-white/10 hover:text-white"
                    >
                      Load more
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="min-h-0 flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <Users size={28} className="text-white/40" />
              </div>

              <h3 className="text-base font-semibold text-white">
                Connections only
              </h3>

              <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/40">
                Only connections of the author can participate in this
                conversation. Connect with the author to share your thoughts.
              </p>
            </div>
          )
        ) : (
          <div className="min-h-0 flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
              <MessageCircleOff size={28} className="text-white/40" />
            </div>

            <h3 className="text-base font-semibold text-white">
              Comments are turned off
            </h3>

            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/40">
              The author has disabled comments on this post. You can still view
              the post and its existing content.
            </p>
          </div>
        )}

        {/* Create comment */}
        {commentPermission !== PostCommentPermission.NO_ONE &&
        isCommentAllowed ? (
          <div className="border-t border-credora-border bg-[#111111] p-4 sm:p-5">
            <CommentInput
              author={currentUser}
              placeholder="Share your thoughts..."
              buttonLabel="Comment"
              isLoading={isSubmitting}
              onSubmit={onCreateComment}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
