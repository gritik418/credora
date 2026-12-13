"use client";

import {
  Award,
  CalendarDays,
  ExternalLink,
  Hash,
  Building2,
  BookOpen,
} from "lucide-react";

import type { Post } from "@/features/post/post.interface";

interface Props {
  achievement: NonNullable<Post["achievement"]>;
}

const AchievementPostContent = ({ achievement }: Props) => {
  const date = achievement.achievementDate
    ? new Date(achievement.achievementDate)
    : null;

  const formattedDate =
    date && !Number.isNaN(date.getTime())
      ? date.toLocaleDateString("en-US", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : null;

  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-credora-border bg-credora-surface-elevated">
      <div className="bg-linear-to-br from-amber-500/10 via-transparent to-transparent p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-500">
            <Award size={25} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-credora-text">
                {achievement.title}
              </h3>

              <span className="rounded-md bg-amber-500/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-amber-500">
                Achievement
              </span>
            </div>

            {achievement.issuer && (
              <p className="mt-1 flex items-center gap-1.5 text-xs text-credora-text-muted">
                <Building2 size={13} />
                {achievement.issuer}
              </p>
            )}

            {(achievement.category || achievement.field) && (
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-credora-text-secondary">
                {achievement.category && <span>{achievement.category}</span>}
                {achievement.category && achievement.field && <span>·</span>}
                {achievement.field && <span>{achievement.field}</span>}
              </div>
            )}
          </div>
        </div>

        {achievement.description && (
          <p className="mt-4 whitespace-pre-line text-sm leading-7 text-credora-text-secondary">
            {achievement.description}
          </p>
        )}
      </div>

      {(formattedDate || achievement.credentialId) && (
        <div className="grid grid-cols-1 gap-4 border-t border-credora-border px-4 py-4 sm:grid-cols-2">
          {formattedDate && (
            <div className="flex items-start gap-2.5">
              <CalendarDays size={16} className="mt-0.5 text-amber-500" />
              <div>
                <p className="text-[11px] text-credora-text-muted">
                  Date awarded
                </p>
                <p className="mt-1 text-sm font-medium text-credora-text">
                  {formattedDate}
                </p>
              </div>
            </div>
          )}

          {achievement.credentialId && (
            <div className="flex items-start gap-2.5">
              <Hash size={16} className="mt-0.5 text-amber-500" />
              <div className="min-w-0">
                <p className="text-[11px] text-credora-text-muted">
                  Credential ID
                </p>
                <p className="mt-1 break-all text-sm font-medium text-credora-text">
                  {achievement.credentialId}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {achievement.metadata && Object.keys(achievement.metadata).length > 0 && (
        <div className="border-t border-credora-border px-4 py-4">
          <div className="mb-3 flex items-center gap-2">
            <BookOpen size={15} className="text-amber-500" />
            <h4 className="text-xs font-semibold uppercase tracking-wider text-credora-text-muted">
              Additional details
            </h4>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {Object.entries(achievement.metadata).map(([key, value]) => (
              <div key={key} className="min-w-0">
                <p className="text-xs capitalize text-credora-text-muted">
                  {key.replace(/([A-Z])/g, " $1").replace(/[_-]/g, " ")}
                </p>
                <p className="mt-1 wrap-break-word text-sm text-credora-text-secondary">
                  {typeof value === "object" && value !== null
                    ? JSON.stringify(value)
                    : String(value ?? "—")}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {achievement.credentialUrl && (
        <div className="border-t border-credora-border p-4">
          <a
            href={achievement.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-3.5 py-2.5 text-xs font-semibold text-black transition hover:bg-amber-400"
          >
            <ExternalLink size={14} />
            Verify credential
          </a>
        </div>
      )}
    </div>
  );
};

export default AchievementPostContent;
