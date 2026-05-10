(function() {
  DB.init()

  const publicRoutes = ['login', 'register']

  function checkAuth() {
    const hash = window.location.hash.replace(/^#\//, '').replace(/^#/, '') || 'dashboard'
    const route = hash.split('?')[0]
    if (!AUTH.getUser() && !publicRoutes.includes(route)) {
      window.location.hash = '#/login'
      return false
    }
    if (AUTH.getUser() && publicRoutes.includes(route)) {
      window.location.hash = '#/dashboard'
      return false
    }
    return true
  }

  ROUTER.route('login', () => V.login())
  ROUTER.route('register', () => V.register())
  ROUTER.route('dashboard', () => checkAuth() ? V.dashboard() : '')
  ROUTER.route('lessons', () => checkAuth() ? V.lessons() : '')
  ROUTER.route('lesson', (p) => checkAuth() ? V.lesson(p) : '')
  ROUTER.route('progress', () => checkAuth() ? V.progress() : '')
  ROUTER.route('vocabulary', () => checkAuth() ? V.vocabulary() : '')
  ROUTER.route('practice', () => checkAuth() ? V.practice() : '')
  ROUTER.route('translate', () => checkAuth() ? V.translate() : '')
  ROUTER.route('grammar', () => checkAuth() ? V.grammar() : '')
  ROUTER.route('settings', () => checkAuth() ? V.settings() : '')
  ROUTER.route('admin', () => checkAuth() ? V.admin() : '')

  AUTH.onChange(() => checkAuth())

  const hash = window.location.hash
  if (!hash || hash === '#/') {
    window.location.hash = AUTH.getUser() ? '#/dashboard' : '#/login'
  }

  ROUTER.init()
})()
