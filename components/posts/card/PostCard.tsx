"use client";

import {
  BadgeCheck,
  Handshake,
  Lightbulb,
  MessageCircle,
  MoreHorizontal,
  PartyPopper,
  Share2,
  ThumbsUp,
} from "lucide-react";
import Image from "next/image";

import type {
  Post,
  PostCommentPermission,
  PostVisibility,
} from "@/features/post/post.interface";
import {
  DiscoverPostsType,
  PostReactionType,
  PostType,
} from "@/features/post/post.interface";

import { getInitials } from "@/lib/string.utils";

import CommentsModal from "@/components/post-comment/CommentsModal";
import { selectCurrentUser } from "@/features/auth/auth.selectors";
import { useCreateCommentForPostMutation } from "@/features/post-comment/post-comment.api";
import { CreatePostCommentResponseDto } from "@/features/post-comment/post-comment.interface";
import { useAppSelector } from "@/store/hooks";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import Link from "next/link";
import { useState } from "react";
import { FcLike } from "react-icons/fc";
import { toast } from "react-toastify";
import AchievementPostContent from "./AchievementPostContent";
import PostMediaGallery from "./PostMediaGallery";
import ProjectPostContent from "./ProjectPostContent";
import {
  useAddPostReactionMutation,
  useRemovePostReactionMutation,
} from "@/features/post-reaction/post-reaction.api";
import PostOptionsPortal from "./PostOptionsPortal";
import {
  useArchivePostMutation,
  useMovePostToTrashMutation,
  useUpdateCommentPermissionMutation,
  useUpdatePostVisibilityMutation,
} from "@/features/post/post.api";

interface Props {
  post: Post;
}

interface ReactionItem {
  type: PostReactionType;
  icon: React.ReactNode;
  label: string;
}

const reactionLabels: Record<PostReactionType, string> = {
  [PostReactionType.LIKE]: "Like",
  [PostReactionType.INSIGHTFUL]: "Insightful",
  [PostReactionType.CELEBRATE]: "Celebrate",
  [PostReactionType.SUPPORT]: "Support",
};

const reactionIcons: Record<PostReactionType, React.ReactNode> = {
  [PostReactionType.LIKE]: <FcLike size={16} />,
  [PostReactionType.INSIGHTFUL]: <Lightbulb color="#e3e305" size={16} />,
  [PostReactionType.CELEBRATE]: <PartyPopper color="#26c8d4" size={16} />,
  [PostReactionType.SUPPORT]: <Handshake color="#3ca641" size={16} />,
};

const reactionItems: ReactionItem[] = [
  {
    type: PostReactionType.LIKE,
    icon: <FcLike />,
    label: reactionLabels[PostReactionType.LIKE],
  },
  {
    type: PostReactionType.INSIGHTFUL,
    icon: <Lightbulb color="#e3e305" />,
    label: reactionLabels[PostReactionType.INSIGHTFUL],
  },
  {
    type: PostReactionType.CELEBRATE,
    icon: <PartyPopper color="#26c8d4" />,
    label: reactionLabels[PostReactionType.CELEBRATE],
  },
  {
    type: PostReactionType.SUPPORT,
    icon: <Handshake color="#3ca641" />,
    label: reactionLabels[PostReactionType.SUPPORT],
  },
];

