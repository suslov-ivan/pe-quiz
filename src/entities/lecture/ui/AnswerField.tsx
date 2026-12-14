import type { Answer, Question } from '../model/types.ts'
import styles from './AnswerField.module.scss'

const instructions = { single: 'Выберите один вариант', multiple: 'Выберите все подходящие варианты', text: 'Введите ответ', matching: 'Выберите соответствие для каждого пункта' }
export function AnswerField({ question, answer, setAnswer, locked }: {
  question: Question; answer: Answer; setAnswer: (answer: Answer) => void; locked: boolean
}) {
  const selected = Array.isArray(answer) ? answer : [answer]
  return <fieldset disabled={locked} className={styles.answers}>
    <legend>{instructions[question.type]}</legend>
    {question.type === 'matching' ? <>
      {question.figure && <img className={styles.figure} src={import.meta.env.BASE_URL + question.figure} alt={question.figureAlt} />}
      {question.pairs.map((pair, index) => <label key={pair.label} className={styles.matchingRow}>
        {pair.label}
        <select aria-label={pair.label} value={Array.isArray(answer) ? answer[index] : ''} onChange={event => {
          const next = Array.isArray(answer) ? [...answer] : question.pairs.map(() => '')
          next[index] = event.target.value
          setAnswer(next)
        }}>
          <option value="">{question.choices ? 'Выберите вариант' : 'Номер'}</option>
          {question.choices
            ? question.choices.map(choice => <option key={choice.id} value={choice.id}>{choice.label}</option>)
            : question.pairs.map((_, position) => <option key={position} value={position + 1}>{position + 1}</option>)}
        </select>
      </label>)}
    </> : question.type === 'text'
      ? <input className={styles.text} aria-label="Ваш ответ" value={typeof answer === 'string' ? answer : ''}
          onChange={event => setAnswer(event.target.value)} autoComplete="off" />
      : question.options.map(option => <label key={option.id} className={styles.option}>
          <input type={question.type === 'single' ? 'radio' : 'checkbox'} name="answer"
            checked={selected.includes(option.id)} onChange={event => {
              if (question.type === 'single') setAnswer(option.id)
              else setAnswer(event.target.checked ? [...selected, option.id] : selected.filter(id => id !== option.id))
            }} />
          {option.label}
        </label>)}
  </fieldset>
}
