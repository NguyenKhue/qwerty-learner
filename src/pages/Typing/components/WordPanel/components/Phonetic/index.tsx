import IpaPhonetic from '@/components/IpaPhonetic'
import type { Word, WordWithIndex } from '@/core/typings'
import { isTextSelectableAtom, phoneticConfigAtom } from '@/store'
import { useAtomValue } from 'jotai'

export type PhoneticProps = {
  word: WordWithIndex | Word
}

function Phonetic({ word }: PhoneticProps) {
  const phoneticConfig = useAtomValue(phoneticConfigAtom)
  const isTextSelectable = useAtomValue(isTextSelectableAtom)

  return (
    <div
      className={`space-x-5 text-center text-lg text-muted-foreground transition-colors duration-base  ${
        isTextSelectable && 'select-text'
      }`}
    >
      {phoneticConfig.type === 'us' && word.usphone && word.usphone.length > 1 && (
        <span>
          AmE: [<IpaPhonetic phonetic={word.usphone} word={word.name} />]
        </span>
      )}
      {phoneticConfig.type === 'uk' && word.ukphone && word.ukphone.length > 1 && (
        <span>
          BrE: [<IpaPhonetic phonetic={word.ukphone} word={word.name} />]
        </span>
      )}
    </div>
  )
}

export default Phonetic
