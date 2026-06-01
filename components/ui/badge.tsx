import * as React from "react";
import { cn } from "@/lib/utils";
export function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div className={cn("inline-flex items-center rounded-full border-2 border-black bg-yellow-200 px-3 py-1 text-xs font-black shadow-brutalSm", className)} {...props} /> }
