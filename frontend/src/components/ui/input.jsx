import * as React from "react"

import { cn } from "@/lib/utils"

function Input({
  className,
  type,
  ...props
}) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-slate-500 selection:bg-primary/30 selection:text-primary-foreground border border-white/10 bg-slate-950/80 text-white shadow-sm shadow-black/20 flex h-11 w-full min-w-0 rounded-2xl px-4 py-3 text-base outline-none transition duration-200 ease-out",
        "focus:border-primary/50 focus:ring-2 focus:ring-primary/20",
        "aria-invalid:ring-destructive/20 aria-invalid:border-destructive",
        className
      )}
      {...props} />
  );
}

export { Input }
