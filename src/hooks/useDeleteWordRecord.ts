import { call } from '@/data/rpc'
import { useCallback } from 'react'

export function useDeleteWordRecord() {
  const deleteWordRecord = useCallback(async (word: string, dict: string) => {
    try {
      const deletedCount = await call('words.deleteByWord', word, dict)
      return deletedCount
    } catch (error) {
      console.error(`Error while deleting word record:`, error)
    }
  }, [])

  return { deleteWordRecord }
}
