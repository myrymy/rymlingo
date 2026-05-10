const ROUTER = {
  _routes: {},
  _current: null,

  route(name, fn) { ROUTER._routes[name] = fn },

  navigate(hash) {
    hash = hash.replace(/^#\//, '').replace(/^#/, '') || 'dashboard'
    const [name, ...rest] = hash.split('?')
    const params = Object.fromEntries(new URLSearchParams(rest.join('?')))
    const fn = ROUTER._routes[name]
    if (fn) {
      ROUTER._current = name
      ROUTER._render(fn, params)
    } else {
      ROUTER._render(ROUTER._routes.dashboard, {})
    }
    ROUTER._updateNav(name)
  },

  _render(fn, params) {
    const app = document.getElementById('app')
    app.innerHTML = fn(params)
    window.scrollTo(0, 0)
    AUTH._currentView = params
  },

  _updateNav(name) {
    document.querySelectorAll('.nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.route === name)
    })
  },

  init() {
    window.addEventListener('hashchange', () => ROUTER.navigate(window.location.hash))
    if (!window.location.hash) window.location.hash = '#/dashboard'
    ROUTER.navigate(window.location.hash)
  },

  go(path) { window.location.hash = '#/' + path },
}
