"use client";

import { Globe2, Users, Lock, MessageCircle, ImagePlus } from "lucide-react";

import PostTypeSelector from "./PostTypeSelector";
import ProjectFields from "./ProjectFields";
import AchievementFields from "./AchievementFields";
import MediaUploader from "./MediaUploader";

import { PostFormData, PostType, initialPostData } from "./post.types";

interface Props {
  data: PostFormData;
  onChange: (data: PostFormData) => void;
}

const inputClass =
  "w-full rounded-xl border border-credora-border bg-black/20 px-3 py-2.5 text-sm text-credora-text outline-none focus:border-credora-primary";

const PostForm = ({ data, onChange }: Props) => {
  const update = <K extends keyof PostFormData>(
    key: K,
    value: PostFormData[K],
  ) => {
    onChange({ ...data, [key]: value });
  };

  const changeType = (type: PostType) => {
    onChange({ ...data, type });
  };

  const visibilityOptions = [
    { value: "PUBLIC", label: "Anyone", icon: Globe2 },
    { value: "CONNECTIONS", label: "Connections", icon: Users },
    { value: "PRIVATE", label: "Only me", icon: Lock },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Content type */}
      <section className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-credora-text">
            What would you like to share?
          </h3>
          <p className="mt-1 text-xs text-credora-text-muted">
            Choose the type of content you want to publish.
          </p>
        </div>

        <PostTypeSelector value={data.type} onChange={changeType} />
      </section>

      {/* Post content */}
      {data.type === "POST" && (
        <section className="space-y-2">
          <label className="text-sm font-semibold text-credora-text">
            Your thoughts
          </label>

          <textarea
            rows={6}
            autoFocus
            value={data.content}
            onChange={(e) => update("content", e.target.value)}
            placeholder="What are you working on? Share an idea, insight, experience, or update..."
            className="w-full resize-none rounded-xl border border-credora-border bg-black/20 p-4 text-sm leading-6 text-credora-text outline-none transition placeholder:text-credora-text-muted focus:border-credora-primary"
          />

          <div className="flex justify-end">
            <span className="text-[11px] text-credora-text-muted">
              {data.content.length} characters
            </span>
          </div>
        </section>
      )}

      {/* Project fields */}
      {data.type === "PROJECT" && (
        <section className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-credora-text">
              Showcase your project
            </h3>
            <p className="mt-1 text-xs text-credora-text-muted">
              Add details about your work, responsibilities, and outcomes.
            </p>
          </div>

          <ProjectFields
            value={data.project}
            onChange={(project) => update("project", project)}
          />

          <div>
            <label className="mb-1.5 block text-xs font-medium text-credora-text-secondary">
              Additional message
            </label>
            <textarea
              rows={3}
              value={data.content}
              onChange={(e) => update("content", e.target.value)}
              placeholder="Share something about this project..."
              className={`${inputClass} resize-none`}
            />
          </div>
        </section>
      )}

      {/* Achievement fields */}
      {data.type === "ACHIEVEMENT" && (
        <section className="space-y-4">
          <AchievementFields
            value={data.achievement}
            onChange={(achievement) => update("achievement", achievement)}
          />

          <div>
            <label className="mb-1.5 block text-xs font-medium text-credora-text-secondary">
              Additional message
            </label>
            <textarea
              rows={3}
              value={data.content}
              onChange={(e) => update("content", e.target.value)}
              placeholder="Share your experience or thank someone..."
              className={`${inputClass} resize-none`}
            />
          </div>
        </section>
      )}

      {/* Attachments */}
      <section className="space-y-3 border-t border-credora-border pt-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-credora-text">
              <ImagePlus size={17} className="text-credora-primary" />
              Attachments
            </h3>
            <p className="mt-1 text-xs text-credora-text-muted">
              Add images, videos, or documents to your content.
            </p>
          </div>

          <span className="text-xs text-credora-text-muted">
            {data.media.length}/10
          </span>
        </div>

        <MediaUploader
          files={data.media}
          onChange={(media) => update("media", media)}
        />
      </section>

      <section className="space-y-3 border-t border-credora-border pt-5">
        <div>
          <h3 className="text-sm font-semibold text-credora-text">
            Audience and permissions
          </h3>
          <p className="mt-1 text-xs text-credora-text-muted">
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
                e.target.value as PostFormData["commentPermission"],
              )
            }
            className={inputClass}
          >
            <option value="EVERYONE">Everyone</option>
            <option value="CONNECTIONS">Connections only</option>
            <option value="NO_ONE">No one</option>
          </select>
        </div>
      </section>
    </div>
  );
};

export default PostForm;
