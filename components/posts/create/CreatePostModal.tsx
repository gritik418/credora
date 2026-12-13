"use client";

import { useRef, useState } from "react";
import { Send, Save, Loader2 } from "lucide-react";
import { ZodError } from "zod";

import Dialog from "@/components/ui/Dialog";
import PostForm from "./PostForm";

import {
  CreatePostFormData,
  PostCommentPermission,
  PostStatus,
  PostType,
  PostVisibility,
} from "@/features/post/post.interface";

import CreatePostSchema from "@/features/post/schemas/create-post.schema";
import {
  buildCreatePostPayload,
  createPostFormData,
  mapZodIssuesToFieldErrors,
} from "@/features/post/utils/create-post-form-data";

interface Props {
  open: boolean;
  onClose: () => void;
  onCreate: (data: FormData, status: PostStatus) => void | Promise<void>;
  initialType?: PostType;
}

const createInitialData = (type: PostType): CreatePostFormData => ({
  type,
  content: "",
  visibility: PostVisibility.PUBLIC,
  commentPermission: PostCommentPermission.EVERYONE,
  project: {
    title: "",
    description: "",
    category: "",
    field: "",
    role: "",
    organizationName: "",
    collaborators: "",
    objectives: "",
    outcomes: "",
    skills: "",
    tools: "",
    contributions: "",
    startDate: "",
    endDate: "",
    isOngoing: false,
    projectUrl: "",
    repositoryUrl: "",
  },
  achievement: {
    title: "",
    description: "",
    category: "",
    issuer: "",
    achievementDate: "",
    field: "",
    credentialId: "",
    credentialUrl: "",
  },
  media: [],
  hashtags: "",
});

const CreatePostDialog = ({
  open,
  onClose,
  initialType = PostType.POST,
  onCreate,
}: Props) => {
  const formContainerRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<CreatePostFormData>(() =>
    createInitialData(initialType),
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedStatus, setSubmittedStatus] = useState<PostStatus | null>(
    null,
  );

  const scrollToFirstError = () => {
    requestAnimationFrame(() => {
      const firstInvalid = formContainerRef.current?.querySelector<HTMLElement>(
        '[aria-invalid="true"]',
      );
      firstInvalid?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  const reset = () => {
    setData(createInitialData(initialType));
    setError("");
    setFieldErrors({});
    setSubmittedStatus(null);
  };

  const handleClose = () => {
    if (loading) return;

    reset();
    onClose();
  };

  const handleChange = (updatedData: CreatePostFormData) => {
    setData(updatedData);

    if (submittedStatus !== null) {
      const result = CreatePostSchema.safeParse(
        buildCreatePostPayload(updatedData, submittedStatus, true),
      );

      if (result.success) {
        setError("");
        setFieldErrors({});
      } else {
        setFieldErrors(mapZodIssuesToFieldErrors(result.error.issues));
        setError("Please review the highlighted fields.");
      }
      return;
    }

    setError("");
    setFieldErrors({});
  };

  const handleSubmit = async (status: PostStatus) => {
    setError("");
    setFieldErrors({});
    setSubmittedStatus(status);

    const validation = CreatePostSchema.safeParse(
      buildCreatePostPayload(data, status, true),
    );

    if (!validation.success) {
      setFieldErrors(mapZodIssuesToFieldErrors(validation.error.issues));
      setError("Please review the highlighted fields.");
      scrollToFirstError();
      return;
    }

    try {
      const formData = createPostFormData(data, status);

      setLoading(true);

      await onCreate(formData, status);

      reset();
      onClose();
    } catch (err) {
      if (err instanceof ZodError) {
        setFieldErrors(mapZodIssuesToFieldErrors(err.issues));
        setError("Please review the highlighted fields.");
        scrollToFirstError();
        return;
      }

      if (
        err &&
        typeof err === "object" &&
        "fieldErrors" in err &&
        err.fieldErrors &&
        typeof err.fieldErrors === "object"
      ) {
        setFieldErrors(err.fieldErrors as Record<string, string>);
        scrollToFirstError();
      }

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      title="Create something meaningful"
      description="Share your work, ideas, and professional milestones."
      size="xl"
      closeOnBackdrop={!loading}
      closeOnEscape={!loading}
      className="max-h-[92dvh]"
      footer={
        <div className="space-y-3">
          {error && (
            <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-400">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              disabled={loading}
              onClick={() => handleSubmit(PostStatus.DRAFT)}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-credora-border px-4 py-2.5 text-sm font-medium text-credora-text-secondary transition hover:bg-white/4 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Save size={16} />
              )}
              Save as draft
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={loading}
                onClick={handleClose}
                className="flex-1 cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium text-credora-text-secondary transition hover:bg-white/4 sm:flex-none"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={() => handleSubmit(PostStatus.PUBLISHED)}
                className="flex bg-blue-800 hover:bg-blue-700 cursor-pointer flex-1 items-center justify-center gap-2 rounded-xl bg-credora-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-credora-primary-hover disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
              >
                {loading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Send size={15} />
                )}

                {loading ? "Please wait..." : "Publish"}
              </button>
            </div>
          </div>
        </div>
      }
    >
      <div ref={formContainerRef} className="p-5 sm:p-6">
        <PostForm data={data} onChange={handleChange} errors={fieldErrors} />
      </div>
    </Dialog>
  );
};

const CreatePostModal = ({
  open,
  onClose,
  initialType = PostType.POST,
  onCreate,
}: Props) => {
  if (!open) return null;

  return (
    <CreatePostDialog
      key={initialType}
      open={open}
      onClose={onClose}
      initialType={initialType}
      onCreate={onCreate}
    />
  );
};

export default CreatePostModal;
