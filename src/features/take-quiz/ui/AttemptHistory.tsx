import { modeLabel } from '#entities/attempt'
import type { Attempt } from '#entities/attempt'
import { examGrade, examRules, formatPoints } from '../model/exam.ts'
import styles from './TakeQuiz.module.scss'

export function AttemptHistory({ attempts, exam = false }: { attempts: Attempt[]; exam?: boolean }) {
  if (!attempts.length) return null

  return <details className={styles.history}>
    <summary>История попыток</summary>
    <ol>{attempts.map((attempt, index) => <li key={index}>
      {exam ? formatPoints(examGrade(attempt.score).points) + ' / ' + examRules.maxScore :
        modeLabel[attempt.mode] + ' · ' + attempt.score + ' / ' + attempt.total}
    </li>)}</ol>
  </details>
}
