const AUTH = {
  _listeners: [],

  init() {
    const saved = localStorage.getItem('rym_session')
    if (saved) {
      try { AUTH._user = JSON.parse(saved) } catch { localStorage.removeItem('rym_session') }
    }
  },

  getUser() { return AUTH._user || null },

  login(email, password) {
    const user = DB.getUserByEmail(email)
    if (!user) return { error: 'No account found with this email' }
    if (user.password !== password) return { error: 'Incorrect password' }
    AUTH._user = user
    localStorage.setItem('rym_session', JSON.stringify(user))
    AUTH._notify()
    return { success: true }
  },

  register(name, email, password) {
    if (DB.getUserByEmail(email)) return { error: 'Email already registered' }
    const user = DB.createUser({ name, email, password })
    AUTH._user = user
    localStorage.setItem('rym_session', JSON.stringify(user))
    AUTH._notify()
    return { success: true }
  },

  logout() {
    AUTH._user = null
    localStorage.removeItem('rym_session')
    AUTH._notify()
  },

  onChange(fn) { AUTH._listeners.push(fn) },
  _notify() { AUTH._listeners.forEach(fn => fn(AUTH._user)) },
}

AUTH.init()
