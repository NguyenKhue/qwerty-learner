import { listWrongWords } from '../api'
import { currentRowDetailAtom } from '../model'
import type { groupedWordRecords } from '../model/type'
import DropdownExport from './DropdownExport'
import ErrorRow, { ROW_GRID } from './ErrorRow'
import type { ISortType } from './HeadWrongNumber'
import HeadWrongNumber from './HeadWrongNumber'
import Pagination, { ITEM_PER_PAGE } from './Pagination'
import RowDetail from './RowDetail'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { EmptyState } from '@/components/ui/empty-state'
import { Page } from '@/components/ui/page'
import { PageHeader } from '@/components/ui/page-header'
import { toWordRecord } from '@/data/hydrate'
import { useDeleteWordRecord } from '@/hooks/useDeleteWordRecord'
import { useAtomValue } from 'jotai'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import IconNotebook from '~icons/tabler/notebook'

export function ErrorBook() {
  const [groupedRecords, setGroupedRecords] = useState<groupedWordRecords[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = useMemo(() => Math.ceil(groupedRecords.length / ITEM_PER_PAGE), [groupedRecords.length])
  const [sortType, setSortType] = useState<ISortType>('asc')
  const currentRowDetail = useAtomValue(currentRowDetailAtom)
  const { deleteWordRecord } = useDeleteWordRecord()
  const [reload, setReload] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const setPage = useCallback(
    (page: number) => {
      if (page < 1 || page > totalPages) return
      setCurrentPage(page)
    },
    [totalPages],
  )

  const setSort = useCallback(
    (sortType: ISortType) => {
      setSortType(sortType)
      setPage(1)
    },
    [setPage],
  )

  const sortedRecords = useMemo(() => {
    if (sortType === 'none') return groupedRecords
    return [...groupedRecords].sort((a, b) => {
      if (sortType === 'asc') {
        return a.wrongCount - b.wrongCount
      } else {
        return b.wrongCount - a.wrongCount
      }
    })
  }, [groupedRecords, sortType])

  const renderRecords = useMemo(() => {
    const start = (currentPage - 1) * ITEM_PER_PAGE
    const end = start + ITEM_PER_PAGE
    return sortedRecords.slice(start, end)
  }, [currentPage, sortedRecords])

  useEffect(() => {
    listWrongWords().then((rows) => {
      const records = rows.map(toWordRecord)
      const groups: groupedWordRecords[] = []

      records.forEach((record) => {
        let group = groups.find((g) => g.word === record.word && g.dict === record.dict)
        if (!group) {
          group = { word: record.word, dict: record.dict, records: [], wrongCount: 0 }
          groups.push(group)
        }
        group.records.push(record)
      })

      groups.forEach((group) => {
        group.wrongCount = group.records.reduce((acc, cur) => {
          acc += cur.wrongCount
          return acc
        }, 0)
      })

      setGroupedRecords(groups)
      setLoaded(true)
    })
  }, [reload])

  const handleDelete = async (word: string, dict: string) => {
    await deleteWordRecord(word, dict)
    setReload((prev) => !prev)
  }

  return (
    <>
      <Page width="wide" className={`${currentRowDetail ? 'blur-sm' : ''}`}>
        <PageHeader
          title="Error book"
          subtitle="Words you mistyped. Click one to see its mistakes."
          actions={groupedRecords.length > 0 ? <DropdownExport renderRecords={sortedRecords} /> : undefined}
        />
        {loaded && groupedRecords.length === 0 ? (
          <EmptyState
            icon={IconNotebook}
            title="No mistakes yet"
            description="Words you mistype in Typing are collected here, so you can review them later."
            action={
              <Button asChild>
                <Link to="/typing">Start typing</Link>
              </Button>
            }
          />
        ) : (
          <>
            <Card className="p-0 sm:p-0">
              <div className={`${ROW_GRID} rounded-t-xl bg-muted px-4 py-1 text-sm font-medium text-muted-foreground`}>
                <span>Word</span>
                <span className="hidden md:block">Meaning</span>
                <HeadWrongNumber sortType={sortType} setSortType={setSort} />
                <span className="hidden md:block">Dictionary</span>
              </div>
              <ul className="divide-y divide-border">
                {renderRecords.map((record) => (
                  <ErrorRow key={`${record.dict}-${record.word}`} record={record} onDelete={() => handleDelete(record.word, record.dict)} />
                ))}
              </ul>
            </Card>
            <Pagination page={currentPage} setPage={setPage} totalPages={totalPages} />
          </>
        )}
      </Page>
      {currentRowDetail && <RowDetail currentRowDetail={currentRowDetail} allRecords={sortedRecords} />}
    </>
  )
}
