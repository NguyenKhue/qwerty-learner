import { PanelSwitch } from '../ToolPanel'
import { SettingsGroup, SettingsRow, TabHead } from './parts'
import { isIgnoreCaseAtom, isShowAnswerOnHoverAtom, isShowPrevAndNextWordAtom, isTextSelectableAtom, randomConfigAtom } from '@/store'
import { useAtom } from 'jotai'
import { useCallback } from 'react'

export default function AdvancedSetting() {
  const [randomConfig, setRandomConfig] = useAtom(randomConfigAtom)
  const [isShowPrevAndNextWord, setIsShowPrevAndNextWord] = useAtom(isShowPrevAndNextWordAtom)
  const [isIgnoreCase, setIsIgnoreCase] = useAtom(isIgnoreCaseAtom)
  const [isTextSelectable, setIsTextSelectable] = useAtom(isTextSelectableAtom)
  const [isShowAnswerOnHover, setIsShowAnswerOnHover] = useAtom(isShowAnswerOnHoverAtom)

  const onToggleRandom = useCallback(
    (checked: boolean) => {
      setRandomConfig((prev) => ({
        ...prev,
        isOpen: checked,
      }))
    },
    [setRandomConfig],
  )

  const onToggleLastAndNextWord = useCallback(
    (checked: boolean) => {
      setIsShowPrevAndNextWord(checked)
    },
    [setIsShowPrevAndNextWord],
  )

  const onToggleIgnoreCase = useCallback(
    (checked: boolean) => {
      setIsIgnoreCase(checked)
    },
    [setIsIgnoreCase],
  )

  const onToggleTextSelectable = useCallback(
    (checked: boolean) => {
      setIsTextSelectable(checked)
    },
    [setIsTextSelectable],
  )
  const onToggleShowAnswerOnHover = useCallback(
    (checked: boolean) => {
      setIsShowAnswerOnHover(checked)
    },
    [setIsShowAnswerOnHover],
  )

  return (
    <div>
      <TabHead title="Practice" text="How a chapter runs and what counts as right" />
      <SettingsGroup>
        <SettingsRow label="Shuffle words" description="A new order for each chapter, from the next chapter on">
          <PanelSwitch label="Shuffle words" checked={randomConfig.isOpen} onChange={onToggleRandom} />
        </SettingsRow>
        <SettingsRow label="Show previous and next word" description="Small, above the word you type">
          <PanelSwitch label="Show previous and next word" checked={isShowPrevAndNextWord} onChange={onToggleLastAndNextWord} />
        </SettingsRow>
        <SettingsRow label="Ignore case" description="“hello” and “Hello” both count as right">
          <PanelSwitch label="Ignore case" checked={isIgnoreCase} onChange={onToggleIgnoreCase} />
        </SettingsRow>
        <SettingsRow label="Hint on hover in dictation" description="Point at a hidden word to see it">
          <PanelSwitch label="Hint on hover in dictation" checked={isShowAnswerOnHover} onChange={onToggleShowAnswerOnHover} />
        </SettingsRow>
        <SettingsRow label="Allow selecting text" description="Select words with the mouse to copy them">
          <PanelSwitch label="Allow selecting text" checked={isTextSelectable} onChange={onToggleTextSelectable} />
        </SettingsRow>
      </SettingsGroup>
    </div>
  )
}
