import { lazy } from 'react'
import { Route } from 'react-router-dom'

const ProvidersSettingsPage = lazy(() => import('./ui/Providers'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/settings/ai" element={<ProvidersSettingsPage />} />
  </>
)
