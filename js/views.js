const V = {
  icon(name) {
    const icons = {
      home: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
      book: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
      brain: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 1 4 4c0 2-1 3-2 4 0 2 1 3 1 5 0 1-1 2-3 2"/><path d="M12 2a4 4 0 0 0-4 4c0 2 1 3 2 4 0 2-1 3-1 5 0 1 1 2 3 2"/><path d="M8 18c2 0 4-1 4-3 0 2 2 3 4 3"/></svg>',
      bookmark: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
      chart: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
      feather: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>',
      send: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
      copy: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
      globe: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
      msgSquare: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
      edit: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
      shield: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      plus: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
      trash: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
      arrowLeft: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
      chevronRight: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>',
    }
    return icons[name] || ''
  },

  header(title, extra = '') {
    const user = AUTH.getUser()
    const isDark = document.body.classList.contains('theme-dark')
    const isAdmin = user?.role === 'ADMIN'
    return `<div class="header">
      <div class="header-title">${V.icon('book')} RymLingo</div>
      <div class="header-actions">
        ${isAdmin ? `<button class="btn-icon" style="font-size:18px" onclick="ROUTER.go('settings')" title="Settings">⚙️</button>` : ''}
        <button class="theme-btn" onclick="V.toggleTheme()">${isDark ? '☀️' : '🌙'}</button>
        <button class="btn btn-ghost btn-sm" onclick="AUTH.logout();ROUTER.go('login')">Logout</button>
      </div>
    </div>`
  },

  nav(current) {
    const items = [
      { r: 'dashboard', l: 'Home', i: 'home' },
      { r: 'lessons', l: 'Lessons', i: 'book' },
      { r: 'practice', l: 'Practice', i: 'brain' },
      { r: 'vocabulary', l: 'Words', i: 'bookmark' },
      { r: 'progress', l: 'Progress', i: 'chart' },
    ]
    return `<nav class="bottom-nav">${items.map(it => `<button class="nav-item${it.r === current ? ' active' : ''}" data-route="${it.r}" onclick="ROUTER.go('${it.r}')">${V.icon(it.i)}<span>${it.l}</span></button>`).join('')}</nav>`
  },

  toggleTheme() {
    const isDark = document.body.classList.toggle('theme-dark')
    document.body.classList.toggle('theme-light', !isDark)
    ROUTER.navigate(window.location.hash)
  },

  toast(msg, type = 'info') {
    const c = document.getElementById('toast-container')
    const t = document.createElement('div')
    t.className = 'toast ' + type
    t.textContent = msg
    c.appendChild(t)
    setTimeout(() => { t.remove() }, 3000)
  },

  // ─── AUTH PAGES ────────────────────────────────────────────

  login() {
    const isDark = document.body.classList.contains('theme-dark')
    return `<div class="auth-container">
      <div class="auth-logo" style="margin-bottom:4px">RymLingo</div>
      <div class="auth-card" style="position:relative">
        <div style="position:absolute;top:12px;right:12px"><button class="theme-btn" onclick="V.toggleTheme()">${isDark ? '☀️' : '🌙'}</button></div>
        <div class="auth-title">Welcome back</div>
        <div class="auth-sub">Sign in to continue learning French</div>
        <div class="form-group"><label class="form-label">Email</label><input type="email" id="login-email" value="rym@rymlingo.com"></div>
        <div class="form-group"><label class="form-label">Password</label><input type="password" id="login-pass" value="user123"></div>
        <button class="btn btn-primary btn-block" onclick="V.doLogin()">Sign In</button>
        <div style="margin-top:12px;text-align:center;font-size:13px;color:var(--text2)">No account? <a href="#" onclick="ROUTER.go('register');return false">Register</a></div>
      </div>
    </div>`
  },

  doLogin() {
    const email = document.getElementById('login-email').value
    const pass = document.getElementById('login-pass').value
    const res = AUTH.login(email, pass)
    if (res.error) V.toast(res.error, 'error')
    else ROUTER.go('dashboard')
  },

  register() {
    const isDark = document.body.classList.contains('theme-dark')
    return `<div class="auth-container">
      <div class="auth-logo" style="margin-bottom:4px">RymLingo</div>
      <div class="auth-card" style="position:relative">
        <div style="position:absolute;top:12px;right:12px"><button class="theme-btn" onclick="V.toggleTheme()">${isDark ? '☀️' : '🌙'}</button></div>
        <div class="auth-title">Create account</div>
        <div class="auth-sub">Start your French learning journey</div>
        <div class="form-group"><label class="form-label">Name</label><input type="text" id="reg-name"></div>
        <div class="form-group"><label class="form-label">Email</label><input type="email" id="reg-email"></div>
        <div class="form-group"><label class="form-label">Password</label><input type="password" id="reg-pass"></div>
        <button class="btn btn-primary btn-block" onclick="V.doRegister()">Create Account</button>
        <div style="margin-top:12px;text-align:center;font-size:13px;color:var(--text2)">Already have an account? <a href="#" onclick="ROUTER.go('login');return false">Sign In</a></div>
      </div>
    </div>`
  },

  doRegister() {
    const name = document.getElementById('reg-name').value
    const email = document.getElementById('reg-email').value
    const pass = document.getElementById('reg-pass').value
    if (!name || !email || !pass) return V.toast('Fill all fields', 'error')
    const res = AUTH.register(name, email, pass)
    if (res.error) V.toast(res.error, 'error')
    else ROUTER.go('dashboard')
  },

  // ─── DASHBOARD ─────────────────────────────────────────────

  dashboard() {
    const user = AUTH.getUser()
    const lessons = DB.getLessons()
    const progress = DB.getProgress(user.id)
    const words = DB.getWords(user.id)
    const completed = progress.filter(p => p.completed)
    const avgScore = completed.length ? Math.round(completed.reduce((a, p) => a + (p.score || 0), 0) / completed.length) : 0

    const actions = [
      { r: 'lessons', l: 'Continue Lessons', d: completed.length + '/' + lessons.length + ' completed', ic: 'book', c: 'var(--primary)' },
      { r: 'practice', l: 'AI Chat Practice', d: 'Speak with your AI tutor', ic: 'brain', c: 'var(--accent)' },
      { r: 'vocabulary', l: 'Vocabulary', d: words.length + ' words saved', ic: 'bookmark', c: 'var(--green)' },
      { r: 'grammar', l: 'Grammar Check', d: 'Check your French writing', ic: 'feather', c: 'var(--purple)' },
    ]

    const recent = completed.slice(-3).reverse().map(p => {
      const l = lessons.find(x => x.id === p.lessonId)
      return `<div class="card" style="display:flex;justify-content:space-between;align-items:center">
        <div><div style="font-weight:500;font-size:14px">${l ? l.title : 'Unknown'}</div>
        <div style="font-size:12px;color:var(--text2)">${l ? l.level : ''} &bull; Score: ${p.score}%</div></div>
        <div style="color:var(--green);font-size:13px;font-weight:600">✅ Done</div>
      </div>`
    }).join('')

    return `${V.header()}
      <div class="page">
        <div style="display:flex;align-items:center;justify-content:space-between">
          <div><h1>Bonjour, ${user.name}!</h1><p class="section-sub">Ready to learn French today?</p></div>
        </div>
        <div class="stats-grid">
          <div class="stat-card"><div class="stat-number">${completed.length}/${lessons.length}</div><div class="stat-label">Lessons</div></div>
          <div class="stat-card"><div class="stat-number orange">${avgScore}%</div><div class="stat-label">Avg Score</div></div>
          <div class="stat-card"><div class="stat-number" style="color:var(--green)">${words.length}</div><div class="stat-label">Words</div></div>
        </div>
        <div><h2 class="section-title" style="margin-bottom:10px">Quick Actions</h2>
          <div class="actions-list">${actions.map(a => `<div class="action-card" onclick="ROUTER.go('${a.r}')">
            <div class="action-icon" style="background:var(--surface2);color:${a.c}">${V.icon(a.ic)}</div>
            <div class="action-text"><div class="action-title">${a.l}</div><div class="action-desc">${a.d}</div></div>
            <div class="action-arrow">${V.icon('chevronRight')}</div>
          </div>`).join('')}</div>
        </div>
        ${recent ? `<div><h2 class="section-title" style="margin-bottom:10px">Recent Activity</h2><div style="display:flex;flex-direction:column;gap:8px">${recent}</div></div>` : ''}
      </div>
      ${V.nav('dashboard')}`
  },

  // ─── LESSONS ───────────────────────────────────────────────

  lessons() {
    const user = AUTH.getUser()
    const lessons = DB.getLessons()
    const progress = DB.getProgress(user.id)
    const pmap = {}
    progress.forEach(p => { pmap[p.lessonId] = p })
    const levels = ['A1', 'A2', 'B1']
    const grouped = {}
    levels.forEach(l => { grouped[l] = lessons.filter(x => x.level === l) })
    const labels = { A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate' }

    const html = levels.map(level => {
      const ll = grouped[level]
      if (!ll || !ll.length) return ''
      const completed = ll.filter(l => pmap[l.id]?.completed).length
      return `<div class="level-section">
        <div class="level-header"><h2 class="section-title">Level ${level} &mdash; ${labels[level]}</h2><span class="section-sub">${completed}/${ll.length}</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${(completed/ll.length)*100}%"></div></div>
        ${ll.map(l => {
          const p = pmap[l.id]
          const bg = level === 'A1' ? 'var(--green-light)' : level === 'A2' ? 'var(--primary-light)' : 'var(--accent-light)'
          const fg = level === 'A1' ? 'var(--green)' : level === 'A2' ? 'var(--primary)' : 'var(--accent)'
          return `<div class="lesson-item" onclick="ROUTER.go('lesson?id=${l.id}')">
            <div class="lesson-num" style="background:${bg};color:${fg}">${l.order}</div>
            <div class="lesson-info"><div class="lesson-title">${l.title}</div><div class="lesson-desc">${l.description}</div></div>
            <div class="lesson-meta">${p?.completed ? '<span class="lesson-score">' + p.score + '%</span>' : '<span style="color:var(--text2)">' + l.exercises.length + ' ex.</span>'}</div>
          </div>`
        }).join('')}
      </div>`
    }).join('')

    return `${V.header()}<div class="page"><div><h1>Lessons</h1><p class="section-sub">Work through the lessons at your own pace</p></div>${html}</div>${V.nav('lessons')}`
  },

  lesson(params) {
    const user = AUTH.getUser()
    const lesson = DB.getLesson(params.id)
    if (!lesson) return V.header() + '<div class="page"><p>Lesson not found.</p></div>' + V.nav('')
    const progress = DB.getProgress(user.id).find(p => p.lessonId === lesson.id)
    return `${V.header()}
      <div class="page">
        <button class="back-btn" onclick="ROUTER.go('lessons')">${V.icon('arrowLeft')} Back to Lessons</button>
        <div><span class="badge badge-${lesson.level.toLowerCase()}">${lesson.level}</span></div>
        <h1>${lesson.title}</h1>
        <div class="card lesson-content">${lesson.content}</div>
        ${progress?.completed ? `<div class="card" style="background:var(--green-light);border-color:var(--green);text-align:center;padding:20px"><div style="font-size:28px;margin-bottom:4px">&#9989;</div><div style="font-weight:700;color:var(--green)">Completed &mdash; ${progress.score}%</div></div>` : ''}
        <div id="exercise-area"><h2 class="section-title" style="margin-bottom:8px">Exercises</h2>
          <div id="question-area"></div>
          <div id="feedback-area"></div>
        </div>
      </div>
      ${V.nav('')}
      <script>V.startExercises('${params.id}')<\/script>`
  },

  _exState: {},

  startExercises(lessonId) {
    const lesson = DB.getLesson(lessonId)
    if (!lesson) return
    const exs = lesson.exercises
    if (!exs || !exs.length) return
    V._exState = { lessonId, current: 0, score: 0, total: exs.length, done: false }
    V._showExercise()
  },

  _showExercise() {
    const s = V._exState
    const lesson = DB.getLesson(s.lessonId)
    if (!lesson) return
    const ex = lesson.exercises[s.current]
    if (!ex) return
    const qa = document.getElementById('question-area')
    const fa = document.getElementById('feedback-area')
    if (!qa) return
    const esc = (str) => str.replace(/'/g, "\\'").replace(/"/g, '&quot;')
    const optHtml = ex.options ? ex.options.map((o, i) =>
      `<div class="exercise-option" data-idx="${i}" onclick="V._selectAnswer(this,'${esc(ex.correctAnswer)}','${i}')">${o}</div>`
    ).join('') : '<input type="text" id="fill-answer" placeholder="Type your answer..." style="margin-bottom:12px"><button class="btn btn-primary" onclick="V._checkFill(\'' + esc(ex.correctAnswer) + '\')">Check</button>'
    qa.innerHTML = `<div class="exercise-card">
      <div class="exercise-question">${s.current + 1}. ${ex.question}</div>
      ${optHtml}
    </div>`
    fa.innerHTML = ''
  },

  _selectAnswer(el, correct) {
    const parent = el.closest('.exercise-card')
    parent.querySelectorAll('.exercise-option').forEach(o => o.classList.add('disabled'))
    const val = el.textContent.trim()
    const isCorrect = val.toLowerCase() === correct.toLowerCase()
    el.classList.add(isCorrect ? 'correct' : 'wrong')
    if (!isCorrect) {
      parent.querySelectorAll('.exercise-option').forEach(o => {
        if (o.textContent.trim().toLowerCase() === correct.toLowerCase()) o.classList.add('correct')
      })
    }
    if (isCorrect) V._exState.score++
    V._showFeedback(isCorrect, correct)
  },

  _checkFill(correct) {
    const input = document.getElementById('fill-answer')
    if (!input) return
    const val = input.value.trim().toLowerCase()
    const isCorrect = val === correct.toLowerCase()
    if (isCorrect) V._exState.score++
    input.disabled = true
    V._showFeedback(isCorrect, correct)
  },

  _showFeedback(isCorrect, correct) {
    const fa = document.getElementById('feedback-area')
    const s = V._exState
    fa.innerHTML = `<div class="exercise-feedback ${isCorrect ? 'correct' : 'wrong'}">${isCorrect ? '&#9989; Correct!' : '&#10060; Incorrect. The answer was: ' + correct}</div>
      <button class="btn btn-primary btn-block" style="margin-top:12px" onclick="V._nextExercise()">${s.current + 1 >= s.total ? 'See Results' : 'Next Question'}</button>`
  },

  _nextExercise() {
    const s = V._exState
    s.current++
    if (s.current >= s.total) V._finishExercises()
    else V._showExercise()
  },

  _finishExercises() {
    const s = V._exState
    const pct = Math.round((s.score / s.total) * 100)
    const user = AUTH.getUser()
    DB.upsertProgress(user.id, s.lessonId, { completed: true, score: pct })
    const qa = document.getElementById('question-area')
    const fa = document.getElementById('feedback-area')
    qa.innerHTML = `<div class="exercise-card" style="text-align:center;padding:30px">
      <div style="font-size:40px;margin-bottom:8px">${pct >= 70 ? '&#127881;' : '&#128170;'}</div>
      <div style="font-size:22px;font-weight:700">${pct}%</div>
      <div style="color:var(--text2);margin:8px 0">You scored ${s.score} out of ${s.total}</div>
      ${pct >= 70 ? '<div style="color:var(--green);font-weight:600">Lesson completed!</div>' : '<div style="color:var(--text2)">Keep practicing!</div>'}
    </div>`
    fa.innerHTML = '<button class="btn btn-primary btn-block" onclick="ROUTER.go(\'lesson?id=' + s.lessonId + '\')">Back to Lesson</button>'
    V.toast('Progress saved!', 'success')
  },

  // ─── VOCABULARY ────────────────────────────────────────────

  vocabulary() {
    const user = AUTH.getUser()
    const words = DB.getWords(user.id)
    return `${V.header()}<div class="page">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <div><h1>Vocabulary</h1><p class="section-sub">${words.length} saved words</p></div>
      </div>
      ${words.length ? `<div style="display:flex;flex-direction:column;gap:8px">${words.map(w => `<div class="word-item">
        <div class="word-info"><div class="word-fr">${w.word}</div><div class="word-en">${w.translation}${w.context ? ' &mdash; ' + w.context : ''}</div></div>
        <button class="word-delete" onclick="DB.deleteWord('${w.id}','${user.id}');V.toast('Removed','info');ROUTER.go('vocabulary')">${V.icon('trash')}</button>
      </div>`).join('')}</div>` : `<div class="empty-box">${V.icon('bookmark')}<p>No words saved yet. Save words while studying lessons!</p></div>`}
      <div class="card" style="margin-top:4px">
        <h2 class="section-title" style="margin-bottom:8px">Add a Word</h2>
        <div class="form-group"><input type="text" id="vw-word" placeholder="French word"></div>
        <div class="form-group"><input type="text" id="vw-trans" placeholder="English translation"></div>
        <div class="form-group"><input type="text" id="vw-ctx" placeholder="Context (optional)"></div>
        <button class="btn btn-primary btn-block" onclick="V.addVocabWord()">Save Word</button>
      </div>
    </div>${V.nav('vocabulary')}`
  },

  addVocabWord() {
    const w = document.getElementById('vw-word').value.trim()
    const t = document.getElementById('vw-trans').value.trim()
    const c = document.getElementById('vw-ctx').value.trim()
    if (!w || !t) return V.toast('Fill word and translation', 'error')
    const user = AUTH.getUser()
    DB.addWord({ userId: user.id, word: w, translation: t, context: c || null })
    V.toast('Word saved!', 'success')
    ROUTER.go('vocabulary')
  },

  // ─── PROGRESS ──────────────────────────────────────────────

  progress() {
    const user = AUTH.getUser()
    const lessons = DB.getLessons()
    const progress = DB.getProgress(user.id)
    const pmap = {}
    progress.forEach(p => { pmap[p.lessonId] = p })
    const completed = progress.filter(p => p.completed)
    const labels = { A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate' }
    const colors = { A1: 'var(--green)', A2: 'var(--primary)', B1: 'var(--accent)' }
    const levels = ['A1', 'A2', 'B1']

    const levelStats = levels.map(l => {
      const ll = lessons.filter(x => x.level === l)
      const done = ll.filter(x => pmap[x.id]?.completed).length
      return `<div class="level-progress-item">
        <div class="level-progress-header"><span>Level ${l} &mdash; ${labels[l]}</span><span>${done}/${ll.length}</span></div>
        <div class="level-progress-bar"><div class="level-progress-fill" style="width:${ll.length ? (done/ll.length)*100 : 0}%;background:${colors[l]}"></div></div>
      </div>`
    }).join('')

    const completedList = completed.length ? completed.map(p => {
      const l = lessons.find(x => x.id === p.lessonId)
      return `<div class="card" style="display:flex;justify-content:space-between;align-items:center">
        <div><div style="font-weight:500;font-size:14px">${l ? l.title : 'Unknown'}</div>
        <div style="font-size:12px;color:var(--text2)">${l ? l.level : ''} &bull; ${new Date(p.completedAt).toLocaleDateString()}</div></div>
        <span style="color:var(--green);font-weight:700">${p.score}%</span>
      </div>`
    }).join('') : '<div class="empty-box" style="grid-column:1/-1"><p>No lessons completed yet.</p></div>'

    return `${V.header()}<div class="page">
      <div><h1>Progress</h1><p class="section-sub">Track your learning journey</p></div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-number">${completed.length}</div><div class="stat-label">Completed</div></div>
        <div class="stat-card"><div class="stat-number orange">${completed.length ? Math.round(completed.reduce((a,p) => a + (p.score||0), 0) / completed.length) : 0}%</div><div class="stat-label">Avg Score</div></div>
        <div class="stat-card"><div class="stat-number" style="color:var(--green)">${DB.getWords(user.id).length}</div><div class="stat-label">Words</div></div>
      </div>
      <div><h2 class="section-title" style="margin-bottom:10px">Level Breakdown</h2><div class="level-progress">${levelStats}</div></div>
      <div><h2 class="section-title" style="margin-bottom:10px">Completed Lessons</h2><div style="display:flex;flex-direction:column;gap:8px">${completedList}</div></div>
    </div>${V.nav('progress')}`
  },

  // ─── PRACTICE (AI Chat) ───────────────────────────────────

  practice() {
    const user = AUTH.getUser()
    const chats = DB.getChats(user.id)
    const msgs = chats.map(c => `<div class="chat-msg ${c.role}">${c.content}</div>`).join('')
    return `${V.header()}<div class="page" style="flex:1;display:flex;flex-direction:column;min-height:calc(100vh - 140px)">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <h1>AI Chat Practice</h1>
        <button class="btn btn-ghost btn-sm" onclick="DB.clearChats('${user.id}');V.toast('Chat cleared','info');ROUTER.go('practice')">Clear</button>
      </div>
      <p class="section-sub">Practice French conversation with your AI tutor</p>
      <div class="conversation-container">
        ${chats.length ? `<div class="chat-box" id="chat-box">${msgs}</div>` : `<div class="empty-state">${V.icon('msgSquare')}<h3>Start a conversation</h3><p>Try one of the suggestions below or type a message in French</p></div>`}
        <div class="suggestions" id="suggestions">${['Bonjour!', 'Comment ça va?', "Je m'appelle...", 'Parlez-vous anglais?', "J'apprends le français"].map(s => `<span class="suggestion-chip" onclick="V.sendChat('${s}')">${s}</span>`).join('')}</div>
        <div class="chat-input-area" style="margin-top:8px">
          <input type="text" id="chat-input" placeholder="Type a message..." onkeydown="if(event.key==='Enter')V.sendChat()">
          <button class="btn btn-primary btn-icon" onclick="V.sendChat()">${V.icon('send')}</button>
        </div>
      </div>
    </div>${V.nav('practice')}`
  },

  async sendChat(prefill) {
    const user = AUTH.getUser()
    const input = document.getElementById('chat-input')
    const text = prefill || (input ? input.value.trim() : '')
    if (!text) return
    if (input) input.value = ''
    DB.addChat(user.id, { role: 'user', content: text })
    ROUTER.go('practice')
    const system = `You are a friendly French tutor named "Lingo". Your role is to help the user practice French conversation. Guidelines: Respond primarily in French, but use English for explanations when needed. Keep responses at A2-B1 level. If the user writes in English, encourage them to try in French. Correct their mistakes gently by repeating the correct version. Be encouraging and warm. Keep responses concise (2-4 sentences).`
    try {
      const reply = await API.call(system, text)
      DB.addChat(user.id, { role: 'assistant', content: reply })
    } catch (e) {
      DB.addChat(user.id, { role: 'assistant', content: 'Warning: ' + e.message })
    }
    ROUTER.go('practice')
  },

  // ─── TRANSLATE ─────────────────────────────────────────────

  translate() {
    const key = API.getKey()
    return `${V.header()}<div class="page">
      <div><h1>Translate</h1><p class="section-sub">Translate between English and French</p></div>
      ${key ? `<div class="translate-row">
        <span class="translate-lang" id="tl-src">English</span>
        <div class="translate-swap" onclick="V.swapLang()">&harr;</div>
        <span class="translate-lang" id="tl-dst">French</span>
      </div>
      <div class="form-group"><textarea id="tl-input" placeholder="Enter text to translate..." rows="3"></textarea></div>
      <button class="btn btn-primary btn-block" onclick="V.doTranslate()">Translate</button>
      <div class="translate-result" id="tl-result">Translation will appear here...</div>
      <button class="copy-btn" onclick="V.copyResult('tl-result')">${V.icon('copy')} Copy</button>`
      : `<div class="empty-box">${V.icon('globe')}<h3>API Key Required</h3><p>Ask the admin to add an OpenRouter API key in Settings.</p></div>`}
    </div>${V.nav('')}`
  },

  _langDir: 'en2fr',

  swapLang() {
    V._langDir = V._langDir === 'en2fr' ? 'fr2en' : 'en2fr'
    const s = document.getElementById('tl-src')
    const d = document.getElementById('tl-dst')
    if (V._langDir === 'en2fr') { s.textContent = 'English'; d.textContent = 'French' }
    else { s.textContent = 'French'; d.textContent = 'English' }
  },

  async doTranslate() {
    const input = document.getElementById('tl-input')
    const text = input.value.trim()
    if (!text) return V.toast('Enter text to translate', 'error')
    const result = document.getElementById('tl-result')
    result.textContent = 'Translating...'
    const prompts = { en2fr: 'You are a professional translator. Translate the given English text to French. Return ONLY the translation, no explanations. Keep the tone natural.', fr2en: 'You are a professional translator. Translate the given French text to English. Return ONLY the translation, no explanations. Keep the tone natural.' }
    try {
      const reply = await API.call(prompts[V._langDir], text)
      result.innerHTML = reply.replace(/\n/g, '<br>')
    } catch (e) {
      result.textContent = 'Error: ' + e.message
    }
  },

  // ─── GRAMMAR ──────────────────────────────────────────────

  grammar() {
    const key = API.getKey()
    return `${V.header()}<div class="page">
      <div><h1>Grammar Check</h1><p class="section-sub">Check your French writing for errors</p></div>
      ${key ? `<div class="form-group"><textarea id="gr-input" placeholder="Write a sentence in French..." rows="4"></textarea></div>
      <button class="btn btn-primary btn-block" onclick="V.doGrammarCheck()">Check Grammar</button>
      <div class="translate-result" id="gr-result">Correction and explanation will appear here...</div>`
      : `<div class="empty-box">${V.icon('shield')}<h3>API Key Required</h3><p>Ask the admin to add an OpenRouter API key in Settings.</p></div>`}
    </div>${V.nav('')}`
  },

  async doGrammarCheck() {
    const input = document.getElementById('gr-input')
    const text = input.value.trim()
    if (!text) return V.toast('Enter a French sentence', 'error')
    const result = document.getElementById('gr-result')
    result.textContent = 'Checking...'
    const system = `You are a French grammar expert. The user will write a sentence in French. Correct any grammar, spelling, and conjugation mistakes. Return: 1. The corrected sentence 2. A brief explanation of each correction in English 3. A note on the grammar rule involved. Be concise and helpful. If the original is already correct, say so.`
    try {
      const reply = await API.call(system, text)
      result.innerHTML = reply.replace(/\n/g, '<br>')
    } catch (e) {
      result.textContent = 'Error: ' + e.message
    }
  },

  copyResult(id) {
    const el = document.getElementById(id)
    if (!el) return
    navigator.clipboard.writeText(el.textContent).then(() => V.toast('Copied!', 'success')).catch(() => {})
  },

  // ─── SETTINGS ──────────────────────────────────────────────

  settings() {
    const user = AUTH.getUser()
    if (!user || user.role !== 'ADMIN') return V.header() + '<div class="page"><p>Access denied.</p></div>'
    const key = API.getKey()
    const lessons = DB.getLessons()
    const progress = DB.get('rym_progress') || []
    const users = DB.getUsers()
    const words = DB.get('rym_words') || []
    const completed = progress.filter(p => p.completed)
    const avg = completed.length ? Math.round(completed.reduce((a,p) => a+(p.score||0),0)/completed.length) : 0

    return `${V.header()}<div class="page">
      <div><h1>Settings</h1></div>
      <div class="card">
        <h2 class="section-title" style="margin-bottom:12px">🔑 OpenRouter API Key</h2>
        <p class="section-sub" style="margin-bottom:8px">Get a free key at <a href="https://openrouter.ai/keys" target="_blank" style="color:var(--primary)">openrouter.ai/keys</a>.</p>
        <div class="form-group"><input type="password" id="api-key-input" value="${key || ''}" placeholder="sk-or-v1-..."></div>
        <button class="btn btn-primary" onclick="V.saveApiKey()">Save Key</button>
      </div>
      <div class="admin-tabs">
        <button class="admin-tab active" onclick="V.showAdminTab2('overview',this)">Overview</button>
        <button class="admin-tab" onclick="V.showAdminTab2('lessons',this)">Lessons</button>
        <button class="admin-tab" onclick="V.showAdminTab2('exercises',this)">Exercises</button>
        <button class="admin-tab" onclick="V.showAdminTab2('users',this)">Users</button>
      </div>
      <div id="settings-admin-content">
        <div class="stats-grid">
          <div class="stat-card"><div class="stat-number">${lessons.length}</div><div class="stat-label">Lessons</div></div>
          <div class="stat-card"><div class="stat-number">${completed.length}</div><div class="stat-label">Completed</div></div>
          <div class="stat-card"><div class="stat-number">${users.length}</div><div class="stat-label">Users</div></div>
          <div class="stat-card"><div class="stat-number" style="color:var(--green)">${words.length}</div><div class="stat-label">Words</div></div>
          <div class="stat-card"><div class="stat-number orange">${avg}%</div><div class="stat-label">Avg Score</div></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">
          <button class="btn btn-outline btn-sm" onclick="V.exportData()">📥 Export Data</button>
          <button class="btn btn-outline btn-sm" style="color:var(--red)" onclick="V.clearAllProgress()">🗑️ Clear Progress</button>
          <button class="btn btn-outline btn-sm" style="color:var(--red)" onclick="V.resetSeed()">🔄 Reset</button>
        </div>
      </div>
      <div class="card">
        <h2 class="section-title" style="margin-bottom:12px">ℹ️ About</h2>
        <p class="section-sub">RymLingo &mdash; Learn French with AI v1.0<br>Made for Rym 💜</p>
      </div>
    </div>${V.nav('')}`
  },

  showAdminTab2(tab, btn) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'))
    btn.classList.add('active')
    const area = document.getElementById('settings-admin-content')

    if (tab === 'overview') {
      const lessons = DB.getLessons()
      const progress = DB.get('rym_progress') || []
      const users = DB.getUsers()
      const words = DB.get('rym_words') || []
      const completed = progress.filter(p => p.completed)
      const avg = completed.length ? Math.round(completed.reduce((a,p) => a+(p.score||0),0)/completed.length) : 0
      area.innerHTML = `<div class="stats-grid">
        <div class="stat-card"><div class="stat-number">${lessons.length}</div><div class="stat-label">Lessons</div></div>
        <div class="stat-card"><div class="stat-number">${completed.length}</div><div class="stat-label">Completed</div></div>
        <div class="stat-card"><div class="stat-number">${users.length}</div><div class="stat-label">Users</div></div>
        <div class="stat-card"><div class="stat-number" style="color:var(--green)">${words.length}</div><div class="stat-label">Saved Words</div></div>
        <div class="stat-card"><div class="stat-number orange">${avg}%</div><div class="stat-label">Avg Score</div></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">
        <button class="btn btn-outline btn-sm" onclick="V.exportData()">📥 Export Data</button>
        <button class="btn btn-outline btn-sm" style="color:var(--red)" onclick="V.clearAllProgress()">🗑️ Clear Progress</button>
        <button class="btn btn-outline btn-sm" style="color:var(--red)" onclick="V.resetSeed()">🔄 Reset to Seed</button>
      </div>
      <h2 class="section-title" style="margin-bottom:8px">All Users</h2>
      ${users.map(u => {
        const up = progress.filter(p => p.userId === u.id)
        const done = up.filter(p => p.completed)
        const uw = words.filter(w => w.userId === u.id)
        const uavg = done.length ? Math.round(done.reduce((a,p) => a+(p.score||0),0)/done.length) : 0
        return `<div class="card" style="margin-bottom:8px;font-size:14px">
          <div style="display:flex;justify-content:space-between;font-weight:600">${u.name} (${u.email}) <span class="badge ${u.role==='ADMIN'?'badge-a1':'badge-a2'}">${u.role}</span></div>
          <div style="display:flex;gap:16px;margin-top:6px;font-size:13px;color:var(--text2)">
            <span>📚 ${done.length}/${up.length} lessons</span>
            <span>📊 ${uavg}% avg</span>
            <span>📝 ${uw.length} words</span>
          </div>
        </div>`
      }).join('')}`
    } else if (tab === 'lessons') {
      const lessons = DB.getLessons()
      area.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <h2 class="section-title">All Lessons</h2>
        <button class="btn btn-primary btn-sm" onclick="V.showLessonForm2()">${V.icon('plus')} Add</button>
      </div>
      <div style="overflow-x:auto"><table class="admin-table">
        <tr><th>Title</th><th>Level</th><th>Order</th><th>Exercises</th><th>Actions</th></tr>
        ${lessons.map(l => `<tr><td>${l.title}</td><td>${l.level}</td><td>${l.order}</td><td>${l.exercises.length}</td>
          <td><button class="btn btn-ghost btn-sm" onclick="V.editLesson2('${l.id}')">${V.icon('edit')}</button>
          <button class="btn btn-ghost btn-sm" style="color:var(--red)" onclick="V.deleteLesson2('${l.id}')">${V.icon('trash')}</button></td></tr>`
        ).join('')}
      </table></div>`
    } else if (tab === 'exercises') {
      const lessons = DB.getLessons()
      const allExs = lessons.flatMap(l => l.exercises.map(e => ({ ...e, lessonTitle: l.title, lessonId: l.id })))
      area.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <h2 class="section-title">All Exercises</h2>
        <button class="btn btn-primary btn-sm" onclick="V.showExerciseForm2()">${V.icon('plus')} Add</button>
      </div>
      <div style="overflow-x:auto"><table class="admin-table">
        <tr><th>Lesson</th><th>Question</th><th>Type</th><th>Answer</th><th>Actions</th></tr>
        ${allExs.map(e => `<tr><td>${e.lessonTitle}</td><td>${e.question.substring(0,35)}${e.question.length>35?'...':''}</td><td>${e.type}</td><td style="color:var(--green);font-size:12px">${e.correctAnswer.substring(0,20)}</td>
          <td><button class="btn btn-ghost btn-sm" style="color:var(--red)" onclick="V.deleteExercise2('${e.lessonId}','${e.id}')">${V.icon('trash')}</button></td></tr>`
        ).join('')}
      </table></div>`
    } else if (tab === 'users') {
      const users = DB.getUsers()
      area.innerHTML = `<h2 class="section-title" style="margin-bottom:12px">Users</h2>
      <div style="overflow-x:auto"><table class="admin-table">
        <tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr>
        ${users.map(u => `<tr><td>${u.name}</td><td>${u.email}</td><td><span class="badge ${u.role === 'ADMIN' ? 'badge-a1' : 'badge-a2'}">${u.role}</span></td>
          <td><div class="toggle${u.role === 'ADMIN' ? ' on' : ''}" onclick="V.toggleRole2('${u.id}')"><div class="toggle-knob"></div></div></td></tr>`
        ).join('')}
      </table></div>`
    }
  },

  showLessonForm2(data = null) {
    const d = data || { title: '', description: '', level: 'A1', order: '', content: '' }
    const overlay = document.createElement('div')
    overlay.className = 'modal-overlay'
    overlay.id = 'lesson-modal2'
    overlay.innerHTML = `<div class="modal">
      <div class="modal-title">${data ? 'Edit Lesson' : 'New Lesson'}</div>
      <div class="form-group"><label class="form-label">Title</label><input type="text" id="lf-title2" value="${d.title.replace(/"/g,'&quot;')}"></div>
      <div class="form-group"><label class="form-label">Description</label><input type="text" id="lf-desc2" value="${d.description.replace(/"/g,'&quot;')}"></div>
      <div class="form-group"><label class="form-label">Level</label>
        <select id="lf-level2"><option value="A1" ${d.level==='A1'?'selected':''}>A1</option>
        <option value="A2" ${d.level==='A2'?'selected':''}>A2</option>
        <option value="B1" ${d.level==='B1'?'selected':''}>B1</option></select></div>
      <div class="form-group"><label class="form-label">Order</label><input type="number" id="lf-order2" value="${d.order}"></div>
      <div class="form-group"><label class="form-label">Content (HTML)</label><textarea id="lf-content2" rows="5">${d.content.replace(/"/g,'&quot;')}</textarea></div>
      <div style="display:flex;gap:8px"><button class="btn btn-primary" style="flex:1" onclick="${data ? "V.saveLessonEdit2('" + d.id + "')" : "V.saveLessonNew2()"}">Save</button>
      <button class="btn btn-outline" onclick="document.getElementById('lesson-modal2').remove()">Cancel</button></div>
    </div>`
    document.body.appendChild(overlay)
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove() })
  },

  saveLessonNew2() {
    const title = document.getElementById('lf-title2').value.trim()
    if (!title) return V.toast('Title required', 'error')
    DB.createLesson({ title, description: document.getElementById('lf-desc2').value.trim(), level: document.getElementById('lf-level2').value, order: parseInt(document.getElementById('lf-order2').value) || 99, content: document.getElementById('lf-content2').value, exercises: [] })
    document.getElementById('lesson-modal2').remove()
    V.toast('Lesson created!', 'success')
    V.showAdminTab2('lessons', document.querySelectorAll('.admin-tab')[1])
  },

  editLesson2(id) {
    const l = DB.getLesson(id)
    if (l) V.showLessonForm2(l)
  },

  saveLessonEdit2(id) {
    const title = document.getElementById('lf-title2').value.trim()
    if (!title) return V.toast('Title required', 'error')
    DB.updateLesson(id, { title, description: document.getElementById('lf-desc2').value.trim(), level: document.getElementById('lf-level2').value, order: parseInt(document.getElementById('lf-order2').value) || 99, content: document.getElementById('lf-content2').value })
    document.getElementById('lesson-modal2').remove()
    V.toast('Lesson updated!', 'success')
    V.showAdminTab2('lessons', document.querySelectorAll('.admin-tab')[1])
  },

  deleteLesson2(id) {
    if (!confirm('Delete this lesson?')) return
    DB.deleteLesson(id)
    V.toast('Lesson deleted', 'info')
    V.showAdminTab2('lessons', document.querySelectorAll('.admin-tab')[1])
  },

  showExerciseForm2() {
    const lessons = DB.getLessons()
    const overlay = document.createElement('div')
    overlay.className = 'modal-overlay'
    overlay.id = 'exercise-modal2'
    overlay.innerHTML = `<div class="modal">
      <div class="modal-title">Add Exercise</div>
      <div class="form-group"><label class="form-label">Lesson</label>
        <select id="ef-lesson2">${lessons.map(l => `<option value="${l.id}">${l.title}</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">Type</label>
        <select id="ef-type2"><option value="multiple_choice">Multiple Choice</option><option value="fill_blank">Fill Blank</option></select></div>
      <div class="form-group"><label class="form-label">Question</label><input type="text" id="ef-question2"></div>
      <div class="form-group" id="ef-options-group2"><label class="form-label">Options (comma separated)</label><input type="text" id="ef-options2" placeholder="A, B, C, D"></div>
      <div class="form-group"><label class="form-label">Correct Answer</label><input type="text" id="ef-answer2"></div>
      <div style="display:flex;gap:8px"><button class="btn btn-primary" style="flex:1" onclick="V.saveExercise2()">Save</button>
      <button class="btn btn-outline" onclick="document.getElementById('exercise-modal2').remove()">Cancel</button></div>
    </div>`
    document.body.appendChild(overlay)
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove() })
  },

  saveExercise2() {
    const lessonId = document.getElementById('ef-lesson2').value
    const type = document.getElementById('ef-type2').value
    const question = document.getElementById('ef-question2').value.trim()
    const answer = document.getElementById('ef-answer2').value.trim()
    if (!question || !answer) return V.toast('Question and answer required', 'error')
    const lesson = DB.getLesson(lessonId)
    if (!lesson) return V.toast('Lesson not found', 'error')
    const options = type === 'multiple_choice' ? document.getElementById('ef-options2').value.split(',').map(s => s.trim()).filter(Boolean) : null
    if (type === 'multiple_choice' && (!options || options.length < 2)) return V.toast('At least 2 options required', 'error')
    lesson.exercises.push({ id: 'ex' + Date.now(), type, question, options, correctAnswer: answer })
    DB.updateLesson(lessonId, { exercises: lesson.exercises })
    document.getElementById('exercise-modal2').remove()
    V.toast('Exercise added!', 'success')
    V.showAdminTab2('exercises', document.querySelectorAll('.admin-tab')[2])
  },

  deleteExercise2(lessonId, exId) {
    if (!confirm('Delete this exercise?')) return
    const lesson = DB.getLesson(lessonId)
    if (!lesson) return
    lesson.exercises = lesson.exercises.filter(e => e.id !== exId)
    DB.updateLesson(lessonId, { exercises: lesson.exercises })
    V.toast('Exercise deleted', 'info')
    V.showAdminTab2('exercises', document.querySelectorAll('.admin-tab')[2])
  },

  toggleRole2(userId) {
    const user = DB.getUser(userId)
    if (!user) return
    DB.updateUser(userId, { role: user.role === 'ADMIN' ? 'USER' : 'ADMIN' })
    V.showAdminTab2('users', document.querySelectorAll('.admin-tab')[3])
  },

  saveApiKey() {
    const key = document.getElementById('api-key-input').value.trim()
    if (!key) return V.toast('Enter a valid API key', 'error')
    API.setKey(key)
    V.toast('API key saved!', 'success')
  },

  // ─── ADMIN PANEL ─────────────────────────────────────────

  admin() {
    const user = AUTH.getUser()
    if (!user || user.role !== 'ADMIN') return '<div class="page"><p>Access denied.</p></div>'
    const lessons = DB.getLessons()
    const users = DB.getUsers()
    const progress = DB.get('rym_progress') || []
    return `${V.header()}<div class="page">
      <h1>Admin Panel</h1>
      <div class="admin-tabs">
        <button class="admin-tab active" onclick="V.showAdminTab('overview',this)">Overview</button>
        <button class="admin-tab" onclick="V.showAdminTab('lessons',this)">Lessons</button>
        <button class="admin-tab" onclick="V.showAdminTab('exercises',this)">Exercises</button>
        <button class="admin-tab" onclick="V.showAdminTab('users',this)">Users</button>
      </div>
      <div id="admin-content">
        <div class="stats-grid">
          <div class="stat-card"><div class="stat-number">${lessons.length}</div><div class="stat-label">Lessons</div></div>
          <div class="stat-card"><div class="stat-number">${progress.filter(p=>p.completed).length}</div><div class="stat-label">Completed</div></div>
          <div class="stat-card"><div class="stat-number">${users.length}</div><div class="stat-label">Users</div></div>
        </div>
      </div>
    </div>${V.nav('')}`
  },

  showAdminTab(tab, btn) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'))
    btn.classList.add('active')
    const area = document.getElementById('admin-content')

    if (tab === 'overview') {
      const lessons = DB.getLessons()
      const progress = DB.get('rym_progress') || []
      const users = DB.getUsers()
      const words = DB.get('rym_words') || []
      const completed = progress.filter(p => p.completed)
      const avg = completed.length ? Math.round(completed.reduce((a,p) => a+(p.score||0),0)/completed.length) : 0
      area.innerHTML = `<div class="stats-grid">
        <div class="stat-card"><div class="stat-number">${lessons.length}</div><div class="stat-label">Lessons</div></div>
        <div class="stat-card"><div class="stat-number">${completed.length}</div><div class="stat-label">Completed</div></div>
        <div class="stat-card"><div class="stat-number">${users.length}</div><div class="stat-label">Users</div></div>
        <div class="stat-card"><div class="stat-number" style="color:var(--green)">${words.length}</div><div class="stat-label">Saved Words</div></div>
        <div class="stat-card"><div class="stat-number orange">${avg}%</div><div class="stat-label">Avg Score</div></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">
        <button class="btn btn-outline btn-sm" onclick="V.exportData()">Export Data</button>
        <button class="btn btn-outline btn-sm" style="color:var(--red)" onclick="V.clearAllProgress()">Clear Progress</button>
        <button class="btn btn-outline btn-sm" style="color:var(--red)" onclick="V.resetSeed()">Reset to Seed</button>
      </div>
      <h2 class="section-title" style="margin-bottom:8px">All Users Progress</h2>
      ${users.map(u => {
        const up = progress.filter(p => p.userId === u.id)
        const done = up.filter(p => p.completed)
        const uw = words.filter(w => w.userId === u.id)
        const uavg = done.length ? Math.round(done.reduce((a,p) => a+(p.score||0),0)/done.length) : 0
        return `<div class="card" style="margin-bottom:8px;font-size:14px">
          <div style="display:flex;justify-content:space-between;font-weight:600">${u.name} (${u.email}) <span class="badge ${u.role==='ADMIN'?'badge-a1':'badge-a2'}">${u.role}</span></div>
          <div style="display:flex;gap:16px;margin-top:6px;font-size:13px;color:var(--text2)">
            <span>Lessons: ${done.length}/${up.length}</span>
            <span>Avg: ${uavg}%</span>
            <span>Words: ${uw.length}</span>
          </div>
        </div>`
      }).join('')}`
    } else if (tab === 'lessons') {
      const lessons = DB.getLessons()
      area.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <h2 class="section-title">All Lessons</h2>
        <button class="btn btn-primary btn-sm" onclick="V.showLessonForm()">${V.icon('plus')} Add</button>
      </div>
      <div style="overflow-x:auto"><table class="admin-table">
        <tr><th>Title</th><th>Level</th><th>Order</th><th>Exercises</th><th>Actions</th></tr>
        ${lessons.map(l => `<tr><td>${l.title}</td><td>${l.level}</td><td>${l.order}</td><td>${l.exercises.length}</td>
          <td><button class="btn btn-ghost btn-sm" onclick="V.editLesson('${l.id}')">${V.icon('edit')}</button>
          <button class="btn btn-ghost btn-sm" style="color:var(--red)" onclick="V.deleteLesson('${l.id}')">${V.icon('trash')}</button></td></tr>`
        ).join('')}
      </table></div>`
    } else if (tab === 'exercises') {
      const lessons = DB.getLessons()
      const allExs = lessons.flatMap(l => l.exercises.map(e => ({ ...e, lessonTitle: l.title, lessonId: l.id })))
      area.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <h2 class="section-title">All Exercises</h2>
        <button class="btn btn-primary btn-sm" onclick="V.showExerciseForm()">${V.icon('plus')} Add</button>
      </div>
      <div style="overflow-x:auto"><table class="admin-table">
        <tr><th>Lesson</th><th>Question</th><th>Type</th><th>Answer</th><th>Actions</th></tr>
        ${allExs.map(e => `<tr><td>${e.lessonTitle}</td><td>${e.question.substring(0,35)}${e.question.length>35?'...':''}</td><td>${e.type}</td><td style="color:var(--green);font-size:12px">${e.correctAnswer.substring(0,20)}</td>
          <td><button class="btn btn-ghost btn-sm" style="color:var(--red)" onclick="V.deleteExercise('${e.lessonId}','${e.id}')">${V.icon('trash')}</button></td></tr>`
        ).join('')}
      </table></div>`
    } else if (tab === 'users') {
      const users = DB.getUsers()
      area.innerHTML = `<h2 class="section-title" style="margin-bottom:12px">Users</h2>
      <div style="overflow-x:auto"><table class="admin-table">
        <tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr>
        ${users.map(u => `<tr><td>${u.name}</td><td>${u.email}</td><td><span class="badge ${u.role === 'ADMIN' ? 'badge-a1' : 'badge-a2'}">${u.role}</span></td>
          <td><div class="toggle${u.role === 'ADMIN' ? ' on' : ''}" onclick="V.toggleRole('${u.id}')"><div class="toggle-knob"></div></div></td></tr>`
        ).join('')}
      </table></div>`
    }
  },

  // ─── ADMIN: OVERVIEW TOOLS ─────────────────────────────────

  exportData() {
    const data = {
      exportedAt: new Date().toISOString(),
      users: DB.getUsers(),
      lessons: DB.getLessons(),
      progress: DB.get('rym_progress') || [],
      words: DB.get('rym_words') || [],
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'rymlingo-backup-' + new Date().toISOString().slice(0,10) + '.json'
    a.click()
    V.toast('Data exported!', 'success')
  },

  clearAllProgress() {
    if (!confirm('Clear ALL user progress? This cannot be undone.')) return
    DB.set('rym_progress', [])
    V.toast('All progress cleared', 'info')
    V.showAdminTab('overview', document.querySelector('.admin-tab:first-child'))
  },

  resetSeed() {
    if (!confirm('Reset all data to seed defaults? This will delete all lessons, users, progress, and words! Type "RESET" to confirm.')) return
    const confirm2 = prompt('Type RESET to confirm:')
    if (confirm2 !== 'RESET') return V.toast('Reset cancelled', 'info')
    localStorage.clear()
    DB.init()
    V.toast('Reset to seed data!', 'success')
    V.showAdminTab('overview', document.querySelector('.admin-tab:first-child'))
  },

  // ─── ADMIN: LESSON FORM ────────────────────────────────────

  showLessonForm(data = null) {
    const d = data || { title: '', description: '', level: 'A1', order: '', content: '' }
    const overlay = document.createElement('div')
    overlay.className = 'modal-overlay'
    overlay.id = 'lesson-modal'
    overlay.innerHTML = `<div class="modal">
      <div class="modal-title">${data ? 'Edit Lesson' : 'New Lesson'}</div>
      <div class="form-group"><label class="form-label">Title</label><input type="text" id="lf-title" value="${d.title.replace(/"/g,'&quot;')}"></div>
      <div class="form-group"><label class="form-label">Description</label><input type="text" id="lf-desc" value="${d.description.replace(/"/g,'&quot;')}"></div>
      <div class="form-group"><label class="form-label">Level</label>
        <select id="lf-level"><option value="A1" ${d.level==='A1'?'selected':''}>A1 - Beginner</option>
        <option value="A2" ${d.level==='A2'?'selected':''}>A2 - Elementary</option>
        <option value="B1" ${d.level==='B1'?'selected':''}>B1 - Intermediate</option></select></div>
      <div class="form-group"><label class="form-label">Order</label><input type="number" id="lf-order" value="${d.order}"></div>
      <div class="form-group"><label class="form-label">Content (HTML)</label><textarea id="lf-content" rows="5">${d.content.replace(/"/g,'&quot;')}</textarea></div>
      <div style="display:flex;gap:8px"><button class="btn btn-primary" style="flex:1" onclick="${data ? "V.saveLessonEdit('" + d.id + "')" : "V.saveLessonNew()"}">Save</button>
      <button class="btn btn-outline" onclick="document.getElementById('lesson-modal').remove()">Cancel</button></div>
    </div>`
    document.body.appendChild(overlay)
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove() })
  },

  saveLessonNew() {
    const title = document.getElementById('lf-title').value.trim()
    if (!title) return V.toast('Title required', 'error')
    DB.createLesson({
      title,
      description: document.getElementById('lf-desc').value.trim(),
      level: document.getElementById('lf-level').value,
      order: parseInt(document.getElementById('lf-order').value) || 99,
      content: document.getElementById('lf-content').value,
      exercises: [],
    })
    document.getElementById('lesson-modal').remove()
    V.toast('Lesson created!', 'success')
    V.showAdminTab('lessons', document.querySelector('.admin-tab:nth-child(2)'))
  },

  editLesson(id) {
    const l = DB.getLesson(id)
    if (l) V.showLessonForm(l)
  },

  saveLessonEdit(id) {
    const title = document.getElementById('lf-title').value.trim()
    if (!title) return V.toast('Title required', 'error')
    DB.updateLesson(id, {
      title,
      description: document.getElementById('lf-desc').value.trim(),
      level: document.getElementById('lf-level').value,
      order: parseInt(document.getElementById('lf-order').value) || 99,
      content: document.getElementById('lf-content').value,
    })
    document.getElementById('lesson-modal').remove()
    V.toast('Lesson updated!', 'success')
    V.showAdminTab('lessons', document.querySelector('.admin-tab:nth-child(2)'))
  },

  deleteLesson(id) {
    if (!confirm('Delete this lesson?')) return
    DB.deleteLesson(id)
    V.toast('Lesson deleted', 'info')
    V.showAdminTab('lessons', document.querySelector('.admin-tab:nth-child(2)'))
  },

  // ─── ADMIN: EXERCISE FORM ──────────────────────────────────

  showExerciseForm() {
    const lessons = DB.getLessons()
    const overlay = document.createElement('div')
    overlay.className = 'modal-overlay'
    overlay.id = 'exercise-modal'
    overlay.innerHTML = `<div class="modal">
      <div class="modal-title">Add Exercise</div>
      <div class="form-group"><label class="form-label">Lesson</label>
        <select id="ef-lesson">${lessons.map(l => `<option value="${l.id}">${l.title}</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">Type</label>
        <select id="ef-type"><option value="multiple_choice">Multiple Choice</option><option value="fill_blank">Fill in the Blank</option></select></div>
      <div class="form-group"><label class="form-label">Question</label><input type="text" id="ef-question" placeholder="e.g. What is 'hello' in French?"></div>
      <div class="form-group" id="ef-options-group">
        <label class="form-label">Options (comma separated)</label><input type="text" id="ef-options" placeholder="e.g. Bonjour, Salut, Bonsoir, Au revoir"></div>
      <div class="form-group"><label class="form-label">Correct Answer</label><input type="text" id="ef-answer" placeholder="e.g. Bonjour"></div>
      <div style="display:flex;gap:8px"><button class="btn btn-primary" style="flex:1" onclick="V.saveExercise()">Save</button>
      <button class="btn btn-outline" onclick="document.getElementById('exercise-modal').remove()">Cancel</button></div>
    </div>`
    document.body.appendChild(overlay)
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove() })
    document.getElementById('ef-type').addEventListener('change', function() {
      document.getElementById('ef-options-group').style.display = this.value === 'multiple_choice' ? 'block' : 'none'
    })
  },

  saveExercise() {
    const lessonId = document.getElementById('ef-lesson').value
    const type = document.getElementById('ef-type').value
    const question = document.getElementById('ef-question').value.trim()
    const answer = document.getElementById('ef-answer').value.trim()
    if (!question || !answer) return V.toast('Question and answer required', 'error')

    const lesson = DB.getLesson(lessonId)
    if (!lesson) return V.toast('Lesson not found', 'error')

    const options = type === 'multiple_choice'
      ? document.getElementById('ef-options').value.split(',').map(s => s.trim()).filter(Boolean)
      : null

    if (type === 'multiple_choice' && (!options || options.length < 2)) return V.toast('At least 2 options required', 'error')

    lesson.exercises.push({
      id: 'ex' + Date.now(),
      type,
      question,
      options,
      correctAnswer: answer,
    })
    DB.updateLesson(lessonId, { exercises: lesson.exercises })
    document.getElementById('exercise-modal').remove()
    V.toast('Exercise added!', 'success')
    V.showAdminTab('exercises', document.querySelector('.admin-tab:nth-child(3)'))
  },

  deleteExercise(lessonId, exId) {
    if (!confirm('Delete this exercise?')) return
    const lesson = DB.getLesson(lessonId)
    if (!lesson) return
    lesson.exercises = lesson.exercises.filter(e => e.id !== exId)
    DB.updateLesson(lessonId, { exercises: lesson.exercises })
    V.toast('Exercise deleted', 'info')
    V.showAdminTab('exercises', document.querySelector('.admin-tab:nth-child(3)'))
  },

  toggleRole(userId) {
    const user = DB.getUser(userId)
    if (!user) return
    DB.updateUser(userId, { role: user.role === 'ADMIN' ? 'USER' : 'ADMIN' })
    V.showAdminTab('users', document.querySelector('.admin-tab:nth-child(4)'))
  },
}
