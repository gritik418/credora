"use client";

import {
  selectConnectionRequests,
  selectSentConnectionRequestIds,
} from "@/features/connection-request/connection-request.selectors";
import { selectConnectedUserIds } from "@/features/connection/connection.selectors";
import { DiscoveredPersonDto } from "@/features/discover/discover.interface";
import { useAppSelector } from "@/store/hooks";
import { useConnectionActions } from "@/store/hooks/connections/useConnectionActions";
import {
  BadgeCheck,
  Check,
  Clock,
  Handshake,
  MapPin,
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
  const incomingConnectionRequests = useAppSelector(selectConnectionRequests);

  const {
    isSendingRequest,
    isAcceptingRequest,
    sendConnectionRequest,
    acceptConnectionRequest,
  } = useConnectionActions();

  const connectionRequest = incomingConnectionRequests.find(
    (connectionRequest) => connectionRequest.senderId === person?.id,
  );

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

        <div className="min-w-0 flex-1 pt-1.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-(--org-text)">
                {person.name}
              </h3>

              <p className="mt-0.5 truncate text-xs text-(--org-text-muted)">
                @{person.username}
              </p>
            </div>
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
            ?.slice(
              0,
              person.mutualConnections.length > 3
                ? 3
                : person.mutualConnections.length,
            )
            .map((connection) => {
              return connection.avatar ? (
                <img
                  key={connection.id}
                  src={connection.avatar}
                  alt=""
                  className="h-5 w-5 text-(--org-surface) rounded-full border-2 border-(--org-surface) object-cover"
                />
              ) : (
                <div
                  key={connection.id}
                  className="h-5 w-5 flex items-center justify-center text-(--org-surface) bg-amber-100 rounded-full border-2 border-(--org-surface) object-cover"
                >
                  <User size={10} />
                </div>
              );
            })}
        </div>
        <span className="min-w-0 flex-1 truncate text-[10px] text-(--org-text-muted)">
          {person.mutualConnections.length > 0
            ? `${person.mutualConnections.length} mutual connection${person.mutualConnections.length === 1 ? "" : "s"}`
            : "Grow your network"}
        </span>

        <div className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition org-primary-button">
          {outgoingConnectionRequests.includes(person.id) ? (
            <>
              <Clock size={13} />
              Requested
            </>
          ) : connectionRequest ? (
            <button
              onClick={() =>
                acceptConnectionRequest({
                  connectionRequestId: connectionRequest.id,
                })
              }
              disabled={isAcceptingRequest}
              className="flex gap-1 items-center cursor-pointer justify-center"
            >
              {isAcceptingRequest ? (
                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white" />
              ) : (
                <>
                  <Handshake size={13} />
                  Accept
                </>
              )}
            </button>
          ) : connectedUserIds.includes(person.id) ? (
            <>
              <Check size={13} />
              Connected
            </>
          ) : (
            <button
              onClick={() =>
                sendConnectionRequest({
                  receiverId: person.id,
                })
              }
              disabled={isSendingRequest}
              className="flex gap-1 cursor-pointer items-center justify-center"
            >
              {isSendingRequest ? (
                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white" />
              ) : (
                <>
                  <UserPlus size={13} />
                  Connect
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
