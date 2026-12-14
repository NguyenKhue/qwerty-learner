import AppShell from './components/AppShell'
import CustomDictsSync from './components/CustomDictsSync'
import Loading from './components/Loading'
import SelectDictRedirect from './components/SelectDictRedirect'
import './index.css'
import DataGate from '@/app/DataGate'
import { ErrorBook } from '@/features/error-book/ui'
import { FriendLinks } from '@/features/friend-links/ui'
import TypingGate from '@/features/typing/ui/TypingGate'
import { isOpenDarkModeAtom } from '@/store'
import { Analytics } from '@vercel/analytics/react'
import 'animate.css'
import { useAtomValue } from 'jotai'
import mixpanel from 'mixpanel-browser'
import process from 'process'
import React, { Suspense, lazy, useEffect } from 'react'
import 'react-app-polyfill/stable'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

const AboutPage = lazy(() => import('@/features/about/ui'))
const DashboardPage = lazy(() => import('@/features/dashboard/ui'))
const AnalysisPage = lazy(() => import('@/features/analysis/ui'))
const GalleryPage = lazy(() => import('@/features/gallery/ui'))
const MySetsPage = lazy(() => import('@/features/my-sets/ui'))
const SetEditorPage = lazy(() => import('@/features/my-sets/ui/SetEditor'))
const SetDetailPage = lazy(() => import('@/features/my-sets/ui/SetDetail'))
const StudyPage = lazy(() => import('@/features/study/ui'))
const QuizPage = lazy(() => import('@/features/quiz/ui'))
const RecallPage = lazy(() => import('@/features/recall/ui'))
const MatchPage = lazy(() => import('@/features/match/ui'))
const SentencesPage = lazy(() => import('@/features/sentences/ui'))
const DictationPage = lazy(() => import('@/features/dictation/ui'))
const IpaPage = lazy(() => import('@/features/ipa/ui'))
const IpaPairsPage = lazy(() => import('@/features/ipa/ui/Pairs'))
const IpaReadPage = lazy(() => import('@/features/ipa/ui/Read'))
const VerbsPage = lazy(() => import('@/features/verbs/ui'))
const VerbsFormsPage = lazy(() => import('@/features/verbs/ui/Forms'))
const VerbsRegularPage = lazy(() => import('@/features/verbs/ui/Regular'))
const VerbsRegularPracticePage = lazy(() => import('@/features/verbs/ui/Regular/Practice'))
const EmailPage = lazy(() => import('@/features/email/ui'))
const EmailWritePage = lazy(() => import('@/features/email/ui/Write'))
const EmailSwitchPage = lazy(() => import('@/features/email/ui/Switch'))
const ProvidersSettingsPage = lazy(() => import('@/features/settings/ui/Providers'))
const LessonsPage = lazy(() => import('@/features/lessons/ui'))
const LessonPage = lazy(() => import('@/features/lessons/ui/Lesson'))
const GrammarPage = lazy(() => import('@/features/grammar/ui'))
const GrammarTopicPage = lazy(() => import('@/features/grammar/ui/Topic'))

if (process.env.NODE_ENV === 'production') {
  // for prod
  mixpanel.init('bdc492847e9340eeebd53cc35f321691')
} else {
  // for dev
  mixpanel.init('5474177127e4767124c123b2d7846e2a', { debug: true })
}

function Root() {
  const darkMode = useAtomValue(isOpenDarkModeAtom)
  useEffect(() => {
    darkMode ? document.documentElement.classList.add('dark') : document.documentElement.classList.remove('dark')
  }, [darkMode])

  return (
    <React.StrictMode>
      <DataGate>
        <BrowserRouter basename={REACT_APP_DEPLOY_ENV === 'pages' ? '/qwerty-learner' : ''}>
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route element={<AppShell />}>
                <Route index element={<DashboardPage />} />
                <Route path="/typing" element={<TypingGate />} />
                <Route path="/typing/recall" element={<RecallPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/analysis" element={<AnalysisPage />} />
                <Route path="/error-book" element={<ErrorBook />} />
                <Route path="/my-sets" element={<MySetsPage />} />
                <Route path="/my-sets/new" element={<SetEditorPage />} />
                <Route path="/my-sets/:id/edit" element={<SetEditorPage />} />
                <Route path="/my-sets/:id" element={<SetDetailPage />} />
                <Route path="/study" element={<StudyPage />} />
                <Route path="/quiz" element={<QuizPage />} />
                <Route path="/match" element={<MatchPage />} />
                <Route path="/sentences" element={<SentencesPage />} />
                <Route path="/dictation" element={<DictationPage />} />
                <Route path="/dictation/:videoId" element={<DictationPage />} />
                <Route path="/ipa" element={<IpaPage />} />
                <Route path="/ipa/pairs" element={<IpaPairsPage />} />
                <Route path="/ipa/read" element={<IpaReadPage />} />
                <Route path="/verbs" element={<VerbsPage />} />
                <Route path="/verbs/practice" element={<VerbsFormsPage />} />
                <Route path="/verbs/regular" element={<VerbsRegularPage />} />
                <Route path="/verbs/regular/practice" element={<VerbsRegularPracticePage />} />
                <Route path="/email" element={<EmailPage />} />
                <Route path="/email/write" element={<EmailWritePage />} />
                <Route path="/email/switch" element={<EmailSwitchPage />} />
                <Route path="/lessons" element={<LessonsPage />} />
                <Route path="/lessons/:id" element={<LessonPage />} />
                <Route path="/grammar" element={<GrammarPage />} />
                <Route path="/grammar/:id" element={<GrammarTopicPage />} />
                <Route path="/settings/ai" element={<ProvidersSettingsPage />} />
                <Route path="/study/:dictId" element={<SelectDictRedirect mode="study" />} />
                <Route path="/quiz/:dictId" element={<SelectDictRedirect mode="quiz" />} />
                <Route path="/match/:dictId" element={<SelectDictRedirect mode="match" />} />
                <Route path="/sentences/:dictId" element={<SelectDictRedirect mode="sentences" />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/friend-links" element={<FriendLinks />} />
                <Route path="/mobile" element={<Navigate to="/" replace />} />
                <Route path="/*" element={<Navigate to="/" />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
        <CustomDictsSync />
        <Analytics />
      </DataGate>
    </React.StrictMode>
  )
}

const container = document.getElementById('root')

container && createRoot(container).render(<Root />)
