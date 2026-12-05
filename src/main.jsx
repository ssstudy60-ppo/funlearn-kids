import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const courses = [
  { title: 'Magic Math', hindi: 'जादुई गणित', icon: '🔢', color: '#7c3aed', progress: 72 },
  { title: 'English World', hindi: 'अंग्रेज़ी दुनिया', icon: '🔤', color: '#0891b2', progress: 48 },
  { title: 'Science Adventure', hindi: 'विज्ञान सफर', icon: '🌱', color: '#16a34a', progress: 35 },
]

const questions = [
  { q: 'What is 5 + 3?', a: ['6', '8', '10'], answer: '8', emoji: '🧮' },
  { q: 'Which one is a fruit?', a: ['Car', 'Apple', 'Chair'], answer: 'Apple', emoji: '🍎' },
  { q: 'How many stars are in this? ★★★', a: ['2', '3', '5'], answer: '3', emoji: '⭐' },
]

function App() {
  const [page, setPage] = useState('home')
  const [language, setLanguage] = useState('EN')
  const [quizIndex, setQuizIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const answer = (choice) => {
    if (choice === questions[quizIndex].answer) setScore((value) => value + 1)
    if (quizIndex === questions.length - 1) setFinished(true)
    else setQuizIndex((value) => value + 1)
  }

  const resetQuiz = () => {
    setQuizIndex(0)
    setScore(0)
    setFinished(false)
  }

  return (
    <div className="app">
      <header>
        <button className="brand" onClick={() => setPage('home')}><span>🦉</span><b>FunLearn</b></button>
        <nav>
          <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>🏠 Home</button>
          <button className={page === 'learn' ? 'active' : ''} onClick={() => setPage('learn')}>📚 Learn</button>
          <button className={page === 'quiz' ? 'active' : ''} onClick={() => setPage('quiz')}>🎯 Quiz</button>
        </nav>
        <div className="header-actions">
          <button className="language" onClick={() => setLanguage(language === 'EN' ? 'हिं' : 'EN')}>{language}⌄</button>
          <button className="avatar">A</button>
        </div>
      </header>

      {page === 'home' && (
        <main>
          <section className="hero">
            <div className="hero-copy">
              <span className="eyebrow">⭐ Today's adventure</span>
              <h1>Ready to learn,<br/><em>super explorer!</em></h1>
              <p>Meet Coco, complete fun lessons, and earn amazing rewards!</p>
              <button className="primary" onClick={() => setPage('learn')}>Start Learning <span>→</span></button>
            </div>
            <div className="teacher-card">
              <div className="speech">Namaste! Welcome back! 👋</div>
              <div className="owl">🦉</div>
              <div className="coco"><span>Coco</span><small>Your Learning Guide</small></div>
            </div>
          </section>

          <section className="content-grid">
            <div>
              <div className="section-title"><h2>Continue Learning</h2><button onClick={() => setPage('learn')}>View All →</button></div>
              <div className="course-row">
                {courses.map((course) => (
                  <article className="course-card" key={course.title}>
                    <div className="course-icon" style={{ background: course.color }}>{course.icon}</div>
                    <h3>{course.title}</h3><p>{course.hindi}</p>
                    <div className="progress"><span style={{ width: `${course.progress}%`, background: course.color }} /></div>
                    <small>{course.progress}% complete</small>
                  </article>
                ))}
              </div>
            </div>
            <aside className="stats">
              <h2>My Progress</h2>
              <div className="streak">🔥 <div><b>7 Day</b><span>Learning Streak</span></div></div>
              <div className="mini-stats"><div><b>12</b><span>Lessons</span></div><div><b>4</b><span>Badges</span></div><div><b>320</b><span>Points</span></div></div>
            </aside>
          </section>
        </main>
      )}

      {page === 'learn' && (
        <main className="page"><div className="page-heading"><span>📚</span><div><small>CHOOSE A SUBJECT</small><h1>What do you want to learn?</h1></div></div>
          <div className="course-grid">{courses.map((course) => <article className="big-course" key={course.title} style={{ '--accent': course.color }}><div className="big-icon">{course.icon}</div><h2>{course.title}</h2><p>{course.hindi}</p><button onClick={() => setPage('quiz')}>Explore Lessons →</button></article>)}</div>
        </main>
      )}

      {page === 'quiz' && (
        <main className="quiz-page"><div className="quiz-card">
          {!finished ? <><small>QUESTION {quizIndex + 1} OF {questions.length}</small><div className="quiz-progress"><span style={{ width: `${((quizIndex + 1) / questions.length) * 100}%` }} /></div><div className="question-emoji">{questions[quizIndex].emoji}</div><h1>{questions[quizIndex].q}</h1><div className="answers">{questions[quizIndex].a.map((option) => <button key={option} onClick={() => answer(option)}>{option}</button>)}</div></> : <><div className="celebration">🎉</div><h1>Great job, Explorer!</h1><p>You scored <b>{score} out of {questions.length}</b></p><button className="primary" onClick={resetQuiz}>Play Again</button></>}
        </div></main>
      )}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
