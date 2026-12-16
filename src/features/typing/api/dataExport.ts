import { apiHeaders, apiUrl } from '@/data/api'
import { emit } from '@/data/events'
import { getCurrentDate } from '@/utils'

export type ExportProgress = {
  totalRows?: number
  completedRows: number
  done: boolean
}

export type ImportProgress = {
  totalRows?: number
  completedRows: number
  done: boolean
}

export async function exportDatabase(callback: (exportProgress: ExportProgress) => boolean) {
  callback({ completedRows: 0, done: false })

  const response = await fetch(apiUrl('/api/export/json'), { headers: apiHeaders() })
  if (!response.ok) throw new Error('The export failed')
  const blob = await response.blob()

  const { saveAs } = await import('file-saver')
  saveAs(blob, `Qwerty-Learner-User-Data-${getCurrentDate()}.gz`)
  callback({ completedRows: 1, totalRows: 1, done: true })
}

export async function importDatabase(onStart: () => void, callback: (importProgress: ImportProgress) => boolean) {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'application/gzip'
  input.addEventListener('change', async () => {
    const file = input.files?.[0]
    if (!file) return

    onStart()

    const response = await fetch(apiUrl('/api/import'), { method: 'POST', headers: apiHeaders(), body: file })
    if (!response.ok) {
      let message = 'The import failed'
      try {
        const body = (await response.json()) as { error?: { message?: string } }
        if (body.error?.message) message = body.error.message
      } catch {
        // Keep the default message when the answer has no readable body
      }
      throw new Error(message)
    }

    emit('*')
    callback({ completedRows: 1, totalRows: 1, done: true })
  })

  input.click()
}
