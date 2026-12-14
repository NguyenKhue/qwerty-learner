import { lazy } from 'react'
import { Route } from 'react-router-dom'

const RecallPage = lazy(() => import('./ui'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/typing/recall" element={<RecallPage />} />
  </>
)
