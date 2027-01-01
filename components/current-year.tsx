'use client'

import { useEffect, useState } from 'react'

// The footer is built once and then served as it is, so a year written at
// build time goes stale every January. This starts from the built year, which
// matches the served page, and then corrects it in the browser.
export function CurrentYear({ builtYear }: { builtYear: number }) {
  const [year, setYear] = useState(builtYear)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return <>{year}</>
}
