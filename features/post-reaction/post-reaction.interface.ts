import AddPostReactionDto from "./dto/add-post-reaction.dto";

export interface AddPostReactionRequestDto {
  postId: string;
  data: AddPostReactionDto;
}

export interface DeletePostReactionRequestDto {
  postId: string;
}

export interface AddPostReactionResponseDto {
  success: boolean;
  message: string;
}
