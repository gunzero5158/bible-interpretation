import { Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"

const sizeClasses = {
  sm: "size-4",
  md: "size-5",
  lg: "size-7",
} as const

interface SpinnerProps extends React.ComponentProps<"svg"> {
  size?: keyof typeof sizeClasses
}

function Spinner({ className, size = "sm", ...props }: SpinnerProps) {
  return (
    <Loader2Icon
      role="status"
      aria-label="Loading"
      className={cn("animate-spin", sizeClasses[size], className)}
      {...props}
    />
  )
}

export { Spinner }
