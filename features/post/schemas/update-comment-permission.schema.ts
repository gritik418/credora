import z from "zod";
import { PostCommentPermission } from "../post.interface";

const UpdateCommentPermissionSchema = z.object({
  commentPermission: z.enum(PostCommentPermission),
});

export default UpdateCommentPermissionSchema;
