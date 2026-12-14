import type { Answer, Question } from '../model/types.ts'
import { correctAnswer, describeAnswer, isCorrect } from '../model/answer.ts'
import styles from './AnswerFeedback.module.scss'

export function AnswerFeedback({ question, answer }: { question: Question; answer: Answer }) {
  const correct = isCorrect(question, answer)
  return <div className={correct ? styles.correct : styles.incorrect}>
    <strong>{question.answerSource === 'screenshot'
      ? correct ? 'Совпадает с ответом на снимке' : 'Отличается от ответа на снимке'
      : correct ? 'Верно' : 'Неверно'}</strong>
    <p>Ваш ответ — {describeAnswer(question, answer) || 'без ответа'}</p>
    <p>{question.answerSource === 'screenshot' ? 'Ответ на снимке' : 'Правильный ответ'} — {correctAnswer(question)}</p>
    {question.explanation && <p>{question.explanation}</p>}
  </div>
}
