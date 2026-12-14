import { Key, PanelFoot, PanelHead, PanelRow, PanelSwitch, Segmented, ToolPopover } from '../ToolPanel'
import type { PronunciationType } from '@/core/typings'
import { PRONUNCIATION_PHONETIC_MAP } from '@/core/typings'
import { LANG_PRON_MAP } from '@/resources/soundResource'
import { currentDictInfoAtom, phoneticConfigAtom, pronunciationConfigAtom } from '@/store'
import { CTRL } from '@/utils'
import { useAtom, useAtomValue } from 'jotai'
import { useCallback, useEffect, useMemo } from 'react'
import IconVolume from '~icons/tabler/volume'

const PronunciationSwitcher = () => {
  const currentDictInfo = useAtomValue(currentDictInfoAtom)
  const [pronunciationConfig, setPronunciationConfig] = useAtom(pronunciationConfigAtom)
  const [phoneticConfig, setPhoneticConfig] = useAtom(phoneticConfigAtom)
  const pronunciationList = useMemo(() => LANG_PRON_MAP[currentDictInfo.language].pronunciation, [currentDictInfo.language])

  useEffect(() => {
    const defaultPronIndex = currentDictInfo.defaultPronIndex || LANG_PRON_MAP[currentDictInfo.language].defaultPronIndex
    const defaultPron = pronunciationList[defaultPronIndex]

    // if the current pronunciation is not in the pronunciation list, reset the pronunciation config to default
    const index = pronunciationList.findIndex((item) => item.pron === pronunciationConfig.type)
    if (index === -1) {
      // only change the type and name, keep the isOpen state
      setPronunciationConfig((old) => ({
        ...old,
        type: defaultPron.pron,
        name: defaultPron.name,
      }))
    }
  }, [currentDictInfo.defaultPronIndex, currentDictInfo.language, setPronunciationConfig, pronunciationList, pronunciationConfig.type])

  useEffect(() => {
    const phoneticType = PRONUNCIATION_PHONETIC_MAP[pronunciationConfig.type]
    if (phoneticType) {
      setPhoneticConfig((old) => ({
        ...old,
        type: phoneticType,
      }))
    }
  }, [pronunciationConfig.type, setPhoneticConfig])

  const onChangePronunciationIsOpen = useCallback(
    (value: boolean) => {
      setPronunciationConfig((old) => ({
        ...old,
        isOpen: value,
      }))
    },
    [setPronunciationConfig],
  )

  const onChangePronunciationIsTransRead = useCallback(
    (value: boolean) => {
      setPronunciationConfig((old) => ({
        ...old,
        isTransRead: value,
      }))
    },
    [setPronunciationConfig],
  )

  const onChangePronunciationIsLoop = useCallback(
    (value: boolean) => {
      setPronunciationConfig((old) => ({
        ...old,
        isLoop: value,
      }))
    },
    [setPronunciationConfig],
  )

  const onChangePhoneticIsOpen = useCallback(
    (value: boolean) => {
      setPhoneticConfig((old) => ({
        ...old,
        isOpen: value,
      }))
    },
    [setPhoneticConfig],
  )

  const onChangePronunciationType = useCallback(
    (value: PronunciationType) => {
      const item = pronunciationList.find((item) => item.pron === value)
      if (item) {
        setPronunciationConfig((old) => ({
          ...old,
          type: item.pron,
          name: item.name,
        }))
      }
    },
    [setPronunciationConfig, pronunciationList],
  )

  const tag = pronunciationList.length > 1 ? pronunciationConfig.type.toUpperCase() : undefined
  const canSpeak = typeof window !== 'undefined' && !!window.speechSynthesis

  return (
    <ToolPopover
      label="Pronunciation"
      icon={<IconVolume />}
      tag={pronunciationConfig.isOpen ? tag : undefined}
      on={pronunciationConfig.isOpen}
    >
      <PanelHead title="Pronunciation" text="How each word is read aloud" />
      {pronunciationList.length > 1 && (
        <PanelRow label="Accent">
          <Segmented
            label="Accent"
            value={pronunciationConfig.type}
            onChange={onChangePronunciationType}
            options={pronunciationList.map((item) => ({ value: item.pron, label: item.name.replace(/ English$/, '') }))}
          />
        </PanelRow>
      )}
      <PanelRow label="Read the word" description="When a word appears">
        <PanelSwitch label="Read the word" checked={pronunciationConfig.isOpen} onChange={onChangePronunciationIsOpen} />
      </PanelRow>
      <PanelRow label="Repeat it" description="Until you finish the word" indent dim={!pronunciationConfig.isOpen}>
        <PanelSwitch label="Repeat the reading" checked={pronunciationConfig.isLoop} onChange={onChangePronunciationIsLoop} />
      </PanelRow>
      {canSpeak && (
        <PanelRow label="Read the meaning" description="After the word">
          <PanelSwitch label="Read the meaning" checked={pronunciationConfig.isTransRead} onChange={onChangePronunciationIsTransRead} />
        </PanelRow>
      )}
      <PanelRow label="Show phonetics" description="The IPA under the word">
        <PanelSwitch label="Show phonetics" checked={phoneticConfig.isOpen} onChange={onChangePhoneticIsOpen} />
      </PanelRow>
      <PanelFoot>
        <span className="flex items-center gap-1.5">
          Read the word again <Key>{CTRL}</Key>
          <Key>J</Key>
        </span>
      </PanelFoot>
    </ToolPopover>
  )
}

export default PronunciationSwitcher
