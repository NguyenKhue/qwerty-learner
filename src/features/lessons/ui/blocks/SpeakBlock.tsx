import Recorder from './Recorder'
import type { BlockProps } from './index'
import { IpaLine } from '@/components/LessonIpa'
import { SpeakLine } from '@/components/SpeakLine'

/** Prompts to answer aloud, each with a recorder that scores the answer against the lesson's words. */
export default function SpeakBlock({ block, lesson }: BlockProps<'speak'>) {
  const targets = block.targets ?? lesson.vocabulary.map((word) => word.text)
  return (
    <ol className="flex list-decimal flex-col gap-4 pl-5 text-sm leading-relaxed text-foreground marker:text-muted-foreground sm:text-base">
      {block.prompts.map((prompt) => (
        <li key={prompt.id} className="flex flex-col gap-2 pl-1">
          <span>
            {prompt.text}
            <SpeakLine text={prompt.text} />
            <IpaLine text={prompt.text} />
          </span>
          <Recorder lessonId={lesson.id} promptId={prompt.id} prompt={prompt.text} targets={targets} />
        </li>
      ))}
    </ol>
  )
}
