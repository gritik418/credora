"use client";

import { useEffect, useRef, useState } from "react";
import {
  Image as ImageIcon,
  Video,
  FileText,
  UploadCloud,
  X,
  Plus,
} from "lucide-react";

interface Props {
  files: File[];
  onChange: (files: File[]) => void;
  maxFiles?: number;
}

const MAX_SIZE = 25 * 1024 * 1024;

const MediaUploader = ({ files, onChange, maxFiles = 10 }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previews, setPreviews] = useState<{ file: File; url: string }[]>([]);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const items = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));

    Promise.resolve().then(() => {
      if (!cancelled) {
        setPreviews(items);
      }
    });

    return () => {
      cancelled = true;
      items.forEach((item) => URL.revokeObjectURL(item.url));
    };
  }, [files]);

  const addFiles = (selected: FileList | File[]) => {
    setError("");

    const incoming = Array.from(selected);
    const valid: File[] = [];

    for (const file of incoming) {
      if (
        !file.type.startsWith("image/") &&
        !file.type.startsWith("video/") &&
        file.type !== "application/pdf" &&
        !file.type.includes("document") &&
        !file.type.includes("msword") &&
        !file.type.includes("officedocument")
      ) {
        setError(`${file.name} is not a supported file.`);
        continue;
      }

      if (file.size > MAX_SIZE) {
        setError(`${file.name} exceeds the 25 MB limit.`);
        continue;
      }

      if (files.length + valid.length >= maxFiles) {
        setError(`You can upload up to ${maxFiles} files.`);
        break;
      }

      valid.push(file);
    }

    if (valid.length) {
      onChange([...files, ...valid]);
    }

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const removeFile = (index: number) => {
    onChange(files.filter((_, i) => i !== index));
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith("video/")) return Video;
    if (file.type.startsWith("image/")) return ImageIcon;
    return FileText;
  };

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*,video/*,.pdf,.doc,.docx"
        className="hidden"
        onChange={(e) => {
          if (e.target.files) addFiles(e.target.files);
        }}
      />

      {previews.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {previews.map((item, index) => {
            const { file, url } = item;
            const Icon = getFileIcon(file);
            const isImage = file.type.startsWith("image/");
            const isVideo = file.type.startsWith("video/");

            return (
              <div
                key={`${file.name}-${index}`}
                className="group relative overflow-hidden rounded-xl border border-credora-border bg-black/20"
              >
                {isImage ? (
                  <img
                    src={url}
                    alt={file.name}
                    className="aspect-square w-full object-cover"
                  />
                ) : isVideo ? (
                  <video
                    src={url}
                    className="aspect-square w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-square flex-col items-center justify-center gap-2 p-3">
                    <Icon size={32} className="text-credora-primary" />
                    <span className="max-w-full truncate text-xs text-credora-text-secondary">
                      {file.name}
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  aria-label="Remove file"
                  className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-white opacity-100 transition hover:bg-red-500 sm:opacity-0 sm:group-hover:opacity-100"
                >
                  <X size={14} />
                </button>

                <div className="truncate border-t border-credora-border px-2 py-1.5 text-[10px] text-credora-text-muted">
                  {file.name}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {files.length < maxFiles && (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            addFiles(e.dataTransfer.files);
          }}
          className={`flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-6 transition ${
            dragging
              ? "border-credora-primary bg-credora-primary/10"
              : "border-credora-border bg-white/1.5 hover:border-credora-primary/50 hover:bg-white/3"
          }`}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-credora-primary/10 text-credora-primary">
            {files.length ? <Plus size={20} /> : <UploadCloud size={22} />}
          </div>

          <span className="text-sm font-medium text-credora-text">
            {files.length ? "Add more files" : "Upload media or documents"}
          </span>

          <span className="text-center text-xs text-credora-text-muted">
            Drag and drop or browse files · Up to 25 MB each
          </span>

          <div className="flex flex-wrap justify-center gap-3 text-[10px] text-credora-text-muted">
            <span className="flex items-center gap-1">
              <ImageIcon size={12} /> Images
            </span>
            <span className="flex items-center gap-1">
              <Video size={12} /> Videos
            </span>
            <span className="flex items-center gap-1">
              <FileText size={12} /> Documents
            </span>
          </div>
        </button>
      )}

      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
};

export default MediaUploader;
