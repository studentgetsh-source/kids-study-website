import { useEffect, useMemo, useState } from 'react'
import { loadCurriculum } from './grade3EnvironmentalScience'
import './learning.css'

const KEY = 'brightsteps-grade3-environmental-science'
const initial = () => {
  try { return JSON.parse(localStorage.getItem(KEY) || '{"completed":[]}') }
  catch { return { completed: [] } }
}
const mix = values => [...values].sort(() => Math.random() - .5)

export default function StudyExperience({ onBack, onEarnXP }) {
  const [chapters, setChapters] = useState([])
  const [error, setError] = useState('')
  const [progress, setProgress] = useState(initial)
  const [sectionId, setSectionId] = useState('1-1')
  const [openChapter, setOpenChapter] = useState(1)
  const [stage, setStage] = useState('read')
  const [cardIndex, setCardIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [missionAnswer, setMissionAnswer] = useState('')
  const [missionChecked, setMissionChecked] = useState(false)
  const [quizIndex, setQuizIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [hint, setHint] = useState(false)

  useEffect(() => { loadCurriculum().then(setChapters).catch(e => setError(e.message)) }, [])
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(progress)) }, [progress])

  const chapter = chapters.find(c => c.sections.some(s => s.id === sectionId))
  const section = chapter?.sections.find(s => s.id === sectionId)
  const cards = section?.flashcards || []
  const quiz = section?.quiz || []
  const card = cards[cardIndex]
  const question = quiz[quizIndex]
  const completed = progress.completed || []
  const total = chapters.reduce((n,c) => n + c.sections.length, 0)
  const score = quiz.reduce((n,q,i) => n + (answers[i] === q.answer ? 1 : 0), 0)
  const options = useMemo(() => {
    if (!chapter || !section) return []
    const correct = cards[0]?.back
    const others = mix(chapter.sections.flatMap(s => s.flashcards.map(c => c.back)).filter(x => x !== correct))
    return mix([correct, ...others.slice(0,2)])
  }, [chapter, section])
  const stages = [{id:'read',label:'Read',icon:'📖'},{id:'cards',label:'Recall',icon:'🃏'},{id:'mission',label:'Play',icon:'🧩'},{id:'quiz',label:'Quiz',icon:'✍️'},{id:'finish',label:'Finish',icon:'🏆'}]
  const stageIndex = stages.findIndex(s => s.id === stage)

  function reset() {
    setStage('read'); setCardIndex(0); setFlipped(false); setMissionAnswer('')
    setMissionChecked(false); setQuizIndex(0); setAnswers({}); setHint(false)
  }
  function chooseSection(id, chapterId) { setSectionId(id); setOpenChapter(chapterId); reset() }
  function finish() {
    if (!completed.includes(section.id)) {
      const next = { completed: [...completed, section.id] }
      setProgress(next); onEarnXP?.(25)
    }
    setStage('finish')
  }
  function nextSection() {
    const all = chapters.flatMap(c => c.sections.map(s => ({...s, chapterId:c.id})))
    const index = all.findIndex(s => s.id === section.id)
    if (all[index+1]) chooseSection(all[index+1].id, all[index+1].chapterId)
    else onBack?.()
  }
  if (error) return <div className="learning-overlay"><div className="learning-error"><h2>Course could not be loaded</h2><p>{error}</p><button onClick={onBack}>Back to dashboard</button></div></div>
  if (!section) return <div className="learning-overlay"><div className="learning-loading">Loading Grade 3 Environmental Science…</div></div>

  return <div className="learning-overlay">
    <header className="study-topbar">
      <button className="study-back" onClick={onBack}>← Dashboard</button>
      <div className="study-brand"><span>🌍</span><div><strong>BrightSteps</strong><small>Grade 3 · Environmental Science</small></div></div>
      <div className="study-progress-pill">⭐ {completed.length}/{total} sessions</div>
    </header>
    <div className="study-layout">
      <aside className="study-sidebar">
        <div className="study-sidebar-heading"><span>YOUR LEARNING PATH</span><strong>Chapters & sections</strong></div>
        <div className="study-chapter-list">{chapters.map(c => {
          const done = c.sections.filter(s => completed.includes(s.id)).length
          const expanded = openChapter === c.id
          return <section className={`study-chapter ${expanded?'open':''}`} key={c.id}>
            <button className="study-chapter-toggle" onClick={() => setOpenChapter(expanded?0:c.id)} aria-expanded={expanded}>
              <span className="study-chapter-icon">{c.icon}</span><span className="study-chapter-name"><small>{c.label}</small><strong>{c.title}</strong><em>{done}/{c.sections.length} complete</em></span><b>{expanded?'−':'+'}</b>
            </button>
            {expanded && <div className="study-section-list">{c.sections.map(s => <button key={s.id} className={`study-section-link ${s.id===section.id?'active':''}`} onClick={() => chooseSection(s.id,c.id)}><span>{s.title}</span><b>{completed.includes(s.id)?'✓':'›'}</b></button>)}</div>}
          </section>
        })}</div>
        <div className="study-sidebar-note"><span>🦉</span><strong>Little steps add up!</strong><small>Complete a session to earn 25 XP.</small></div>
      </aside>
      <main className="study-main">
        <div className="study-session-heading"><div><div className="study-eyebrow">{chapter.label} · STUDY SESSION</div><h1>{section.title}</h1><p>{chapter.title}</p></div><span className={`study-status ${completed.includes(section.id)?'done':''}`}>{completed.includes(section.id)?'✓ Completed':'In progress'}</span></div>
        <nav className="study-stepper">{stages.map((s,i)=><div key={s.id} className={`study-step ${stage===s.id?'active':''} ${i<stageIndex?'passed':''}`}><span>{i<stageIndex?'✓':s.icon}</span><b>{s.label}</b></div>)}</nav>

        {stage==='read' && <section className="study-panel">
          <div className="study-panel-title"><span className="study-panel-icon">📚</span><div><small>STEP 1 · UNDERSTAND</small><h2>Read and explore</h2></div></div>
          <div className="study-key-terms"><strong>Key ideas</strong><div>{section.terms.map(t=><span key={t}>{t}</span>)}</div></div>
          <article className="study-reading" dangerouslySetInnerHTML={{__html:section.html}} />
          <div className="study-reading-tip">💡 Read slowly. Try to explain the main idea in your own words before moving on.</div>
          <div className="study-actions"><span>Ready to practise remembering?</span><button className="study-primary" onClick={()=>setStage('cards')}>Continue to flashcards →</button></div>
        </section>}

        {stage==='cards' && <section className="study-panel">
          <div className="study-panel-title"><span className="study-panel-icon">🃏</span><div><small>STEP 2 · ACTIVE RECALL</small><h2>Remember the important ideas</h2></div><span className="study-count">{cardIndex+1}/{cards.length}</span></div>
          <p className="study-instruction">Think of the answer first, then turn the card over.</p>
          {card && <button className={`study-flashcard ${flipped?'flipped':''}`} onClick={()=>setFlipped(v=>!v)}><small>{flipped?'ANSWER':'THINK ABOUT IT'}</small>{!flipped?<><span className="study-card-emoji">{card.emoji||'💭'}</span><strong>{card.front}</strong><em>Tap to reveal the answer</em></>:<><strong>{card.back}</strong>{card.example&&<em>{card.example}</em>}<small>Tap to see the question</small></>}</button>}
          <div className="study-card-controls"><button className="study-secondary" disabled={cardIndex===0} onClick={()=>{setCardIndex(i=>i-1);setFlipped(false)}}>← Previous</button><button className="study-primary" onClick={()=>{if(cardIndex<cards.length-1){setCardIndex(i=>i+1);setFlipped(false)}else setStage('mission')}}>{cardIndex<cards.length-1?'Next card →':'Play mini mission →'}</button></div>
          {cards.length===0&&<div className="study-reading-tip">There are no flashcards assigned to this section yet. Continue to the mini mission and quiz.</div>}
        </section>}

        {stage==='mission' && <section className="study-panel">
          <div className="study-panel-title"><span className="study-panel-icon">🧩</span><div><small>STEP 3 · PLAY TO LEARN</small><h2>Mini mission: Match the idea</h2></div></div>
          <div className="study-mission-banner"><span>🎯</span><div><strong>{chapter.gameTitle}</strong><p>{chapter.gameDesc}</p><small>Chapter activity · this mission connects the session to the chapter theme.</small></div></div>
          {cards[0] ? <><div className="study-mission-question"><small>WHICH ANSWER MATCHES THIS IDEA?</small><h3>{cards[0].front}</h3></div><div className="study-mission-options">{options.map((o,i)=><button key={i} disabled={missionChecked} className={`study-mission-option ${missionAnswer===o?'chosen':''} ${missionChecked&&o===cards[0].back?'correct':''} ${missionChecked&&missionAnswer===o&&o!==cards[0].back?'incorrect':''}`} onClick={()=>setMissionAnswer(o)}><span>{String.fromCharCode(65+i)}</span>{o}</button>)}</div>
            {missionChecked&&<div className="study-feedback">{missionAnswer===cards[0].back?'Excellent matching! 🌟':'Good try. Review the correct idea, then continue.'}<small>{cards[0].example}</small></div>}
            <div className="study-actions"><span>A short challenge before the quiz.</span>{!missionChecked?<button className="study-primary" disabled={!missionAnswer} onClick={()=>setMissionChecked(true)}>Check my match</button>:<button className="study-primary" onClick={()=>setStage('quiz')}>Start quiz →</button>}</div>
          </>:<><p className="study-instruction">This section has no directly matched flashcard. The chapter game is listed above as an optional activity.</p><div className="study-actions"><span>Continue to the section quiz.</span><button className="study-primary" onClick={()=>setStage('quiz')}>Start quiz →</button></div></>}
        </section>}

        {stage==='quiz' && <section className="study-panel">
          <div className="study-panel-title"><span className="study-panel-icon">✍️</span><div><small>STEP 4 · CHECK YOUR UNDERSTANDING</small><h2>Quiz time</h2></div><span className="study-count">{quizIndex+1}/{quiz.length}</span></div>
          {question ? <>
            <div className="study-quiz-progress"><span style={{width:`${((quizIndex+(answers[quizIndex]!==undefined?1:0))/quiz.length)*100}%`}} /></div>
            <div className="study-quiz-question"><small>QUESTION {quizIndex+1}</small><h3>{question.question}</h3></div>
            <div className="study-quiz-options">{question.options.map((o,i)=>{const selected=answers[quizIndex]===i,checked=answers[quizIndex]!==undefined;return <button key={i} disabled={checked} className={`study-quiz-option ${selected?'selected':''} ${checked&&i===question.answer?'correct':''} ${checked&&selected&&i!==question.answer?'incorrect':''}`} onClick={()=>setAnswers(a=>({...a,[quizIndex]:i}))}><span>{String.fromCharCode(65+i)}</span>{o}{checked&&i===question.answer&&<b>✓</b>}</button>})}</div>
            {hint&&<div className="study-hint">💡 Hint: Think about these key ideas: {section.terms.slice(0,3).join(' · ')}</div>}
            {answers[quizIndex]===undefined?<div className="study-quiz-footer"><button className="study-hint-button" onClick={()=>setHint(v=>!v)}>💡 Need a hint?</button><span className="study-instruction">Choose an answer to check it.</span></div>:<div className="study-feedback"><strong>{answers[quizIndex]===question.answer?'Correct! Well done.':'Not quite. Keep learning!'}</strong><small>{question.explanation}</small><button className="study-primary" onClick={()=>{if(quizIndex<quiz.length-1){setQuizIndex(i=>i+1);setHint(false)}else finish()}}>{quizIndex<quiz.length-1?'Next question →':'See my result →'}</button></div>}
          </>:<div className="study-reading-tip">No quiz questions are mapped to this section yet. Complete the session after reviewing the reading and flashcards.</div>}
        </section>}

        {stage==='finish' && <section className="study-panel study-finish-panel">
          <div className="study-finish-stars">⭐ ⭐ ⭐</div><div className="study-eyebrow">SESSION COMPLETE</div><h2>{score===quiz.length?'Fantastic work!':'You made progress!'}</h2><p>You answered <strong>{score} of {quiz.length}</strong> questions correctly.</p>
          <div className="study-result-score"><strong>{quiz.length?Math.round(score/quiz.length*100):0}%</strong><span>Quiz score</span></div><div className="study-earned-xp">✨ {completed.includes(section.id)?'Session recorded.':'You earned 25 XP for completing this session.'}</div>
          {quiz.some((q,i)=>answers[i]!==q.answer)&&<div className="study-review-list"><strong>Ideas to review</strong>{quiz.map((q,i)=>answers[i]!==q.answer&&<p key={q.id}>• {q.question}<small>{q.explanation}</small></p>)}</div>}
          <div className="study-finish-actions"><button className="study-secondary" onClick={()=>{setStage('quiz');setQuizIndex(0);setAnswers({})}}>Try quiz again</button><button className="study-primary" onClick={nextSection}>Next study session →</button></div>
        </section>}
        <footer className="study-footer"><span>🌱 Learn a little. Remember a lot.</span><span>{chapter.label} · {section.id}</span></footer>
      </main>
    </div>
  </div>
}
