import { PaginationQueryDto } from "@/common/interfaces/pagination.interface";

export interface GetPostCommentsRequestDto {
  postId: string;
  pagination: PaginationQueryDto;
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
