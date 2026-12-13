"use client";

import {
  Globe2,
  Hash,
  ImagePlus,
  Lock,
  MessageCircle,
  Users,
} from "lucide-react";

import AchievementFields from "./AchievementFields";
import MediaUploader from "./MediaUploader";
import PostTypeSelector from "./PostTypeSelector";
import ProjectFields from "./ProjectFields";

import {
  CreatePostFormData,
  PostCommentPermission,
  PostType,
  PostVisibility,
} from "@/features/post/post.interface";

interface Props {
  data: CreatePostFormData;
  onChange: (data: CreatePostFormData) => void;
  errors?: Record<string, string>;
}

const inputClass =
  "w-full rounded-xl border border-credora-border bg-black/20 px-3 py-2.5 text-sm text-credora-text outline-none transition placeholder:text-credora-text-muted focus:border-credora-primary";

const inputErrorClass = "border-red-500/60 focus:border-red-400";

const visibilityOptions = [
  { value: PostVisibility.PUBLIC, label: "Anyone", icon: Globe2 },
  { value: PostVisibility.CONNECTIONS, label: "Connections", icon: Users },
  { value: PostVisibility.PRIVATE, label: "Only me", icon: Lock },
] as const;

const PostForm = ({ data, onChange, errors = {} }: Props) => {
  const update = <K extends keyof CreatePostFormData>(
    key: K,
    value: CreatePostFormData[K],
  ) => {
    onChange({ ...data, [key]: value });
  };

  const changeType = (type: PostType) => {
    onChange({ ...data, type });
  };

  const getError = (path: string) =>
    errors[path] ??
    Object.entries(errors).find(([key]) => key.startsWith(`${path}.`))?.[1];

  const renderError = (path: string) => {
    const error = getError(path);

    return error ? (
      <p className="mt-1.5 text-xs text-red-400">{error}</p>
    ) : null;
  };

  const contentError = getError("content");
  const hashtagsError = getError("hashtags");
  const commentPermissionError = getError("commentPermission");

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-credora-text">
            What would you like to share?
          </h3>
          <p className="mt-1 text-xs text-zinc-400/80">
            Choose the type of content you want to publish.
          </p>
        </div>

        <PostTypeSelector value={data.type} onChange={changeType} />
        {renderError("type")}
      </section>

      {data.type === PostType.POST && (
        <section className="space-y-2">
          <label className="text-sm font-semibold text-credora-text">
            Your thoughts
          </label>

          <textarea
            rows={6}
            autoFocus
            maxLength={5000}
            value={data.content}
            onChange={(e) => update("content", e.target.value)}
            placeholder="What are you working on? Share an idea, insight, experience, or update..."
            aria-invalid={Boolean(contentError)}
            className={`${inputClass} resize-none p-4 leading-6 ${contentError ? inputErrorClass : ""}`}
          />

          {renderError("content")}

          <div className="flex items-center justify-between text-[11px] text-zinc-400/80">
            <span>Write something or attach at least one file to publish.</span>
            <span>{data.content.length}/5000</span>
          </div>
        </section>
      )}

      {data.type === PostType.PROJECT && (
        <section className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-credora-text">
              Showcase your project
            </h3>
            <p className="mt-1 text-xs text-zinc-400/80">
              Add details about your work, responsibilities, and outcomes.
            </p>
          </div>

          <ProjectFields
            value={data.project}
            onChange={(project) => update("project", project)}
            errors={errors}
          />
          {errors.project && (
            <p className="mt-1.5 text-xs text-red-400">{errors.project}</p>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-credora-text-secondary">
              Additional message
            </label>

            <textarea
              rows={3}
              maxLength={5000}
              value={data.content}
              onChange={(e) => update("content", e.target.value)}
              placeholder="Share something about this project..."
              aria-invalid={Boolean(contentError)}
              className={`${inputClass} resize-none ${contentError ? inputErrorClass : ""}`}
            />

            {renderError("content")}

            <div className="mt-1.5 flex items-center justify-between text-[11px] text-zinc-400/80">
              <span>Optional commentary shown with your project.</span>
              <span>{data.content.length}/5000</span>
            </div>
          </div>
        </section>
      )}

      {data.type === PostType.ACHIEVEMENT && (
        <section className="space-y-4">
          <AchievementFields
            value={data.achievement}
            onChange={(achievement) =>
              update(
                "achievement",
                achievement as CreatePostFormData["achievement"],
              )
            }
            errors={errors}
          />
          {errors.achievement && (
            <p className="mt-1.5 text-xs text-red-400">{errors.achievement}</p>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-credora-text-secondary">
              Additional message
            </label>

            <textarea
              rows={3}
              maxLength={5000}
              value={data.content}
              onChange={(e) => update("content", e.target.value)}
              placeholder="Share your experience or thank someone..."
              aria-invalid={Boolean(contentError)}
              className={`${inputClass} resize-none ${contentError ? inputErrorClass : ""}`}
            />

            {renderError("content")}

            <div className="mt-1.5 flex items-center justify-between text-[11px] text-zinc-400/80">
              <span>Optional commentary shown with your achievement.</span>
              <span>{data.content.length}/5000</span>
            </div>
          </div>
        </section>
      )}

      <section className="space-y-3 border-t border-credora-border pt-5">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold text-credora-text">
            <Hash size={16} className="text-credora-primary" />
            Hashtags
          </h3>
          <p className="mt-1 text-xs text-zinc-400/80">
            Separate multiple hashtags with commas (up to 30 hashtags, max 50
            characters each).
          </p>
        </div>

        <input
          type="text"
          value={data.hashtags}
          onChange={(e) => update("hashtags", e.target.value)}
          placeholder="e.g. React, WebDevelopment, Credora"
          aria-invalid={Boolean(hashtagsError)}
          className={`${inputClass} ${hashtagsError ? inputErrorClass : ""}`}
        />

        {renderError("hashtags")}
      </section>

      <section className="space-y-3 border-t border-credora-border pt-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-credora-text">
              <ImagePlus size={17} className="text-credora-primary" />
              Attachments
            </h3>
            <p className="mt-1 text-xs text-zinc-400/80">
              Add up to 10 images, videos, or documents (PDF/Word, max 25 MB each).
            </p>
          </div>

          <span className="text-xs text-zinc-400/80">
            {data.media.length}/10
          </span>
        </div>

        <MediaUploader
          files={data.media}
          onChange={(media) => update("media", media)}
        />

        {renderError("media")}
      </section>

      <section className="space-y-3 border-t border-credora-border pt-5">
        <div>
          <h3 className="text-sm font-semibold text-credora-text">
            Audience and permissions
          </h3>
          <p className="mt-1 text-xs text-zinc-400/80">
            Control who can see and interact with your content.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-credora-text-secondary">
            Who can see this?
          </label>

          <div className="grid grid-cols-3 gap-2">
            {visibilityOptions.map((option) => {
              const Icon = option.icon;
              const selected = data.visibility === option.value;

              return (
                <button
                  type="button"
                  key={option.value}
                  onClick={() => update("visibility", option.value)}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border p-3 text-xs font-medium transition ${
                    selected
                      ? "border-credora-primary/50 bg-credora-primary/10 text-credora-primary"
                      : "border-credora-border text-credora-text-secondary hover:bg-white/3"
                  }`}
                >
                  <Icon size={15} />
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>

          {renderError("visibility")}
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-xs font-medium text-credora-text-secondary">
            <MessageCircle size={14} />
            Who can comment?
          </label>

          <select
            value={data.commentPermission}
            onChange={(e) =>
              update(
                "commentPermission",
                e.target.value as PostCommentPermission,
              )
            }
            aria-invalid={Boolean(commentPermissionError)}
            className={`${inputClass} ${commentPermissionError ? inputErrorClass : ""}`}
          >
            <option value={PostCommentPermission.EVERYONE}>Everyone</option>
            <option value={PostCommentPermission.CONNECTIONS}>
              Connections only
            </option>
            <option value={PostCommentPermission.NO_ONE}>No one</option>
          </select>

          {renderError("commentPermission")}
        </div>
      </section>
    </div>
  );
};

export default PostForm;
