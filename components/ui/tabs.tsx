"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
export function Tabs({ children, className }: React.HTMLAttributes<HTMLDivElement>) { return <div className={cn("space-y-4", className)}>{children}</div> }
export function TabsList({ children, className }: React.HTMLAttributes<HTMLDivElement>) { return <div className={cn("flex flex-wrap gap-2", className)}>{children}</div> }
export function TabsTrigger({ active, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & {active?: boolean}) { return <button className={cn("rounded-xl border-2 border-black px-4 py-2 font-black shadow-brutalSm", active ? "bg-primary" : "bg-white", className)} {...props} /> }
export function TabsContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div className={cn("", className)} {...props} /> }
