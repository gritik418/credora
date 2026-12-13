"use client";

import { Award, ShieldCheck } from "lucide-react";
import { AchievementData } from "./post.types";

interface Props {
  value: AchievementData;
  onChange: (value: AchievementData) => void;
}

const inputClass =
  "w-full rounded-xl border border-credora-border bg-black/20 px-3.5 py-3 text-sm text-credora-text outline-none transition placeholder:text-credora-text-muted focus:border-credora-primary";

const labelClass =
  "mb-1.5 block text-xs font-medium text-credora-text-secondary";

const AchievementFields = ({ value, onChange }: Props) => {
  const update = <K extends keyof AchievementData>(
    key: K,
    val: AchievementData[K],
  ) => {
    onChange({ ...value, [key]: val });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3 rounded-xl border border-amber-500/15 bg-amber-500/4 p-3">
        <Award className="mt-0.5 shrink-0 text-amber-400" size={20} />

        <div>
          <p className="text-sm font-semibold text-credora-text">
            Celebrate your achievement
          </p>
          <p className="mt-1 text-xs text-credora-text-muted">
            Share a certification, award, recognition, or professional
            milestone.
          </p>
        </div>
      </div>

      <div>
        <label className={labelClass}>Achievement title *</label>
        <input
          value={value.title}
          onChange={(e) => update("title", e.target.value)}
          placeholder="e.g. Excellence in Research Award"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <textarea
          rows={3}
          value={value.description}
          onChange={(e) => update("description", e.target.value)}
          placeholder="Tell people about this achievement..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Category</label>
          <input
            value={value.category}
            onChange={(e) => update("category", e.target.value)}
            placeholder="Certification, Award, Recognition..."
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Field / Industry</label>
          <input
            value={value.field}
            onChange={(e) => update("field", e.target.value)}
            placeholder="Technology, Science..."
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Issuing organization</label>
          <input
            value={value.issuer}
            onChange={(e) => update("issuer", e.target.value)}
            placeholder="Organization name"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Achievement date</label>
          <input
            type="date"
            value={value.achievementDate}
            onChange={(e) => update("achievementDate", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="space-y-3 border-t border-credora-border pt-5">
        <div className="flex items-center gap-2">
          <ShieldCheck size={17} className="text-credora-primary" />
          <h3 className="text-sm font-semibold text-credora-text">
            Credential details
          </h3>
          <span className="text-[10px] text-credora-text-muted">Optional</span>
        </div>

        <div>
          <label className={labelClass}>Credential ID</label>
          <input
            value={value.credentialId}
            onChange={(e) => update("credentialId", e.target.value)}
            placeholder="Enter certificate ID"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Credential verification URL</label>
          <input
            type="url"
            value={value.credentialUrl}
            onChange={(e) => update("credentialUrl", e.target.value)}
            placeholder="https://..."
            className={inputClass}
          />
        </div>

        <p className="text-[11px] text-credora-text-muted">
          Upload your certificate or supporting proof in the attachments
          section. Uploaded credentials are not automatically verified by
          Credora.
        </p>
      </div>
    </div>
  );
};

export default AchievementFields;
