import type { Question } from '#entities/lecture'
import choiceStyles from '#shared/ui/choice.module.scss'
import styles from './TakeQuiz.module.scss'

export const questionTypes: { id: Question['type']; label: string }[] = [
  { id: 'single', label: 'Один вариант' },
  { id: 'multiple', label: 'Несколько вариантов' },
  { id: 'text', label: 'Текстовый ответ' },
  { id: 'matching', label: 'Соответствие' },
]

type Props = {
  availableTypes: Question['type'][]
  selectedTypes: Question['type'][]
  toggleType: (type: Question['type']) => void
  availableCount: number
  limit: number
  setLimit: (limit: number) => void
  shuffleQuestions: boolean
  setShuffleQuestions: (value: boolean) => void
  shuffleOptions: boolean
  setShuffleOptions: (value: boolean) => void
  start: () => void
  retryLast?: () => void
}

export function QuizSetup(props: Props) {
  const { availableTypes, selectedTypes, toggleType, availableCount, limit, setLimit,
    shuffleQuestions, setShuffleQuestions, shuffleOptions, setShuffleOptions, start, retryLast } = props

  return <section className={styles.panel}>
    <h2>Настройки теста</h2>
    <fieldset className={choiceStyles.answers}>
      <legend>Типы заданий</legend>
      {questionTypes.filter(type => availableTypes.includes(type.id)).map(type =>
        <label key={type.id} className={styles.toggle}>
          <input type="checkbox" checked={selectedTypes.includes(type.id)} onChange={() => toggleType(type.id)} />
          {type.label}
        </label>,
      )}
    </fieldset>
    <label className={styles.count}>
      Количество вопросов
      <select value={limit} disabled={!availableCount} onChange={event => setLimit(Number(event.target.value))}>
        <option value={0}>Все доступные ({availableCount})</option>
        {Array.from({ length: Math.max(0, availableCount - 1) }, (_, index) => index + 1)
          .map(count => <option value={count} key={count}>{count}</option>)}
      </select>
    </label>
    <label className={styles.toggle}>
      <input type="checkbox" checked={shuffleQuestions} onChange={event => setShuffleQuestions(event.target.checked)} />
      Перемешивать вопросы
    </label>
    <label className={styles.toggle}>
      <input type="checkbox" checked={shuffleOptions} onChange={event => setShuffleOptions(event.target.checked)} />
      Перемешивать варианты ответа
    </label>
    <div className={styles.actions}>
      <button disabled={!availableCount} onClick={start}>Начать тест</button>
      {retryLast && <button className={styles.secondary} onClick={retryLast}>Повторить последние ошибки</button>}
    </div>
  </section>
}
