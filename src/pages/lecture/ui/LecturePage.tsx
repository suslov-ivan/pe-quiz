import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { questionLabel } from '#entities/lecture'
import { lectures } from '#entities/lecture/catalog'
import { TakeQuiz } from '#features/take-quiz'
import { homePath } from '#shared/routes'
import pageStyles from '#shared/ui/page.module.scss'
import styles from './LecturePage.module.scss'

export function LecturePage({ notFound }: { notFound: ReactNode }) {
  const { lectureId } = useParams()
  const lecture = lectures.find(item => item.id === lectureId)
  if (!lecture) return notFound

  return <>
    <Link className={pageStyles.back} to={homePath}>← Все лекции</Link>
    <div className={pageStyles.intro}>
      {lecture.demo && <span className={pageStyles.badge}>Демо</span>}
      <h1>{lecture.title}</h1>
      {lecture.topic && <p>{lecture.topic}</p>}
      <p>{questionLabel(lecture.questions.length)}</p>
      {lecture.fromScreenshots && <p className={styles.source}>
        Для вопросов без объяснений результат показывает совпадение с ответами на снимках.
      </p>}
    </div>
    <TakeQuiz key={lecture.id} lecture={lecture} />
  </>
}
