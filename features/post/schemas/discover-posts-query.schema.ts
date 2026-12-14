import z from "zod";
import { DiscoverPostsType } from "../post.interface";

const DiscoverPostsQuerySchema = z.object({
  search: z.string().optional(),
  type: z
    .enum([
      DiscoverPostsType.ALL,
      DiscoverPostsType.POSTS,
      DiscoverPostsType.PROJECTS,
      DiscoverPostsType.HASHTAGS,
      DiscoverPostsType.ACHIEVEMENTS,
    ])
    .default(DiscoverPostsType.ALL),
});

export default DiscoverPostsQuerySchema;
