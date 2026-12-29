import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { cn } from "@/lib/utils";

export const Command = React.forwardRef<React.ElementRef<typeof CommandPrimitive>, React.ComponentPropsWithoutRef<typeof CommandPrimitive>>(
  ({ className, ...props }, ref) => (
    <CommandPrimitive ref={ref} className={cn("flex w-full flex-col border-2 border-border bg-card text-card-foreground shadow-zeo-sm", className)} {...props} />
  ),
);
Command.displayName = "Command";

export const CommandInput = React.forwardRef<React.ElementRef<typeof CommandPrimitive.Input>, React.ComponentPropsWithoutRef<typeof CommandPrimitive.Input>>(
  ({ className, ...props }, ref) => (
    <CommandPrimitive.Input ref={ref} className={cn("h-11 border-b-2 border-border bg-card px-3 text-base placeholder:text-muted-foreground", className)} {...props} />
  ),
);
CommandInput.displayName = "CommandInput";

export const CommandList = React.forwardRef<React.ElementRef<typeof CommandPrimitive.List>, React.ComponentPropsWithoutRef<typeof CommandPrimitive.List>>(
  ({ className, ...props }, ref) => <CommandPrimitive.List ref={ref} className={cn("max-h-64 overflow-y-auto", className)} {...props} />,
);
CommandList.displayName = "CommandList";

export const CommandEmpty = (props: React.ComponentPropsWithoutRef<typeof CommandPrimitive.Empty>) => (
  <CommandPrimitive.Empty className="p-4 text-sm font-semibold uppercase" {...props} />
);

export const CommandItem = React.forwardRef<React.ElementRef<typeof CommandPrimitive.Item>, React.ComponentPropsWithoutRef<typeof CommandPrimitive.Item>>(
  ({ className, ...props }, ref) => (
    <CommandPrimitive.Item ref={ref} className={cn("cursor-pointer px-3 py-2 data-[selected=true]:bg-primary data-[selected=true]:text-primary-foreground", className)} {...props} />
  ),
);
CommandItem.displayName = "CommandItem";
