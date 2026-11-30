import { Panel } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PageHeader } from '@/components/ui/page-header'
import { IRREGULAR_VERBS, type IrregularVerb, VERB_GROUPS, verbGroup } from '@/resources/irregularVerbs'
import { cn } from '@/utils/ui'
import { formsText } from '@/utils/verbs/forms'
import { type SequenceState, createSequencePlayer, formsAudio } from '@/utils/verbs/sequencePlayer'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import IconAlertTriangle from '~icons/tabler/alert-triangle'
import IconVolume from '~icons/tabler/volume'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background'

/** Plays one verb's forms at a time and stops when the page is left. */
export function useFormsPlayer() {
  const [state, setState] = useState<SequenceState>({ playing: null, step: 0, failed: new Set() })
  const player = useMemo(() => createSequencePlayer(setState), [])
  useEffect(() => () => player.stop(), [player])
  return { state, player }
}

/** True when the query is part of any form of the verb or of its meaning. */
function matches(verb: IrregularVerb, query: string): boolean {
  if (query === '') return true
  return [verb.base, ...verb.past, ...verb.participle, verb.meaning].some((text) => text.toLowerCase().includes(query))
}

function VerbRow({ verb, state, onPlay }: { verb: IrregularVerb; state: SequenceState; onPlay: () => void }) {
  const playing = state.playing === verb.base
  const forms = [verb.base, formsText(verb.past), formsText(verb.participle)]
  return (
    <li className="flex items-center gap-3 border-t border-border py-2.5 first:border-t-0">
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Play ${verb.base}, ${verb.past[0]}, ${verb.participle[0]}`}
        className={cn(
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border bg-card transition-colors duration-fast hover:bg-muted',
          playing ? 'border-2 border-primary text-primary' : 'border-border text-muted-foreground',
          focusRing,
        )}
      >
        <IconVolume className="h-5 w-5" aria-hidden />
      </button>
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-baseline gap-x-2 text-base">
          {forms.map((form, i) => (
            <span key={i} className="flex items-baseline gap-x-2">
              {i > 0 ? (
                <span className="text-muted-foreground" aria-hidden>
                  –
                </span>
              ) : null}
              <span className={cn('font-medium', playing && state.step === i ? 'text-primary' : 'text-foreground')}>{form}</span>
            </span>
          ))}
        </p>
        <p lang="vi" className="text-sm text-muted-foreground">
          {verb.meaning}
        </p>
        {state.failed.has(verb.base) ? (
          <p role="status" className="mt-1 flex items-center gap-1.5 text-sm text-destructive">
            <IconAlertTriangle className="h-4 w-4" aria-hidden />
            Couldn&apos;t load this sound
          </p>
        ) : null}
      </div>
    </li>
  )
}

export default function VerbsPage() {
  const { state, player } = useFormsPlayer()
  const [filter, setFilter] = useState('')
  const query = filter.trim().toLowerCase()

  const groups = VERB_GROUPS.map((group) => ({
    ...group,
    verbs: IRREGULAR_VERBS.filter((verb) => verbGroup(verb) === group.id && matches(verb, query)),
  })).filter((group) => group.verbs.length > 0)

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 md:px-8 md:py-8">
      <PageHeader
        title="Irregular verbs"
        subtitle="Base form – past simple – past participle, grouped by how they change. Tap a verb to hear it."
        actions={
          <>
            <Button asChild>
              <Link to="/verbs/practice">Practice forms</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/verbs/regular">Regular verbs</Link>
            </Button>
          </>
        }
      />
      <Input
        type="search"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
        placeholder="Filter by any form or meaning"
        aria-label="Filter verbs"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
      />
      {groups.length === 0 ? <p className="text-center text-muted-foreground">No verb matches</p> : null}
      {groups.map((group) => (
        <Panel key={group.id}>
          <h2 className="text-heading text-foreground">
            {group.name} <span className="text-sm font-normal text-muted-foreground">{group.verbs.length}</span>
          </h2>
          <p lang="vi" className="mb-2 mt-1 text-sm leading-relaxed text-muted-foreground">
            {group.tip}
          </p>
          <ul>
            {group.verbs.map((verb) => (
              <VerbRow key={verb.base} verb={verb} state={state} onPlay={() => player.play(verb.base, formsAudio(verb))} />
            ))}
          </ul>
        </Panel>
      ))}
    </div>
  )
}
