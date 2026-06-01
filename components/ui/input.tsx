import * as React from "react";
import { cn } from "@/lib/utils";
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => <input ref={ref} className={cn("h-11 w-full rounded-xl border-2 border-black bg-white px-3 py-2 text-sm font-semibold shadow-brutalSm outline-none focus:ring-2 focus:ring-yellow-300", className)} {...props} />);
Input.displayName = "Input";
