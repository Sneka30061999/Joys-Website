import { CtaBand, PageHero } from '../components/ui'
import IndustryExplorer from '../components/IndustryExplorer'
import { useSeo } from '../hooks/useSeo'

export default function Industries() {
  useSeo('Industries We Serve', 'Natural stone for residential, commercial, construction & real estate and institutional projects across Chennai, Tamil Nadu and India.')
  return (
    <>
      <PageHero eyebrow="Industries We Serve" title="Stone for every kind of space." text="From private homes to airports and campuses — see how Joys Marbles & Granites supports your material requirements." colour="Grey" pattern="grain" />

      <section className="section-y">
        <div className="container-x" data-aos="fade-up">
          <IndustryExplorer />
        </div>
      </section>
      <CtaBand />
    </>
  )
}
