import CategorizeBlock from './CategorizeBlock'
import GameBlock from './GameBlock'
import GapTextBlock from './GapTextBlock'
import ImageBlock from './ImageBlock'
import LinkBlock from './LinkBlock'
import ListBlock from './ListBlock'
import QuestionsBlock from './QuestionsBlock'
import RolePlayBlock from './RolePlayBlock'
import SpeakBlock from './SpeakBlock'
import TableBlock from './TableBlock'
import TextBlock from './TextBlock'
import TickBlock from './TickBlock'
import VideoBlock from './VideoBlock'
import YesNoBlock from './YesNoBlock'
import type { Block, BlockKind, Lesson, Slide } from '@/lessons/types'
import type { SlideState } from '@/utils/lessons/progress'

export type BlockProps<K extends BlockKind = BlockKind> = {
  block: Extract<Block, { kind: K }>
  lesson: Lesson
  slide: Slide
  blockIndex: number
  state: SlideState | undefined
  onState: (next: SlideState | null) => void
}

/** Every block kind, keyed by `block.kind`; part 2 replaces SpeakBlock and extends GameBlock with the recorder. */
export const BLOCKS: { [K in BlockKind]: (props: BlockProps<K>) => JSX.Element } = {
  text: TextBlock,
  list: ListBlock,
  image: ImageBlock,
  video: VideoBlock,
  link: LinkBlock,
  table: TableBlock,
  speak: SpeakBlock,
  game: GameBlock,
  'gap-text': GapTextBlock,
  tick: TickBlock,
  categorize: CategorizeBlock,
  'yes-no': YesNoBlock,
  questions: QuestionsBlock,
  'role-play': RolePlayBlock,
}

export { ExerciseActions } from './ExerciseActions'
