import frameA from '../home-media/phone-frame-a.png'
import frameB from '../home-media/phone-frame-b.png'
import screenA from '../home-media/screen-a.png'
import screenShape from '../home-media/screen-shape.svg'
import overlayA from '../home-media/screen-a-overlay.png'
import overlayB from '../home-media/screen-b-overlay.png'
import overlayC from '../home-media/screen-c-overlay.png'
import phoneMask from '../home-media/phone-mask.svg'

/* Positions are in px/% of the Figma frame. Order matters: later phones sit on top. */
const phones = [
  {
    left: 270.32, top: 151.12, frame: frameA,
    screen: { src: screenA, inset: '12.32% 33.66% 5.58% 33.33%', mask: '-0.651px -6.707px' },
    overlay: { src: overlayA, left: 123.76, top: 42.99, width: 152.986, height: 319.349, mask: '7.816px -0.844px' },
  },
  {
    left: 460.52, top: 67.09, frame: frameB,
    screen: { src: screenShape, inset: '10.43% 33.12% 9.64% 35.36%', mask: '-0.445px 0.102px' },
    overlay: { src: overlayB, left: 109.43, top: 42.34, width: 185.652, height: 387.538, mask: '30.41px -0.844px' },
  },
  {
    left: 80.12, top: 235.14, frame: frameB,
    screen: { src: screenShape, inset: '10.6% 33.13% 9.48% 35.36%', mask: '-0.445px 0.102px' },
    overlay: { src: overlayC, left: 117.25, top: 42.34, width: 183.865, height: 381.98, mask: '22.594px -0.193px' },
  },
]

const masked = (position) => ({
  maskImage: `url("${phoneMask}")`,
  maskSize: '125.886px 316.868px',
  maskRepeat: 'no-repeat',
  maskPosition: position,
})

export default function PhoneTrio() {
  return (
    <div className="absolute left-[-190.34px] top-[13.8px] h-[667px] w-[937.969px] overflow-hidden rounded-[32.568px]">
      {phones.map(({ left, top, frame, screen, overlay }) => (
        <div key={left} className="absolute size-[396.683px] overflow-hidden" style={{ left, top }}>
          <img src={frame} alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute" style={{ inset: screen.inset, ...masked(screen.mask) }}>
            <img src={screen.src} alt="" className="absolute inset-0 size-full max-w-none" />
          </div>
          <div
            className="absolute"
            style={{ left: overlay.left, top: overlay.top, width: overlay.width, height: overlay.height, ...masked(overlay.mask) }}
          >
            <img src={overlay.src} alt="" className="absolute inset-0 size-full max-w-none object-cover" />
          </div>
        </div>
      ))}
    </div>
  )
}
