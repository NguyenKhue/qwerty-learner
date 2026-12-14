import { Segmented } from '@/components/ui/segmented'

type Props = {
  tagList: string[]
  currentTag: string
  onChangeCurrentTag: (tag: string) => void
}

/** Narrows a library category to one tag (IELTS, GRE, …). Wraps on narrow screens instead of running off the side. */
export default function DictTagSwitcher({ tagList, currentTag, onChangeCurrentTag }: Props) {
  return (
    <Segmented
      label="Tag"
      className="self-start"
      options={tagList.map((tag) => ({ value: tag, label: tag }))}
      value={currentTag}
      onChange={onChangeCurrentTag}
    />
  )
}
