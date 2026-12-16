import {
  PaginatedResponse,
  PaginationQueryDto,
} from "@/common/interfaces/pagination.interface";
import CreatePostCommentDto from "./dto/create-post-comment.dto";

export interface GetPostCommentsRequestDto {
  postId: string;
  pagination: PaginationQueryDto;
}

export interface DeletePostCommentRequestDto {
  postId: string;
  commentId: string;
}

export interface DeletePostCommentResponseDto {
  success: boolean;
  message: string;
}

export interface GetPostCommentsResponseDto {
  success: boolean;
  message: string;
  data?: PaginatedResponse<PostComment[], "comments">;
}

export interface CreatePostCommentRequestDto {
  postId: string;
  data: CreatePostCommentDto;
}

export interface CreatePostCommentResponseDto {
  success: boolean;
  message: string;
  data?: { comment: PostComment };
  errors?: CreatePostCommentDto;
}

export interface CommentAuthor {
  id: string;
  name: string;
  username: string;
  isVerified: boolean;
  avatar: string | null;
}

export interface PostComment {
  id: string;
  content: string;
  postId: string;
  parentId: string | null;
  author: CommentAuthor;
  replies: PostComment[];
  createdAt: string;
  updatedAt: string;
}

export interface CreatePostCommentPayload {
  content: string;
  parentId?: string;
}
