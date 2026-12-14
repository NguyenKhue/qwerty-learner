import { listRolePlays, startRolePlay } from '../../api'
import RolePlayChat, { ConversationLines, namesOf } from './RolePlayChat'
import RolePlayFeedback from './RolePlayFeedback'
import type { BlockProps } from './index'
import type { RolePlayScenario, RolePlaySession, RolePlaySide } from '@/core/contract/rolePlay'
import { otherSide } from '@/core/contract/rolePlay'
import { openAfterAnswer } from '@/features/lessons/lib/rolePlay'
import { stopSpeaking } from '@/utils/grammar/speak'
import { cn } from '@/utils/ui'
import dayjs from 'dayjs'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import IconChevronDown from '~icons/tabler/chevron-down'
import IconHistory from '~icons/tabler/history'
import IconLoader from '~icons/tabler/loader-2'
import IconMessages from '~icons/tabler/messages'
import IconMicrophone from '~icons/tabler/microphone'
import IconUser from '~icons/tabler/user'
import IconX from '~icons/tabler/x'

const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error))

const SIDES: RolePlaySide[] = ['a', 'b']

/** One row of Past conversations: when, which card, and the score or "Not finished". */
function PastRow({ session, open, onToggle }: { session: RolePlaySession; open: boolean; onToggle: () => void }) {
  const names = namesOf(session)
  const score = session.feedback?.overall
  const turns = session.turns.filter((turn) => turn.speaker === 'learner').length
  return (
    <li className={cn('rounded-lg border transition-colors', open ? 'border-border bg-muted/10' : 'border-transparent')}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-muted"
      >
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-foreground">{dayjs(session.createdAt).format('D MMM, HH:mm')}</span>
          <span className="text-xs text-muted-foreground">
            You were the {names.learner.toLowerCase()} · {turns} {turns === 1 ? 'turn' : 'turns'}
          </span>
        </span>
        <span
          className={cn(
            'rounded-full px-2.5 py-0.5 text-sm tabular-nums',
            score === undefined ? 'text-muted-foreground' : score >= 7 ? 'bg-accent/15 text-foreground' : 'bg-muted text-foreground',
          )}
        >
          {score === undefined ? 'Not finished' : `${score}/10`}
        </span>
        <IconChevronDown className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-180')} aria-hidden />
      </button>
      {open ? (
        <div className="px-2 pb-2">
          {session.feedback ? (
            <RolePlayFeedback session={session} />
          ) : (
            <div className="rounded-xl border border-border bg-card p-4">
              <ConversationLines session={session} />
            </div>
          )}
        </div>
      ) : null}
    </li>
  )
}

/**
 * A role-play practised with the AI as the partner: pick a card, talk turn by turn, get the feedback at the end. Every
 * conversation is kept and listed under the block.
 */
