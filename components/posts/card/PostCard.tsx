"use client";

import {
  BadgeCheck,
  Bookmark,
  MessageCircle,
  MoreHorizontal,
  Share2,
  ThumbsUp,
  Globe2,
  Users,
  Lock,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";

import type { Post } from "@/features/post/post.interface";
import {
  PostType,
  PostVisibility,
  PostCommentPermission,
  PostReactionType,
} from "@/features/post/post.interface";

import { getInitials } from "@/lib/string.utils";

import ProjectPostContent from "./ProjectPostContent";
import AchievementPostContent from "./AchievementPostContent";
import PostMediaGallery from "./PostMediaGallery";

interface Props {
  post: Post;
}

const visibilityConfig = {
  [PostVisibility.PUBLIC]: {
    label: "Public",
    Icon: Globe2,
  },
  [PostVisibility.CONNECTIONS]: {
    label: "Connections",
    Icon: Users,
  },
  [PostVisibility.PRIVATE]: {
    label: "Only me",
    Icon: Lock,
  },
};

const commentPermissionLabels = {
  [PostCommentPermission.EVERYONE]: "Everyone can comment",
  [PostCommentPermission.CONNECTIONS]: "Connections can comment",
  [PostCommentPermission.NO_ONE]: "Comments disabled",
};

const reactionLabels: Record<PostReactionType, string> = {
  [PostReactionType.LIKE]: "Like",
  [PostReactionType.INSIGHTFUL]: "Insightful",
  [PostReactionType.CELEBRATE]: "Celebrate",
  [PostReactionType.SUPPORT]: "Support",
};

const PostCard = ({ post }: Props) => {
  const author = post.author;
  const visibility = visibilityConfig[post.visibility];
  const VisibilityIcon = visibility.Icon;

  const reactionCount = post.reactions?.length ?? 0;
  const commentCount = post.comments?.length ?? 0;

  const reactionBreakdown = Object.values(PostReactionType)
    .map((type) => ({
      type,
      count: post.reactions.filter((reaction) => reaction.type === type).length,
    }))
    .filter((item) => item.count > 0);

  const comments = (post.comments ?? [])
    .filter((comment) => !comment.parentId)
    .slice(0, 2);

  const formattedDate = new Date(post.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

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

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="text-sm font-semibold capitalize text-credora-text">
                  {author.name}
                </h3>

                <BadgeCheck
                  size={15}
                  className="fill-credora-primary text-credora-primary"
                />
              </div>

              <p className="truncate text-xs text-credora-text-muted">
                @{author.username}
              </p>

              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-credora-text-muted">
                <span>{formattedDate}</span>
                <span>·</span>
                <VisibilityIcon size={12} />
                <span>{visibility.label}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="More post options"
            className="rounded-lg p-2 text-credora-text-muted transition hover:bg-white/5 hover:text-credora-text"
          >
            <MoreHorizontal size={19} />
          </button>
        </div>

        {/* Post type and status */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-credora-border bg-credora-surface-elevated px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-credora-text-secondary">
            {post.type.toLowerCase()}
          </span>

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
            {post.hashtags.map(({ hashtag }) => (
              <span
                key={hashtag.id}
                className="text-xs font-medium text-credora-primary-hover"
              >
                #{hashtag.name}
              </span>
            ))}
          </div>
        )}

        {/* Engagement summary */}
        <div className="mt-4 flex items-center justify-between gap-3 border-b border-credora-border pb-4">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {reactionBreakdown.length > 0 ? (
              reactionBreakdown.map(({ type, count }) => (
                <span
                  key={type}
                  title={reactionLabels[type]}
                  className="rounded-md bg-credora-surface-elevated px-2 py-1 text-[11px] text-credora-text-secondary"
                >
                  {reactionLabels[type]} {count}
                </span>
              ))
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

        {/* Comments preview */}
        {comments.length > 0 && (
          <div className="space-y-3 border-b border-credora-border py-4">
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-credora-primary-soft text-[10px] font-semibold text-credora-primary">
                  {getInitials(comment.author.name)}
                </div>

                <div className="min-w-0 flex-1 rounded-xl bg-credora-surface-elevated px-3 py-2.5">
                  <p className="text-xs font-semibold text-credora-text">
                    {comment.author.name}
                  </p>
                  <p className="mt-1 whitespace-pre-line text-xs leading-5 text-credora-text-secondary">
                    {comment.content}
                  </p>
                </div>
              </div>
            ))}

            {commentCount > comments.length && (
              <button
                type="button"
                className="text-xs font-medium text-credora-primary-hover hover:text-credora-primary"
              >
                View all {commentCount} comments
              </button>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center pt-2">
          <button
            type="button"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-medium text-credora-text-muted transition hover:bg-white/5 hover:text-credora-primary-hover"
          >
            <ThumbsUp size={16} />
            React
          </button>

          <button
            type="button"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-medium text-credora-text-muted transition hover:bg-white/5 hover:text-credora-text"
          >
            <MessageCircle size={16} />
            Comment
          </button>

          <button
            type="button"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-medium text-credora-text-muted transition hover:bg-white/5 hover:text-credora-text"
          >
            <Share2 size={16} />
            Share
          </button>

          <button
            type="button"
            aria-label="Bookmark post"
            className="rounded-lg p-2.5 text-credora-text-muted transition hover:bg-white/5 hover:text-credora-text"
          >
            <Bookmark size={16} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
