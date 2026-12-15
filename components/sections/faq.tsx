import { Plus } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'
import { faqs } from '@/lib/data/content'

export function Faq() {
  return (
    <section className="section bg-card" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          }),
        }}
      />
      <div className="container mx-auto grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="section-title">Preguntas frecuentes</h2>
          <p className="section-lead">¿No ves tu duda? Escríbeme y te respondo yo.</p>
        </Reveal>

        <div className="divide-y divide-border border-y border-border">
          {faqs.map((faq, i) => (
            <details key={faq.question} name="preguntas" open={i === 0}>
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 py-5 font-display text-lg font-bold leading-snug hover:text-primary">
                {faq.question}
                <Plus className="h-5 w-5 shrink-0 text-primary transition-transform duration-300" />
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
