import { lazy } from 'react'
import { Route } from 'react-router-dom'

const GrammarPage = lazy(() => import('./ui'))
const GrammarTopicPage = lazy(() => import('./ui/Topic'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/grammar" element={<GrammarPage />} />
    <Route path="/grammar/:id" element={<GrammarTopicPage />} />
  </>
)
