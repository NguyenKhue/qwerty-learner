import { lazy } from 'react'
import { Route } from 'react-router-dom'

const EmailPage = lazy(() => import('./ui'))
const EmailWritePage = lazy(() => import('./ui/Write'))
const EmailSwitchPage = lazy(() => import('./ui/Switch'))

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/email" element={<EmailPage />} />
    <Route path="/email/write" element={<EmailWritePage />} />
    <Route path="/email/switch" element={<EmailSwitchPage />} />
  </>
)
