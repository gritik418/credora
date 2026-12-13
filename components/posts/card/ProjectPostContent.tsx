"use client";

import {
  CalendarDays,
  Code2,
  ExternalLink,
  Lightbulb,
  Target,
  Users,
  Wrench,
} from "lucide-react";

import { DiGithub } from "react-icons/di";

import type { Post, PostMedia } from "@/features/post/post.interface";
import PostMediaGallery from "./PostMediaGallery";

interface Props {
  project: NonNullable<Post["project"]>;
  media: PostMedia[];
}

const formatDate = (date?: string | Date | null) => {
  if (!date) return null;

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return null;

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
};

const DetailSection = ({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof Target;
  children: React.ReactNode;
}) => (
  <div className="border-t border-credora-border px-4 py-4">
    <div className="mb-3 flex items-center gap-2">
      <Icon size={15} className="text-credora-primary" />
      <h4 className="text-xs font-semibold uppercase tracking-wider text-credora-text-muted">
        {title}
      </h4>
    </div>
    {children}
  </div>
);

const TextDetail = ({
  title,
  value,
}: {
  title: string;
  value?: string | null;
}) => {
  if (!value?.trim()) return null;

  return (
    <div>
      <p className="mb-1 text-xs font-medium text-credora-text">{title}</p>
      <p className="whitespace-pre-line text-sm leading-6 text-credora-text-secondary">
        {value}
      </p>
    </div>
  );
};

const Tags = ({
  items,
  variant = "primary",
}: {
  items: string[];
  variant?: "primary" | "secondary";
}) => {
  if (!items.length) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className={
            variant === "primary"
              ? "rounded-lg bg-credora-primary-soft px-2.5 py-1.5 text-xs font-medium text-credora-primary-hover"
              : "rounded-lg border border-credora-border bg-black/10 px-2.5 py-1.5 text-xs text-credora-text-secondary"
          }
        >
          {item}
        </span>
      ))}
    </div>
  );
};

const ProjectPostContent = ({ project, media }: Props) => {
  const hasTimeline = project.startDate || project.endDate || project.isOngoing;

  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-credora-border bg-credora-surface-elevated">
      <div className="bg-linear-to-br from-credora-primary/10 via-transparent to-transparent p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-credora-primary/20 bg-credora-primary-soft text-credora-primary">
            <Code2 size={23} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-credora-text">
                {project.title}
              </h3>

              <span className="rounded-md bg-credora-primary-soft px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-credora-primary">
                Project
              </span>
            </div>

            <p className="mt-1 text-xs text-credora-text-muted">
              {[project.role, project.organizationName]
                .filter(Boolean)
                .join(" · ") || "Project showcase"}
            </p>

            {(project.category || project.field) && (
              <div className="mt-2 flex flex-wrap gap-2">
                {[project.category, project.field]
                  .filter(Boolean)
                  .map((item, index) => (
                    <span
                      key={`${item}-${index}`}
                      className="text-xs text-credora-text-secondary"
                    >
                      {index > 0 && "· "}
                      {item}
                    </span>
                  ))}
              </div>
            )}
          </div>
        </div>

        <PostMediaGallery media={media ?? []} />

        {project.description && (
          <p className="mt-4 whitespace-pre-line text-sm leading-7 text-credora-text-secondary">
            {project.description}
          </p>
        )}

        {hasTimeline && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-credora-text-muted">
            <CalendarDays size={14} className="text-credora-primary" />

            <span>
              {formatDate(project.startDate) || "Start date not specified"}
              {" — "}
              {project.isOngoing
                ? "Present"
                : formatDate(project.endDate) || "End date not specified"}
            </span>

            {project.isOngoing && (
              <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-medium text-emerald-500">
                Ongoing
              </span>
            )}
          </div>
        )}
      </div>

      {(project.objectives || project.outcomes) && (
        <DetailSection title="Project overview" icon={Target}>
          <div className="space-y-4">
            <TextDetail title="Objectives" value={project.objectives} />
            <TextDetail title="Outcomes" value={project.outcomes} />
          </div>
        </DetailSection>
      )}

      {project.contributions?.length > 0 && (
        <DetailSection title="My contributions" icon={Lightbulb}>
          <ul className="space-y-2">
            {project.contributions.map((item, index) => (
              <li
                key={`${item}-${index}`}
                className="flex gap-2.5 text-sm leading-6 text-credora-text-secondary"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-credora-primary" />
                {item}
              </li>
            ))}
          </ul>
        </DetailSection>
      )}

      {(project.skills?.length > 0 || project.tools?.length > 0) && (
        <DetailSection title="Skills and technologies" icon={Wrench}>
          {project.skills?.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-medium text-credora-text-muted">
                Skills
              </p>
              <Tags items={project.skills} />
            </div>
          )}

          {project.tools?.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-xs font-medium text-credora-text-muted">
                Tools and resources
              </p>
              <Tags items={project.tools} variant="secondary" />
            </div>
          )}
        </DetailSection>
      )}

      {project.collaborators?.length > 0 && (
        <DetailSection title="Collaborators" icon={Users}>
          <div className="flex flex-wrap gap-2">
            {project.collaborators.map((person, index) => (
              <span
                key={`${person}-${index}`}
                className="rounded-lg border border-credora-border px-3 py-1.5 text-xs text-credora-text-secondary"
              >
                {person}
              </span>
            ))}
          </div>
        </DetailSection>
      )}

      {(project.projectUrl || project.repositoryUrl) && (
        <div className="flex flex-wrap gap-3 border-t border-credora-border p-4">
          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-credora-primary px-3.5 py-2.5 text-xs font-semibold text-white transition hover:opacity-90"
            >
              <ExternalLink size={14} />
              Visit project
            </a>
          )}

          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-credora-border px-3.5 py-2.5 text-xs font-medium text-credora-text-secondary transition hover:bg-white/5"
            >
              <DiGithub size={14} />
              Source code
            </a>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectPostContent;
