import { marketing } from '../content/course'
import SectionHeader from './SectionHeader'

export default function Marketing() {
  return (
    <section id="marketing" className="bg-blush py-24 md:py-36">
      <div className="shell">
        <SectionHeader label={marketing.label} title={marketing.title} subtitle={marketing.intro} />

        <div className="mt-14 grid gap-5 md:mt-20 md:grid-cols-3">
          {marketing.topics.map((topic) => (
            <article key={topic.title} className="rounded-[1.75rem] bg-porcelain p-7 md:p-9">
              <h3 className="display text-step-2 leading-tight">{topic.title}</h3>
              <p className="mt-4 text-cocoa-soft">{topic.body}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
