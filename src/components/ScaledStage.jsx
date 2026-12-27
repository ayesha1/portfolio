import { useEffect, useRef, useState } from 'react'

/* Lays its children out at the Figma frame's pixel size, then scales the whole
   composition to fit whatever space the card has. */
export default function ScaledStage({ width, height, children }) {
  const ref = useRef(null)
  const [scale, setScale] = useState(0)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const box = entry.contentRect
      setScale(Math.min(box.width / width, box.height / height))
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [width, height])

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2"
        style={{ width, height, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  )
}
