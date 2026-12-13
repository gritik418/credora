"use client";

import { CreatePostFormData } from "@/features/post/post.interface";

interface Props {
  value: CreatePostFormData["project"];
  onChange: (value: CreatePostFormData["project"]) => void;
  errors?: Record<string, string>;
}

type ProjectTextField = Exclude<
  keyof CreatePostFormData["project"],
  "isOngoing"
>;

const inputClass =
  "w-full rounded-xl border border-credora-border bg-black/20 px-3.5 py-3 text-sm text-credora-text outline-none transition placeholder:text-credora-text-muted focus:border-credora-primary";

const inputErrorClass =
  "border-red-500/60 focus:border-red-400";

const labelClass =
  "mb-1.5 block text-xs font-medium text-credora-text-secondary";

const getFieldError = (
  errors: Record<string, string> | undefined,
  field: ProjectTextField,
) => {
  if (!errors) return undefined;
  const key = `project.${field}`;
  return (
    errors[key] ??
    Object.entries(errors).find(([k]) => k.startsWith(`${key}.`))?.[1]
  );
};

interface ProjectInputProps {
  label: string;
  field: ProjectTextField;
  value: string;
  onChange: (field: ProjectTextField, val: string) => void;
  placeholder?: string;
  type?: string;
  hint?: string;
  error?: string;
}

