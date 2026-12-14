import { useI18n } from '#shared/i18n'
import { Link } from 'react-router-dom'
import { readHistory } from '#entities/attempt'
import { lectures } from '#entities/lecture/catalog'
import { examPath, lecturePath } from '#shared/routes'
import pageStyles from '#shared/ui/page.module.scss'
import styles from './CatalogPage.module.scss'

export function CatalogPage() {
  const { locale, t, number, questionCount } = useI18n()
  return <>
    <div className={pageStyles.intro}>
      <h1>{t('lectures')}</h1>
      <p>{t('catalogIntro')}</p>
      {locale === 'en' && <p>{t('contentLanguage')}</p>}
    </div>
    <Link className={styles.examCard} to={examPath}>
      <div><h2>{t('examTitle')}</h2><p>{t('examDescription')}</p></div>
      <span className={styles.examArrow} aria-hidden="true">↗</span>
    </Link>
    <ul className={styles.catalog}>
      {lectures.map(lecture => {
        const [last] = readHistory(lecture.id)
        const labels = locale === 'en' && lecture.english ? lecture.english : lecture
        const labelLanguage = labels === lecture ? 'ru' : 'en'
        return <li key={lecture.id}>
          <Link className={styles.lectureCard} to={lecturePath(lecture.id)}>
            <div>
              {lecture.demo && <span className={pageStyles.badge}>{t('demo')}</span>}
              <h2 lang={labelLanguage}>{labels.title}</h2>
              {labels.topic && <p lang={labelLanguage}>{labels.topic}</p>}
            </div>
            <div className={styles.footer}>
              <div>
                <span>{questionCount(lecture.questions.length)}</span>
                {last && <small>{t('latestResult')} {number(last.score)} / {number(last.total)}</small>}
              </div>
              <span className={styles.arrow} aria-hidden="true">→</span>
            </div>
          </Link>
        </li>
      })}
    </ul>
  </>
}
