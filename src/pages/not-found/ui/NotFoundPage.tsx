import { Link } from 'react-router-dom'
import { homePath } from '#shared/routes'

export function NotFoundPage() {
  return <><h1>Страница не найдена</h1><Link to={homePath}>← Все лекции</Link></>
}
