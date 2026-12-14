import type { Ref } from 'react'
import { modeLabel } from '#entities/attempt'
import type { Answer } from '#entities/lecture'
import { AnswerFeedback, AnswerField } from '#entities/lecture/ui'
import { hasAnswer } from '../model/session.ts'
import type { Run } from '../model/session.ts'
import styles from './TakeQuiz.module.scss'

type Props = {
  run: Run
  answer: Answer
  setAnswer: (answer: Answer) => void
  heading: Ref<HTMLHeadingElement>
  submit: () => void
  leave: () => void
}

export function QuizQuestion({ run, answer, setAnswer, heading, submit, leave }: Props) {
  const question = run.questions[run.index]
  return <section className={styles.panel}>
      <div className={styles.progressLabel}>
        <span>{modeLabel[run.mode]}</span>
        <span>Вопрос {run.index + 1} из {run.questions.length}</span>
      </div>
      <progress aria-label="Ход теста" value={run.index + 1} max={run.questions.length} />
      <h2 ref={heading} tabIndex={-1}>{question.prompt}</h2>
      <form onSubmit={event => {
        event.preventDefault()
        submit()
      }}>
        <AnswerField key={question.id} question={question} answer={answer} setAnswer={setAnswer} locked={run.checked} />
        {run.checked && <div role="status"><AnswerFeedback question={question} answer={answer} /></div>}
        <div className={styles.actions}>
          <button disabled={!hasAnswer(answer)}>
            {run.mode === 'study' && !run.checked ? 'Проверить' :
              run.index + 1 === run.questions.length ? 'Завершить тест' : 'Следующий вопрос'}
          </button>
          <button type="button" className={styles.secondary} onClick={leave}>Выйти из теста</button>
        </div>
      </form>
    </section>
}
