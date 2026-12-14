import { TypingContext, TypingStateActionType } from '../../../model'
import { ToolTip, keepPageKeys, toolButtonClass } from '../ToolPanel'
import AdvancedSetting from './AdvancedSetting'
import DataSetting from './DataSetting'
import SoundSetting from './SoundSetting'
import ViewSetting from '@/features/typing/ui/components/Setting/ViewSetting'
import { Dialog, Tab, Transition } from '@headlessui/react'
import classNames from 'classnames'
import { Fragment, useContext, useState } from 'react'
import IconAdjustmentsHorizontal from '~icons/tabler/adjustments-horizontal'
import IconDatabase from '~icons/tabler/database'
import IconEar from '~icons/tabler/ear'
import IconEye from '~icons/tabler/eye'
import IconSettings from '~icons/tabler/settings'
import IconX from '~icons/tabler/x'

const TABS = [
  { label: 'Sound', Icon: IconEar },
  { label: 'Practice', Icon: IconAdjustmentsHorizontal },
  { label: 'Display', Icon: IconEye },
  { label: 'Data', Icon: IconDatabase },
]

export default function Setting() {
  const [isOpen, setIsOpen] = useState(false)
  const { dispatch } = useContext(TypingContext) ?? {}

  function closeModal() {
    setIsOpen(false)
  }

  function openModal() {
    setIsOpen(true)
    if (dispatch) {
      dispatch({ type: TypingStateActionType.SET_IS_TYPING, payload: false })
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        onKeyDownCapture={keepPageKeys}
        className={toolButtonClass({ open: isOpen })}
        aria-label="Settings"
      >
        <IconSettings />
        <ToolTip text="Settings" hidden={isOpen} />
      </button>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px]" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="relative h-[580px] max-h-[calc(100vh-2rem)] w-[780px] max-w-full overflow-hidden rounded-[18px] border border-border bg-card text-left shadow-3">
                  <Tab.Group vertical as="div" className="grid h-full grid-cols-[208px_1fr]">
                    <Tab.List className="flex flex-col gap-0.5 border-r border-border/80 bg-muted/[.45] px-3 py-5">
                      <Dialog.Title as="h2" className="mb-3.5 ml-2.5 mt-0 text-[17px] font-semibold">
                        Settings
                      </Dialog.Title>
                      {TABS.map(({ label, Icon }) => (
                        <Tab
                          key={label}
                          className={({ selected }) =>
                            classNames(
                              'group flex h-10 items-center gap-2.5 rounded-[10px] px-2.5 text-left font-medium transition-colors duration-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                              selected
                                ? 'bg-card text-foreground shadow-1 ring-1 ring-inset ring-border'
                                : 'text-muted-foreground hover:bg-foreground/[.05] hover:text-foreground',
                            )
                          }
                        >
                          <Icon aria-hidden className="h-[18px] w-[18px] shrink-0 group-aria-selected:text-primary" />
                          {label}
                        </Tab>
                      ))}
                    </Tab.List>

                    <div className="relative min-h-0">
                      <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        aria-label="Close settings"
                        className="absolute right-3.5 top-3.5 z-10 grid h-[34px] w-[34px] place-items-center rounded-[9px] text-muted-foreground transition-colors duration-fast hover:bg-foreground/[.06] hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <IconX className="h-[18px] w-[18px]" />
                      </button>
                      <Tab.Panels className="h-full overflow-y-auto px-7 pb-8 pt-6">
                        <Tab.Panel className="focus:outline-none">
                          <SoundSetting />
                        </Tab.Panel>
                        <Tab.Panel className="focus:outline-none">
                          <AdvancedSetting />
                        </Tab.Panel>
                        <Tab.Panel className="focus:outline-none">
                          <ViewSetting />
                        </Tab.Panel>
                        <Tab.Panel className="focus:outline-none">
                          <DataSetting />
                        </Tab.Panel>
                      </Tab.Panels>
                    </div>
                  </Tab.Group>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}
