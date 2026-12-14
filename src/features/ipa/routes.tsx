import { lazy } from 'react'
import { Route } from 'react-router-dom'

const IpaPage = lazy(() => import('./ui'))
const IpaPairsPage = lazy(() => import('./ui/Pairs'))
const IpaReadPage = lazy(() => import('./ui/Read'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/ipa" element={<IpaPage />} />
    <Route path="/ipa/pairs" element={<IpaPairsPage />} />
    <Route path="/ipa/read" element={<IpaReadPage />} />
  </>
)
