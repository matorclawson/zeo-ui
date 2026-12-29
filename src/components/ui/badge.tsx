import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center border-2 border-border px-2 py-0.5 text-xs font-bold uppercase tracking-wider", {
  variants: {
    variant: {
      accent: "bg-primary text-primary-foreground",
      soft: "bg-accent text-accent-foreground",
      ink: "bg-secondary text-secondary-foreground",
      outline: "bg-card text-card-foreground",
    },
  },
  defaultVariants: { variant: "outline" },
});

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
