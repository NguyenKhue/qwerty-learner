import { lazy } from 'react'
import { Route } from 'react-router-dom'

const DictationPage = lazy(() => import('./ui'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/dictation" element={<DictationPage />} />
    <Route path="/dictation/:videoId" element={<DictationPage />} />
  </>
)
