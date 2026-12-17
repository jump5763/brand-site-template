"use client";

import { Plus } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Image } from "@/components/ui/Image";
import type { BoundImageMedia } from "@/components/ui/Image";
import { cn } from "@/lib/utils";

export type ItemImageZoomProps = {
  media: BoundImageMedia;
  itemName: string;
  className?: string;
};

export default function ItemImageZoom({
  media,
  itemName,
  className,
}: ItemImageZoomProps) {
  return (
    <Dialog>
      <DialogTrigger
        aria-label={`View a larger photo of ${itemName}`}
        className={cn(
          "inline-flex size-[44px] items-center justify-center rounded-full bg-card text-primary shadow-[0_1px_2px_rgba(29,29,31,0.10),0_2px_8px_rgba(29,29,31,0.06)] transition-colors duration-200 hover:bg-secondary",
          className,
        )}
      >
        <Plus className="size-[20px]" aria-hidden="true" />
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-w-[min(92vw,1200px)] gap-0 overflow-hidden rounded-[16px] border-border bg-background p-0 [&>button]:right-[12px] [&>button]:top-[12px] [&>button]:flex [&>button]:size-[44px] [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full [&>button]:bg-card [&>button]:opacity-100 [&>button_svg]:size-[20px]"
      >
        <DialogTitle className="sr-only">{itemName}</DialogTitle>
        <Image
          media={media}
          className="max-h-[86dvh] w-full object-contain"
        />
      </DialogContent>
    </Dialog>
  );
}
