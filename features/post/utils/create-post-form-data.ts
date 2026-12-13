import { ZodError, ZodIssue } from "zod";
import {
  CreatePostFormData,
  PostMediaType,
  PostStatus,
  PostType,
} from "../post.interface";
import type CreatePostDto from "../dto/create-post.dto";
import CreatePostSchema from "../schemas/create-post.schema";

const toArray = (value: string): string[] =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const getMediaType = (file: File): PostMediaType => {
  if (file.type.startsWith("image/")) return PostMediaType.IMAGE;
  if (file.type.startsWith("video/")) return PostMediaType.VIDEO;
  return PostMediaType.DOCUMENT;
};

export const mapZodIssuesToFieldErrors = (
  issues: ZodIssue[],
): Record<string, string> => {
  const errors: Record<string, string> = {};

  for (const issue of issues) {
    const key = issue.path.join(".") || "form";
    if (!errors[key]) {
      errors[key] = issue.message;
    }
  }

  return errors;
};

export const buildCreatePostPayload = (
  form: CreatePostFormData,
  status: PostStatus,
  includeMediaPlaceholders = false,
): CreatePostDto => ({
  type: form.type,
  content: form.content.trim(),
  visibility: form.visibility,
  commentPermission: form.commentPermission,
  status,
  hashtags: toArray(form.hashtags),

  ...(form.type === PostType.PROJECT && {
    project: {
      title: form.project.title.trim(),
      description: form.project.description.trim(),
      category: form.project.category.trim(),
      field: form.project.field.trim(),
      role: form.project.role.trim(),
      organizationName: form.project.organizationName.trim(),
      collaborators: toArray(form.project.collaborators),
      objectives: form.project.objectives.trim(),
      outcomes: form.project.outcomes.trim(),
      skills: toArray(form.project.skills),
      tools: toArray(form.project.tools),
      contributions: toArray(form.project.contributions),
      startDate: form.project.startDate || undefined,
      endDate: form.project.isOngoing
        ? undefined
        : form.project.endDate || undefined,
      isOngoing: form.project.isOngoing,
      projectUrl: form.project.projectUrl.trim(),
      repositoryUrl: form.project.repositoryUrl.trim(),
    },
  }),

  ...(form.type === PostType.ACHIEVEMENT && {
    achievement: {
      title: form.achievement.title.trim(),
      description: form.achievement.description.trim(),
      category: form.achievement.category.trim(),
      issuer: form.achievement.issuer.trim(),
      achievementDate: form.achievement.achievementDate || undefined,
      field: form.achievement.field.trim(),
      credentialId: form.achievement.credentialId.trim(),
      credentialUrl: form.achievement.credentialUrl.trim(),
    },
  }),

  media: includeMediaPlaceholders
    ? form.media.map((file, index) => ({
        type: getMediaType(file),
        url: "https://placeholder.local/media",
        fileName: file.name,
        fileSize: file.size,
        position: index,
      }))
    : [],
});

export const createPostFormData = (
  form: CreatePostFormData,
  status: PostStatus,
): FormData => {
  const payload = buildCreatePostPayload(form, status, true);
  const result = CreatePostSchema.safeParse(payload);

  if (!result.success) {
    throw new ZodError(result.error.issues);
  }

  const formData = new FormData();

  formData.append(
    "data",
    JSON.stringify({
      ...result.data,
      media: [],
    }),
  );

  form.media.forEach((file) => {
    formData.append("media", file);
  });

  return formData;
};
