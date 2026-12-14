import SelectDictRedirect from '@/components/SelectDictRedirect'
import { lazy } from 'react'
import { Route } from 'react-router-dom'

const StudyPage = lazy(() => import('./ui'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/study" element={<StudyPage />} />
    <Route path="/study/:dictId" element={<SelectDictRedirect mode="study" />} />
  </>
)
