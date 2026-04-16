import { createItem, createLink, createQuickFact, createSection } from '@shared/portfolio'

const panelClass = 'border border-white/10 bg-white/[0.04] shadow-[0_24px_80px_rgba(0,0,0,0.4)]'

export default function AdminPanel({
  adminSecret,
  authMessage,
  draft,
  isAdminOpen,
  isAdminVerified,
  isSaving,
  onClose,
  onReset,
  onSave,
  onVerify,
  saveMessage,
  setAdminSecret,
  setDraft,
  updatedAt,
}) {
  function updateProfile(field, value) {
    setDraft((current) => ({
      ...current,
      profile: {
        ...current.profile,
        [field]: value,
      },
    }))
  }

  function updateFooter(field, value) {
    setDraft((current) => ({
      ...current,
      footer: {
        ...current.footer,
        [field]: value,
      },
    }))
  }

  function addQuickFact() {
    setDraft((current) => ({
      ...current,
      profile: {
        ...current.profile,
        quickFacts: [...current.profile.quickFacts, createQuickFact()],
      },
    }))
  }

  function updateQuickFact(factId, field, value) {
    setDraft((current) => ({
      ...current,
      profile: {
        ...current.profile,
        quickFacts: current.profile.quickFacts.map((fact) =>
          fact.id === factId ? { ...fact, [field]: value } : fact,
        ),
      },
    }))
  }

  function removeQuickFact(factId) {
    setDraft((current) => ({
      ...current,
      profile: {
        ...current.profile,
        quickFacts: current.profile.quickFacts.filter((fact) => fact.id !== factId),
      },
    }))
  }

  function addProfileLink() {
    setDraft((current) => ({
      ...current,
      profile: {
        ...current.profile,
        links: [...current.profile.links, createLink()],
      },
    }))
  }

  function updateProfileLink(linkId, field, value) {
    setDraft((current) => ({
      ...current,
      profile: {
        ...current.profile,
        links: current.profile.links.map((link) =>
          link.id === linkId ? { ...link, [field]: value } : link,
        ),
      },
    }))
  }

  function removeProfileLink(linkId) {
    setDraft((current) => ({
      ...current,
      profile: {
        ...current.profile,
        links: current.profile.links.filter((link) => link.id !== linkId),
      },
    }))
  }

  function addSectionCard() {
    setDraft((current) => ({
      ...current,
      sections: [...current.sections, createSection()],
    }))
  }

  function updateSection(sectionId, field, value) {
    setDraft((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === sectionId ? { ...section, [field]: value } : section,
      ),
    }))
  }

  function removeSection(sectionId) {
    setDraft((current) => ({
      ...current,
      sections: current.sections.filter((section) => section.id !== sectionId),
    }))
  }

  function addItemCard(sectionId) {
    setDraft((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: [...section.items, createItem()],
            }
          : section,
      ),
    }))
  }

  function updateItem(sectionId, itemId, field, value) {
    setDraft((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.map((item) =>
                item.id === itemId ? { ...item, [field]: value } : item,
              ),
            }
          : section,
      ),
    }))
  }

  function removeItem(sectionId, itemId) {
    setDraft((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.filter((item) => item.id !== itemId),
            }
          : section,
      ),
    }))
  }

  function addItemLink(sectionId, itemId) {
    setDraft((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.map((item) =>
                item.id === itemId
                  ? {
                      ...item,
                      links: [...item.links, createLink()],
                    }
                  : item,
              ),
            }
          : section,
      ),
    }))
  }

  function updateItemLink(sectionId, itemId, linkId, field, value) {
    setDraft((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.map((item) =>
                item.id === itemId
                  ? {
                      ...item,
                      links: item.links.map((link) =>
                        link.id === linkId ? { ...link, [field]: value } : link,
                      ),
                    }
                  : item,
              ),
            }
          : section,
      ),
    }))
  }

  function removeItemLink(sectionId, itemId, linkId) {
    setDraft((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.map((item) =>
                item.id === itemId
                  ? {
                      ...item,
                      links: item.links.filter((link) => link.id !== linkId),
                    }
                  : item,
              ),
            }
          : section,
      ),
    }))
  }

  return (
    <div
      className={[
        'fixed inset-0 z-30 transition duration-300',
        isAdminOpen ? 'pointer-events-auto' : 'pointer-events-none',
      ].join(' ')}
    >
      <div
        className={[
          'absolute inset-0 bg-black/70 transition duration-300',
          isAdminOpen ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
        onClick={onClose}
      />

      <aside
        className={[
          'absolute right-0 top-0 h-full w-full max-w-2xl overflow-y-auto border-l border-white/10 bg-[#06090d]/95 p-4 shadow-[0_0_120px_rgba(0,0,0,0.55)] backdrop-blur-2xl transition duration-300 sm:p-5',
          isAdminOpen ? 'translate-x-0' : 'translate-x-full',
        ].join(' ')}
      >
        <div className={`${panelClass} rounded-[28px] p-5`}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Admin editor</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white">
                Manage portfolio content
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                Update profile details, add sections, create cards, and save everything to MongoDB Atlas.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/10 px-3 py-2 text-sm text-zinc-300 transition hover:border-white/20 hover:text-white"
            >
              Close
            </button>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onSave}
              disabled={isSaving}
              className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm text-white transition hover:-translate-y-0.5 hover:border-cyan-300/40 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? 'Saving...' : 'Save changes'}
            </button>
            <button
              type="button"
              onClick={onReset}
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:-translate-y-0.5 hover:border-white/20 hover:text-white"
            >
              Reset draft
            </button>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <Field
              label="Admin secret"
              placeholder="Enter the ADMIN_SECRET from backend/.env"
              value={adminSecret}
              onChange={(value) => setAdminSecret(value)}
              type="password"
            />
            <button
              type="button"
              onClick={onVerify}
              className="mt-6 rounded-2xl border border-white/10 px-4 py-3 text-sm text-zinc-200 transition hover:border-white/20 hover:text-white"
            >
              Verify
            </button>
          </div>

          <p className="mt-3 text-sm text-zinc-400">{authMessage}</p>
          {saveMessage ? <p className="mt-2 text-sm text-cyan-200">{saveMessage}</p> : null}
          {updatedAt ? (
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-zinc-500">
              Last saved {formatDate(updatedAt)}
            </p>
          ) : null}
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-zinc-500">
            Status: {isAdminVerified ? 'verified' : 'not verified'}
          </p>
        </div>

        <div className="mt-4 space-y-4">
          <EditorCard title="Profile">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Name"
                value={draft.profile.name}
                onChange={(value) => updateProfile('name', value)}
              />
              <Field
                label="Role"
                value={draft.profile.role}
                onChange={(value) => updateProfile('role', value)}
              />
              <Field
                label="Location"
                value={draft.profile.location}
                onChange={(value) => updateProfile('location', value)}
              />
              <Field
                label="Availability"
                value={draft.profile.availability}
                onChange={(value) => updateProfile('availability', value)}
              />
            </div>

            <TextAreaField
              label="Summary"
              rows={5}
              value={draft.profile.summary}
              onChange={(value) => updateProfile('summary', value)}
            />

            <TwoFieldListEditor
              addLabel="Add quick fact"
              firstLabel="Label"
              items={draft.profile.quickFacts}
              onAdd={addQuickFact}
              onRemove={removeQuickFact}
              onUpdate={updateQuickFact}
              secondLabel="Value"
              title="Quick facts"
            />

            <TwoFieldListEditor
              addLabel="Add profile link"
              firstLabel="Label"
              items={draft.profile.links}
              onAdd={addProfileLink}
              onRemove={removeProfileLink}
              onUpdate={updateProfileLink}
              secondLabel="URL"
              title="Profile links"
            />
          </EditorCard>

          <EditorCard title="Sections">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={addSectionCard}
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-200 transition hover:-translate-y-0.5 hover:border-white/20 hover:text-white"
              >
                Add section
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {draft.sections.map((section) => (
                <div key={section.id} className="rounded-[24px] border border-white/10 bg-black/25 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Section</p>
                    <button
                      type="button"
                      onClick={() => removeSection(section.id)}
                      className="rounded-full border border-rose-400/20 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-rose-200 transition hover:border-rose-400/35"
                    >
                      Delete section
                    </button>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Section label"
                      value={section.label}
                      onChange={(value) => updateSection(section.id, 'label', value)}
                    />
                    <Field
                      label="Section id"
                      value={section.id}
                      onChange={(value) => updateSection(section.id, 'id', slugify(value))}
                    />
                  </div>

                  <TextAreaField
                    label="Section intro"
                    rows={3}
                    value={section.intro}
                    onChange={(value) => updateSection(section.id, 'intro', value)}
                  />

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => addItemCard(section.id)}
                      className="rounded-full border border-cyan-300/25 px-4 py-2 text-sm text-cyan-100 transition hover:-translate-y-0.5 hover:border-cyan-300/40"
                    >
                      Add entry
                    </button>
                  </div>

                  <div className="mt-4 space-y-4">
                    {section.items.map((item) => (
                      <div key={item.id} className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Entry</p>
                          <button
                            type="button"
                            onClick={() => removeItem(section.id, item.id)}
                            className="rounded-full border border-rose-400/20 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-rose-200 transition hover:border-rose-400/35"
                          >
                            Delete entry
                          </button>
                        </div>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                          <Field
                            label="Title"
                            value={item.title}
                            onChange={(value) => updateItem(section.id, item.id, 'title', value)}
                          />
                          <Field
                            label="Subtitle"
                            value={item.subtitle}
                            onChange={(value) => updateItem(section.id, item.id, 'subtitle', value)}
                          />
                          <Field
                            label="Meta"
                            value={item.meta}
                            onChange={(value) => updateItem(section.id, item.id, 'meta', value)}
                          />
                          <Field
                            label="Entry id"
                            value={item.id}
                            onChange={(value) => updateItem(section.id, item.id, 'id', slugify(value))}
                          />
                        </div>

                        <TextAreaField
                          label="Description"
                          rows={4}
                          value={item.description}
                          onChange={(value) => updateItem(section.id, item.id, 'description', value)}
                        />

                        <TextAreaField
                          label="Bullets (one per line)"
                          rows={4}
                          value={item.bullets.join('\n')}
                          onChange={(value) =>
                            updateItem(section.id, item.id, 'bullets', splitByLine(value))
                          }
                        />

                        <Field
                          label="Tags (comma separated)"
                          value={item.tags.join(', ')}
                          onChange={(value) => updateItem(section.id, item.id, 'tags', splitByComma(value))}
                        />

                        <TwoFieldListEditor
                          addLabel="Add link"
                          firstLabel="Label"
                          items={item.links}
                          onAdd={() => addItemLink(section.id, item.id)}
                          onRemove={(linkId) => removeItemLink(section.id, item.id, linkId)}
                          onUpdate={(linkId, field, value) =>
                            updateItemLink(section.id, item.id, linkId, field, value)
                          }
                          secondLabel="URL"
                          title="Entry links"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </EditorCard>

          <EditorCard title="Footer">
            <Field
              label="Footer title"
              value={draft.footer.title}
              onChange={(value) => updateFooter('title', value)}
            />
            <TextAreaField
              label="Footer text"
              rows={4}
              value={draft.footer.text}
              onChange={(value) => updateFooter('text', value)}
            />
          </EditorCard>
        </div>
      </aside>
    </div>
  )
}

function EditorCard({ children, title }) {
  return (
    <section className={`${panelClass} rounded-[28px] p-5`}>
      <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">{title}</p>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  )
}

function Field({ label, onChange, placeholder, type = 'text', value }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-zinc-500">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-100 outline-none transition focus:border-cyan-300/35"
      />
    </label>
  )
}

function TextAreaField({ label, onChange, rows = 4, value }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-zinc-500">{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-100 outline-none transition focus:border-cyan-300/35"
      />
    </label>
  )
}

function TwoFieldListEditor({
  addLabel,
  firstLabel,
  items,
  onAdd,
  onRemove,
  onUpdate,
  secondLabel,
  title,
}) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-black/25 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{title}</p>
        <button
          type="button"
          onClick={onAdd}
          className="rounded-full border border-white/10 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-zinc-200 transition hover:border-white/20 hover:text-white"
        >
          {addLabel}
        </button>
      </div>

      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div key={item.id} className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
            <Field
              label={firstLabel}
              value={item.label}
              onChange={(value) => onUpdate(item.id, 'label', value)}
            />
            <Field
              label={secondLabel}
              value={item.value ?? item.url ?? ''}
              onChange={(value) =>
                onUpdate(item.id, item.value !== undefined ? 'value' : 'url', value)
              }
            />
            <button
              type="button"
              onClick={() => onRemove(item.id)}
              className="mt-6 rounded-2xl border border-rose-400/20 px-3 py-3 text-xs uppercase tracking-[0.2em] text-rose-200 transition hover:border-rose-400/35"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function splitByLine(value) {
  return value
    .split('\n')
    .map((entry) => entry.trim())
    .filter(Boolean)
}

function splitByComma(value) {
  return value
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
}

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function formatDate(value) {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}
