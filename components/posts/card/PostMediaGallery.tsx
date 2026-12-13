"use client";

import Image from "next/image";
import { FileText, Download, Play } from "lucide-react";
import { PostMediaType } from "@/features/post/post.interface";
import type { PostMedia } from "@/features/post/post.interface";

interface Props {
  media: PostMedia[];
}

const PostMediaGallery = ({ media }: Props) => {
  if (!media?.length) return null;

  const sortedMedia = [...media].sort(
    (a, b) => (a.position ?? 0) - (b.position ?? 0),
  );

  return (
    <div
      className={`mt-5 grid gap-2 overflow-hidden rounded-xl ${
        sortedMedia.length === 1
          ? "grid-cols-1"
          : sortedMedia.length === 2
            ? "grid-cols-2"
            : "grid-cols-2"
      }`}
    >
      {sortedMedia.map((item) => {
        if (item.type === PostMediaType.IMAGE) {
          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block min-h-48 overflow-hidden bg-credora-surface-elevated"
            >
              <Image
                src={item.url}
                alt={item.fileName || "Post attachment"}
                width={900}
                height={700}
                unoptimized
                className="h-full max-h-130 w-full object-cover"
              />
            </a>
          );
        }

        if (item.type === PostMediaType.VIDEO) {
          return (
            <video
              key={item.id}
              src={item.url}
              controls
              preload="metadata"
              className="max-h-130 min-h-48 w-full rounded-lg bg-black object-contain"
            />
          );
        }

        return (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            download={item.fileName}
            className="flex min-w-0 items-center gap-3 rounded-xl border border-credora-border bg-credora-surface-elevated p-4 transition hover:border-credora-primary/40"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-credora-primary-soft text-credora-primary">
              <FileText size={21} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-credora-text">
                {item.fileName || "Document"}
              </p>
              <p className="mt-1 text-xs text-credora-text-muted">
                {item.fileSize
                  ? `${(item.fileSize / (1024 * 1024)).toFixed(2)} MB`
                  : "Document attachment"}
              </p>
            </div>

            <Download size={17} className="shrink-0 text-credora-text-muted" />
          </a>
        );
      })}
    </div>
  );
};

export default PostMediaGallery;
