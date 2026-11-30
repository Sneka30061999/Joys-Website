import { PageHero } from '../components/ui'
import { SITE } from '../config'
import { useSeo } from '../hooks/useSeo'

type Kind = 'privacy' | 'terms'

const CONTENT: Record<Kind, { title: string; seo: string; sections: [string, string][] }> = {
  privacy: {
    title: 'Privacy Policy',
    seo: 'How Joys Marbles & Granites collects, uses and protects enquiry information.',
    sections: [
      ['Information we collect', 'When you submit an enquiry we collect the details you provide — such as your name, phone number, email address, company, location, product requirements and any files you upload.'],
      ['How we use it', 'We use this information only to respond to your enquiry, prepare quotations, follow up on your requirements and improve our service.'],
      ['Sharing', 'We do not sell your personal information. It is shared only with team members and service providers who need it to handle your enquiry, or where required by law.'],
      ['Storage & security', 'Enquiry data and uploaded files are stored securely with access limited to authorised staff. We retain them only as long as needed for the purposes above.'],
      ['Analytics & cookies', 'We may use analytics tools such as Google Analytics to understand how the website is used. These tools may set cookies.'],
      ['Your choices', `You may ask us to access, correct or delete your information by contacting ${SITE.email}.`],
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    seo: 'Terms governing use of the Joys Marbles & Granites website.',
    sections: [
      ['Use of this website', 'This website provides information about Joys Marbles & Granites and its natural stone products. It is not an online store and does not process purchases.'],
      ['Product information', 'Images and descriptions are illustrative. Natural stone varies in colour, veining and pattern; please request samples for exact tones. Availability and specifications are subject to change.'],
      ['Pricing & quotations', 'No prices are displayed on this website. Pricing is provided on request through a quotation, based on your requirements, and is subject to confirmation.'],
      ['Intellectual property', 'Website content, branding and design belong to Joys Marbles & Granites or their respective owners and may not be reproduced without permission. Third-party names and logos belong to their owners.'],
      ['Limitation of liability', 'We make reasonable efforts to keep information accurate but do not warrant that it is complete or error-free.'],
      ['Governing law', 'These terms are governed by the laws of India. Disputes are subject to the jurisdiction of the courts at Chennai, Tamil Nadu.'],
    ],
  },
}

export default function Legal({ kind }: { kind: Kind }) {
  const c = CONTENT[kind]
  useSeo(c.title, c.seo)
  return (
    <>
      <PageHero eyebrow="Legal" title={c.title} colour="Grey" pattern="slate" />
      <section className="section-y">
        <div className="container-x max-w-3xl space-y-8">
          <p className="rounded-xl border border-gold/30 bg-gold-soft/50 p-4 text-sm text-gold-dark">
            Draft for review — to be replaced with the company's approved legal text before launch.
          </p>
          {c.sections.map(([h, t], i) => (
            <div key={h} data-aos="fade-up">
              <h2 className="text-3xl">{i + 1}. {h}</h2>
              <p className="mt-2 leading-relaxed text-bronze/75">{t}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
