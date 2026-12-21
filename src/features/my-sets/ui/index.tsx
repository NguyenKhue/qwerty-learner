import CopyBuiltIn from './CopyBuiltIn'
import ImportPanel from './ImportPanel'
import SetActionsMenu from './SetActionsMenu'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Page } from '@/components/ui/page'
import { PageHeader } from '@/components/ui/page-header'
import type { Dictionary } from '@/core/typings'
import { currentChapterAtom, currentDictIdAtom } from '@/store'
import { orderedCustomDictionariesAtom, pinnedSetsAtom, togglePinned } from '@/store/customDicts'
import { customEditPath, customIdOf, customViewPath, deleteCustomDict, duplicateCustomDict } from '@/utils/db/custom-dict'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import type { CSSProperties } from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import IconBooks from '~icons/tabler/books'
import IconPinnedFilled from '~icons/tabler/pinned-filled'

export default function MySetsPage() {
  const navigate = useNavigate()
  // Pinned sets come first: the learner keeps the sets they use every day in reach however many sets there are
  const sets = useAtomValue(orderedCustomDictionariesAtom)
  const [pinnedIds, setPinnedIds] = useAtom(pinnedSetsAtom)
  const setCurrentDictId = useSetAtom(currentDictIdAtom)
  const setCurrentChapter = useSetAtom(currentChapterAtom)
  const [error, setError] = useState('')

  // Every mode is one click away on the dashboard, so opening a set just makes it the current one
  const onOpen = (dict: Dictionary) => {
    setCurrentDictId(dict.id)
    setCurrentChapter(0)
    navigate('/')
  }

  const onDelete = async (dict: Dictionary) => {
    if (!window.confirm(`Delete "${dict.name}"? Its study progress and typing records will be deleted too.`)) return
    setError('')
    try {
      await deleteCustomDict(customIdOf(dict.id))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not delete the set')
    }
  }

  const onDuplicate = async (dict: Dictionary) => {
    setError('')
    try {
      await duplicateCustomDict(customIdOf(dict.id))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not duplicate the set')
    }
  }

  return (
    <Page width="wide">
      <div style={{ '--i': 0 } as CSSProperties}>
        <PageHeader title="My sets" actions={<Button onClick={() => navigate('/my-sets/new')}>New set</Button>} />
      </div>

      {/* The ways to add a set come first, so they stay in reach however many sets there are below */}
      <div style={{ '--i': 1 } as CSSProperties} className="flex flex-col gap-4">
        <ImportPanel />
        <CopyBuiltIn />
      </div>

      <div style={{ '--i': 2 } as CSSProperties}>
        {sets.length === 0 ? (
          <Card className="flex flex-col items-center gap-3 border-dashed p-8 text-center">
            <IconBooks className="h-10 w-10 text-muted-foreground" aria-hidden />
            <p className="text-sm text-muted-foreground">
              You have no sets yet. Create one, import a file, or copy a built-in dictionary below.
            </p>
            <Button onClick={() => navigate('/my-sets/new')}>New set</Button>
          </Card>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sets.map((dict) => {
              const viewPath = customViewPath(dict.id) ?? '/my-sets'
              const pinned = pinnedIds.indexOf(dict.id) !== -1
              return (
                <li key={dict.id} className="flex min-w-0">
                  <Card interactive className="relative flex w-full items-start gap-2 p-4 sm:p-5">
                    <div className="min-w-0 flex-1">
                      <div className="flex min-w-0 items-center gap-1.5">
                        {pinned && <IconPinnedFilled className="h-4 w-4 shrink-0 text-primary" role="img" aria-label="Pinned" />}
                        {/* Stretched link: the ::after overlay makes the whole card open the set, the menu sits above it via z-10 */}
                        <Link
                          to={viewPath}
                          className="min-w-0 truncate text-base font-semibold text-foreground after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {dict.name}
                        </Link>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{dict.length} words</p>
                      {dict.description && <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">{dict.description}</p>}
                    </div>
                    {/* The overflow menu sits in the top corner, next to the title, the way a card's actions usually do */}
                    <div className="relative z-10 -mr-2 -mt-2 shrink-0">
                      <SetActionsMenu
                        name={dict.name}
                        pinned={pinned}
                        onOpen={() => onOpen(dict)}
                        onTogglePin={() => setPinnedIds((ids) => togglePinned(ids, dict.id))}
                        onEdit={() => navigate(customEditPath(dict.id) ?? '/my-sets')}
                        onDuplicate={() => onDuplicate(dict)}
                        onDelete={() => onDelete(dict)}
                      />
                    </div>
                  </Card>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </Page>
  )
}
