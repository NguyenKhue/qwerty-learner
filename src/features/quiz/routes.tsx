import SelectDictRedirect from '@/components/SelectDictRedirect'
import { lazy } from 'react'
import { Route } from 'react-router-dom'

const QuizPage = lazy(() => import('./ui'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/quiz" element={<QuizPage />} />
    <Route path="/quiz/:dictId" element={<SelectDictRedirect mode="quiz" />} />
  </>
)
