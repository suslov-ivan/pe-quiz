import { useI18n } from '#shared/i18n'
import type { Ref } from 'react'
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
  const { t } = useI18n()
  const question = run.questions[run.index]
  return <section className={styles.panel}>
      <div className={styles.progressLabel}>
        <span>{t(run.mode)}</span>
        <span>{t('progress', { current: run.index + 1, total: run.questions.length })}</span>
      </div>
      <progress aria-label={t('progressLabel')} value={run.index + 1} max={run.questions.length} />
      <h2 ref={heading} tabIndex={-1} lang="ru">{question.prompt}</h2>
      <form onSubmit={event => {
        event.preventDefault()
        submit()
      }}>
        <AnswerField key={question.id} question={question} answer={answer} setAnswer={setAnswer} locked={run.checked} />
        {run.checked && <div role="status"><AnswerFeedback question={question} answer={answer} /></div>}
        <div className={styles.actions}>
          <button disabled={!hasAnswer(answer)}>
            {run.mode === 'study' && !run.checked ? t('check') :
              run.index + 1 === run.questions.length ? t('finish') : t('next')}
          </button>
          <button type="button" className={styles.secondary} onClick={leave}>{t('leave')}</button>
        </div>
      </form>
    </section>
}
