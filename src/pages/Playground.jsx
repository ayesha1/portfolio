import { useEffect } from 'react'
import CustomCursor from '../components/CustomCursor'
import SiteHeader from '../components/SiteHeader'
import WorkCard from '../components/WorkCard'
import ScaledStage from '../components/ScaledStage'
import WeatherExperiment from '../components/WeatherExperiment'
import ClosetExperiment from '../components/ClosetExperiment'
import AIExperiment from '../components/AIExperiment'
import homeAssistVideo from '../home-media/home-assist.mp4'
import homeAssistPoster from '../home-media/home-assist-poster.jpg'

/* Frame sizes matching the three card shapes. */
const narrow = { width: 556.66, height: 695.82 }
const wide = { width: 1123.33, height: 695.82 }
const half = { width: 842, height: 695.82 }

/* A live demo centred in its card. */
function Demo({ frame, className = '', children }) {
  return (
    <ScaledStage {...frame}>
      <div className="flex h-full items-center justify-center font-sans font-normal">
        <div className={`shrink-0 ${className}`}>{children}</div>
      </div>
    </ScaledStage>
  )
}

export default function Playground() {
  useEffect(() => { window.scrollTo({ top: 0 }) }, [])

  return (
    <div className="flex min-h-screen flex-col bg-white px-4 py-2.5 font-geist font-medium text-ink">
      <CustomCursor />
      <SiteHeader />

      <main>
        <h1 className="pt-24 text-xl font-medium tracking-[-0.68px] sm:pt-[148px] sm:text-intro">
          <span className="block text-muted">Playground.</span>
          <span className="block">Explorations in interaction, motion and visual design.</span>
        </h1>

        <section aria-label="Experiments" className="mt-2 p-4">
          <h2 className="text-label font-normal uppercase text-muted">Experiments</h2>
          <div className="mt-2 grid grid-cols-1 gap-x-2 gap-y-10 lg:grid-cols-12 lg:gap-y-16">
            <WorkCard size="wide" interactive title="Home Assist: All your devices in one platform" client="Philips lights, Dyson, Shark vacuum, Honeywell thermostat, and Spotify / Apple Music, all from one screen with a live display of what's running where." tags={['Smart Home', 'IoT', 'Dashboard']}>
              <Demo frame={wide}>
                <video src={homeAssistVideo} poster={homeAssistPoster} aria-label="Screen recording of the Home Assist dashboard" autoPlay muted loop playsInline className="w-[1010px] rounded-lg" />
              </Demo>
            </WorkCard>
            <WorkCard size="narrow" interactive title="Neumorphic meets soft 3D" client="Pick a day to change the weather." tags={['Neumorphism', '3D CSS', 'Interaction']}>
              <Demo frame={narrow} className="scale-[0.95]">
                <WeatherExperiment visible />
              </Demo>
            </WorkCard>
            <WorkCard size="half" interactive title="Spatial Closet" client="A Vision Pro closet. Swipe through the wardrobe." tags={['visionOS', 'Spatial UI', 'Glass']}>
              <Demo frame={half} className="scale-[1.2]">
                <ClosetExperiment visible bare />
              </Demo>
            </WorkCard>
            <WorkCard size="half" interactive title="AI Image & Video" client="From concept ideation to final presentation. Hover a panel." tags={['AI Generation', 'Visual Design', 'Exploration']}>
              <Demo frame={half} className="scale-[1.2]">
                <AIExperiment visible bare />
              </Demo>
            </WorkCard>
          </div>
        </section>
      </main>

      <footer className="mt-auto flex justify-between pb-1.5 pt-32 text-xs leading-[21.2px] tracking-[-0.52px]">
        <p>Designed and Developed.</p>
        <p>© 2026</p>
      </footer>
    </div>
  )
}
