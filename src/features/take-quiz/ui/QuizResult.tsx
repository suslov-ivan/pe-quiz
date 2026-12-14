import type { Ref } from 'react'
import { modeLabel } from '#entities/attempt'
import type { Attempt } from '#entities/attempt'
import { AnswerFeedback } from '#entities/lecture/ui'
import type { Result } from '../model/session.ts'
import { examGrade, examRules, formatPoints } from '../model/exam.ts'
import styles from './TakeQuiz.module.scss'

type Props = {
  result: Result
  heading: Ref<HTMLHeadingElement>
  fromScreenshots?: boolean
  retry?: (attempt: Attempt) => void
  restart: () => void
  configure: () => void
}

export function QuizResult({ result, heading, fromScreenshots, retry, restart, configure }: Props) {
  const exam = result.run.mode === 'exam'
  const grade = exam ? examGrade(result.attempt.score) : undefined
  return <section className={styles.panel}>
      <h2 ref={heading} tabIndex={-1}>Результат</h2>
      <p className={styles.score}>{result.attempt.score} <span>/ {result.attempt.total}</span></p>
      {grade && <p><strong>{formatPoints(grade.points)} / {examRules.maxScore} баллов</strong>
        {' · '}{grade.passed ? 'Минимум набран' : 'Минимум не набран'}</p>}
      <p>{modeLabel[result.run.mode]} · {fromScreenshots ? 'совпадений с ключом' : 'правильных ответов'}</p>
      {!result.saved && <p role="status">История недоступна в этом браузере.</p>}
      <div className={styles.actions}>
        {retry && result.attempt.missed.length > 0 && <button onClick={() => retry(result.attempt)}>Повторить ошибки</button>}
        <button className={styles.secondary} onClick={restart}>Пройти заново</button>
        <button className={styles.secondary} onClick={configure}>{exam ? 'К описанию экзамена' : 'Настроить тест'}</button>
      </div>
      <h3>Разбор ответов</h3>
      <ol className={styles.review}>
        {result.run.questions.map((item, index) => <li key={item.id}>
          <h4>{item.prompt}</h4>
          <AnswerFeedback question={item} answer={result.run.answers[index]} />
        </li>)}
      </ol>
    </section>
}
