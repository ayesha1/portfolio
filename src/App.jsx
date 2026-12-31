import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import HomeV1 from './pages/HomeV1'
import About from './pages/About'
import Process from './pages/Process'
import Playground from './pages/Playground'
import EditorCaseStudy from './pages/EditorCaseStudy'
import BirdieCaseStudy from './pages/BirdieCaseStudy'
import TelusCaseStudy from './components/TelusCaseStudy'
import ViewerCaseStudy from './components/ViewerCaseStudy'
import SonaphiCaseStudy from './components/SonaphiCaseStudy'
import SpacesCaseStudy from './components/SpacesCaseStudy'
import CustomCursor from './components/CustomCursor'
import ChatBird from './components/ChatBird'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/process" element={<Process />} />
        <Route path="/playground" element={<Playground />} />
        <Route path="/v1" element={<HomeV1 />} />
        <Route path="/case-study/editor" element={<EditorCaseStudy />} />
        <Route path="/case-study/birdie" element={<BirdieCaseStudy />} />
        <Route path="/case-study/telus" element={<><CustomCursor /><TelusCaseStudy /></>} />
        <Route path="/case-study/viewer" element={<><CustomCursor /><ViewerCaseStudy /></>} />
        <Route path="/case-study/sonaphi" element={<><CustomCursor /><SonaphiCaseStudy /></>} />
        <Route path="/case-study/spaces" element={<><CustomCursor /><SpacesCaseStudy /></>} />
      </Routes>
      {/* Outside the routes, so the conversation survives moving between pages. */}
      <ChatBird />
    </BrowserRouter>
  )
}
