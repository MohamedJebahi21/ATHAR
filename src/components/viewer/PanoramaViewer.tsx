import React, { useRef, useState } from 'react'
import { MoveHorizontal, ZoomIn, ZoomOut } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'

interface PanoramaViewerProps {
  imageUrl: string
  alt: string
}

export const PanoramaViewer: React.FC<PanoramaViewerProps> = ({ imageUrl, alt }) => {
  const { t } = useLanguage()
  const [offsetX, setOffsetX] = useState(50) // percentage background-position X
  const [zoom, setZoom] = useState(1.25)
  const dragging = useRef(false)
  const lastX = useRef(0)

  const handlePointerDown = (e: React.PointerEvent) => {
    dragging.current = true
    lastX.current = e.clientX
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return
    const dx = e.clientX - lastX.current
    lastX.current = e.clientX
    setOffsetX((prev) => Math.max(0, Math.min(100, prev - dx * 0.14)))
  }

  const handlePointerUp = () => {
    dragging.current = false
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    setZoom((z) => Math.max(1.05, Math.min(2.4, z - e.deltaY * 0.001)))
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-navy-950 select-none">
      <div
        role="img"
        aria-label={alt}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        className="w-full h-full cursor-grab active:cursor-grabbing transition-[background-size] duration-150"
        style={{
          backgroundImage: `url("${imageUrl}")`,
          backgroundSize: `${Math.round(zoom * 115)}% auto`,
          backgroundPosition: `${offsetX}% 50%`,
          backgroundRepeat: 'no-repeat',
        }}
      />
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-950/75 text-ivory-50 text-xs backdrop-blur-md">
          <MoveHorizontal className="w-3.5 h-3.5" />
          {t.viewer.panoHint}
        </span>
        <div className="flex items-center gap-1 pointer-events-auto bg-navy-950/75 backdrop-blur-md rounded-full p-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1.05, z - 0.25))}
            className="p-1.5 text-ivory-50 hover:bg-white/15 rounded-full"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono text-ivory-100 px-1">{zoom.toFixed(1)}×</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.4, z + 0.25))}
            className="p-1.5 text-ivory-50 hover:bg-white/15 rounded-full"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
