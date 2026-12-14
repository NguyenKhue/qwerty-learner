import { lazy } from 'react'
import { Route } from 'react-router-dom'

const AnalysisPage = lazy(() => import('./ui'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/analysis" element={<AnalysisPage />} />
  </>
)
