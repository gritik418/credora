"use client";

import { selectSentConnectionRequestIds } from "@/features/connection-request/connection-request.selectors";
import { selectConnectedUserIds } from "@/features/connection/connection.selectors";
import { DiscoveredPersonDto } from "@/features/discover/discover.interface";
import { useAppSelector } from "@/store/hooks";
import {
  BadgeCheck,
  Check,
  MapPin,
  MoreHorizontal,
  User,
  UserPlus,
} from "lucide-react";

type PersonCardProps = {
  person: DiscoveredPersonDto;
  compact?: boolean;
};

export default function PersonCard({
  person,
  compact = false,
}: PersonCardProps) {
  const outgoingConnectionRequests = useAppSelector(
    selectSentConnectionRequestIds,
  );
  const connectedUserIds = useAppSelector(selectConnectedUserIds);

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-(--org-border) bg-(--org-surface) p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-(--org-border-hover) hover:bg-(--org-surface-hover) sm:p-5">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-indigo-400/25 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="flex items-start gap-3">
        {person?.avatar ? (
          <div className="relative shrink-0">
            <img
              src={person.avatar}
              alt={person.name}
              className="h-14 w-14 rounded-2xl border border-white/8 object-cover"
            />

            {person.isVerified && (
              <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-(--org-surface) bg-(--org-surface)">
                <BadgeCheck size={15} className="text-indigo-400" />
              </span>
            )}
          </div>
        ) : (
          <div className="relative shrink-0">
            <div className="h-14 w-14 rounded-2xl border border-white/8 bg-amber-100 text-amber-500 flex items-center justify-center">
              <User size={20} />
            </div>

            {person.isVerified && (
              <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-(--org-surface) bg-(--org-surface)">
                <BadgeCheck size={15} className="text-indigo-400" />
              </span>
            )}
          </div>
        )}

        <div className="min-w-0 flex-1 pt-0.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-(--org-text)">
                {person.name}
              </h3>

              <p className="mt-0.5 truncate text-xs text-(--org-text-muted)">
                @{person.username}
              </p>
            </div>

            <button
              type="button"
              aria-label={`More options for ${person.name}`}
              className="rounded-lg p-1 text-(--org-text-muted) transition hover:bg-white/6 hover:text-white"
            >
              <MoreHorizontal size={18} />
            </button>
          </div>
        </div>
      </div>

      <p className="mt-4 min-h-10 text-sm leading-5 text-(--org-text-secondary)">
        {person?.headline}
      </p>

      <div className="mt-2 flex items-center gap-1.5 text-xs text-(--org-text-muted)">
        <MapPin size={13} className="shrink-0" />
        <span className="truncate">
          {person?.location.city}
          {person.location.city && person.location.state && ","}{" "}
          {person.location.state}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {person?.skills?.slice(0, compact ? 2 : 3).map((skill) => (
          <span
            key={skill.id}
            className="rounded-lg border border-white/6 bg-white/2.5 px-2 py-1 text-[10px] text-(--org-text-secondary)"
          >
            {skill.name}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-(--org-border) pt-4">
        <div className="flex -space-x-2">
          {person.mutualConnections
            ?.slice(0, person.mutualConnections.length > 0 ? 3 : 0)
            .map((connection) => (
              <img
                key={connection.id}
                src={connection.avatar}
                alt=""
                className="h-5 w-5 rounded-full border-2 border-(--org-surface) object-cover"
              />
            ))}
        </div>

        <span className="min-w-0 flex-1 truncate text-[10px] text-(--org-text-muted)">
          {person.mutualConnections.length > 0
            ? `${person.mutualConnections} mutual connections`
            : "Grow your network"}
        </span>

        <button
          type="button"
          // onClick={handleConnection}
          className={`flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition ${
            status === "pending"
              ? "border border-amber-400/20 bg-amber-400/7 text-amber-300 hover:bg-amber-400/10"
              : status === "connected"
                ? "border border-emerald-400/20 bg-emerald-400/7 text-emerald-300"
                : "org-primary-button"
          }`}
        >
          {outgoingConnectionRequests.includes(person.id) ? (
            <>
              <Check size={13} />
              Requested
            </>
          ) : connectedUserIds.includes(person.id) ? (
            <>
              <Check size={13} />
              Connected
            </>
          ) : (
            <button className="flex gap-1 items-center justify-center">
              <UserPlus size={13} />
              Connect
            </button>
          )}
        </button>
      </div>
    </article>
  );
}
