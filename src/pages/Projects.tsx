import { CtaBand, PageHero, SectionHeading } from '../components/ui'
import ProjectsBento from '../components/ProjectsBento'
import TrustTree from '../components/TrustTree'
import { useSeo } from '../hooks/useSeo'

export default function Projects() {
  useSeo('Projects', 'Notable institutional, airport, retail and residential projects where Joys Marbles & Granites has supplied natural stone.')
  return (
    <>
      <PageHero eyebrow="Crafted Projects · A Legacy in Stone" title="Stone That Becomes Part of a Legacy." text="Notable projects where Joys Marbles & Granites has supplied natural stone materials." colour="Brown" pattern="speckled" />

      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Selected Projects" title="Spaces we have supplied" />
          <ProjectsBento />
          <p className="mt-5 text-xs tracking-wide text-bronze/60">Project photographs coming soon.</p>
        </div>
      </section>

      <section className="section-y bg-mist/60">
        <div className="container-x">
          <SectionHeading eyebrow="Trusted Partners" title="Built on Trust. Strengthened by Relationships." />
          <TrustTree />
        </div>
      </section>
      <CtaBand title="Have a project in mind?" text="Share your requirements and our team will help you explore suitable stone options and pricing." primary="Discuss Your Project" />
    </>
  )
}
