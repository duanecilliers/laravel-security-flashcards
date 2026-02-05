import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-mono font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-neon-green focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-neon-green bg-neon-green/10 text-neon-green",
        secondary:
          "border-neon-cyan bg-neon-cyan/10 text-neon-cyan",
        destructive:
          "border-red-500 bg-red-500/10 text-red-500",
        outline:
          "border-border text-foreground",
        purple:
          "border-neon-purple bg-neon-purple/10 text-neon-purple",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
