import type { BlockProps } from './index'

export default function SpeakBlock({ block }: BlockProps<'speak'>) {
  return (
    <div className="flex flex-col gap-3">
      <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground marker:text-muted-foreground sm:text-base">
        {block.prompts.map((prompt) => (
          <li key={prompt.id}>{prompt.text}</li>
        ))}
      </ol>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Recording comes soon</p>
    </div>
  )
}
