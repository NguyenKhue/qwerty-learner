import { ErrorBook } from './ui'
import { Route } from 'react-router-dom'

/** The routes of this feature; the app mounts them inside its shell. */
export const routes = (
  <>
    <Route path="/error-book" element={<ErrorBook />} />
  </>
)
