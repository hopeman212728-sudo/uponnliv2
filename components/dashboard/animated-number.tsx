"use client"

import { useEffect, useState } from "react"

interface AnimatedNumberProps {
  value: number
  decimals?: number
}

export default function AnimatedNumber({ value, decimals = 2 }: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    let start = 0
    const end = value
    const duration = 1000
    const increment = end / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setDisplayValue(end)
        clearInterval(timer)
      } else {
        setDisplayValue(start)
      }
    }, 16)

    return () => clearInterval(timer)
  }, [value])

  return <>{displayValue.toFixed(decimals)}</>
}
