import { routes as about } from '@/features/about'
import { routes as analysis } from '@/features/analysis'
import { routes as dashboard } from '@/features/dashboard'
import { routes as dictation } from '@/features/dictation'
import { routes as email } from '@/features/email'
import { routes as errorBook } from '@/features/error-book'
import { routes as friendLinks } from '@/features/friend-links'
import { routes as gallery } from '@/features/gallery'
import { routes as grammar } from '@/features/grammar'
import { routes as ipa } from '@/features/ipa'
import { routes as lessons } from '@/features/lessons'
import { routes as match } from '@/features/match'
import { routes as mySets } from '@/features/my-sets'
import { routes as quiz } from '@/features/quiz'
import { routes as recall } from '@/features/recall'
import { routes as sentences } from '@/features/sentences'
import { routes as settings } from '@/features/settings'
import { routes as study } from '@/features/study'
import { routes as typing } from '@/features/typing'
import { routes as verbs } from '@/features/verbs'
import { Navigate, Route } from 'react-router-dom'

/** Every page of the app: each feature declares its own routes, the app only mounts them. */
export const appRoutes = (
  <>
    {dashboard}
    {typing}
    {recall}
    {gallery}
    {analysis}
    {errorBook}
    {mySets}
    {study}
    {quiz}
    {match}
    {sentences}
    {dictation}
    {ipa}
    {verbs}
    {email}
    {lessons}
    {grammar}
    {settings}
    {about}
    {friendLinks}
    <Route path="/mobile" element={<Navigate to="/" replace />} />
    <Route path="/*" element={<Navigate to="/" />} />
  </>
)
