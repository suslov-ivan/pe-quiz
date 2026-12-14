import { HashRouter, Link, Route, Routes } from 'react-router-dom'
import { CatalogPage } from '#pages/catalog'
import { ExamPage } from '#pages/exam'
import { LecturePage } from '#pages/lecture'
import { NotFoundPage } from '#pages/not-found'
import { examPath, homePath, lectureRoute } from '#shared/routes'
import styles from './App.module.scss'

export function App() {
  return <HashRouter>
    <header className={styles.header}>
      <div className={styles.shell}><Link className={styles.brand} to={homePath}>
        <span className={styles.mark} aria-hidden="true">✓</span> pe-quiz
      </Link></div>
    </header>
    <main className={styles.shell}>
      <Routes>
        <Route path={homePath} element={<CatalogPage />} />
        <Route path={examPath} element={<ExamPage />} />
        <Route path={lectureRoute} element={<LecturePage notFound={<NotFoundPage />} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  </HashRouter>
}
