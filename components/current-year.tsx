'use client'

import { useEffect, useState } from 'react'

// The footer is built once and then served as it is, so a year written at
// build time goes stale every January. This reads the year in the browser.
export function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear())

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return <span suppressHydrationWarning>{year}</span>
}
