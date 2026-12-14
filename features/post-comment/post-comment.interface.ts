import { PaginationQueryDto } from "@/common/interfaces/pagination.interface";

export interface GetPostCommentsRequestDto {
  postId: string;
  pagination: PaginationQueryDto;
}
