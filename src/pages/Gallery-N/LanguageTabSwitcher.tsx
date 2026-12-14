import { GalleryContext } from '.'
import type { LanguageCategoryType } from '@/core/typings'
import { RadioGroup } from '@headlessui/react'
import { useCallback, useContext } from 'react'

export type LanguageTabOption = {
  id: LanguageCategoryType
  name: string
}

const options: LanguageTabOption[] = [
  { id: 'en', name: 'English' },
  { id: 'ja', name: 'Japanese' },
  { id: 'de', name: 'German' },
  { id: 'kk', name: 'Kazakh' },
  { id: 'id', name: 'Indonesian' },
  { id: 'code', name: 'Code' },
]

export function LanguageTabSwitcher() {
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  const { state, setState } = useContext(GalleryContext)!

  const onChangeTab = useCallback(
    (tab: string) => {
      setState((draft) => {
        draft.currentLanguageTab = tab as LanguageCategoryType
      })
    },
    [setState],
  )

  return (
    <RadioGroup value={state.currentLanguageTab} onChange={onChangeTab} className="max-w-full self-start">
      {/* The same well as Segmented and Tabs; it scrolls sideways on phones */}
      <div className="flex max-w-full gap-1 overflow-x-auto rounded-lg bg-muted p-1 [scrollbar-width:none]">
        {options.map((option) => (
          <RadioGroup.Option
            key={option.id}
            value={option.id}
            className="shrink-0 cursor-pointer rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {({ checked }) => (
              <div
                className={`flex h-10 items-center rounded-md px-4 text-sm font-medium transition-[color,background-color,box-shadow] duration-fast ${
                  checked ? 'bg-card text-foreground shadow-1' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {option.name}
              </div>
            )}
          </RadioGroup.Option>
        ))}
      </div>
    </RadioGroup>
  )
}
