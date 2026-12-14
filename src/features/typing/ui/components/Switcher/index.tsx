import { TypingContext, TypingStateActionType } from '../../../model'
import HandPositionIllustration from '../HandPositionIllustration'
import LoopWordSwitcher from '../LoopWordSwitcher'
import PronunciationSwitcher from '../PronunciationSwitcher'
import Setting from '../Setting'
import SoundSwitcher from '../SoundSwitcher'
import { ToolGroup, ToolTip, keepPageKeys, toolButtonClass } from '../ToolPanel'
import WordDictationSwitcher from '../WordDictationSwitcher'
import { CTRL } from '@/utils'
import { useContext } from 'react'
import { useHotkeys } from 'react-hotkeys-hook'
import IconLanguage from '~icons/tabler/language'
import IconLanguageOff from '~icons/tabler/language-off'

export default function Switcher() {
  const { state, dispatch } = useContext(TypingContext) ?? {}

  const changeTransVisibleState = () => {
    if (dispatch) {
      dispatch({ type: TypingStateActionType.TOGGLE_TRANS_VISIBLE })
    }
  }

  useHotkeys(
    'ctrl+shift+v',
    () => {
      changeTransVisibleState()
    },
    { enableOnFormTags: true, preventDefault: true },
    [],
  )

  const definitionLabel = `Definition (${CTRL} + Shift + V)`
  return (
    <div className="flex items-center gap-2">
      <ToolGroup label="What you hear">
        <PronunciationSwitcher />
        <SoundSwitcher />
      </ToolGroup>
      <ToolGroup label="What you see">
        <button
          type="button"
          className={toolButtonClass({ on: !!state?.isTransVisible })}
          onClick={changeTransVisibleState}
          onKeyDownCapture={keepPageKeys}
          aria-label={definitionLabel}
          aria-pressed={!!state?.isTransVisible}
        >
          {state?.isTransVisible ? <IconLanguage /> : <IconLanguageOff />}
          <ToolTip text={definitionLabel} />
        </button>
        <WordDictationSwitcher />
        <LoopWordSwitcher />
      </ToolGroup>
      <ToolGroup label="Tools" plain>
        <HandPositionIllustration />
        <Setting />
      </ToolGroup>
    </div>
  )
}
