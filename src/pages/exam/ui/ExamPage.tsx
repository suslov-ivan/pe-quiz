import { Link } from 'react-router-dom'
import { lectures } from '#entities/lecture/catalog'
import { TakeQuiz } from '#features/take-quiz'
import { homePath } from '#shared/routes'
import pageStyles from '#shared/ui/page.module.scss'

export function ExamPage() {
  return <>
    <Link className={pageStyles.back} to={homePath}>← Все лекции</Link>
    <div className={pageStyles.intro}>
      <h1>Общий экзамен</h1>
      <p>Первый курс, осенний семестр 2026–2027</p>
    </div>
    <TakeQuiz lectures={lectures} />
  </>
}
