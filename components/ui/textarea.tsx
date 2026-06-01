import * as React from "react";
import { cn } from "@/lib/utils";
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => <textarea ref={ref} className={cn("min-h-[110px] w-full rounded-xl border-2 border-black bg-white px-3 py-2 text-sm font-semibold shadow-brutalSm outline-none focus:ring-2 focus:ring-yellow-300", className)} {...props} />);
Textarea.displayName = "Textarea";
