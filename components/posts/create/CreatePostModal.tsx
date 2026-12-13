"use client";

import { useEffect, useState } from "react";
import { Send, Save, Loader2 } from "lucide-react";

import Dialog from "@/components/ui/Dialog";

import PostForm from "./PostForm";

import { PostFormData, PostType, initialPostData } from "./post.types";

interface Props {
  open: boolean;
  onClose: () => void;
  onCreate?: (
    data: PostFormData,
    status: "PUBLISHED" | "DRAFT",
  ) => void | Promise<void>;
  initialType?: PostType;
}

const CreatePostModal = ({
  open,
  onClose,
  onCreate,
  initialType = "POST",
}: Props) => {
  const [data, setData] = useState<PostFormData>(initialPostData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const reset = () => {
    setData({
      ...initialPostData,
      project: { ...initialPostData.project },
      achievement: { ...initialPostData.achievement },
      media: [],
    });
    setError("");
  };

  const handleClose = () => {
    if (loading) return;
    onClose();
  };

  const validate = () => {
    if (data.type === "POST" && !data.content.trim() && !data.media.length) {
      return "Add some content or an attachment before publishing.";
    }

    if (data.type === "PROJECT" && !data.project.title.trim()) {
      return "Please enter a project title.";
    }

    if (data.type === "ACHIEVEMENT" && !data.achievement.title.trim()) {
      return "Please enter an achievement title.";
    }

    if (
      data.type !== "POST" &&
      !data.content.trim() &&
      !data.project.title.trim() &&
      !data.achievement.title.trim() &&
      !data.media.length
    ) {
      return "Please add some content.";
    }

    if (
      data.project.startDate &&
      data.project.endDate &&
      !data.project.isOngoing &&
      new Date(data.project.endDate) < new Date(data.project.startDate)
    ) {
      return "Project end date cannot be before its start date.";
    }

    return "";
  };

  const handleSubmit = async (status: "PUBLISHED" | "DRAFT") => {
    setError("");

    if (status === "PUBLISHED") {
      const validationError = validate();

      if (validationError) {
        setError(validationError);
        return;
      }
    }

    try {
      setLoading(true);

      await onCreate?.(data, status);

      reset();
      onClose();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      setData((prev) => ({ ...prev, type: initialType }));
    }
  }, [open, initialType]);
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
              onClick={() => handleSubmit("DRAFT")}
              className="flex items-center justify-center gap-2 rounded-xl border border-credora-border px-4 py-2.5 text-sm font-medium text-credora-text-secondary transition hover:bg-white/4 disabled:opacity-50"
            >
              <Save size={16} />
              Save as draft
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={loading}
                onClick={handleClose}
                className="flex-1 rounded-xl px-4 py-2.5 text-sm font-medium text-credora-text-secondary transition hover:bg-white/4 sm:flex-none"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={() => handleSubmit("PUBLISHED")}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-credora-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-credora-primary-hover disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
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
      <div className="p-5 sm:p-6">
        <PostForm data={data} onChange={setData} />
      </div>
    </Dialog>
  );
};

export default CreatePostModal;