const ProjectInput = ({
  label,
  field,
  value,
  onChange,
  placeholder,
  type = "text",
  hint,
  error,
}: ProjectInputProps) => (
  <div>
    <label className={labelClass}>{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(field, e.target.value)}
      placeholder={placeholder}
      aria-invalid={Boolean(error)}
      className={`${inputClass} ${error ? inputErrorClass : ""}`}
    />
    {hint && (
      <p className="mt-1.5 text-[11px] text-zinc-400/80">{hint}</p>
    )}
    {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
  </div>
);

interface ProjectTextareaProps {
  label: string;
  field: ProjectTextField;
  value: string;
  onChange: (field: ProjectTextField, val: string) => void;
  placeholder: string;
  hint?: string;
  error?: string;
}

const ProjectTextarea = ({
  label,
  field,
  value,
  onChange,
  placeholder,
  hint,
  error,
}: ProjectTextareaProps) => (
  <div>
    <label className={labelClass}>{label}</label>
    <textarea
      rows={3}
      value={value}
      onChange={(e) => onChange(field, e.target.value)}
      placeholder={placeholder}
      aria-invalid={Boolean(error)}
      className={`${inputClass} resize-none ${error ? inputErrorClass : ""}`}
    />
    {hint && (
      <p className="mt-1.5 text-[11px] text-zinc-400/80">{hint}</p>
    )}
    {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
  </div>
);

const ProjectFields = ({ value, onChange, errors }: Props) => {
  const updateText = (key: ProjectTextField, val: string) => {
    onChange({ ...value, [key]: val });
  };

  const updateOngoing = (val: boolean) => {
    onChange({
      ...value,
      isOngoing: val,
      ...(val ? { endDate: "" } : {}),
    });
  };

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-credora-text">
            Project information
          </h3>
          <p className="mt-1 text-xs text-zinc-400/80">
            Introduce the project you want to showcase.
          </p>
        </div>

        <ProjectInput
          label="Project title *"
          field="title"
          value={value.title ?? ""}
          onChange={updateText}
          placeholder="Give your project a name"
          hint="Required · Up to 100 characters."
          error={getFieldError(errors, "title")}
        />

        <ProjectTextarea
          label="Project description"
          field="description"
          value={value.description ?? ""}
          onChange={updateText}
          placeholder="What is this project about?"
          hint="Optional · Up to 2,000 characters."
          error={getFieldError(errors, "description")}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ProjectInput
            label="Category"
            field="category"
            value={value.category ?? ""}
            onChange={updateText}
            placeholder="Research, Design, Business..."
            error={getFieldError(errors, "category")}
          />
          <ProjectInput
            label="Field / Industry"
            field="field"
            value={value.field ?? ""}
            onChange={updateText}
            placeholder="Technology, Healthcare..."
            error={getFieldError(errors, "field")}
          />
          <ProjectInput
            label="Your role"
            field="role"
            value={value.role ?? ""}
            onChange={updateText}
            placeholder="Project Lead, Designer..."
            error={getFieldError(errors, "role")}
          />
          <ProjectInput
            label="Organization"
            field="organizationName"
            value={value.organizationName ?? ""}
            onChange={updateText}
            placeholder="Organization or company"
            error={getFieldError(errors, "organizationName")}
          />
        </div>

        <ProjectInput
          label="Collaborators"
          field="collaborators"
          value={value.collaborators ?? ""}
          onChange={updateText}
          placeholder="e.g. Alex Kim, Priya Patel"
          hint="Separate multiple names with commas (up to 30 collaborators, max 100 characters each)."
          error={getFieldError(errors, "collaborators")}
        />
      </div>

      <div className="space-y-3 border-t border-credora-border pt-5">
        <h3 className="text-sm font-semibold text-credora-text">
          Project details
        </h3>

        <ProjectTextarea
          label="Objectives"
          field="objectives"
          value={value.objectives ?? ""}
          onChange={updateText}
          placeholder="What were you trying to accomplish?"
          hint="Optional · Up to 2,000 characters."
          error={getFieldError(errors, "objectives")}
        />
        <ProjectTextarea
          label="Outcomes"
          field="outcomes"
          value={value.outcomes ?? ""}
          onChange={updateText}
          placeholder="What did you achieve?"
          hint="Optional · Up to 2,000 characters."
          error={getFieldError(errors, "outcomes")}
        />
        <ProjectTextarea
          label="Your contributions"
          field="contributions"
          value={value.contributions ?? ""}
          onChange={updateText}
          placeholder="e.g. Built REST API, Designed UI, Wrote tests"
          hint="Separate multiple contributions with commas (up to 30 items, max 100 characters each)."
          error={getFieldError(errors, "contributions")}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ProjectInput
            label="Skills"
            field="skills"
            value={value.skills ?? ""}
            onChange={updateText}
            placeholder="e.g. React, TypeScript, System Design"
            hint="Separate with commas (up to 30 skills, max 100 chars each)."
            error={getFieldError(errors, "skills")}
          />
          <ProjectInput
            label="Tools and resources"
            field="tools"
            value={value.tools ?? ""}
            onChange={updateText}
            placeholder="e.g. Docker, Figma, PostgreSQL"
            hint="Separate with commas (up to 30 tools, max 100 chars each)."
            error={getFieldError(errors, "tools")}
          />
        </div>
      </div>

      <div className="space-y-3 border-t border-credora-border pt-5">
        <h3 className="text-sm font-semibold text-credora-text">Timeline</h3>

        <label className="flex items-center gap-2 text-sm text-credora-text-secondary">
          <input
            type="checkbox"
            checked={value.isOngoing}
            onChange={(e) => updateOngoing(e.target.checked)}
            className="accent-indigo-500"
          />
          This project is currently ongoing
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ProjectInput
            label="Start date"
            field="startDate"
            value={value.startDate ?? ""}
            onChange={updateText}
            type="date"
            error={getFieldError(errors, "startDate")}
          />

          {!value.isOngoing && (
            <ProjectInput
              label="End date"
              field="endDate"
              value={value.endDate ?? ""}
              onChange={updateText}
              type="date"
              hint="Must be on or after the start date."
              error={getFieldError(errors, "endDate")}
            />
          )}
        </div>
      </div>

      <div className="space-y-3 border-t border-credora-border pt-5">
        <h3 className="text-sm font-semibold text-credora-text">
          External links
        </h3>

        <ProjectInput
          label="Project URL"
          field="projectUrl"
          value={value.projectUrl ?? ""}
          onChange={updateText}
          placeholder="https://..."
          type="url"
          hint="Include https:// or http:// (e.g. https://myproject.com)."
          error={getFieldError(errors, "projectUrl")}
        />
        <ProjectInput
          label="Repository URL"
          field="repositoryUrl"
          value={value.repositoryUrl ?? ""}
          onChange={updateText}
          placeholder="https://..."
          type="url"
          hint="Include https:// or http:// (e.g. https://github.com/user/repo)."
          error={getFieldError(errors, "repositoryUrl")}
        />
      </div>
    </div>
  );
};

export default ProjectFields;
