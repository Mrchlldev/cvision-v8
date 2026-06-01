import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-black text-sm font-bold transition-all disabled:pointer-events-none disabled:opacity-50 active:translate-x-1 active:translate-y-1 active:shadow-none", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground shadow-brutalSm hover:-translate-y-0.5",
      secondary: "bg-secondary text-secondary-foreground shadow-brutalSm hover:-translate-y-0.5",
      white: "bg-white text-black shadow-brutalSm hover:-translate-y-0.5",
      destructive: "bg-red-400 text-black shadow-brutalSm",
      ghost: "border-transparent bg-transparent shadow-none hover:bg-black/5"
    },
    size: { default: "h-11 px-5 py-2", sm: "h-9 px-3", lg: "h-13 px-7 text-base", icon: "h-10 w-10" }
  },
  defaultVariants: { variant: "default", size: "default" }
});
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = "Button";
export { Button, buttonVariants };
