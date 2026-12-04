import { cn } from '@/lib/utils'

/** The GravidaLabs G, traced from the original logo as flat facets. x and y are where each facet slides in from. */
const facets = [
  { d: 'M520 0 870 193 670 290 308 103Z', fill: '#fdb827', x: 60, y: -90 },
  { d: 'M308 103 670 290 352 448 10 262Z', fill: '#f9741b', x: -50, y: -70 },
  { d: 'M10 262 352 448C305 478 290 530 290 570 290 600 296 624 308 645L10 438Z', fill: '#fb9a1e', x: -110, y: -20 },
  { d: 'M10 438 308 645C330 682 372 707 415 720L10 720Z', fill: '#ef3e3a', x: -120, y: 40 },
  { d: 'M10 720H435L565 800 418 950Z', fill: '#9b1fc4', x: -80, y: 90 },
  { d: 'M435 720 610 645 685 688 565 800Z', fill: '#c23bdd', x: 0, y: 50 },
  { d: 'M418 950 565 800 735 900 528 1016Z', fill: '#6a0fa8', x: 0, y: 120 },
  { d: 'M565 800 685 688 920 812 735 900Z', fill: '#5a2bc4', x: 80, y: 90 },
  { d: 'M455 550 770 393 920 475 760 562Z', fill: '#1fd3b0', x: 70, y: -60 },
  { d: 'M455 550 760 562 610 645Z', fill: '#1096b5', x: 30, y: 0 },
  { d: 'M610 645 760 562 920 475 685 688Z', fill: '#5c8fde', x: 60, y: 20 },
  { d: 'M920 475V812L685 688Z', fill: '#06afc6', x: 120, y: 30 },
]

export function LogoMark({ className, assemble = false }: { className?: string; assemble?: boolean }) {
  return (
    <svg viewBox="0 0 930 1016" className={cn('overflow-visible', className)} aria-hidden focusable="false">
      {facets.map((facet) => (
        <path
          key={facet.d}
          d={facet.d}
          fill={facet.fill}
          className={assemble ? 'facet' : undefined}
          style={assemble ? ({ '--from-x': `${facet.x}px`, '--from-y': `${facet.y}px` } as React.CSSProperties) : undefined}
        />
      ))}
    </svg>
  )
}
