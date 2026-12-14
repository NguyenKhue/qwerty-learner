import SelectDictRedirect from '@/components/SelectDictRedirect'
import { lazy } from 'react'
import { Route } from 'react-router-dom'

const SentencesPage = lazy(() => import('./ui'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/sentences" element={<SentencesPage />} />
    <Route path="/sentences/:dictId" element={<SelectDictRedirect mode="sentences" />} />
  </>
)
