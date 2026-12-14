import DictTagSwitcher from './DictTagSwitcher'
import DictionaryComponent from './DictionaryWithoutCover'
import { Section } from '@/components/ui/page'
import type { Dictionary } from '@/core/typings'
import { currentDictInfoAtom } from '@/store'
import { findCommonValues } from '@/utils'
import { useAtomValue } from 'jotai'
import { useCallback, useEffect, useMemo, useState } from 'react'

/** One category of the library: its name as a section heading, a tag choice when it has several, then the set cards. */
export default function DictionaryGroup({
  category,
  groupedDictsByTag,
}: {
  category: string
  groupedDictsByTag: Record<string, Dictionary[]>
}) {
  const tagList = useMemo(() => Object.keys(groupedDictsByTag), [groupedDictsByTag])
  const [currentTag, setCurrentTag] = useState(tagList.length > 0 ? tagList[0] : '')
  const currentDictInfo = useAtomValue(currentDictInfoAtom)

  const onChangeCurrentTag = useCallback((tag: string) => {
    setCurrentTag(tag)
  }, [])

  useEffect(() => {
    const commonTags = findCommonValues(tagList, currentDictInfo.tags)
    if (commonTags.length > 0) {
      setCurrentTag(commonTags[0])
    }
  }, [currentDictInfo.tags, tagList])

  return (
    // `w-full`: the parent aligns its children to the start, which would shrink this block to its content and leave the grid a single column
    <Section title={category} className="w-full">
      {tagList.length > 1 ? <DictTagSwitcher tagList={tagList} currentTag={currentTag} onChangeCurrentTag={onChangeCurrentTag} /> : null}
      <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(20rem,100%),1fr))]">
        {currentTag && groupedDictsByTag[currentTag] ? (
          groupedDictsByTag[currentTag].map((dict) => <DictionaryComponent key={dict.id} dictionary={dict} />)
        ) : (
          <div className="col-span-full text-center text-muted-foreground">No dictionaries available in this category</div>
        )}
      </div>
    </Section>
  )
}
