import { PanelSwitch } from '../ToolPanel'
import { SettingsGroup, SettingsRange, SettingsRow, TabHead, percent } from './parts'
import type { SoundResource } from '@/core/typings'
import { playKeySoundResource } from '@/features/typing/hooks/keySounds'
import { keySoundResources } from '@/resources/soundResource'
import { hintSoundsConfigAtom, keySoundsConfigAtom, pronunciationConfigAtom } from '@/store'
import { Listbox, Transition } from '@headlessui/react'
import { useAtom } from 'jotai'
import { Fragment, useCallback } from 'react'
import IconCheck from '~icons/tabler/check'
import IconChevronDown from '~icons/tabler/chevron-down'
import IconVolume from '~icons/tabler/volume'

export default function SoundSetting() {
  const [pronunciationConfig, setPronunciationConfig] = useAtom(pronunciationConfigAtom)
  const [keySoundsConfig, setKeySoundsConfig] = useAtom(keySoundsConfigAtom)
  const [hintSoundsConfig, setHintSoundsConfig] = useAtom(hintSoundsConfigAtom)

  const onTogglePronunciation = useCallback(
    (checked: boolean) => {
      setPronunciationConfig((prev) => ({
        ...prev,
        isOpen: checked,
      }))
    },
    [setPronunciationConfig],
  )
  const onTogglePronunciationIsTransRead = useCallback(
    (checked: boolean) => {
      setPronunciationConfig((prev) => ({
        ...prev,
        isTransRead: checked,
      }))
    },
    [setPronunciationConfig],
  )
  const onChangePronunciationVolume = useCallback(
    (value: [number]) => {
      setPronunciationConfig((prev) => ({
        ...prev,
        volume: value[0] / 100,
      }))
    },
    [setPronunciationConfig],
  )
  const onChangePronunciationIsTransVolume = useCallback(
    (value: [number]) => {
      setPronunciationConfig((prev) => ({
        ...prev,
        transVolume: value[0] / 100,
      }))
    },
    [setPronunciationConfig],
  )
  const onChangePronunciationRate = useCallback(
    (value: [number]) => {
      setPronunciationConfig((prev) => ({
        ...prev,
        rate: value[0],
      }))
    },
    [setPronunciationConfig],
  )

  const onToggleKeySounds = useCallback(
    (checked: boolean) => {
      setKeySoundsConfig((prev) => ({
        ...prev,
        isOpen: checked,
      }))
    },
    [setKeySoundsConfig],
  )
  const onChangeKeySoundsVolume = useCallback(
    (value: [number]) => {
      setKeySoundsConfig((prev) => ({
        ...prev,
        volume: value[0] / 100,
      }))
    },
    [setKeySoundsConfig],
  )

  const onChangeKeySoundsResource = useCallback(
    (key: string) => {
      const soundResource = keySoundResources.find((item: SoundResource) => item.key === key) as SoundResource
      if (!soundResource) return

      setKeySoundsConfig((prev) => ({
        ...prev,
        resource: soundResource,
      }))
    },
    [setKeySoundsConfig],
  )

  const onPlayKeySound = useCallback((soundResource: SoundResource) => {
    playKeySoundResource(soundResource)
  }, [])

  const onToggleHintSounds = useCallback(
    (checked: boolean) => {
      setHintSoundsConfig((prev) => ({
        ...prev,
        isOpen: checked,
      }))
    },
    [setHintSoundsConfig],
  )
  const onChangeHintSoundsVolume = useCallback(
    (value: [number]) => {
      setHintSoundsConfig((prev) => ({
        ...prev,
        volume: value[0] / 100,
      }))
    },
    [setHintSoundsConfig],
  )

  const canSpeak = typeof window !== 'undefined' && !!window.speechSynthesis

  return (
    <div>
      <TabHead title="Sound" text="What you hear while you practise" />
      <SettingsGroup title="Word pronunciation">
        <SettingsRow label="Read the word" description="When a word appears">
          <PanelSwitch label="Read the word" checked={pronunciationConfig.isOpen} onChange={onTogglePronunciation} />
        </SettingsRow>
        <SettingsRow label="Volume" indent dim={!pronunciationConfig.isOpen}>
          <SettingsRange
            label="Word volume"
            value={pronunciationConfig.volume * 100}
            min={0}
            max={100}
            step={10}
            format={percent}
            onChange={(value) => onChangePronunciationVolume([value])}
          />
        </SettingsRow>
        <SettingsRow label="Speed" indent dim={!pronunciationConfig.isOpen}>
          <SettingsRange
            label="Reading speed"
            value={pronunciationConfig.rate}
            min={0.5}
            max={4}
            step={0.1}
            format={(value) => `${value.toFixed(1)}×`}
            onChange={(value) => onChangePronunciationRate([value])}
          />
        </SettingsRow>
      </SettingsGroup>

      {canSpeak && (
        <SettingsGroup title="Meaning pronunciation">
          <SettingsRow label="Read the meaning" description="After the word">
            <PanelSwitch label="Read the meaning" checked={pronunciationConfig.isTransRead} onChange={onTogglePronunciationIsTransRead} />
          </SettingsRow>
          <SettingsRow label="Volume" indent dim={!pronunciationConfig.isTransRead}>
            <SettingsRange
              label="Meaning volume"
              value={pronunciationConfig.transVolume * 100}
              min={0}
              max={100}
              step={10}
              format={percent}
              onChange={(value) => onChangePronunciationIsTransVolume([value])}
            />
          </SettingsRow>
        </SettingsGroup>
      )}

      <SettingsGroup title="Sound effects">
        <SettingsRow label="Key sounds" description="A click on every key">
          <PanelSwitch label="Key sounds" checked={keySoundsConfig.isOpen} onChange={onToggleKeySounds} />
        </SettingsRow>
        <SettingsRow label="Sound" indent dim={!keySoundsConfig.isOpen}>
          <Listbox
            value={keySoundsConfig.resource.key}
            onChange={(key: string) => {
              onChangeKeySoundsResource(key)
              const resource = keySoundResources.find((item) => item.key === key)
              if (resource) onPlayKeySound(resource)
            }}
          >
            <div className="relative">
              <Listbox.Button className="flex h-8 w-[200px] items-center justify-between gap-2 rounded-lg border border-border bg-card pl-2.5 pr-2 text-[13px] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="truncate">{keySoundsConfig.resource.name}</span>
                <IconChevronDown aria-hidden className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              </Listbox.Button>
              <Transition as={Fragment} leave="transition ease-in duration-100" leaveFrom="opacity-100" leaveTo="opacity-0">
                <Listbox.Options className="absolute right-0 z-20 mt-1 max-h-60 w-[200px] overflow-auto rounded-[10px] border border-border bg-card p-1 text-[13px] shadow-2 focus:outline-none">
                  {keySoundResources.map((resource) => (
                    <Listbox.Option
                      key={resource.key}
                      value={resource.key}
                      className="group flex h-8 cursor-pointer items-center gap-2 rounded-md px-2 ui-active:bg-primary/10 ui-active:text-primary"
                    >
                      {({ selected }) => (
                        <>
                          <IconCheck aria-hidden className={`h-3.5 w-3.5 shrink-0 text-primary ${selected ? '' : 'invisible'}`} />
                          <span className="flex-1 truncate">{resource.name}</span>
                          <button
                            type="button"
                            aria-label={`Play ${resource.name}`}
                            onClick={(e) => {
                              e.stopPropagation()
                              onPlayKeySound(resource)
                            }}
                            className="invisible text-muted-foreground hover:text-primary group-hover:visible"
                          >
                            <IconVolume className="h-3.5 w-3.5" />
                          </button>
                        </>
                      )}
                    </Listbox.Option>
                  ))}
                </Listbox.Options>
              </Transition>
            </div>
          </Listbox>
        </SettingsRow>
        <SettingsRow label="Volume" indent dim={!keySoundsConfig.isOpen}>
          <SettingsRange
            label="Key sound volume"
            value={keySoundsConfig.volume * 100}
            min={0}
            max={100}
            step={10}
            format={percent}
            onChange={(value) => onChangeKeySoundsVolume([value])}
          />
        </SettingsRow>
        <SettingsRow label="Hint sounds" description="Right and wrong word">
          <PanelSwitch label="Hint sounds" checked={hintSoundsConfig.isOpen} onChange={onToggleHintSounds} />
        </SettingsRow>
        <SettingsRow label="Volume" indent dim={!hintSoundsConfig.isOpen}>
          <SettingsRange
            label="Hint sound volume"
            value={hintSoundsConfig.volume * 100}
            min={0}
            max={100}
            step={10}
            format={percent}
            onChange={(value) => onChangeHintSoundsVolume([value])}
          />
        </SettingsRow>
      </SettingsGroup>
    </div>
  )
}
