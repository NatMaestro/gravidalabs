'use client'

import { animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'

function Metric({
  value,
  suffix,
  label,
}: {
  value: number
  suffix?: string
  label: string
}) {
  const [display, setDisplay] = useState(0)
  const started = useRef(false)
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    const ctrl = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => ctrl.stop()
  }, [inView, value])

  return (
    <div ref={ref} className="rounded-2xl border border-border/60 bg-card/60 p-6 text-center shadow-sm backdrop-blur-sm transition-colors hover:border-primary/30">
      <div className="font-display text-4xl font-bold tabular-nums tracking-tight text-foreground md:text-5xl">
        {display}
        {suffix ? <span className="text-primary">{suffix}</span> : null}
      </div>
      <div className="mt-2 text-sm font-medium text-muted-foreground">{label}</div>
    </div>
  )
}

export function AnimatedMetrics() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <Metric value={120} suffix="+" label="Shipped product releases" />
      <Metric value={48} suffix="+" label="Enterprise integrations" />
      <Metric value={3500} suffix="+" label="Academy learner hours / yr" />
      <Metric value={11} suffix="" label="Years shipping production code" />
    </div>
  )
}
