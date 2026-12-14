import SelectDictRedirect from '@/components/SelectDictRedirect'
import { lazy } from 'react'
import { Route } from 'react-router-dom'

const MatchPage = lazy(() => import('./ui'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/match" element={<MatchPage />} />
    <Route path="/match/:dictId" element={<SelectDictRedirect mode="match" />} />
  </>
)
