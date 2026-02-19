import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ReactNode } from "react";

export function LinkToolTip({
  children,
  description,
  side = "right",
}: {
  children: ReactNode;
  description?: string;
  side?: "left" | "right" | "top" | "bottom";
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side={side} align="start">
        <p>{description ? description : "This is a Link"}</p>
      </TooltipContent>
    </Tooltip>
  );
}
