import {
  PaginatedResponse,
  PaginationQueryDto,
} from "@/common/interfaces/pagination.interface";
import DiscoverPostsQueryDto from "./dto/discover-posts-query.dto";
import UpdatePostVisibilityDto from "./dto/update-post-visibility.dto";
import UpdateCommentPermissionDto from "./dto/update-comment-permission.dto";

export interface BasePostResponseDto {
  success: boolean;
  message: string;
}

export interface GetPublicPostsResponseDto {
  success: boolean;
  message: string;
  data?: PaginatedResponse<Post[], "posts">;
}

export interface GetTrendingHashtagsResponseDto {
  success: boolean;
  message: string;
  data?: {
    trendingHashtags: TrendingHashtagDto[];
  };
}

export interface CreatePostResponseDto {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
  data?: {
    post: Post;
  };
}

export interface GetDiscoverPostsResponseDto {
  success: boolean;
  message: string;
  data?: PaginatedResponse<Post[], "posts">;
}

export interface GetNetworkPostsResponseDto {
  success: boolean;
  message: string;
  data?: PaginatedResponse<Post[], "posts">;
}

export interface DiscoverPostsRequestDto {
  pagination: PaginationQueryDto;
  query: DiscoverPostsQueryDto;
}

export interface UpdatePostVisibilityRequestDto {
  postId: string;
  data: UpdatePostVisibilityDto;
}

export interface UpdateCommentPermissionRequestDto {
  postId: string;
  data: UpdateCommentPermissionDto;
}

export interface TrendingHashtagDto {
  id: string;
  name: string;
  slug: string;
  _count: {
    posts: number;
  };
}

export enum DiscoverPostsType {
  ALL = "ALL",
  POSTS = "POSTS",
  PROJECTS = "PROJECTS",
  HASHTAGS = "HASHTAGS",
  ACHIEVEMENTS = "ACHIEVEMENTS",
}

export interface CreatePostFormData {
  type: PostType;
  content: string;
  visibility: PostVisibility;
  commentPermission: PostCommentPermission;
  project: {
    title: string;
    description: string;
    category: string;
    field: string;
    role: string;
    organizationName: string;
    collaborators: string;
    objectives: string;
    outcomes: string;
    skills: string;
    tools: string;
    contributions: string;
    startDate: string;
    endDate: string;
    isOngoing: boolean;
    projectUrl: string;
    repositoryUrl: string;
  };
  achievement: {
    title: string;
    description: string;
    category: string;
    issuer: string;
    achievementDate: string;
    field: string;
    credentialId: string;
    credentialUrl: string;
  };
  media: File[];
  hashtags: string;
}

export interface Post {
  id: string;
  type: PostType;
  content: string | null;

  commentPermission: PostCommentPermission;
  visibility: PostVisibility;
  status: PostStatus;

  authorId: string;
  author: User;

  project?: PostProject;
  achievement?: PostAchievement;

  media: PostMedia[];
  hashtags: PostHashtag[];

  _count: {
    reactions: number;
    comments: number;
  };

  reactions: {
    [key in PostReactionType]: number;
  };

  userReaction?: {
    id: string;
    type?: PostReactionType;
    userId: string;
  };

  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PostProject {
  id: string;

  title: string;
  description?: string;

  category?: string;
  field?: string;
  role?: string;

  organizationName?: string;
  collaborators: string[];

  objectives?: string;
  outcomes?: string;

  skills: string[];
  tools: string[];
  contributions: string[];

  startDate?: string;
  endDate?: string;
  isOngoing: boolean;

  projectUrl?: string;
  repositoryUrl?: string;

  metadata?: Record<string, unknown>;

  postId: string;
  post: Post;

  createdAt: string;
  updatedAt: string;
}

export interface PostAchievement {
  id: string;

  title: string;
  description?: string;

  category?: string;
  issuer?: string;

  achievementDate?: string;

  field?: string;
  metadata?: Record<string, unknown>;

  credentialId?: string;
  credentialUrl?: string;

  postId: string;
  post: Post;

  createdAt: string;
  updatedAt: string;
}

export interface PostMedia {
  id: string;

  type: PostMediaType;

  url: string;
  publicId?: string;

  fileName?: string;
  fileSize?: number;

  position?: number;

  postId: string;
  post: Post;

  createdAt: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  avatar: string;
  isVerified: boolean;
}

export interface PostReaction {
  id: string;

  type: PostReactionType;

  postId: string;
  post: Post;

  userId: string;
  user: User;

  createdAt: string;
}

export interface PostComment {
  id: string;
  content: string;

  postId: string;
  post: Post;

  authorId: string;
  author: User;

  parentId?: string;
  parent?: PostComment;

  replies: PostComment[];

  createdAt: string;
  updatedAt: string;
}

export interface Hashtag {
  id: string;

  name: string;
  slug: string;

  posts: PostHashtag[];

  createdAt: string;
  updatedAt: string;
}

export interface PostHashtag {
  postId: string;
  hashtagId: string;

  post: Post;
  hashtag: Hashtag;
}

export enum PostType {
  POST = "POST",
  PROJECT = "PROJECT",
  ACHIEVEMENT = "ACHIEVEMENT",
}

export enum PostMediaType {
  IMAGE = "IMAGE",
  VIDEO = "VIDEO",
  DOCUMENT = "DOCUMENT",
}

export enum PostCommentPermission {
  EVERYONE = "EVERYONE",
  CONNECTIONS = "CONNECTIONS",
  NO_ONE = "NO_ONE",
}

export enum PostVisibility {
  PUBLIC = "PUBLIC",
  CONNECTIONS = "CONNECTIONS",
  PRIVATE = "PRIVATE",
}

export enum PostStatus {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
  ARCHIVED = "ARCHIVED",
  DELETED = "DELETED",
}

export enum PostReactionType {
  LIKE = "LIKE",
  INSIGHTFUL = "INSIGHTFUL",
  CELEBRATE = "CELEBRATE",
  SUPPORT = "SUPPORT",
}
