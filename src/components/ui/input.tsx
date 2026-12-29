import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, type, ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn("h-11 w-full border-2 border-input bg-card px-3 text-base text-foreground placeholder:text-muted-foreground", className)}
    {...props}
  />
));
Input.displayName = "Input";
