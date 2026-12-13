import PageTitle from '../components/PageTitle'
import Quiz from '../components/Quiz'
import { quizQuestions, quizResults } from '../data/quiz'
import { usePageTitle } from '../hooks/usePageTitle'

function QuizPage() {
  usePageTitle('Тест: подходит ли тебе программирование?')
  return (
    <section className="container page">
      <PageTitle
        title="Подходит ли тебе программирование?"
        subtitle="7 коротких вопросов. Правильных ответов нет — отвечай честно."
      />
      <Quiz questions={quizQuestions} results={quizResults} />
    </section>
  )
}

export default QuizPage
