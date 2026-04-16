const basePortfolio = {
  profile: {
    name: '',
    role: '',
    location: '',
    availability: '',
    summary: '',
    links: [],
    quickFacts: [],
  },
  sections: [
    {
      id: 'experience',
      label: 'Experience',
      intro: '',
      items: [],
    },
    {
      id: 'projects',
      label: 'Projects',
      intro: '',
      items: [],
    },
    {
      id: 'education',
      label: 'Education',
      intro: '',
      items: [],
    },
    {
      id: 'certifications',
      label: 'Certifications',
      intro: '',
      items: [],
    },
  ],
  footer: {
    title: '',
    text: '',
  },
}

export function createPortfolioTemplate() {
  return normalizePortfolio(basePortfolio)
}

export function clonePortfolio(portfolio) {
  return normalizePortfolio(structuredClone(portfolio ?? basePortfolio))
}

export function createSection(overrides = {}) {
  return normalizeSection({
    id: generateId('section'),
    label: '',
    intro: '',
    items: [],
    ...overrides,
  })
}

export function createItem(overrides = {}) {
  return normalizeItem({
    id: generateId('item'),
    title: '',
    subtitle: '',
    meta: '',
    description: '',
    bullets: [],
    tags: [],
    links: [],
    ...overrides,
  })
}

export function createLink(overrides = {}) {
  return normalizeLink({
    id: generateId('link'),
    label: '',
    url: '',
    ...overrides,
  })
}

export function createQuickFact(overrides = {}) {
  return normalizeQuickFact({
    id: generateId('fact'),
    label: '',
    value: '',
    ...overrides,
  })
}

export function normalizePortfolio(portfolio) {
  const source = isPlainObject(portfolio) ? portfolio : {}

  return {
    profile: normalizeProfile(source.profile),
    sections: toArray(source.sections).map(normalizeSection),
    footer: normalizeFooter(source.footer),
  }
}

function normalizeProfile(profile) {
  const source = isPlainObject(profile) ? profile : {}

  return {
    name: toText(source.name, ''),
    role: toText(source.role, ''),
    location: toText(source.location, ''),
    availability: toText(source.availability, ''),
    summary: toText(source.summary, ''),
    links: toArray(source.links)
      .map(normalizeLink)
      .filter((link) => link.label || link.url),
    quickFacts: toArray(source.quickFacts)
      .map(normalizeQuickFact)
      .filter((fact) => fact.label || fact.value),
  }
}

function normalizeFooter(footer) {
  const source = isPlainObject(footer) ? footer : {}

  return {
    title: toText(source.title, ''),
    text: toText(source.text, ''),
  }
}

function normalizeSection(section) {
  const source = isPlainObject(section) ? section : {}

  return {
    id: toText(source.id, generateId('section')),
    label: toText(source.label, ''),
    intro: toText(source.intro, ''),
    items: toArray(source.items).map(normalizeItem),
  }
}

function normalizeItem(item) {
  const source = isPlainObject(item) ? item : {}

  return {
    id: toText(source.id, generateId('item')),
    title: toText(source.title, ''),
    subtitle: toText(source.subtitle, ''),
    meta: toText(source.meta, ''),
    description: toText(source.description, ''),
    bullets: toArray(source.bullets)
      .map((value) => toText(value))
      .filter(Boolean),
    tags: toArray(source.tags)
      .map((value) => toText(value))
      .filter(Boolean),
    links: toArray(source.links)
      .map(normalizeLink)
      .filter((link) => link.label || link.url),
  }
}

function normalizeLink(link) {
  const source = isPlainObject(link) ? link : {}

  return {
    id: toText(source.id, generateId('link')),
    label: toText(source.label, ''),
    url: toText(source.url, ''),
  }
}

function normalizeQuickFact(fact) {
  const source = isPlainObject(fact) ? fact : {}

  return {
    id: toText(source.id, generateId('fact')),
    label: toText(source.label, ''),
    value: toText(source.value, ''),
  }
}

function toText(value, fallback = '') {
  return typeof value === 'string' ? value.trim() : fallback
}

function toArray(value) {
  return Array.isArray(value) ? value : []
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function generateId(prefix) {
  if (globalThis.crypto?.randomUUID) {
    return `${prefix}-${globalThis.crypto.randomUUID().slice(0, 8)}`
  }

  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`
}
