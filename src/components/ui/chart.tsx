"use client"

import * as React from "react"

export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode
    icon?: React.ComponentType
    color?: string
  }
>

/**
 * Lightweight placeholder kept for shadcn/ui module compatibility without bundling recharts.
 */
function ChartContainer({
  children,
  className,
}: React.ComponentProps<"div"> & { config?: ChartConfig }) {
  return <div className={className}>{children}</div>
}

function ChartTooltipContent() {
  return null
}

function ChartLegendContent() {
  return null
}

const ChartTooltip = ChartTooltipContent
const ChartLegend = ChartLegendContent
const ChartStyle = () => null

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
}
