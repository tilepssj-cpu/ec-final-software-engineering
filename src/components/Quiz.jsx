import { useState } from 'react'

// Тест: вопросы по одному, в конце — результат по сумме баллов.
// questions и results приходят через props, поэтому компонент подойдёт для любого теста.
function Quiz({ questions, results }) {
  const [step, setStep] = useState(0) // номер текущего вопроса
  const [score, setScore] = useState(0) // сумма баллов

  const finished = step >= questions.length

  const answer = (points) => {
    setScore(score + points)
    setStep(step + 1)
  }

  const restart = () => {
    setStep(0)
    setScore(0)
  }

  if (finished) {
    const result = results.find((r) => score >= r.min)
    return (
      <div className="quiz quiz--result" role="status">
        <p className="quiz__progress">Баллов: {score} из {questions.length * 2}</p>
        <h2 className="quiz__question">{result.title}</h2>
        <p className="quiz__text">{result.text}</p>
        <button className="btn btn--ultra" onClick={restart}>Пройти ещё раз</button>
      </div>
    )
  }

  const current = questions[step]
  // Ширина полоски прогресса в процентах
  const progress = (step / questions.length) * 100

  return (
    <div className="quiz">
      <p className="quiz__progress">Вопрос {step + 1} из {questions.length}</p>
      <div className="quiz__bar"><span style={{ width: `${progress}%` }} /></div>
      <h2 className="quiz__question">{current.question}</h2>
      <div className="quiz__answers">
        {current.answers.map((a, i) => (
          <button key={a.text} className="quiz__answer" onClick={() => answer(a.points)}>
            <span className="quiz__letter" aria-hidden="true">{'АБВГ'[i]}</span>
            {a.text}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Quiz
