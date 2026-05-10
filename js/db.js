const DB = {
  get(key) { try { return JSON.parse(localStorage.getItem(key)) } catch { return null } },
  set(key, val) { localStorage.setItem(key, JSON.stringify(val)) },

  init() {
    if (!DB.get('rym_users')) {
      DB.set('rym_users', [
        { id: 'u1', name: 'Admin', email: 'admin@rymlingo.com', password: 'admin123', role: 'ADMIN' },
        { id: 'u2', name: 'Rym', email: 'rym@rymlingo.com', password: 'user123', role: 'USER' },
      ])
    }
    if (!DB.get('rym_lessons')) {
      fetch('/data/lessons.json').then(r => r.json()).then(d => DB.set('rym_lessons', d))
    }
    if (!DB.get('rym_progress')) DB.set('rym_progress', [])
    if (!DB.get('rym_words')) DB.set('rym_words', [])
    if (!DB.get('rym_chats')) DB.set('rym_chats', [])
  },

  // Users
  getUsers() { return DB.get('rym_users') || [] },
  getUser(id) { return DB.getUsers().find(u => u.id === id) },
  getUserByEmail(email) { return DB.getUsers().find(u => u.email === email) },
  createUser({ name, email, password }) {
    const users = DB.getUsers()
    const user = { id: 'u' + Date.now(), name, email, password, role: 'USER' }
    users.push(user)
    DB.set('rym_users', users)
    return user
  },
  updateUser(id, data) {
    const users = DB.getUsers()
    const idx = users.findIndex(u => u.id === id)
    if (idx < 0) return null
    users[idx] = { ...users[idx], ...data }
    DB.set('rym_users', users)
    return users[idx]
  },

  // Lessons
  getLessons() { return DB.get('rym_lessons') || [] },
  getLesson(id) { return DB.getLessons().find(l => l.id === id) },
  createLesson(data) {
    const lessons = DB.getLessons()
    const lesson = { id: 'l' + Date.now(), ...data }
    lessons.push(lesson)
    DB.set('rym_lessons', lessons)
    return lesson
  },
  updateLesson(id, data) {
    const lessons = DB.getLessons()
    const idx = lessons.findIndex(l => l.id === id)
    if (idx < 0) return null
    lessons[idx] = { ...lessons[idx], ...data }
    DB.set('rym_lessons', lessons)
    return lessons[idx]
  },
  deleteLesson(id) {
    const lessons = DB.getLessons().filter(l => l.id !== id)
    DB.set('rym_lessons', lessons)
  },

  // Progress
  getProgress(userId) { return (DB.get('rym_progress') || []).filter(p => p.userId === userId) },
  upsertProgress(userId, lessonId, { completed, score }) {
    const all = DB.get('rym_progress') || []
    const idx = all.findIndex(p => p.userId === userId && p.lessonId === lessonId)
    if (idx >= 0) {
      all[idx] = { ...all[idx], completed, score, completedAt: completed ? new Date().toISOString() : all[idx].completedAt }
    } else {
      all.push({ id: 'p' + Date.now(), userId, lessonId, completed, score, completedAt: completed ? new Date().toISOString() : null })
    }
    DB.set('rym_progress', all)
  },

  // Saved Words
  getWords(userId) { return (DB.get('rym_words') || []).filter(w => w.userId === userId) },
  addWord({ userId, word, translation, context }) {
    const all = DB.get('rym_words') || []
    all.push({ id: 'w' + Date.now(), userId, word, translation, context: context || null, createdAt: new Date().toISOString() })
    DB.set('rym_words', all)
  },
  deleteWord(id, userId) {
    const all = (DB.get('rym_words') || []).filter(w => !(w.id === id && w.userId === userId))
    DB.set('rym_words', all)
  },

  // Chats
  getChats(userId) { return (DB.get('rym_chats') || []).filter(c => c.userId === userId) },
  addChat(userId, msg) {
    const all = DB.get('rym_chats') || []
    all.push({ ...msg, userId, id: 'c' + Date.now(), createdAt: new Date().toISOString() })
    DB.set('rym_chats', all)
  },
  clearChats(userId) {
    const all = (DB.get('rym_chats') || []).filter(c => c.userId !== userId)
    DB.set('rym_chats', all)
  },
}
