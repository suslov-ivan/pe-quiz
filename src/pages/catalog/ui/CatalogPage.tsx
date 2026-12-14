import { Link } from 'react-router-dom'
import { readHistory } from '#entities/attempt'
import { questionLabel } from '#entities/lecture'
import { lectures } from '#entities/lecture/catalog'
import { examPath, lecturePath } from '#shared/routes'
import pageStyles from '#shared/ui/page.module.scss'
import styles from './CatalogPage.module.scss'

export function CatalogPage() {
  return <>
    <div className={pageStyles.intro}>
      <h1>Лекции</h1>
      <p>Выберите лекцию для тренировки или пройдите общий экзамен.</p>
    </div>
    <Link className={styles.lectureCard} to={examPath}>
      <div><h2>Общий экзамен</h2><p>Промежуточная аттестация по всем лекциям</p></div>
      <span className={styles.arrow} aria-hidden="true">→</span>
    </Link>
    <ul className={styles.catalog}>
      {lectures.map(lecture => {
        const [last] = readHistory(lecture.id)
        return <li key={lecture.id}>
          <Link className={styles.lectureCard} to={lecturePath(lecture.id)}>
            <div>
              {lecture.demo && <span className={pageStyles.badge}>Демо</span>}
              <h2>{lecture.title}</h2>
              {lecture.topic && <p>{lecture.topic}</p>}
              <p>{questionLabel(lecture.questions.length)}{last && ' · Последний результат ' + last.score + ' / ' + last.total}</p>
            </div>
            <span className={styles.arrow} aria-hidden="true">→</span>
          </Link>
        </li>
      })}
    </ul>
  </>
}