export default function RolePlayBlock({ block, lesson }: BlockProps<'role-play'>) {
  const [sessions, setSessions] = useState<RolePlaySession[]>([])
  const [active, setActive] = useState<RolePlaySession | null>(null)
  const [starting, setStarting] = useState<RolePlaySide | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [pastOpen, setPastOpen] = useState(false)
  const [shown, setShown] = useState<string | null>(null)

  const scenario: RolePlayScenario = { title: block.title, scene: block.scene, phrases: block.phrases, roles: block.roles }
  const past = sessions.filter((session) => session.id !== active?.id)
  const scores = past.flatMap((session) => (session.feedback ? [session.feedback.overall] : []))
  const best = scores.length > 0 ? Math.max(...scores) : null

  const load = useCallback(async () => {
    try {
      const all = await listRolePlays(lesson.id)
      setSessions(all.filter((session) => session.rolePlayId === block.id))
    } catch {
      // The list is a convenience; the role-play still works without it
    }
  }, [lesson.id, block.id])

  useEffect(() => {
    void load()
  }, [load])

  const start = async (side: RolePlaySide) => {
    if (starting) return
    stopSpeaking()
    setError(null)
    setStarting(side)
    try {
      setActive(await startRolePlay({ lessonId: lesson.id, rolePlayId: block.id, learnerRole: side, scenario }))
      void load()
    } catch (cause) {
      setError(messageOf(cause))
    } finally {
      setStarting(null)
    }
  }

  // An answer that arrives after Leave (or after another conversation started) is saved, but does not reopen the chat
  const update = (session: RolePlaySession) => {
    setActive((open) => openAfterAnswer(open, session))
    void load()
  }

  const close = () => {
    stopSpeaking()
    setActive(null)
    void load()
  }

  return (
    <section
      className="flex flex-col gap-3 rounded-xl border border-border bg-muted/20 p-3 sm:p-4"
      aria-label={`${block.title}: practise with AI`}
    >
      <header className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <IconMessages className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
          <h3 className="flex-1 font-semibold text-foreground">{block.title}</h3>
          {active ? (
            <button
              type="button"
              onClick={close}
              className="flex items-center gap-1 rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <IconX className="h-4 w-4" aria-hidden />
              {active.feedback ? 'Close' : 'Leave'}
            </button>
          ) : (
            <span className="shrink-0 rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">Practise with AI</span>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{block.scene}</p>
      </header>

      {active === null ? (
        <div className="flex flex-wrap gap-2.5">
          {SIDES.map((side, index) => {
            const role = block.roles[index]
            const youStart = role.starts
            const partner = block.roles[1 - index]
            return (
              <button
                key={side}
                type="button"
                onClick={() => void start(side)}
                disabled={starting !== null}
                className="group flex min-w-[13rem] flex-1 basis-0 flex-col items-start gap-1 rounded-xl border border-border bg-card p-4 text-left shadow-1 transition hover:border-primary/60 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
              >
                <span className="text-xs text-muted-foreground">{role.label}</span>
                <span className="font-semibold text-foreground group-hover:text-primary">I&apos;m the {role.name.toLowerCase()}</span>
                <span className="text-sm text-muted-foreground">{role.goal}</span>
                <span className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  {starting === side ? (
                    <>
                      <IconLoader className="h-3.5 w-3.5 animate-spin" aria-hidden />
                      Starting…
                    </>
                  ) : youStart ? (
                    <>
                      <IconMicrophone className="h-3.5 w-3.5" aria-hidden />
                      You start
                    </>
                  ) : (
                    <>
                      <IconUser className="h-3.5 w-3.5" aria-hidden />
                      The AI ({partner.name.toLowerCase()}) starts
                    </>
                  )}
                </span>
              </button>
            )
          })}
        </div>
      ) : active.feedback ? (
        <RolePlayFeedback
          session={active}
          onTryAgain={() => void start(active.learnerRole)}
          onSwitchRoles={() => void start(otherSide(active.learnerRole))}
        />
      ) : (
        <RolePlayChat key={active.id} session={active} onSession={update} />
      )}

      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}{' '}
          <Link to="/settings/ai" className="underline underline-offset-2">
            AI &amp; speech settings
          </Link>
        </p>
      ) : null}

      {past.length > 0 ? (
        <details className="group text-sm" open={pastOpen} onToggle={(event) => setPastOpen(event.currentTarget.open)}>
          <summary className="flex cursor-pointer list-none items-center gap-2.5 rounded-lg border border-border/60 bg-muted/20 px-3 py-2 transition-colors hover:bg-muted/50 [&::-webkit-details-marker]:hidden">
            <IconHistory className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
            <span className="font-medium text-foreground">Past conversations</span>
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">{past.length}</span>
            <span className="ml-auto flex items-center gap-2 text-muted-foreground">
              {best !== null ? (
                <span>
                  Best <span className="font-medium tabular-nums text-foreground">{best}/10</span>
                </span>
              ) : null}
              <IconChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
            </span>
          </summary>
          <ul className="mt-2 flex flex-col gap-1">
            {past.map((session) => (
              <PastRow
                key={session.id}
                session={session}
                open={shown === session.id}
                onToggle={() => setShown(shown === session.id ? null : session.id)}
              />
            ))}
          </ul>
        </details>
      ) : null}
    </section>
  )
}
