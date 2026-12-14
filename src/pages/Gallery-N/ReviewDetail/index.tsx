import { Button } from '@/components/ui/button'
import type { Dictionary } from '@/core/typings'
import { currentChapterAtom, currentDictIdAtom, reviewModeInfoAtom } from '@/store'
import { timeStamp2String } from '@/utils'
import type { TErrorWordData } from '@/utils/db/review-record'
import { generateNewWordReviewRecord, useGetLatestReviewRecord } from '@/utils/db/review-record'
import * as Progress from '@radix-ui/react-progress'
import { useSetAtom } from 'jotai'
import { useNavigate } from 'react-router-dom'
import MdiRobotAngry from '~icons/mdi/robot-angry'

export function ReviewDetail({ errorData, dict }: { errorData: TErrorWordData[]; dict: Dictionary }) {
  const latestReviewRecord = useGetLatestReviewRecord(dict.id)
  const setReviewModeInfo = useSetAtom(reviewModeInfoAtom)
  const setCurrentDictId = useSetAtom(currentDictIdAtom)
  const navigate = useNavigate()
  const setCurrentChapter = useSetAtom(currentChapterAtom)

  const startReview = async () => {
    setCurrentDictId(dict.id)
    setCurrentChapter(-1)

    const record = await generateNewWordReviewRecord(dict.id, errorData)
    setReviewModeInfo({ isReviewMode: true, reviewRecord: record })
    navigate('/typing')
  }

  const continueReview = () => {
    setCurrentDictId(dict.id)
    setCurrentChapter(-1)

    setReviewModeInfo({ isReviewMode: true, reviewRecord: latestReviewRecord })
    navigate('/typing')
  }

  return (
    <div className="flex h-full flex-col items-center justify-around px-60">
      <div>
        <MdiRobotAngry fontSize={30} className="text-primary " />
        <blockquote>
          <p className="text-lg font-medium text-muted-foreground ">
            We use your practice history, mistake count and practice time in this dictionary to generate a review list intelligently
            <br />
            This generation method is still experimental and we will keep improving it
          </p>
        </blockquote>
      </div>
      <div className="flex w-full flex-col items-center">
        {latestReviewRecord && (
          <>
            <div className=" ml-10 flex w-full items-center py-0">
              <Progress.Root
                value={latestReviewRecord.index + 1}
                max={latestReviewRecord.words.length}
                className="mr-4 h-2 w-full rounded-full border  border-primary bg-card"
              >
                <Progress.Indicator
                  className="h-full rounded-full bg-primary pl-0"
                  style={{ width: `calc(${((latestReviewRecord.index + 1) / latestReviewRecord.words.length) * 100}% )` }}
                />
              </Progress.Root>
              <span className="p-0 text-xs">
                {latestReviewRecord.index + 1}/{latestReviewRecord.words.length}
              </span>
            </div>
            <div className="mt-1 text-sm font-normal text-muted-foreground">{`( created on ${timeStamp2String(
              latestReviewRecord.createTime,
            )} )`}</div>
          </>
        )}

        {!latestReviewRecord && <div>Mistakes in this dictionary: {errorData.length}</div>}

        <div className="mt-6 flex gap-10">
          {latestReviewRecord && (
            <Button size="sm" onClick={continueReview}>
              Continue current progress
            </Button>
          )}
          <Button size="sm" onClick={startReview}>
            Start {latestReviewRecord && 'a new '}review
          </Button>
        </div>
      </div>
    </div>
  )
}
