import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn("min-h-28 w-full border-2 border-input bg-card px-3 py-2 text-base text-foreground placeholder:text-muted-foreground", className)}
    {...props}
  />
));
Textarea.displayName = "Textarea";
