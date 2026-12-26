import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import RoadmapThanksPage from './RoadmapThanksPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RoadmapThanksPage />
  </StrictMode>,
)
