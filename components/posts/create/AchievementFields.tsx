"use client";

import { PostAchievementDto } from "@/features/post/dto/create-post.dto";
import { CreatePostFormData } from "@/features/post/post.interface";
import { Award, ShieldCheck } from "lucide-react";

interface Props {
  value: CreatePostFormData["achievement"];
  onChange: (value: PostAchievementDto) => void;
  errors?: Record<string, string>;
}

type AchievementField = keyof CreatePostFormData["achievement"];

const inputClass =
  "w-full rounded-xl border border-credora-border bg-black/20 px-3.5 py-3 text-sm text-credora-text outline-none transition placeholder:text-credora-text-muted focus:border-credora-primary";

const inputErrorClass = "border-red-500/60 focus:border-red-400";

const labelClass =
  "mb-1.5 block text-xs font-medium text-credora-text-secondary";

const getFieldError = (
  errors: Record<string, string> | undefined,
  field: AchievementField,
) => {
  if (!errors) return undefined;
  const key = `achievement.${field}`;
  return (
    errors[key] ??
    Object.entries(errors).find(([k]) => k.startsWith(`${key}.`))?.[1]
  );
};

interface AchievementInputProps {
  label: string;
  field: AchievementField;
  value: string;
  onChange: (field: AchievementField, val: string) => void;
  placeholder?: string;
  type?: string;
  hint?: string;
  error?: string;
}

const AchievementInput = ({
  label,
  field,
  value,
  onChange,
  placeholder,
  type = "text",
  hint,
  error,
}: AchievementInputProps) => (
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

const AchievementFields = ({ value, onChange, errors }: Props) => {
  const update = <K extends AchievementField>(
    key: K,
    val: PostAchievementDto[K],
  ) => {
    onChange({ ...value, [key]: val });
  };

  const descriptionError = getFieldError(errors, "description");

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3 rounded-xl border border-amber-500/15 bg-amber-500/4 p-3">
        <Award className="mt-0.5 shrink-0 text-amber-400" size={20} />

        <div>
          <p className="text-sm font-semibold text-credora-text">
            Celebrate your achievement
          </p>
          <p className="mt-1 text-xs text-zinc-400/80">
            Share a certification, award, recognition, or professional
            milestone.
          </p>
        </div>
      </div>

      <AchievementInput
        label="Achievement title *"
        field="title"
        value={value.title ?? ""}
        onChange={update}
        placeholder="e.g. Excellence in Research Award"
        hint="Required · Up to 100 characters."
        error={getFieldError(errors, "title")}
      />

      <div>
        <label className={labelClass}>Description</label>
        <textarea
          rows={3}
          value={value?.description ?? ""}
          onChange={(e) => update("description", e.target.value)}
          placeholder="Tell people about this achievement..."
          aria-invalid={Boolean(descriptionError)}
          className={`${inputClass} resize-none ${descriptionError ? inputErrorClass : ""}`}
        />
        <p className="mt-1.5 text-[11px] text-zinc-400/80">
          Optional · Up to 2,000 characters.
        </p>
        {descriptionError && (
          <p className="mt-1.5 text-xs text-red-400">{descriptionError}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <AchievementInput
          label="Category"
          field="category"
          value={value?.category ?? ""}
          onChange={update}
          placeholder="Certification, Award, Recognition..."
          error={getFieldError(errors, "category")}
        />

        <AchievementInput
          label="Field / Industry"
          field="field"
          value={value?.field ?? ""}
          onChange={update}
          placeholder="Technology, Science..."
          error={getFieldError(errors, "field")}
        />

        <AchievementInput
          label="Issuing organization"
          field="issuer"
          value={value?.issuer ?? ""}
          onChange={update}
          placeholder="Organization name"
          error={getFieldError(errors, "issuer")}
        />

        <AchievementInput
          label="Achievement date"
          field="achievementDate"
          value={value?.achievementDate ?? ""}
          onChange={update}
          type="date"
          error={getFieldError(errors, "achievementDate")}
        />
      </div>

      <div className="space-y-3 border-t border-credora-border pt-5">
        <div className="flex items-center gap-2">
          <ShieldCheck size={17} className="text-credora-primary" />
          <h3 className="text-sm font-semibold text-credora-text">
            Credential details
          </h3>
          <span className="text-[10px] text-zinc-400/80">Optional</span>
        </div>

        <AchievementInput
          label="Credential ID"
          field="credentialId"
          value={value?.credentialId ?? ""}
          onChange={update}
          placeholder="Enter certificate ID"
          error={getFieldError(errors, "credentialId")}
        />

        <AchievementInput
          label="Credential verification URL"
          field="credentialUrl"
          value={value?.credentialUrl ?? ""}
          onChange={update}
          type="url"
          placeholder="https://..."
          hint="Include https:// or http:// (e.g. https://credentials.example.com/verify)."
          error={getFieldError(errors, "credentialUrl")}
        />

        <p className="text-[11px] text-zinc-400/80">
          Upload your certificate or supporting proof in the attachments
          section. Uploaded credentials are not automatically verified by
          Credora.
        </p>
      </div>
    </div>
  );
};

export default AchievementFields;
