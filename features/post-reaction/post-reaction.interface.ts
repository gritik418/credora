import AddPostReactionDto from "./dto/add-post-reaction.dto";

export interface AddPostReactionRequestDto {
  postId: string;
  data: AddPostReactionDto;
}

export interface PostReactionResponseDto {
  success: boolean;
  message: string;
}

export interface RemovePostReactionRequestDto {
  postId: string;
}
