import { lazy } from 'react'
import { Route } from 'react-router-dom'

const VerbsPage = lazy(() => import('./ui'))
const VerbsFormsPage = lazy(() => import('./ui/Forms'))
const VerbsRegularPage = lazy(() => import('./ui/Regular'))
const VerbsRegularPracticePage = lazy(() => import('./ui/Regular/Practice'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/verbs" element={<VerbsPage />} />
    <Route path="/verbs/practice" element={<VerbsFormsPage />} />
    <Route path="/verbs/regular" element={<VerbsRegularPage />} />
    <Route path="/verbs/regular/practice" element={<VerbsRegularPracticePage />} />
  </>
)
