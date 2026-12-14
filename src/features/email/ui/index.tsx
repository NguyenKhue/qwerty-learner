import { Panel } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/ui/empty-state'
import { Input } from '@/components/ui/input'
import { Page, Section } from '@/components/ui/page'
import { PageHeader } from '@/components/ui/page-header'
import { displayText } from '@/features/email/lib/markup'
import {
  EMAIL_PARTS,
  EMAIL_PHRASES,
  EMAIL_SITUATIONS,
  type EmailPhrase,
  type EmailSituation,
  situationColumns,
} from '@/resources/emailPhrases'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import IconSearch from '~icons/tabler/search'

function matches(phrase: EmailPhrase, query: string): boolean {
  return query === '' || displayText(phrase.text).toLowerCase().includes(query) || phrase.vi.toLowerCase().includes(query)
}

/** Phrases grouped by function, in the order the functions first appear. */
function byFunction(phrases: EmailPhrase[]): [string, EmailPhrase[]][] {
  const groups = new Map<string, EmailPhrase[]>()
  for (const phrase of phrases) groups.set(phrase.function, (groups.get(phrase.function) ?? []).concat(phrase))
  return [...groups]
}

function PhraseItem({ phrase }: { phrase: EmailPhrase }) {
  return (
    <li className="py-1.5">
      <p className="text-foreground">{displayText(phrase.text)}</p>
      <p lang="vi" className="text-sm text-muted-foreground">
        {phrase.vi}
      </p>
    </li>
  )
}

function SituationPanel({ situation, phrases }: { situation: EmailSituation; phrases: EmailPhrase[] }) {
  const twoRegisters = phrases.some((p) => p.register !== 'neutral')
  const columns = situationColumns(situation)
  return (
    <Panel>
      <h3 className="text-heading text-foreground">{situation.title}</h3>
      <p lang="vi" className="mb-2 text-sm text-muted-foreground">
        {situation.titleVi}
      </p>
      {byFunction(phrases).map(([fn, list]) => (
        <section key={fn} className="border-t border-border py-2 first-of-type:border-t-0">
          <h4 className="text-sm font-medium text-primary">{fn}</h4>
          {twoRegisters ? (
            <div className="grid gap-x-6 sm:grid-cols-2">
              {(['formal', 'informal'] as const).map((register) => {
                const items = list.filter((p) => p.register === register)
                return (
                  <div key={register}>
                    {items.length > 0 ? (
                      <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{columns[register]}</p>
                    ) : null}
                    <ul>
                      {items.map((phrase) => (
                        <PhraseItem key={phrase.id} phrase={phrase} />
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          ) : (
            <ul>
              {list.map((phrase) => (
                <PhraseItem key={phrase.id} phrase={phrase} />
              ))}
            </ul>
          )}
        </section>
      ))}
    </Panel>
  )
}

export default function EmailPage() {
  const [filter, setFilter] = useState('')
  const query = filter.trim().toLowerCase()

  const parts = EMAIL_PARTS.map((part) => ({
    part,
    situations: EMAIL_SITUATIONS.filter((s) => s.part === part)
      .map((situation) => ({ situation, phrases: EMAIL_PHRASES.filter((p) => p.situation === situation.id && matches(p, query)) }))
      .filter(({ phrases }) => phrases.length > 0),
  })).filter(({ situations }) => situations.length > 0)

  return (
    <Page width="default">
      <PageHeader
        title="Email phrases"
        subtitle="Phrases for each situation, formal and informal."
        actions={
          <>
            <Button asChild>
              <Link to="/email/write">Write phrases</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/email/switch">Switch register</Link>
            </Button>
          </>
        }
      />
      <Input
        type="search"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
        placeholder="Filter by English or Vietnamese"
        aria-label="Filter phrases"
        autoComplete="off"
        spellCheck={false}
      />
      {parts.length === 0 ? (
        <EmptyState icon={IconSearch} title="No phrase matches" description="Try a shorter word, in English or Vietnamese." />
      ) : null}
      {parts.map(({ part, situations }) => (
        <Section key={part} title={part}>
          {situations.map(({ situation, phrases }) => (
            <SituationPanel key={situation.id} situation={situation} phrases={phrases} />
          ))}
        </Section>
      ))}
    </Page>
  )
}
