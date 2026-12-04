import { useEffect, useState } from 'react'
import StudyExperience from './features/learning/StudyExperience'

const grades = Array.from({ length: 8 }, (_, index) => index + 1)

const gradeColors = [
  'peach', 'mint', 'lavender', 'sky', 'lemon', 'pink', 'blue', 'coral',
]

const subjectSuggestions = [
  { icon: '📘', name: 'Subject 1', color: 'blue' },
  { icon: '🔢', name: 'Subject 2', color: 'orange' },
  { icon: '🌱', name: 'Subject 3', color: 'green' },
  { icon: '🌍', name: 'Subject 4', color: 'purple' },
]


const courseCatalog = {
  3: [
    { title: 'የግብረ ገብ ትምህርት', subject: 'Moral Education', language: 'Amharic', icon: '🌱', color: 'green', path: '/courses/grade-3/grade-3-moral-education.html' },
    { title: 'Environmental Science', subject: 'Environmental Science', language: 'Amharic', icon: '🌍', color: 'green', embedded: true },
  ],
  4: [
    { title: 'የግብረ ገብ ትምህርት', subject: 'Moral Education', language: 'Amharic', icon: '🤝', color: 'green', path: '/courses/grade-4/grade-4-moral-education.html' },
    { title: 'English for Ethiopia', subject: 'English', language: 'English', icon: '🔤', color: 'blue', path: '/courses/grade-4/grade-4-english.html' },
  ],
  6: [
    { title: 'ሒሳብ', subject: 'Mathematics', language: 'Amharic', icon: '🔢', color: 'orange', path: '/courses/grade-6/grade-6-mathematics.html' },
    { title: 'አካባቢ ሳይንስ', subject: 'Environmental Science', language: 'Amharic', icon: '🌿', color: 'green', path: '/courses/grade-6/grade-6-environmental-science.html' },
    { title: 'አማርኛ', subject: 'Amharic', language: 'Amharic', icon: '📖', color: 'purple', path: '/courses/grade-6/grade-6-amharic.html' },
    { title: 'English', subject: 'English', language: 'English', icon: '🔤', color: 'blue', path: '/courses/grade-6/grade-6-english.html' },
  ],
  7: [
    { title: 'Social Studies', subject: 'Social Studies', language: 'English', icon: '🌍', color: 'purple', path: '/courses/grade-7/grade-7-social-studies.html' },
  ],
}

const achievements = [
  { icon: '🌟', title: 'First steps', detail: 'Your learning journey begins', unlocked: true },
  { icon: '🔥', title: 'On a roll', detail: 'Build a learning streak', unlocked: false },
  { icon: '🧠', title: 'Curious mind', detail: 'Explore 5 learning sessions', unlocked: false },
  { icon: '🏆', title: 'Quiz champion', detail: 'Complete your first quiz', unlocked: false },
]

const challenge = {
  question: 'Which of these gives us light during the day?',
  options: ['The Sun', 'The Moon', 'A stone'],
  answer: 'The Sun',
  explanation: 'The Sun is a star that gives Earth light and heat.',
}

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem('brightsteps-progress') || '{}')
    return {
      xp: Number.isFinite(saved.xp) ? saved.xp : 120,
      completedChallenge: Boolean(saved.completedChallenge),
      selectedGrade: Number.isInteger(saved.selectedGrade) && saved.selectedGrade >= 1 && saved.selectedGrade <= 8 ? saved.selectedGrade : 3,
    }
  } catch {
    return { xp: 120, completedChallenge: false, selectedGrade: 3 }
  }
}

function Icon({ children, className = '' }) {
  return <span aria-hidden="true" className={`icon ${className}`}>{children}</span>
}

