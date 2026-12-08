import { SettingsGroup, SettingsRange, SettingsRow, TabHead } from './parts'
import { defaultFontSizeConfig } from '@/constants'
import { fontSizeConfigAtom } from '@/store'
import { useAtom } from 'jotai'
import { useCallback } from 'react'
import IconRefresh from '~icons/tabler/refresh'

export default function ViewSetting() {
  const [fontSizeConfig, setFontsizeConfig] = useAtom(fontSizeConfigAtom)

  const onChangeForeignFontSize = useCallback(
    (value: [number]) => {
      setFontsizeConfig((prev) => ({
        ...prev,
        foreignFont: value[0],
      }))
    },
    [setFontsizeConfig],
  )

  const onChangeTranslateFontSize = useCallback(
    (value: [number]) => {
      setFontsizeConfig((prev) => ({
        ...prev,
        translateFont: value[0],
      }))
    },
    [setFontsizeConfig],
  )

  const onResetFontSize = useCallback(() => {
    setFontsizeConfig({ ...defaultFontSizeConfig })
  }, [setFontsizeConfig])

  return (
    <div>
      <TabHead title="Display" text="Text sizes on the typing screen" />
      <div
        aria-hidden
        className="mt-[18px] flex h-[150px] flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border border-border/70 bg-muted/[.55]"
      >
        <span className="font-semibold leading-[1.1] tracking-[.04em]" style={{ fontSize: fontSizeConfig.foreignFont }}>
          rigorous
        </span>
        <span className="text-muted-foreground" style={{ fontSize: fontSizeConfig.translateFont }}>
          adj. nghiêm ngặt, kỹ lưỡng
        </span>
      </div>
      <SettingsGroup className="!mt-3.5">
        <SettingsRow label="Word">
          <SettingsRange
            label="Word size"
            value={fontSizeConfig.foreignFont}
            min={20}
            max={96}
            step={4}
            format={(value) => `${value}px`}
            onChange={(value) => onChangeForeignFontSize([value])}
          />
        </SettingsRow>
        <SettingsRow label="Meaning">
          <SettingsRange
            label="Meaning size"
            value={fontSizeConfig.translateFont}
            min={14}
            max={60}
            step={4}
            format={(value) => `${value}px`}
            onChange={(value) => onChangeTranslateFontSize([value])}
          />
        </SettingsRow>
      </SettingsGroup>
      <div className="mt-2 flex justify-end">
        <button
          type="button"
          onClick={onResetFontSize}
          className="inline-flex h-[30px] items-center gap-1.5 rounded-lg px-2 text-[13.5px] font-medium text-muted-foreground transition-colors duration-fast hover:bg-muted hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <IconRefresh aria-hidden className="h-4 w-4" />
          Reset sizes
        </button>
      </div>
    </div>
  )
}
