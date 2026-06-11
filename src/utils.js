export function generateCode(length = 6) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)]
  }
  return result
}

export function loadLinks() {
  try {
    const raw = localStorage.getItem('linksnip_links')
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveLinks(links) {
  localStorage.setItem('linksnip_links', JSON.stringify(links))
}
