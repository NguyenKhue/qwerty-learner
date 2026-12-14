import { Panel } from '@/components/ModePage'
import { Page } from '@/components/ui/page'
import { PageHeader } from '@/components/ui/page-header'
import Footer from '@/features/about/ui/Footer'

export default function AboutPage() {
  return (
    <Page width="narrow">
      <PageHeader title="About & support" />
      <Panel className="space-y-2 [&_footer_a]:inline-flex [&_footer_a]:p-3.5 [&_footer_button]:p-3.5">
        <p>
          Qwerty Learner helps you learn vocabulary by typing, flashcards on a spaced repetition schedule, quizzes and a matching game. It
          is built from open source projects and community contributions.
        </p>
        <p className="text-sm text-muted-foreground">Find the project, the community groups and ways to support it with the links below.</p>
        <Footer />
      </Panel>
    </Page>
  )
}
