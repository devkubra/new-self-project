import { useState } from "react";
import { Download, FileText, Play, Presentation, Sheet, Share2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatDate } from "@/lib/utils";
import type { FileType, ResourceFile } from "@/types/resource-center";
import { FilePreviewDialog } from "./file-preview-dialog";
import { buildShareText, copyAndToast } from "./share-helper";

// File-type swatches are prompt-mandated and intentionally outside the brand palette.
const TYPE_STYLES: Record<FileType, { wrap: string; icon: string; label: string }> = {
  pdf: { wrap: "bg-red-50 border-red-200", icon: "text-red-600", label: "PDF" },
  xlsx: { wrap: "bg-green-50 border-green-200", icon: "text-green-600", label: "XLSX" },
  pptx: { wrap: "bg-orange-50 border-orange-200", icon: "text-orange-600", label: "PPTX" },
  video: { wrap: "bg-purple-50 border-purple-200", icon: "text-purple-600", label: "Video" },
};

const TYPE_ICON: Record<FileType, typeof FileText> = {
  pdf: FileText,
  xlsx: Sheet,
  pptx: Presentation,
  video: Play,
};

interface FileCardProps {
  file: ResourceFile;
  categoryName: string;
}

export function FileCard({ file, categoryName }: FileCardProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const styles = TYPE_STYLES[file.type];
  const Icon = TYPE_ICON[file.type];

  function handleShare() {
    copyAndToast(buildShareText(categoryName, file.name, file.url));
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
        <div
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-md border",
            styles.wrap,
          )}
        >
          <Icon className={cn("h-5 w-5", styles.icon)} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate font-medium">{file.name}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <Badge variant="muted" className="text-[10px]">
              {styles.label}
            </Badge>
            {file.size && <span>{file.size}</span>}
            {file.duration && <span>{file.duration}</span>}
            <span>Uploaded {formatDate(file.uploadedAt)}</span>
          </div>
          {file.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {file.tags.map((t) => (
                <Badge key={t} variant="outline" className="text-[10px]">
                  {t}
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 sm:flex-nowrap">
          <Button variant="outline" size="sm" onClick={() => setPreviewOpen(true)}>
            Preview
          </Button>
          <Button variant="outline" size="sm" onClick={handleShare}>
            <Share2 className="h-3.5 w-3.5" /> Share
          </Button>
          <Button variant="default" size="sm" asChild>
            <a href={file.url} download target="_blank" rel="noreferrer">
              <Download className="h-3.5 w-3.5" /> Download
            </a>
          </Button>
        </div>
      </CardContent>

      <FilePreviewDialog
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        file={file}
        categoryName={categoryName}
      />
    </Card>
  );
}
