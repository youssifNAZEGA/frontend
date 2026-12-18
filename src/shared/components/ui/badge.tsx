import * as React from "react"
import { cn } from "@/shared/lib/utils"

const badgeVariants = (props: {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "warning" | "info"
}) => {
  const { variant = "default" } = props
  return cn(
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus-ring-ring focus:ring-offset-2",
    variant === "default"
      && "border-transparent bg-primary text-on-primary hover:bg-primary/80",
    variant === "secondary"
      && "border-transparent bg-secondary text-on-secondary hover:bg-secondary/80",
    variant === "destructive"
      && "border-transparent bg-state-error text-on-error hover:bg-state-error/80",
    variant === "outline"
      && "border-border-default text-text-secondary hover:bg-surface-subtle",
    variant === "success"
      && "border-transparent bg-state-success/10 text-state-success",
    variant === "warning"
      && "border-transparent bg-state-warning/10 text-state-warning",
    variant === "info"
      && "border-transparent bg-state-info/10 text-state-info",
  )
}

interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    React.ComponentPropsWithRef<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(({ className, variant, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(badgeVariants({ variant }), className)}
    {...props}
  />
))
Badge.displayName = "Badge"

export { Badge, badgeVariants }
