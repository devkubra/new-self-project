import { useEffect, useState } from "react";
import { AlertCircle, Download, Share2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { ResourceFile } from "@/types/resource-center";
import { buildShareText, copyAndToast } from "./share-helper";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  file: ResourceFile;
  categoryName: string;
}

const TYPE_LABEL = {
  pdf: "PDF",
  xlsx: "Spreadsheet",
  pptx: "Presentation",
  video: "Video",
} as const;

export function FilePreviewDialog({ open, onOpenChange, file, categoryName }: Props) {
  const [loading, setLoading] = useState(true);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    setErrored(false);
    const t = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(t);
  }, [open, file.id]);

  const previewSrc =
    file.type === "video"
      ? file.url
      : `https://docs.google.com/viewer?url=${encodeURIComponent(file.url)}&embedded=true`;

  function handleShare() {
    copyAndToast(buildShareText(categoryName, file.name, file.url));
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[100dvh] w-screen max-w-none flex-col gap-0 rounded-none border-0 p-0 sm:h-[90vh] sm:max-w-[90vw] sm:rounded-md sm:border">
        <DialogHeader className="flex flex-row items-center gap-3 border-b px-5 py-4">
          <div className="min-w-0 flex-1">
            <DialogTitle className="truncate text-base">{file.name}</DialogTitle>
            <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="muted" className="text-[10px]">
                {TYPE_LABEL[file.type]}
              </Badge>
              <span>{categoryName}</span>
            </div>
          </div>
        </DialogHeader>

        <div className="relative flex-1 overflow-hidden bg-muted/30">
          {loading && !errored && (
            <div className="absolute inset-0 flex items-center justify-center p-6">
              <Skeleton className="h-full w-full" />
            </div>
          )}
          {errored ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
              <AlertCircle className="h-10 w-10 text-danger" />
              <div>
                <p className="font-medium">Preview couldn't load</p>
                <p className="text-sm text-muted-foreground">
                  The viewer failed to fetch this file. You can still download it directly.
                </p>
              </div>
              <Button asChild>
                <a href={file.url} download target="_blank" rel="noreferrer">
                  <Download className="h-4 w-4" /> Download file
                </a>
              </Button>
            </div>
          ) : (
            <iframe
              key={file.id}
              src={previewSrc}
              title={file.name}
              onLoad={() => setLoading(false)}
              onError={() => {
                setErrored(true);
                setLoading(false);
              }}
              className="h-full w-full border-0"
              allow="fullscreen"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t bg-background px-5 py-3">
          <Button variant="outline" onClick={handleShare}>
            <Share2 className="h-4 w-4" /> Share
          </Button>
          <Button asChild>
            <a href={file.url} download target="_blank" rel="noreferrer">
              <Download className="h-4 w-4" /> Download
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
