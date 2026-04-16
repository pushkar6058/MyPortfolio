import { useEffect, useState } from 'react'

import { clonePortfolio, createPortfolioTemplate } from '@shared/portfolio'

import AdminPanel from './components/AdminPanel.jsx'
import PortfolioView from './components/PortfolioView.jsx'
import { fetchPortfolio, savePortfolio, verifyAdminSecret } from './lib/api.js'

export default function App() {
  const [portfolio, setPortfolio] = useState(() => createPortfolioTemplate())
  const [draft, setDraft] = useState(() => createPortfolioTemplate())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatedAt, setUpdatedAt] = useState('')
  const [isAdminOpen, setIsAdminOpen] = useState(false)
  const [adminSecret, setAdminSecret] = useState('')
  const [isAdminVerified, setIsAdminVerified] = useState(false)
  const [authMessage, setAuthMessage] = useState('Enter your admin secret to edit and save.')
  const [saveMessage, setSaveMessage] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    loadPortfolio()
  }, [])

  async function loadPortfolio() {
    try {
      setLoading(true)
      setError('')

      const response = await fetchPortfolio()
      const nextPortfolio = clonePortfolio(response.portfolio)

      setPortfolio(nextPortfolio)
      setDraft(nextPortfolio)
      setUpdatedAt(response.updatedAt ?? '')
    } catch (fetchError) {
      setError(fetchError.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleVerifyAdmin() {
    try {
      await verifyAdminSecret(adminSecret)
      setIsAdminVerified(true)
      setAuthMessage('Admin access verified.')
    } catch (authError) {
      setIsAdminVerified(false)
      setAuthMessage(authError.message)
    }
  }

  async function handleSave() {
    if (!adminSecret) {
      setIsAdminVerified(false)
      setAuthMessage('Admin secret is required before saving.')
      return
    }

    try {
      setIsSaving(true)
      setSaveMessage('Saving changes...')

      const response = await savePortfolio(adminSecret, draft)
      const nextPortfolio = clonePortfolio(response.portfolio)

      setPortfolio(nextPortfolio)
      setDraft(nextPortfolio)
      setUpdatedAt(response.updatedAt ?? '')
      setIsAdminVerified(true)
      setAuthMessage('Admin access verified.')
      setSaveMessage('Saved to MongoDB.')
    } catch (saveError) {
      setSaveMessage(saveError.message)

      if (saveError.message.toLowerCase().includes('unauthorized')) {
        setIsAdminVerified(false)
      }
    } finally {
      setIsSaving(false)
    }
  }

  function handleResetDraft() {
    setDraft(clonePortfolio(portfolio))
    setSaveMessage('Draft reset to the last saved version.')
  }

  return (
    <div className="min-h-screen bg-[#05070a] text-zinc-100">
      <PortfolioView
        error={error}
        loading={loading}
        onOpenAdmin={() => setIsAdminOpen(true)}
        portfolio={portfolio}
        updatedAt={updatedAt}
      />

      <AdminPanel
        adminSecret={adminSecret}
        authMessage={authMessage}
        draft={draft}
        isAdminOpen={isAdminOpen}
        isAdminVerified={isAdminVerified}
        isSaving={isSaving}
        onClose={() => setIsAdminOpen(false)}
        onReset={handleResetDraft}
        onSave={handleSave}
        onVerify={handleVerifyAdmin}
        saveMessage={saveMessage}
        setAdminSecret={setAdminSecret}
        setDraft={setDraft}
        updatedAt={updatedAt}
      />
    </div>
  )
}
