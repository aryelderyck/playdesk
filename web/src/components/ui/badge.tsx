import type { ComponentProps } from "react";

export function Badge({ className = "", ...props }: ComponentProps<"span">) {
  return <span className={`rounded-full bg-muted px-2 py-0.5 text-xs font-medium ${className}`} {...props} />;
}
