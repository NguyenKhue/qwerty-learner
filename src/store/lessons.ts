import { atomWithStorage } from 'jotai/utils'

/** Whether lesson pages show the American IPA line under each line (off by default: the slides keep the PDF's look). */
export const lessonIpaAtom = atomWithStorage<boolean>('lessonShowIpa', false)
