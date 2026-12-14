import ezbdc from '@/assets/friendlinks/ezbdc.jpg'
import kk from '@/assets/friendlinks/kk.jpg'
import web_worker from '@/assets/friendlinks/web-worker.png'
import { Card } from '@/components/ui/card'
import { Page } from '@/components/ui/page'
import { PageHeader } from '@/components/ui/page-header'
import type React from 'react'
import IconExternalLink from '~icons/tabler/external-link'

const LINKS = [
  {
    title: 'ez背单词',
    href: 'https://ezbdc.dashu.ai',
    imgSrc: ezbdc,
    description:
      'A minimal English vocabulary learning app for convenient and efficient study, with a challenging word-memorization mode. No sign-up required, download and start using',
  },
  {
    title: 'Kai',
    href: 'https://kaiyi.cool/',
    imgSrc: kk,
    description: "Kai's personal blog, featuring tech articles, life reflections, and a few fun side projects",
  },
  {
    title: 'Web Worker - A Show Front-End Programmers Love',
    href: 'https://www.xiaoyuzhoufm.com/podcast/613753ef23c82a9a1ccfdf35',
    imgSrc: web_worker,
    description:
      'Web Worker is a Chinese-language audio podcast where a few front-end developers chat casually. The show rambles around everything developer-related: industry news, workplace topics, tech choices... anything and everything web development related is fair game.',
  },
]

export const FriendLinks: React.FC = () => {
  return (
    <Page width="narrow">
      <PageHeader title="Friendly links" subtitle="Projects and shows from friends of Qwerty Learner." />
      <ul className="flex flex-col gap-3">
        {LINKS.map((link) => (
          <li key={link.href}>
            <Card interactive className="relative flex items-start gap-4 focus-within:ring-2 focus-within:ring-ring">
              <img src={link.imgSrc} alt="" className="h-10 w-10 shrink-0 rounded-lg bg-muted object-cover" />
              <div className="min-w-0 flex-1">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none"
                >
                  {link.title}
                </a>
                <p className="mt-1 text-sm text-muted-foreground">{link.description}</p>
              </div>
              <IconExternalLink className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
            </Card>
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted-foreground">
        Want to add your link? Email{' '}
        <a href="mailto:me@kaiyi.cool" className="text-primary underline-offset-4 hover:underline">
          me@kaiyi.cool
        </a>
      </p>
    </Page>
  )
}
