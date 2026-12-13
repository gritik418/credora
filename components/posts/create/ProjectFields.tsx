"use client";

import { ProjectData } from "./post.types";

interface Props {
  value: ProjectData;
  onChange: (value: ProjectData) => void;
}

const inputClass =
  "w-full rounded-xl border border-credora-border bg-black/20 px-3.5 py-3 text-sm text-credora-text outline-none transition placeholder:text-credora-text-muted focus:border-credora-primary";

const labelClass =
  "mb-1.5 block text-xs font-medium text-credora-text-secondary";

const ProjectFields = ({ value, onChange }: Props) => {
  const update = <K extends keyof ProjectData>(key: K, val: ProjectData[K]) => {
    onChange({ ...value, [key]: val });
  };

  const Input = ({
    label,
    field,
    placeholder,
    type = "text",
  }: {
    label: string;
    field: keyof ProjectData;
    placeholder?: string;
    type?: string;
  }) => (
    <div>
      <label className={labelClass}>{label}</label>
      <input
        type={type}
        value={value[field] as string}
        onChange={(e) => update(field, e.target.value as never)}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );

  const Textarea = ({
    label,
    field,
    placeholder,
  }: {
    label: string;
    field: keyof ProjectData;
    placeholder: string;
  }) => (
    <div>
      <label className={labelClass}>{label}</label>
      <textarea
        rows={3}
        value={value[field] as string}
        onChange={(e) => update(field, e.target.value as never)}
        placeholder={placeholder}
        className={`${inputClass} resize-none`}
      />
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-credora-text">
            Project information
          </h3>
          <p className="mt-1 text-xs text-credora-text-muted">
            Introduce the project you want to showcase.
          </p>
        </div>

        <Input
          label="Project title *"
          field="title"
          placeholder="Give your project a name"
        />

        <Textarea
          label="Project description"
          field="description"
          placeholder="What is this project about?"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            label="Category"
            field="category"
            placeholder="Research, Design, Business..."
          />
          <Input
            label="Field / Industry"
            field="field"
            placeholder="Technology, Healthcare..."
          />
          <Input
            label="Your role"
            field="role"
            placeholder="Project Lead, Designer..."
          />
          <Input
            label="Organization"
            field="organizationName"
            placeholder="Organization or company"
          />
        </div>

        <Input
          label="Collaborators"
          field="collaborators"
          placeholder="Separate names with commas"
        />
      </div>

      <div className="space-y-3 border-t border-credora-border pt-5">
        <h3 className="text-sm font-semibold text-credora-text">
          Project details
        </h3>

        <Textarea
          label="Objectives"
          field="objectives"
          placeholder="What were you trying to accomplish?"
        />

        <Textarea
          label="Outcomes"
          field="outcomes"
          placeholder="What did you achieve?"
        />

        <Textarea
          label="Your contributions"
          field="contributions"
          placeholder="Describe the work you personally contributed..."
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            label="Skills"
            field="skills"
            placeholder="Research, Leadership..."
          />
          <Input
            label="Tools and resources"
            field="tools"
            placeholder="Software, equipment, methods..."
          />
        </div>

        <p className="-mt-1 text-[11px] text-credora-text-muted">
          Separate multiple values with commas.
        </p>
      </div>

      <div className="space-y-3 border-t border-credora-border pt-5">
        <h3 className="text-sm font-semibold text-credora-text">Timeline</h3>

        <label className="flex items-center gap-2 text-sm text-credora-text-secondary">
          <input
            type="checkbox"
            checked={value.isOngoing}
            onChange={(e) => update("isOngoing", e.target.checked)}
            className="accent-indigo-500"
          />
          This project is currently ongoing
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input label="Start date" field="startDate" type="date" />

          {!value.isOngoing && (
            <Input label="End date" field="endDate" type="date" />
          )}
        </div>
      </div>

      <div className="space-y-3 border-t border-credora-border pt-5">
        <h3 className="text-sm font-semibold text-credora-text">
          External links
        </h3>

        <Input
          label="Project URL"
          field="projectUrl"
          placeholder="https://..."
          type="url"
        />

        <Input
          label="Repository URL"
          field="repositoryUrl"
          placeholder="https://..."
          type="url"
        />
      </div>
    </div>
  );
};

export default ProjectFields;
