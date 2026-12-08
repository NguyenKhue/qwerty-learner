import { PanelFoot, PanelHead, PanelRow, PanelSwitch, ToolPopover } from '../ToolPanel'
import { hintSoundsConfigAtom, keySoundsConfigAtom } from '@/store'
import { useAtom } from 'jotai'
import { useCallback } from 'react'
import IconMusic from '~icons/tabler/music'

export default function SoundSwitcher() {
  const [keySoundsConfig, setKeySoundsConfig] = useAtom(keySoundsConfigAtom)
  const [hintSoundsConfig, setHintSoundsConfig] = useAtom(hintSoundsConfigAtom)

  const onChangeKeySound = useCallback(
    (checked: boolean) => {
      setKeySoundsConfig((old) => ({ ...old, isOpen: checked }))
    },
    [setKeySoundsConfig],
  )

  const onChangeHintSound = useCallback(
    (checked: boolean) => {
      setHintSoundsConfig((old) => ({ ...old, isOpen: checked }))
    },
    [setHintSoundsConfig],
  )

  return (
    <ToolPopover label="Sound effects" icon={<IconMusic />} on={keySoundsConfig.isOpen || hintSoundsConfig.isOpen}>
      <PanelHead title="Sound effects" text="Feedback while you type" />
      <PanelRow label="Key sounds" description="A click on every key">
        <PanelSwitch label="Key sounds" checked={keySoundsConfig.isOpen} onChange={onChangeKeySound} />
      </PanelRow>
      <PanelRow label="Hint sounds" description="Right and wrong word">
        <PanelSwitch label="Hint sounds" checked={hintSoundsConfig.isOpen} onChange={onChangeHintSound} />
      </PanelRow>
      <PanelFoot>Sound type and volume are in Settings.</PanelFoot>
    </ToolPopover>
  )
}
