import z from "zod";
import { PostVisibility } from "../post.interface";

const UpdatePostVisibilitySchema = z.object({
  visibility: z.enum(PostVisibility),
});

export default UpdatePostVisibilitySchema;
