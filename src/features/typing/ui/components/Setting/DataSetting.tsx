import { SettingsGroup, TabHead } from './parts'
import type { ExportProgress, ImportProgress } from '@/features/typing/api/dataExport'
import { exportDatabase, importDatabase } from '@/features/typing/api/dataExport'
import * as Progress from '@radix-ui/react-progress'
import type { ReactNode } from 'react'
import { useCallback, useState } from 'react'
import IconDownload from '~icons/tabler/download'
import IconUpload from '~icons/tabler/upload'

export default function DataSetting() {
  const [isExporting, setIsExporting] = useState(false)
  const [exportProgress, setExportProgress] = useState(0)

  const [isImporting, setIsImporting] = useState(false)
  const [importProgress, setImportProgress] = useState(0)

  const exportProgressCallback = useCallback(({ totalRows, completedRows, done }: ExportProgress) => {
    if (done) {
      setIsExporting(false)
      setExportProgress(100)
      return true
    }
    if (totalRows) {
      setExportProgress(Math.floor((completedRows / totalRows) * 100))
    }

    return true
  }, [])

  const onClickExport = useCallback(() => {
    setExportProgress(0)
    setIsExporting(true)
    exportDatabase(exportProgressCallback)
  }, [exportProgressCallback])

  const importProgressCallback = useCallback(({ totalRows, completedRows, done }: ImportProgress) => {
    if (done) {
      setIsImporting(false)
      setImportProgress(100)
      return true
    }
    if (totalRows) {
      setImportProgress(Math.floor((completedRows / totalRows) * 100))
    }

    return true
  }, [])

  const onStartImport = useCallback(() => {
    setImportProgress(0)
    setIsImporting(true)
  }, [])

  const onClickImport = useCallback(() => {
    importDatabase(onStartImport, importProgressCallback)
  }, [importProgressCallback, onStartImport])

  return (
    <div>
      <TabHead title="Data" text="Back up your practice and bring it to another device" />
      <SettingsGroup>
        <DataRow
          title="Export"
          text="Saves your practice data and your sets to a file. Keep the file as it is: an edited file may not import."
          progress={isExporting || exportProgress > 0 ? exportProgress : null}
          action={
            <button
              type="button"
              onClick={onClickExport}
              disabled={isExporting}
              className="inline-flex h-9 items-center gap-[7px] rounded-[9px] bg-primary px-3.5 text-[13.5px] font-medium text-primary-foreground transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
            >
              <IconDownload aria-hidden className="h-[18px] w-[18px]" />
              {isExporting ? 'Exporting…' : 'Export data'}
            </button>
          }
        />
        <DataRow
          title="Import"
          danger
          text={
            <>
              Replaces <b className="font-semibold text-destructive">all</b> your current data with the file, your sets included.
            </>
          }
          progress={isImporting || importProgress > 0 ? importProgress : null}
          action={
            <button
              type="button"
              onClick={onClickImport}
              disabled={isImporting}
              className="inline-flex h-9 items-center gap-[7px] rounded-[9px] border border-destructive/[.45] px-3.5 text-[13.5px] font-medium text-destructive transition-colors hover:bg-destructive/[.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
            >
              <IconUpload aria-hidden className="h-[18px] w-[18px]" />
              {isImporting ? 'Importing…' : 'Import data'}
            </button>
          }
        />
      </SettingsGroup>
    </div>
  )
}

function DataRow({
  title,
  text,
  action,
  progress,
  danger = false,
}: {
  title: string
  text: ReactNode
  action: ReactNode
  progress: number | null
  danger?: boolean
}) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-x-[18px] gap-y-1.5 px-4 py-3.5 [&+&]:border-t [&+&]:border-border/70">
      <strong className={`text-sm font-medium ${danger ? 'text-destructive' : ''}`}>{title}</strong>
      <div className="row-span-2">{action}</div>
      <p className="m-0 text-[12.5px] text-muted-foreground">{text}</p>
      {progress !== null && (
        <Progress.Root
          value={progress}
          className="col-span-2 mt-1 h-1.5 overflow-hidden rounded-full bg-muted"
          aria-label={`${title} ${progress}%`}
        >
          <Progress.Indicator
            className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </Progress.Root>
      )}
    </div>
  )
}
