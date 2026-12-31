import hero from '../home-media/birdie-hero.mp4'
import poster from '../home-media/birdie-poster.jpg'

/* The bird in its circle, floating as it does in the corner, for display only. */
export default function BirdieBubble({ className = '' }) {
  return (
    <div className={`pointer-events-none aspect-square overflow-hidden rounded-full bg-[#d9d4d1] shadow-2xl motion-safe:animate-[birdie-float_3.6s_ease-in-out_infinite] ${className}`}>
      <video src={hero} poster={poster} aria-label="Birdie, a small iridescent bird, waving" autoPlay muted loop playsInline className="size-full object-cover" />
      <style>{'@keyframes birdie-float { 50% { translate: 0 -10px; } }'}</style>
    </div>
  )
}
