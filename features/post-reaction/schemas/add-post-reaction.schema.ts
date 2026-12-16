import { PostReactionType } from "@/features/post/post.interface";
import z from "zod";

const AddPostReactionSchema = z.object({
  type: z.enum(PostReactionType).default(PostReactionType.LIKE),
});

export default AddPostReactionSchema;
