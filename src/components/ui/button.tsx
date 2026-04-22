import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-slate-600 text-slate-200 hover:bg-slate-500 shadow-lg shadow-slate-700/25",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-slate-500/20 bg-slate-700/10 hover:bg-slate-700/20 hover:border-slate-500/30 text-slate-300",
        secondary: "bg-slate-700/50 text-slate-300 hover:bg-slate-700",
        ghost: "hover:bg-slate-700/20 hover:text-slate-200 text-slate-400",
        link: "text-slate-400 underline-offset-4 hover:underline",
        premium: "bg-gradient-to-r from-slate-600 via-slate-500 to-slate-600 text-slate-200 hover:shadow-xl hover:shadow-slate-700/30 hover:scale-[1.02] bg-[length:200%_100%] hover:bg-right",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 rounded-xl px-4",
        lg: "h-14 rounded-2xl px-10 text-base",
        xl: "h-16 rounded-2xl px-12 text-lg",
        icon: "h-10 w-10 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };