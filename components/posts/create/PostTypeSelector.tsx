"use client";

import { PostType } from "@/features/post/post.interface";
import {
  MessageSquareText,
  BriefcaseBusiness,
  Trophy,
  Check,
} from "lucide-react";

interface Props {
  value: PostType;
  onChange: (type: PostType) => void;
}

const types = [
  {
    value: PostType.POST,
    label: "Post",
    description: "Share thoughts and updates",
    icon: MessageSquareText,
    color: "text-indigo-400",
    active: "border-indigo-500/50 bg-indigo-500/10",
  },
  {
    value: PostType.PROJECT,
    label: "Project",
    description: "Showcase your work",
    icon: BriefcaseBusiness,
    color: "text-blue-400",
    active: "border-blue-500/50 bg-blue-500/10",
  },
  {
    value: PostType.ACHIEVEMENT,
    label: "Achievement",
    description: "Share your milestones",
    icon: Trophy,
    color: "text-amber-400",
    active: "border-amber-500/50 bg-amber-500/10",
  },
] as const;

const PostTypeSelector = ({ value, onChange }: Props) => {
  return (
    <div className="grid grid-cols-3 gap-2">
      {types.map((item) => {
        const Icon = item.icon;
        const selected = value === item.value;

        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange(item.value as PostType)}
            className={`relative cursor-pointer flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition ${
              selected
                ? item.active
                : "border-credora-border bg-white/1.5 hover:border-credora-border-hover hover:bg-white/4"
            }`}
          >
            {selected && (
              <span className="absolute right-2 top-2">
                <Check size={13} className={item.color} />
              </span>
            )}

            <Icon size={21} className={item.color} />

            <span className="text-sm font-semibold text-credora-text">
              {item.label}
            </span>

            <span className="text-[10px] leading-tight text-credora-text-muted sm:text-xs">
              {item.description}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default PostTypeSelector;
