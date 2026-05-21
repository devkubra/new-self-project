import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export type FileTypeFilter = "all" | "pdf" | "xlsx" | "pptx" | "video";
export type FileSort = "latest" | "alpha";

interface Props {
  typeFilter: FileTypeFilter;
  onTypeFilterChange: (v: FileTypeFilter) => void;
  sort: FileSort;
  onSortChange: (v: FileSort) => void;
  query: string;
  onQueryChange: (v: string) => void;
}

export function FileFilterBar({
  typeFilter,
  onTypeFilterChange,
  sort,
  onSortChange,
  query,
  onQueryChange,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ToggleGroup
        type="single"
        value={typeFilter}
        onValueChange={(v) => v && onTypeFilterChange(v as FileTypeFilter)}
      >
        <ToggleGroupItem value="all">All</ToggleGroupItem>
        <ToggleGroupItem value="pdf">PDF</ToggleGroupItem>
        <ToggleGroupItem value="xlsx">Excel</ToggleGroupItem>
        <ToggleGroupItem value="pptx">PPT</ToggleGroupItem>
        <ToggleGroupItem value="video">Video</ToggleGroupItem>
      </ToggleGroup>

      <Select value={sort} onValueChange={(v) => onSortChange(v as FileSort)}>
        <SelectTrigger className="h-9 w-[160px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="latest">Latest first</SelectItem>
          <SelectItem value="alpha">A–Z</SelectItem>
        </SelectContent>
      </Select>

      <div className="relative ml-auto w-full max-w-xs">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search within category…"
          className="h-9 pl-9"
        />
      </div>
    </div>
  );
}
