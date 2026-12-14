import { PanelBlock, PanelHead, Segmented, ToolPopover } from '../ToolPanel'
import type { LoopWordTimesOption } from '@/core/typings'
import { loopWordConfigAtom } from '@/store'
import { useAtom } from 'jotai'
import { useCallback } from 'react'
import IconRepeat from '~icons/tabler/repeat'
import IconRepeatOff from '~icons/tabler/repeat-off'

const UNLIMITED = Number.MAX_SAFE_INTEGER
const loopOptions: { value: LoopWordTimesOption; label: string }[] = [
  { value: 1, label: 'Once' },
  { value: 3, label: '3×' },
  { value: 5, label: '5×' },
  { value: 8, label: '8×' },
  { value: UNLIMITED, label: '∞' },
]

export default function LoopWordSwitcher() {
  const [{ times: loopTimes }, setLoopWordConfig] = useAtom(loopWordConfigAtom)

  const onChangeLoopTimes = useCallback(
    (value: number) => {
      setLoopWordConfig((old) => ({ ...old, times: value }))
    },
    [setLoopWordConfig],
  )

  const on = loopTimes !== 1
  return (
    <ToolPopover
      label="Repeat each word"
      icon={on ? <IconRepeat /> : <IconRepeatOff />}
      tag={on ? (loopTimes === UNLIMITED ? '∞' : `${loopTimes}×`) : undefined}
      on={on}
    >
      <PanelHead title="Repeat each word" text="Type each word this many times" />
      <PanelBlock>
        <Segmented label="Times" value={loopTimes} options={loopOptions} onChange={onChangeLoopTimes} />
      </PanelBlock>
    </ToolPopover>
  )
}
