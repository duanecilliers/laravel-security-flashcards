import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-mono font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-green focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 btn-cyber",
  {
    variants: {
      variant: {
        default:
          "bg-neon-green text-background hover:bg-neon-green/90 glow-green",
        destructive:
          "bg-red-600 text-white hover:bg-red-700",
        outline:
          "border border-neon-green text-neon-green hover:bg-neon-green/10",
        secondary:
          "bg-neon-cyan text-background hover:bg-neon-cyan/90 glow-cyan",
        ghost:
          "text-foreground hover:bg-card hover:text-neon-green",
        link:
          "text-neon-green underline-offset-4 hover:underline",
        success:
          "bg-neon-green/20 text-neon-green border border-neon-green hover:bg-neon-green/30",
        missed:
          "bg-red-600/20 text-red-500 border border-red-500 hover:bg-red-600/30",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
