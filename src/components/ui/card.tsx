
import * as React from "react"
import { Slot } from "@radix-ui/react-slot" // Import Slot
import { cn } from "@/lib/utils"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border bg-card text-card-foreground shadow-sm",
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

// Modify CardTitle to handle asChild
const CardTitle = React.forwardRef<
  HTMLDivElement, // Still renders a div by default or the child's element
  React.HTMLAttributes<HTMLDivElement> & { asChild?: boolean } // Add asChild to props type
>(({ className, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "div" // Use Slot if asChild is true
  return (
    <Comp // Use Comp (which will be Slot or div)
      ref={ref}
      className={cn(
        "text-2xl font-semibold leading-none tracking-tight", // Default CardTitle styles
        className
      )}
      {...props} // Pass down all props, including children
    />
  )
})
CardTitle.displayName = "CardTitle"


const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
