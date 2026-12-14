import { Key, PanelBlock, PanelHead, PanelRow, PanelSwitch, Segmented, ToolPopover } from '../ToolPanel'
import type { WordDictationType } from '@/core/typings'
import { wordDictationConfigAtom } from '@/store'
import { CTRL } from '@/utils'
import { useAtom } from 'jotai'
import { useHotkeys } from 'react-hotkeys-hook'
import IconEye from '~icons/tabler/eye'
import IconEyeOff from '~icons/tabler/eye-off'

const wordDictationTypeList: { name: string; type: WordDictationType }[] = [
  {
    name: 'All letters',
    type: 'hideAll',
  },
  {
    name: 'Vowels',
    type: 'hideVowel',
  },
  {
    name: 'Consonants',
    type: 'hideConsonant',
  },
  {
    name: 'At random',
    type: 'randomHide',
  },
]

export default function WordDictationSwitcher() {
  const [wordDictationConfig, setWordDictationConfig] = useAtom(wordDictationConfigAtom)

  const onToggleWordDictation = () => {
    setWordDictationConfig((old) => {
      if (!old.isOpen) {
        return { ...old, isOpen: !old.isOpen, openBy: 'user' }
      } else {
        return { ...old, isOpen: !old.isOpen }
      }
    })
  }

  const onChangeWordDictationType = (value: WordDictationType) => {
    setWordDictationConfig((old) => {
      return { ...old, type: value }
    })
  }

  useHotkeys(
    'ctrl+v',
    () => {
      onToggleWordDictation()
    },
    { enableOnFormTags: true, preventDefault: true },
    [],
  )

  return (
    <ToolPopover
      label={`Dictation (${CTRL} + V)`}
      icon={wordDictationConfig.isOpen ? <IconEyeOff /> : <IconEye />}
      on={wordDictationConfig.isOpen}
    >
      <PanelHead
        title="Dictation"
        text="Type words with letters hidden"
        extra={
          <span className="flex gap-1">
            <Key>{CTRL}</Key>
            <Key>V</Key>
          </span>
        }
      />
      <PanelRow label="Hide letters">
        <PanelSwitch label="Hide letters" checked={wordDictationConfig.isOpen} onChange={onToggleWordDictation} />
      </PanelRow>
      <PanelBlock dim={!wordDictationConfig.isOpen}>
        <Segmented
          label="Letters to hide"
          value={wordDictationConfig.type}
          onChange={onChangeWordDictationType}
          options={wordDictationTypeList.map((item) => ({ value: item.type, label: item.name }))}
          columns={2}
        />
      </PanelBlock>
    </ToolPopover>
  )
}
