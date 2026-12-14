import { lazy } from 'react'
import { Route } from 'react-router-dom'

const MySetsPage = lazy(() => import('./ui'))
const SetEditorPage = lazy(() => import('./ui/SetEditor'))
const SetDetailPage = lazy(() => import('./ui/SetDetail'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/my-sets" element={<MySetsPage />} />
    <Route path="/my-sets/new" element={<SetEditorPage />} />
    <Route path="/my-sets/:id/edit" element={<SetEditorPage />} />
    <Route path="/my-sets/:id" element={<SetDetailPage />} />
  </>
)