const PostCard = ({ post }: Props) => {
  const author = post.author;
  const user = useAppSelector(selectCurrentUser);
  const [createComment, { isLoading: isCommentSubmitting }] =
    useCreateCommentForPostMutation();

  const [addReaction, { isLoading: isReactionSubmitting }] =
    useAddPostReactionMutation();

  const [removeReaction, { isLoading: isRemovingReaction }] =
    useRemovePostReactionMutation();

  const [movePostToTrash] = useMovePostToTrashMutation();
  const [archivePost] = useArchivePostMutation();
  const [updatePostVisibility] = useUpdatePostVisibilityMutation();
  const [updateCommentPermission] = useUpdateCommentPermissionMutation();

  const reactionCount = post._count?.reactions ?? 0;
  const commentCount = post?._count?.comments ?? 0;

  const [addReactionState, setAddReactionState] =
    useState<PostReactionType | null>(null);

  const [isRemovedReaction, setIsRemovedReaction] = useState<boolean>(false);

  const [showComments, setShowComments] = useState<boolean>(false);

  const handleCreateComment = async (content: string) => {
    try {
      const result = await createComment({
        postId: post.id,
        data: {
          content,
          parentId: null,
        },
      }).unwrap();

      if (result.success) {
        toast.success(result.message || "Comment added successfully.");
      } else {
        toast.error(result.message || "Failed to add comment.");
      }
    } catch (error: any) {
      if ("data" in (error as FetchBaseQueryError)) {
        const response = (error as FetchBaseQueryError)
          .data as CreatePostCommentResponseDto;

        if (response.errors) {
          toast.error(Object.values(response.errors)[0]);
        } else {
          toast.error(response.message || "Something went wrong.");
        }
        return;
      }

      if (error.status === "FETCH_ERROR") {
        toast.error("Network Error. Please check your connection.");
        return;
      }

      toast.error(error?.data?.message || "Something went wrong.");
    }
  };

  const handleReply = async (content: string, parentId: string) => {
    try {
      const result = await createComment({
        postId: post.id,
        data: {
          content,
          parentId,
        },
      }).unwrap();

      if (result.success) {
        toast.success(result.message || "Reply added successfully.");
      } else {
        toast.error(result.message || "Failed to add reply.");
      }
    } catch (error: any) {
      if ("data" in (error as FetchBaseQueryError)) {
        const response = (error as FetchBaseQueryError)
          .data as CreatePostCommentResponseDto;

        if (response.errors) {
          toast.error(Object.values(response.errors)[0]);
        } else {
          toast.error(response.message || "Something went wrong.");
        }
        return;
      }

      if (error.status === "FETCH_ERROR") {
        toast.error("Network Error. Please check your connection.");
        return;
      }

      toast.error(error?.data?.message || "Something went wrong.");
    }
  };

  const handleReaction = async (reactionType: PostReactionType) => {
    try {
      if (!reactionType) return;

      const result = await addReaction({
        postId: post.id,
        data: { type: reactionType },
      }).unwrap();

      if (result.success) {
        setAddReactionState(reactionType);
        setIsRemovedReaction(false);
      } else {
        toast.error(result.message || "Failed to add reaction.");
      }
    } catch (error: any) {
      if (error.status === "FETCH_ERROR") {
        toast.error("Network Error. Please check your connection.");
        return;
      }

      toast.error(error?.data?.message || "Something went wrong.");
    }
  };

  const handleRemoveReaction = async () => {
    try {
      setIsRemovedReaction(false);
      if (!addReactionState && !post.userReaction?.type) return;

      const result = await removeReaction({
        postId: post.id,
      }).unwrap();

      if (result.success) {
        setIsRemovedReaction(true);
      } else {
        toast.error(result.message || "Failed to remove reaction.");
      }
    } catch (error: any) {
      if (error.status === "FETCH_ERROR") {
        toast.error("Network Error. Please check your connection.");
        return;
      }

      toast.error(error?.data?.message || "Something went wrong.");
    }
  };

  const handleMoveToTrash = async (postId: string) => {
    try {
      if (!postId) return;

      const result = await movePostToTrash(postId).unwrap();

      if (result.success) {
        toast.success(result.message || "Post moved to trash successfully.");
      } else {
        toast.error(result.message || "Failed to move post to trash.");
      }
    } catch (error: any) {
      if (error.status === "FETCH_ERROR") {
        toast.error("Network Error. Please check your connection.");
        return;
      }

      toast.error(error?.data?.message || "Something went wrong.");
    }
  };

  const handleArchive = async (postId: string) => {
    try {
      if (!postId) return;

      const result = await archivePost(postId).unwrap();

      if (result.success) {
        toast.success(result.message || "Post archived successfully.");
      } else {
        toast.error(result.message || "Failed to archive post.");
      }
    } catch (error: any) {
      if (error.status === "FETCH_ERROR") {
        toast.error("Network Error. Please check your connection.");
        return;
      }

      toast.error(error?.data?.message || "Something went wrong.");
    }
  };

  const handleUpdatePostVisibility = async (
    postId: string,
    visibility: PostVisibility,
  ) => {
    try {
      if (!postId) return;

      const result = await updatePostVisibility({
        postId,
        data: { visibility },
      }).unwrap();

      if (result.success) {
        toast.success(
          result.message || "Post visibility updated successfully.",
        );
      } else {
        toast.error(result.message || "Failed to update post visibility.");
      }
    } catch (error: any) {
      if (error.status === "FETCH_ERROR") {
        toast.error("Network Error. Please check your connection.");
        return;
      }

      toast.error(error?.data?.message || "Something went wrong.");
    }
  };

  const handleUpdateCommentPermission = async (
    postId: string,
    commentPermission: PostCommentPermission,
  ) => {
    try {
      if (!postId) return;

      const result = await updateCommentPermission({
        postId,
        data: { commentPermission },
      }).unwrap();

      if (result.success) {
        toast.success(
          result.message || "Comment permission updated successfully.",
        );
      } else {
        toast.error(result.message || "Failed to update comment permission.");
      }
    } catch (error: any) {
      if (error.status === "FETCH_ERROR") {
        toast.error("Network Error. Please check your connection.");
        return;
      }

      toast.error(error?.data?.message || "Something went wrong.");
    }
  };

  if (!user) return null;

  return (
    <article
      style={{
        background:
          "linear-gradient(135deg, rgba(99,102,241,0.09), rgba(11,11,15,0.95) 45%, rgba(59,130,246,0.06))",
        borderColor: "var(--credora-border)",
      }}
      className="overflow-hidden rounded-2xl border border-credora-border"
    >
      <div className="p-4 sm:p-5">
        {/* Author */}
        <div className="flex items-start justify-between">
          <div className="flex min-w-0 gap-3">
            {author.avatar ? (
              <Image
                src={author.avatar}
                alt={author.name}
                width={46}
                height={46}
                unoptimized
                className="h-11 w-11 shrink-0 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-credora-gradient-primary text-sm font-bold text-white">
                {getInitials(author.name)}
              </div>
            )}

            <div className="min-w-0 flex flex-col items-start justify-center">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="text-sm font-semibold capitalize text-credora-text">
                  {author.name}
                </h3>

                {author.isVerified ? (
                  <BadgeCheck
                    size={15}
                    className="fill-credora-primary text-credora-primary"
                  />
                ) : null}
              </div>

              <p className="truncate text-xs text-credora-text-muted">
                @{author.username}
              </p>
            </div>
          </div>

          {post.authorId === user.id ? (
            <PostOptionsPortal
              visibility={post.visibility}
              commentPermission={post.commentPermission}
              onVisibilityChange={(value) => {
                handleUpdatePostVisibility(post.id, value);
              }}
              onCommentPermissionChange={(value) => {
                handleUpdateCommentPermission(post.id, value);
              }}
              onArchive={() => handleArchive(post.id)}
              onMoveToTrash={() => handleMoveToTrash(post.id)}
            />
          ) : null}
        </div>

        {/* Post type and status */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {post.status !== "PUBLISHED" && (
            <span className="rounded-md bg-amber-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-500">
              {post.status.toLowerCase()}
            </span>
          )}

          {post.publishedAt && (
            <span className="text-[11px] text-credora-text-muted">
              Published{" "}
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          )}
        </div>

        {/* Content */}
        {post.content?.trim() && (
          <div className="mt-4">
            <p className="whitespace-pre-line text-[14px] leading-7 text-credora-text-secondary">
              {post.content}
            </p>
          </div>
        )}

        {/* Project */}
        {post.type === PostType.PROJECT && post.project && (
          <ProjectPostContent project={post.project} media={post.media} />
        )}

        {/* Achievement */}
        {post.type === PostType.ACHIEVEMENT && post.achievement && (
          <AchievementPostContent achievement={post.achievement} />
        )}

        {/* Media */}
        {post.type !== PostType.PROJECT ? (
          <PostMediaGallery media={post.media ?? []} />
        ) : null}

        {/* Hashtags */}
        {post.hashtags?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-x-2 gap-y-1.5">
            {post.hashtags.map(({ hashtag }) => {
              const params = new URLSearchParams();

              params.set("search", hashtag.name);
              params.set("type", DiscoverPostsType.HASHTAGS);

              return (
                <Link
                  href={`/posts/discover?${params.toString()}`}
                  key={hashtag.id}
                  className="text-xs font-medium text-credora-primary-hover"
                >
                  #{hashtag.name}
                </Link>
              );
            })}
          </div>
        )}

        {/* Engagement summary */}
        <div className="mt-8 flex items-center justify-between gap-3 border-b border-credora-border pb-4">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {reactionCount > 0 ? (
              <div className="flex text-xs text-credora-text-muted">
                {Object.entries(post.reactions ?? {})
                  .filter(([_, value]) => value > 0)
                  .map(([key, value]) => (
                    <span
                      key={key}
                      className="mr-2 flex gap-2 rounded-full bg-gray-100/10 px-2 py-1"
                    >
                      {reactionIcons[key as PostReactionType]} {value}
                    </span>
                  ))}
              </div>
            ) : (
              <span className="text-xs text-credora-text-muted">
                Be the first to react
              </span>
            )}
          </div>

          <span className="shrink-0 text-xs text-credora-text-muted">
            {commentCount} {commentCount === 1 ? "comment" : "comments"}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center pt-2">
          {/* Reaction popup */}
          <div className="group/reaction relative flex flex-1 justify-center">
            <button
              type="button"
              disabled={isRemovingReaction || isReactionSubmitting}
              onClick={() => {
                if (
                  (addReactionState !== null ||
                    post.userReaction?.type !== null) &&
                  !isRemovedReaction
                ) {
                  handleRemoveReaction();
                }
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-medium text-credora-text-muted transition hover:bg-white/5 hover:text-credora-primary-hover"
            >
              {isRemovedReaction ? (
                <ThumbsUp size={16} />
              ) : addReactionState ? (
                reactionIcons[addReactionState]
              ) : post.userReaction?.type ? (
                reactionIcons[post.userReaction?.type]
              ) : (
                <ThumbsUp size={16} />
              )}

              {isRemovedReaction
                ? "React"
                : addReactionState
                  ? reactionLabels[addReactionState]
                  : post.userReaction?.type
                    ? reactionLabels[post.userReaction?.type]
                    : "React"}
            </button>

            {/* Reaction popup */}
            <div className="bg-black rounded-full pointer-events-none absolute bottom-full left-1/2 z-50 -translate-x-1/2 opacity-0 transition-all duration-200 group-hover/reaction:visible group-hover/reaction:pointer-events-auto group-hover/reaction:opacity-100">
              {/* Hover bridge */}
              <div className="pt-2">
                <div className="flex items-center gap-1 rounded-full border border-credora-border bg-credora-card p-2 shadow-xl">
                  {reactionItems.map((reaction) => (
                    <button
                      key={reaction.type}
                      type="button"
                      title={reaction.label}
                      onClick={() => handleReaction(reaction.type)}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-xl transition hover:-translate-y-1 hover:scale-125 hover:bg-white/5"
                    >
                      {reaction.icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowComments(true)}
            className="flex flex-1 items-center cursor-pointer justify-center gap-2 rounded-lg py-2.5 text-xs font-medium text-credora-text-muted transition hover:bg-white/5 hover:text-credora-text"
          >
            <MessageCircle size={16} />
            Comment
          </button>

          <button
            type="button"
            onClick={() => {
              const shareLink = `${process.env.NEXT_PUBLIC_HOST_URL}/posts/${post.id}`;
              navigator.clipboard.writeText(shareLink);
              toast.success("Link copied to clipboard.");
            }}
            className="flex flex-1 items-center cursor-pointer justify-center gap-2 rounded-lg py-2.5 text-xs font-medium text-credora-text-muted transition hover:bg-white/5 hover:text-credora-text"
          >
            <Share2 size={16} />
            Share
          </button>
        </div>
      </div>

      <CommentsModal
        authorId={post.authorId}
        commentPermission={post.commentPermission}
        postId={post.id}
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        currentUser={user}
        onCreateComment={handleCreateComment}
        onReply={handleReply}
        isSubmitting={isCommentSubmitting}
      />
    </article>
  );
};

export default PostCard;
