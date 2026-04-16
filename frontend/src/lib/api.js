const API_BASE = import.meta.env.VITE_API_URL ?? ''

export async function fetchPortfolio() {
  return request('/api/portfolio')
}

export async function verifyAdminSecret(secret) {
  return request('/api/admin/login', {
    method: 'POST',
    body: { secret },
  })
}

export async function savePortfolio(secret, portfolio) {
  return request('/api/admin/portfolio', {
    method: 'PUT',
    headers: {
      'x-admin-secret': secret,
    },
    body: { portfolio },
  })
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    method: options.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  const payload = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(payload.error ?? 'Request failed.')
  }

  return payload
}