function App() {
  const [progress, setProgress] = useState(readProgress)
  const [activeNav, setActiveNav] = useState('Home')
  const [showChallenge, setShowChallenge] = useState(false)
  const [chosenAnswer, setChosenAnswer] = useState('')
  const [challengeChecked, setChallengeChecked] = useState(false)
  const [notice, setNotice] = useState('')
  const [showCourse, setShowCourse] = useState(false)

  useEffect(() => {
    localStorage.setItem('brightsteps-progress', JSON.stringify(progress))
  }, [progress])

  const xp = progress.xp
  const level = Math.floor(xp / 100) + 1
  const levelProgress = xp % 100
  const selectedGrade = progress.selectedGrade
  const availableCourses = courseCatalog[selectedGrade] || []

  function awardCourseXP(amount) {
    setProgress(current => ({ ...current, xp: current.xp + amount }))
  }

  function updateProgress(patch) {
    setProgress(current => ({ ...current, ...patch }))
  }

  function chooseGrade(grade) {
    updateProgress({ selectedGrade: grade })
    setActiveNav('Home')
  }

  function handleNav(label) {
    setActiveNav(label)
    if (label !== 'Home') {
      setNotice(label === 'My progress'
        ? 'Your progress report will become available as lessons are added.'
        : label === 'Achievements'
          ? 'Your achievement collection is getting ready. Try the daily challenge to earn your first star!'
          : 'Your learning activities will appear here soon.')
    } else {
      setNotice('')
    }
  }

  function checkAnswer() {
    if (!chosenAnswer) return
    setChallengeChecked(true)
    if (chosenAnswer === challenge.answer && !progress.completedChallenge) {
      updateProgress({ xp: xp + 20, completedChallenge: true })
    }
  }

  function closeChallenge() {
    setShowChallenge(false)
    setChosenAnswer('')
    setChallengeChecked(false)
  }

  const navItems = [
    { label: 'Home', icon: '⌂' },
    { label: 'My progress', icon: '▥' },
    { label: 'Achievements', icon: '♜' },
  ]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" onClick={() => handleNav('Home')} aria-label="BrightSteps home">
          <span className="brand-mark">✦</span>
          <span>bright<span className="brand-accent">steps</span></span>
        </a>

        <div className="profile-card">
          <div className="avatar">🧑🏽‍🎓</div>
          <div className="profile-copy">
            <strong>My learning space</strong>
            <span>Little steps, big discoveries!</span>
          </div>
          <span className="profile-spark">✦</span>
        </div>

        <div className="nav-label">YOUR SPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navItems.map(item => (
            <button key={item.label} className={`nav-link ${activeNav === item.label ? 'active' : ''}`} onClick={() => handleNav(item.label)}>
              <span className="nav-icon">{item.icon}</span>{item.label}
              {item.label === 'Achievements' && <span className="nav-dot" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-grade">
          <div className="nav-label">MY GRADE</div>
          <div className="grade-mini">Grade {selectedGrade}<span>▾</span></div>
          <p>You can change your grade anytime.</p>
        </div>

        <div className="sidebar-bottom">
          <div className="mascot">🦉</div>
          <strong>Ready to explore?</strong>
          <span>Every question is a new adventure.</span>
          <div className="sidebar-decoration">✦　✧　✦</div>
        </div>
        <div className="sidebar-footer">Made for curious minds <span>♥</span></div>
      </aside>

      <main className="main-content" id="home">
        <header className="topbar">
          <div className="breadcrumb">MY LEARNING SPACE <span>/</span> <b>{activeNav.toUpperCase()}</b></div>
          <div className="top-actions">
            <div className="streak-pill"><span>🔥</span><strong>1 day</strong><small>streak</small></div>
            <div className="xp-pill"><span>⭐</span><strong>{xp} XP</strong></div>
            <button className="user-chip" aria-label="Student profile"><span className="tiny-avatar">🧑🏽‍🎓</span><span>Student</span><span className="chevron">⌄</span></button>
          </div>
        </header>

        <div className="page-wrap">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-star">✦</span> YOUR ADVENTURE STARTS HERE</div>
              <h1>{activeNav === 'Home' ? <>Hello, <span>super learner!</span> <span className="wave">👋</span></> : activeNav}</h1>
              <p className="welcome-subtitle">{activeNav === 'Home' ? 'A little learning every day makes a big difference.' : 'Keep exploring. There is always something new to discover.'}</p>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <div className="art-sun">☀</div>
              <div className="art-book">📚</div>
              <div className="art-pencil">✏️</div>
              <span className="art-star star-one">✦</span><span className="art-star star-two">✧</span>
              <span className="art-cloud">☁</span>
            </div>
          </section>

          {notice && <div className="notice"><span>💡</span>{notice}<button onClick={() => setNotice('')} aria-label="Dismiss notice">×</button></div>}

          <section className="stats-grid" aria-label="Learning summary">
            <div className="stat-card level-card">
              <div className="stat-top"><span className="stat-icon purple-bg">🚀</span><span className="stat-caption">YOUR LEVEL</span></div>
              <div className="stat-value">Level {level}</div>
              <div className="level-track"><span style={{ width: `${levelProgress}%` }} /></div>
              <div className="stat-foot">{levelProgress} / 100 XP to next level</div>
            </div>
            <div className="stat-card">
              <div className="stat-top"><span className="stat-icon yellow-bg">⭐</span><span className="stat-caption">TOTAL POINTS</span></div>
              <div className="stat-value">{xp} <small>XP</small></div>
              <div className="stat-foot">Earn points as you learn</div>
            </div>
            <div className="stat-card">
              <div className="stat-top"><span className="stat-icon orange-bg">🔥</span><span className="stat-caption">LEARNING STREAK</span></div>
              <div className="stat-value">1 <small>day</small></div>
              <div className="stat-foot">Come back tomorrow to grow it!</div>
            </div>
            <div className="stat-card">
              <div className="stat-top"><span className="stat-icon green-bg">🎯</span><span className="stat-caption">WEEKLY GOAL</span></div>
              <div className="stat-value">0 <small>/ 3</small></div>
              <div className="stat-foot">Learning sessions this week</div>
            </div>
          </section>

          <section className="content-grid">
            <div className="primary-column">
              <section className="panel grade-panel">
                <div className="section-heading">
                  <div><div className="section-kicker">PICK YOUR PATH</div><h2>Choose your grade</h2><p>Where would you like to explore today?</p></div>
                  <span className="heading-doodle">✧</span>
                </div>
                <div className="grade-grid">
                  {grades.map((grade, index) => (
                    <button key={grade} className={`grade-card ${gradeColors[index]} ${selectedGrade === grade ? 'selected' : ''}`} onClick={() => chooseGrade(grade)} aria-pressed={selectedGrade === grade}>
                      <span className="grade-number">{grade}</span>
                      <span className="grade-label">GRADE</span>
                      {selectedGrade === grade && <span className="grade-check">✓</span>}
                    </button>
                  ))}
                </div>
                <div className="selected-grade-note"><span className="selected-check">✓</span> You're exploring <strong>Grade {selectedGrade}</strong>. Choose a subject below to get started.</div>
              </section>

              <section className="panel subjects-panel">
                <div className="section-heading compact">
                  <div><div className="section-kicker">YOUR LEARNING TOOLBOX</div><h2>Available study courses <span className="grade-inline">Grade {selectedGrade}</span></h2><p>Choose a course to open its complete study hub.</p></div>
                  <span className="subject-count">{availableCourses.length} courses</span>
                </div>
                {availableCourses.length > 0 ? (
                  <div className="subject-grid">
                    {availableCourses.map(course => course.embedded ? (
                      <button className="subject-card" key={course.subject} onClick={() => setShowCourse(true)}>
                        <span className={`subject-icon ${course.color}`}>{course.icon}</span>
                        <span className="subject-info"><strong>{course.title}</strong><small>{course.language} · {course.subject}</small></span>
                        <span className="subject-arrow">↗</span>
                        <span className="coming-tag">OPEN STUDY SESSIONS</span>
                      </button>
                    ) : (
                      <a className="subject-card" key={course.subject} href={course.path} target="_blank" rel="noopener noreferrer">
                        <span className={`subject-icon ${course.color}`}>{course.icon}</span>
                        <span className="subject-info"><strong>{course.title}</strong><small>{course.language} · {course.subject}</small></span>
                        <span className="subject-arrow">↗</span>
                        <span className="coming-tag">OPEN STUDY HUB</span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="empty-courses"><span>📚</span><strong>More courses are on the way!</strong><p>Study materials for Grade {selectedGrade} will appear here when they are added.</p></div>
                )}
              </section>
            </div>

            <aside className="right-column">
              <section className="challenge-card">
                <div className="challenge-decoration">✦</div>
                <div className="challenge-label"><span>⚡</span> DAILY SPARK</div>
                <h2>A tiny challenge.<br/>A big brain boost!</h2>
                <p>Try a quick question and earn 20 XP. You can do it!</p>
                <div className="challenge-illustration" aria-hidden="true"><span className="challenge-bulb">💡</span><span className="challenge-stars">✦　✧</span></div>
                <button className="challenge-button" onClick={() => setShowChallenge(true)}>{progress.completedChallenge ? 'Play again' : 'Try the challenge'} <span>→</span></button>
                {progress.completedChallenge && <div className="challenge-done">✓ Challenge completed today</div>}
              </section>

              <section className="panel goal-panel">
                <div className="panel-title-row"><div><div className="section-kicker">A LITTLE EACH DAY</div><h3>My weekly goal</h3></div><span className="goal-emoji">🌈</span></div>
                <div className="goal-progress"><div className="goal-progress-top"><strong>Keep it up!</strong><span>0 of 3 sessions</span></div><div className="goal-track"><span /></div></div>
                <div className="goal-days">{['M','T','W','T','F','S','S'].map((day, i) => <div className="goal-day" key={i}><span>{day}</span><b>{i === 0 ? '✦' : '·'}</b></div>)}</div>
                <p className="goal-hint">Small steps add up to wonderful things.</p>
              </section>

              <section className="panel achievement-panel">
                <div className="panel-title-row"><div><div className="section-kicker">COLLECT THEM ALL</div><h3>My achievements</h3></div><span className="achievement-count">1 / 4</span></div>
                <div className="achievement-list">
                  {achievements.map(item => <div className={`achievement-item ${item.unlocked ? '' : 'locked'}`} key={item.title}><span className="achievement-icon">{item.icon}</span><span className="achievement-copy"><strong>{item.title}</strong><small>{item.detail}</small></span>{item.unlocked ? <span className="unlocked-check">✓</span> : <span className="lock">🔒</span>}</div>)}
                </div>
              </section>
            </aside>
          </section>

          <footer className="page-footer"><span>✦ Keep being curious. Keep being you.</span><span>BRIGHTSTEPS <b>•</b> LEARN, PLAY, GROW</span></footer>
        </div>
      </main>

      {showCourse && <StudyExperience onBack={() => setShowCourse(false)} onEarnXP={awardCourseXP} />}

      {showChallenge && (
        <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) closeChallenge() }}>
          <section className="challenge-modal" role="dialog" aria-modal="true" aria-labelledby="challenge-title">
            <button className="modal-close" onClick={closeChallenge} aria-label="Close challenge">×</button>
            <div className="modal-icon">💡</div>
            <div className="section-kicker">DAILY SPARK · QUICK QUESTION</div>
            <h2 id="challenge-title">{challenge.question}</h2>
            <div className="answer-options">
              {challenge.options.map(option => <button key={option} disabled={challengeChecked} className={`answer-option ${chosenAnswer === option ? 'chosen' : ''} ${challengeChecked && option === challenge.answer ? 'correct' : ''} ${challengeChecked && chosenAnswer === option && option !== challenge.answer ? 'incorrect' : ''}`} onClick={() => setChosenAnswer(option)}><span className="answer-radio">{chosenAnswer === option ? '●' : '○'}</span>{option}{challengeChecked && option === challenge.answer && <b>✓</b>}</button>)}
            </div>
            {challengeChecked && <div className={`answer-feedback ${chosenAnswer === challenge.answer ? 'success' : 'try-again'}`}>{chosenAnswer === challenge.answer ? 'Brilliant! You earned 20 XP. ⭐' : 'Good try! Keep exploring and learning.'}<small>{challenge.explanation}</small></div>}
            {!challengeChecked ? <button className="modal-submit" disabled={!chosenAnswer} onClick={checkAnswer}>Check my answer <span>→</span></button> : <button className="modal-submit" onClick={closeChallenge}>Back to my dashboard <span>→</span></button>}
            <div className="modal-footnote">Learning is an adventure. Every try helps you grow!</div>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
