import * as React from "react";
import { cn } from "@/lib/utils";
export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(({ className, children, ...props }, ref) => <select ref={ref} className={cn("h-11 w-full rounded-xl border-2 border-black bg-white px-3 py-2 text-sm font-black shadow-brutalSm outline-none", className)} {...props}>{children}</select>);
Select.displayName = "Select";
