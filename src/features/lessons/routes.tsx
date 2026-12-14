import { lazy } from 'react'
import { Route } from 'react-router-dom'

const LessonsPage = lazy(() => import('./ui'))
const LessonPage = lazy(() => import('./ui/Lesson'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/lessons" element={<LessonsPage />} />
    <Route path="/lessons/:id" element={<LessonPage />} />
  </>
)
