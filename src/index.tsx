import AppShell from './components/AppShell'
import CustomDictsSync from './components/CustomDictsSync'
import Loading from './components/Loading'
import './index.css'
import DataGate from '@/app/DataGate'
import { appRoutes } from '@/app/routes'
import { isOpenDarkModeAtom } from '@/store'
import 'animate.css'
import { useAtomValue } from 'jotai'
import React, { Suspense, useEffect } from 'react'
import 'react-app-polyfill/stable'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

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
              <Route element={<AppShell />}>{appRoutes}</Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
        <CustomDictsSync />
      </DataGate>
    </React.StrictMode>
  )
}

const container = document.getElementById('root')

container && createRoot(container).render(<Root />)
