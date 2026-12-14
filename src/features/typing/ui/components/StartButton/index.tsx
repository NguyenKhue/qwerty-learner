import { TypingContext, TypingStateActionType } from '../../../model'
import Tooltip from '@/components/Tooltip'
import { randomConfigAtom } from '@/store'
import { autoUpdate, offset, useFloating, useHover, useInteractions } from '@floating-ui/react'
import { useAtomValue } from 'jotai'
import { useCallback, useContext, useState } from 'react'
import { useHotkeys } from 'react-hotkeys-hook'

export default function StartButton({ isLoading }: { isLoading: boolean }) {
  // eslint-disable-next-line  @typescript-eslint/no-non-null-assertion
  const { state, dispatch } = useContext(TypingContext)!
  const randomConfig = useAtomValue(randomConfigAtom)

  const onToggleIsTyping = useCallback(() => {
    !isLoading && dispatch({ type: TypingStateActionType.TOGGLE_IS_TYPING })
  }, [isLoading, dispatch])

  const onClickRestart = useCallback(() => {
    dispatch({ type: TypingStateActionType.REPEAT_CHAPTER, shouldShuffle: randomConfig.isOpen })
  }, [dispatch, randomConfig.isOpen])

  useHotkeys('enter', onToggleIsTyping, { enableOnFormTags: true, preventDefault: true }, [onToggleIsTyping])

  const [isShowReStartButton, setIsShowReStartButton] = useState(false)
  const { refs, context } = useFloating({
    open: isShowReStartButton,
    onOpenChange: setIsShowReStartButton,
    whileElementsMounted: autoUpdate,
    middleware: [offset(5)],
  })
  const hoverButton = useHover(context)
  const { getReferenceProps, getFloatingProps } = useInteractions([hoverButton])

  return (
    <Tooltip content={`${state.isTyping ? 'Pause' : 'Start'} (Enter)`} className="box-content h-12 w-24">
      <div
        ref={refs.setReference}
        {...getReferenceProps()}
        className={`${
          state.isTyping ? 'bg-muted-foreground shadow-muted-foreground/20 dark:shadow-none' : 'bg-primary shadow-primary/30'
        } ${
          isShowReStartButton ? 'h-28' : 'h-12'
        } flex-column absolute left-0 top-0 w-24 rounded-lg shadow-2 transition-colors duration-base`}
      >
        <button
          className={`${state.isTyping ? 'bg-muted-foreground   ' : 'bg-primary'} my-btn-primary h-12 w-24 px-6 text-base shadow-2`}
          type="button"
          onClick={onToggleIsTyping}
          aria-label={state.isTyping ? 'Pause' : 'Start'}
        >
          <span className="font-medium">{state.isTyping ? 'Pause' : 'Start'}</span>
        </button>
        {isShowReStartButton && (
          <div className="absolute bottom-0 flex w-24 justify-center" ref={refs.setFloating} {...getFloatingProps()}>
            <button
              className={`${
                state.isTyping ? 'bg-muted-foreground   ' : 'bg-primary '
              } my-btn-primary mb-1 mt-1 h-12 w-24 px-6 text-base shadow-2 transition-colors duration-base`}
              type="button"
              onClick={onClickRestart}
              aria-label={'Restart'}
            >
              Restart
            </button>
          </div>
        )}
      </div>
    </Tooltip>
  )
}
