"use client";

import {
  Archive,
  Check,
  ChevronRight,
  Globe,
  Lock,
  MessageCircle,
  MoreVerticalIcon,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
  PostCommentPermission,
  PostVisibility,
} from "@/features/post/post.interface";

interface Props {
  visibility: PostVisibility;
  commentPermission: PostCommentPermission;

  onVisibilityChange: (value: PostVisibility) => void;
  onCommentPermissionChange: (value: PostCommentPermission) => void;

  onArchive?: () => void;
  onMoveToTrash?: () => void;
}

const visibilityOptions = [
  {
    value: PostVisibility.PUBLIC,
    label: "Public",
    description: "Anyone can see this post",
    icon: Globe,
  },
  {
    value: PostVisibility.CONNECTIONS,
    label: "Connections",
    description: "Only your connections",
    icon: Users,
  },
  {
    value: PostVisibility.PRIVATE,
    label: "Only me",
    description: "Only you can see this post",
    icon: Lock,
  },
];

const commentOptions = [
  {
    value: PostCommentPermission.EVERYONE,
    label: "Everyone",
    description: "Anyone can comment",
  },
  {
    value: PostCommentPermission.CONNECTIONS,
    label: "Connections",
    description: "Only connections can comment",
  },
  {
    value: PostCommentPermission.NO_ONE,
    label: "No one",
    description: "Comments are disabled",
  },
];

export default function PostOptionsPortal({
  visibility,
  commentPermission,
  onVisibilityChange,
  onCommentPermissionChange,
  onArchive,
  onMoveToTrash,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState<"visibility" | "comments" | null>(
    null,
  );

  const [position, setPosition] = useState({
    top: 0,
    left: 0,
  });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = () => {
    setOpen(false);
    setSubmenu(null);
  };

  const toggle = () => {
    if (open) {
      close();
      return;
    }

    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const width = 280;
    const height = 390;

    const left = Math.max(
      8,
      Math.min(rect.right - width, window.innerWidth - width - 8),
    );

    const top =
      rect.bottom + height + 8 <= window.innerHeight
        ? rect.bottom + 8
        : Math.max(8, rect.top - height - 8);

    setPosition({ top, left });
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;

    const handleOutside = (event: PointerEvent) => {
      const target = event.target as Node;

      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }

      close();
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    const handleScroll = () => close();

    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleKey);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleScroll);

    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleKey);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleScroll);
    };
  }, [open]);

  const selectVisibility = (value: PostVisibility) => {
    onVisibilityChange(value);
    close();
  };

  const selectCommentPermission = (value: PostCommentPermission) => {
    onCommentPermissionChange(value);
    close();
  };

  const OptionRow = ({
    icon: Icon,
    label,
    description,
    selected,
    onClick,
  }: {
    icon?: React.ElementType;
    label: string;
    description?: string;
    selected?: boolean;
    onClick: () => void;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left transition hover:bg-white/5"
    >
      {Icon && <Icon size={17} className="shrink-0 text-white/60" />}

      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-white">{label}</p>
        {description && (
          <p className="mt-0.5 text-xs text-white/40">{description}</p>
        )}
      </div>

      {selected && <Check size={16} className="shrink-0 text-blue-400" />}
    </button>
  );

  if (!mounted) {
    return (
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        className="rounded-lg p-2 text-white/50 hover:bg-white/10 hover:text-white"
      >
        <X size={18} />
      </button>
    );
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-label="Post options"
        aria-expanded={open}
        className="rounded-lg p-2 cursor-pointer text-white/50 transition hover:bg-white/10 hover:text-white"
      >
        <span className="text-sm leading-none">
          <MoreVerticalIcon size={16} />
        </span>
      </button>

      {open &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
              width: 280,
              zIndex: 2147483647,
            }}
            className="max-h-[min(420px,calc(100vh-16px))] overflow-y-auto rounded-xl border border-white/10 bg-[#171717] p-2 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2">
              <span className="text-sm font-semibold text-white">
                Post options
              </span>

              <button
                type="button"
                onClick={close}
                className="rounded-md cursor-pointer p-1 text-white/40 hover:bg-white/10 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="my-1 border-t border-white/10" />

            {/* Visibility */}
            <p className="px-3 pt-2 text-[10px] font-semibold uppercase tracking-wider text-white/35">
              Audience
            </p>

            {submenu === "visibility" ? (
              <>
                <button
                  onClick={() => setSubmenu(null)}
                  className="flex items-center gap-2 px-3 py-2 text-xs text-white/50 hover:text-white"
                >
                  <ChevronRight size={14} className="rotate-180" />
                  Back
                </button>

                {visibilityOptions.map((option) => (
                  <OptionRow
                    key={option.value}
                    icon={option.icon}
                    label={option.label}
                    description={option.description}
                    selected={visibility === option.value}
                    onClick={() => selectVisibility(option.value)}
                  />
                ))}
              </>
            ) : (
              <button
                type="button"
                onClick={() => setSubmenu("visibility")}
                className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-white/5"
              >
                <Globe size={17} className="text-white/60" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-white">Who can see this?</p>
                  <p className="text-xs text-white/40">
                    {
                      visibilityOptions.find(
                        (item) => item.value === visibility,
                      )?.label
                    }
                  </p>
                </div>
                <ChevronRight size={16} className="text-white/40" />
              </button>
            )}

            <div className="my-2 border-t border-white/10" />

            {/* Comment permissions */}
            <p className="px-3 pt-1 text-[10px] font-semibold uppercase tracking-wider text-white/35">
              Engagement
            </p>

            {submenu === "comments" ? (
              <>
                <button
                  onClick={() => setSubmenu(null)}
                  className="flex items-center gap-2 px-3 py-2 text-xs text-white/50 hover:text-white"
                >
                  <ChevronRight size={14} className="rotate-180" />
                  Back
                </button>

                {commentOptions.map((option) => (
                  <OptionRow
                    key={option.value}
                    label={option.label}
                    description={option.description}
                    selected={commentPermission === option.value}
                    onClick={() => selectCommentPermission(option.value)}
                  />
                ))}
              </>
            ) : (
              <button
                type="button"
                onClick={() => setSubmenu("comments")}
                className="flex cursor-pointer w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-white/5"
              >
                <MessageCircle size={17} className="text-white/60" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-white">Who can comment?</p>
                  <p className="text-xs text-white/40">
                    {
                      commentOptions.find(
                        (item) => item.value === commentPermission,
                      )?.label
                    }
                  </p>
                </div>
                <ChevronRight size={16} className="text-white/40" />
              </button>
            )}

            <div className="my-2 border-t border-white/10" />

            {/* Post management */}
            <p className="px-3 pt-1 text-[10px] font-semibold uppercase tracking-wider text-white/35">
              Manage post
            </p>

            {onArchive && (
              <OptionRow
                icon={Archive}
                label="Archive post"
                onClick={() => {
                  close();
                  onArchive();
                }}
              />
            )}

            {onMoveToTrash && (
              <OptionRow
                icon={Trash2}
                label="Move to trash"
                onClick={() => {
                  onMoveToTrash();
                  close();
                }}
              />
            )}
          </div>,
          document.body,
        )}
    </>
  );
}
