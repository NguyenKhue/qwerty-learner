import HeatmapCharts from './components/HeatmapCharts'
import KeyboardWithBarCharts from './components/KeyboardWithBarCharts'
import LineCharts from './components/LineCharts'
import { useWordStats } from './hooks/useWordStats'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { EmptyState } from '@/components/ui/empty-state'
import { Page } from '@/components/ui/page'
import { PageHeader } from '@/components/ui/page-header'
import { isOpenDarkModeAtom } from '@/store'
import dayjs from 'dayjs'
import { useAtom } from 'jotai'
import { useCallback } from 'react'
import { useHotkeys } from 'react-hotkeys-hook'
import { Link, useNavigate } from 'react-router-dom'
import IconChartBar from '~icons/tabler/chart-bar'

const Analysis = () => {
  const navigate = useNavigate()
  const [, setIsOpenDarkMode] = useAtom(isOpenDarkModeAtom)

  const onBack = useCallback(() => {
    navigate('/typing')
  }, [navigate])

  const changeDarkModeState = () => {
    setIsOpenDarkMode((old) => !old)
  }

  useHotkeys(
    'ctrl+d',
    () => {
      changeDarkModeState()
    },
    { enableOnFormTags: true, preventDefault: true },
    [],
  )

  useHotkeys('enter,esc', onBack, { preventDefault: true })

  const { isEmpty, exerciseRecord, wordRecord, wpmRecord, accuracyRecord, wrongTimeRecord } = useWordStats(
    dayjs().subtract(1, 'year').unix(),
    dayjs().unix(),
  )

  return (
    <Page width="wide">
      <PageHeader title="Analysis" subtitle="Your typing practice over the past year." />
      {isEmpty ? (
        <EmptyState
          icon={IconChartBar}
          title="No practice data yet"
          description="Finish a chapter in Typing and your daily practice, speed and accuracy show up here."
          action={
            <Button asChild>
              <Link to="/typing">Start typing</Link>
            </Button>
          }
        />
      ) : (
        <>
          <Card>
            <HeatmapCharts title="Practice count" data={exerciseRecord} />
          </Card>
          <Card>
            <HeatmapCharts title="Words practiced" data={wordRecord} />
          </Card>
          <Card className="h-80 overflow-hidden">
            <LineCharts title="WPM trend, past year" name="WPM" data={wpmRecord} />
          </Card>
          <Card className="h-80 overflow-hidden">
            <LineCharts title="Accuracy trend, past year" name="Accuracy (%)" data={accuracyRecord} suffix="%" />
          </Card>
          <Card className="h-80 overflow-hidden">
            <KeyboardWithBarCharts title="Keystroke error ranking" name="Error count" data={wrongTimeRecord} />
          </Card>
        </>
      )}
    </Page>
  )
}

export default Analysis
