export type PostType = "POST" | "PROJECT" | "ACHIEVEMENT";

export type PostVisibility = "PUBLIC" | "CONNECTIONS" | "PRIVATE";

export type PostCommentPermission = "EVERYONE" | "CONNECTIONS" | "NO_ONE";

export interface ProjectData {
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
}

export interface AchievementData {
  title: string;
  description: string;
  category: string;
  issuer: string;
  achievementDate: string;
  field: string;
  credentialId: string;
  credentialUrl: string;
}

export interface PostFormData {
  type: PostType;
  content: string;
  visibility: PostVisibility;
  commentPermission: PostCommentPermission;
  project: ProjectData;
  achievement: AchievementData;
  media: File[];
}

export const initialPostData: PostFormData = {
  type: "POST",
  content: "",
  visibility: "PUBLIC",
  commentPermission: "EVERYONE",

  project: {
    title: "",
    description: "",
    category: "",
    field: "",
    role: "",
    organizationName: "",
    collaborators: "",
    objectives: "",
    outcomes: "",
    skills: "",
    tools: "",
    contributions: "",
    startDate: "",
    endDate: "",
    isOngoing: false,
    projectUrl: "",
    repositoryUrl: "",
  },

  achievement: {
    title: "",
    description: "",
    category: "",
    issuer: "",
    achievementDate: "",
    field: "",
    credentialId: "",
    credentialUrl: "",
  },

  media: [],
};
