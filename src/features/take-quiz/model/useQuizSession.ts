import { useState } from 'react'
import { readHistory, saveAttempt } from '#entities/attempt'
import type { Mode } from '#entities/attempt'
import type { Answer, Question } from '#entities/lecture'
import { emptyAnswer, hasAnswer, summarize } from './session.ts'
import type { Result, Run } from './session.ts'

export function useQuizSession(historyKey: string, mode: Mode) {
  const [run, setRun] = useState<Run>()
  const [result, setResult] = useState<Result>()
  const [answer, setAnswer] = useState<Answer>('')

  function start(questions: Question[]) {
    if (!questions.length) return
    setResult(undefined)
    setAnswer(emptyAnswer(questions[0]))
    setRun({ questions, mode, index: 0, answers: [], checked: false })
  }

  function submit() {
    if (!run || !hasAnswer(answer)) return
    if (mode === 'study' && !run.checked) {
      setRun({ ...run, checked: true })
      return
    }

    const answers = [...run.answers, answer]
    const index = run.index + 1
    if (index === run.questions.length) {
      const attempt = summarize(run.questions, answers, mode)
      setResult({ run: { ...run, answers }, attempt, saved: saveAttempt(historyKey, attempt) })
      setRun(undefined)
      return
    }

    setAnswer(emptyAnswer(run.questions[index]))
    setRun({ ...run, index, answers, checked: false })
  }

  return {
    run, result, answer, setAnswer, history: readHistory(historyKey), start, submit,
    leaveRun: () => setRun(undefined),
    leaveResult: () => setResult(undefined),
  }
}
