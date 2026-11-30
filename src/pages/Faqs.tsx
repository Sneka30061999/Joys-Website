import StoneRing from '../components/StoneRing'
import { CtaBand, PageHero } from '../components/ui'
import { FAQS } from '../data/content'
import { useSeo } from '../hooks/useSeo'

export default function Faqs() {
  useSeo('FAQs', 'Answers to common questions about marble, granite, Kota stone, quartz and Kadapa stone supply from Joys Marbles & Granites, Chennai.')

  // FAQ structured data for search engines
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow="FAQs" title="Frequently asked questions." colour="Grey" pattern="slate" />
      <section className="section-y">
        <div className="container-x" data-aos="fade-up">
          <StoneRing items={FAQS} />
        </div>
      </section>
      <CtaBand title="Still have questions?" text="Share your requirements and our team will be glad to help." primary="Request Pricing" />
    </>
  )
}
