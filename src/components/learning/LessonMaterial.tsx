import type { Lesson } from '@/lib/learning';

export function LessonMaterial({ lesson }: { lesson: Lesson }) {
  return <>
    {lesson.sections?.map((section, index) => <section className="article-section lesson-detail" id={`section-${index}`} key={section.heading}>
      <h2>{section.heading}</h2>
      {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.code && <pre className="lesson-code"><code>{section.code}</code></pre>}
    </section>)}
    {lesson.faqGroups?.map((group, groupIndex) => <section className="article-section lesson-detail faq-group" id={`faq-group-${groupIndex}`} key={group.heading}>
      <h2>{group.heading}</h2>
      <div className="faq-list">
        {group.items.map((item) => <details className="faq-item" key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>)}
      </div>
    </section>)}
  </>;
}
export function LessonExercise({lesson}:{lesson:Lesson}){if(!lesson.exercise)return null;return <section className="lesson-exercise" id="exercise"><span className="home-eyebrow">APPLY WHAT YOU LEARNED</span><h2>{lesson.slug==='final-project'?'Your project challenge':'Your turn'}</h2><p>{lesson.exercise.task}</p><details><summary>Show hint</summary>{lesson.exercise.hints.map(h=><p key={h}>{h}</p>)}</details><details><summary>View reference solution</summary><pre className="lesson-code"><code>{lesson.exercise.solution}</code></pre><p>{lesson.exercise.explanation}</p></details></section>}
export function LessonReferences({lesson}:{lesson:Lesson}){if(!lesson.references)return null;return <section className="lesson-references"><h2>Further reading</h2>{lesson.references.map(r=><a href={r.url} key={r.url} target="_blank" rel="noreferrer">{r.label} ↗</a>)}</section>}
