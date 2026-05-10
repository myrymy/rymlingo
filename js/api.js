const API = {
  _key: null,

  getKey() {
    if (API._key) return API._key
    const saved = localStorage.getItem('rym_api_key')
    if (saved) { API._key = saved; return saved }
    return null
  },

  setKey(key) {
    API._key = key
    localStorage.setItem('rym_api_key', key)
  },

  async call(systemPrompt, userMsg) {
    const key = API.getKey()
    if (!key) throw new Error('API key not set. Add your OpenRouter key in Settings.')

    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + key,
        'HTTP-Referer': window.location.origin,
        'X-Title': 'RymLingo',
      },
      body: JSON.stringify({
        model: 'openrouter/auto',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMsg },
        ],
        max_tokens: 1000,
      }),
    })

    if (!res.ok) {
      const err = await res.text()
      throw new Error('API error: ' + (err || res.statusText))
    }

    const data = await res.json()
    return data.choices?.[0]?.message?.content || ''
  },
}
