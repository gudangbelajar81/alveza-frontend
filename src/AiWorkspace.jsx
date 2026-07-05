import { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import './AiWorkspace.css'

export default function AiWorkspace() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Halo, saya Alveza AI. Asisten cerdas untuk membantu pekerjaan Anda. Apa yang bisa saya bantu hari ini?' }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [model, setModel] = useState('kimi-k2.5')
  const [persona, setPersona] = useState('umum')
  const navigate = useNavigate()
  
  // Lead Magnet States
  const [showLeadModal, setShowLeadModal] = useState(false)
  const [leadPhone, setLeadPhone] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [isSubmittingLead, setIsSubmittingLead] = useState(false)

  const messagesEndRef = useRef(null)

  // Check Unlock Status
  useEffect(() => {
    if (localStorage.getItem('aiUnlocked') === 'true') {
      setIsUnlocked(true)
    }
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    // 🔴 LEAD MAGNET CHECK (Batas 5 kali chat gratis)
    const currentCount = parseInt(localStorage.getItem('aiMessageCount') || '0')
    if (!isUnlocked && currentCount >= 5) {
      setShowLeadModal(true)
      return
    }

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Add empty assistant message that will be populated via stream
    setMessages(prev => [...prev, { role: 'assistant', content: '' }])

    try {
      const payload = {
        provider: 'Akvira',
        model: model,
        persona: persona,
        knowledgeContext: ragContent, // Inject RAG context!
        messages: [...messages, userMessage].map(m => ({ role: m.role, content: m.content }))
      }

      const response = await fetch('http://localhost:3000/api/gateway/completion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder('utf-8')
      let done = false
      
      while (!done) {
        const { value, done: readerDone } = await reader.read()
        done = readerDone
        if (value) {
          const chunk = decoder.decode(value, { stream: true })
          const lines = chunk.split('\n')
          
          for (const line of lines) {
            if (line.startsWith('data: ') && line !== 'data: [DONE]') {
              try {
                const data = JSON.parse(line.substring(6))
                if (data.choices && data.choices[0].delta && data.choices[0].delta.content) {
                  const text = data.choices[0].delta.content
                  // Append text to the last assistant message
                  setMessages(prev => {
                    const newMsgs = [...prev]
                    const lastIdx = newMsgs.length - 1
                    newMsgs[lastIdx] = {
                      ...newMsgs[lastIdx],
                      content: newMsgs[lastIdx].content + text
                    }
                    return newMsgs
                  })
                }
              } catch (e) {
                // Ignore parse errors on partial chunks
              }
            }
          }
        }
      }

      // Increment hitungan setelah berhasil
      if (!isUnlocked) {
        localStorage.setItem('aiMessageCount', (currentCount + 1).toString())
      }

    } catch (error) {
      console.error(error)
      setMessages(prev => [...prev, { role: 'assistant', content: '⚠️ Maaf, terjadi kesalahan saat menyambung ke server Alveza Gateway. Coba cek API Key di Dashboard.' }])
    } finally {
      setIsLoading(false)
    }
  }

  const handleLeadSubmit = async (e) => {
    e.preventDefault()
    if (!leadPhone) return
    setIsSubmittingLead(true)
    try {
      await axios.post('http://localhost:3000/api/leads', { phone: leadPhone })
      localStorage.setItem('aiUnlocked', 'true')
      setIsUnlocked(true)
      setShowLeadModal(false)
      alert('Akses Premium Terbuka! Silakan lanjutkan chat.')
    } catch (error) {
      alert('Gagal membuka akses, coba lagi.')
    } finally {
      setIsSubmittingLead(false)
    }
  }

  return (
    <div className="ai-layout">
      {/* Sidebar */}
      <aside className="ai-sidebar">
        <div className="ai-sidebar-header">
          <Link to="/" className="back-link">← Kembali ke Web</Link>
          <div className="ai-brand">
            <span className="logo-icon-small">AZ</span>
            <span className="brand-text">Alveza AI</span>
          </div>
        </div>
        
        <div className="ai-sidebar-content">
          <div className="sidebar-label">Model Engine</div>
          <select 
            value={model} 
            onChange={(e) => setModel(e.target.value)}
            className="model-select"
          >
            <option value="kimi-k2.5">Kimi K2.5 (Fast)</option>
            <option value="claude-haiku-4-5">Claude Haiku</option>
            <option value="glm-4.7">GLM 4.7</option>
          </select>

          <div className="sidebar-label" style={{ marginTop: '24px' }}>Kepribadian (Persona)</div>
          <select 
            value={persona} 
            onChange={(e) => setPersona(e.target.value)}
            className="model-select"
          >
            <option value="umum">🧠 Asisten Umum</option>
            <option value="copywriter">✍️ Copywriter & Iklan</option>
            <option value="sales">💼 Sales & Negosiator</option>
            <option value="cs">🎧 Customer Service</option>
            <option value="seo">🔍 Pakar SEO Web</option>
            <option value="programmer">💻 Programmer Pro</option>
            <option value="kasir">🛒 Admin Kasir</option>
            <option value="coach">🔥 Motivator Bisnis</option>
            <option value="santai">🤣 Teman Tongkrongan</option>
          </select>

          <div className="sidebar-label" style={{ marginTop: '24px' }}>Manajemen Sesi</div>
          <div className="history-list">
            <button 
              className="btn-primary" 
              style={{ width: '100%', padding: '10px', fontSize: '13px', display: 'flex', justifyContent: 'center', gap: '8px' }}
              onClick={() => setMessages([{ role: 'assistant', content: 'Halo, saya Alveza AI. Asisten cerdas untuk membantu pekerjaan Anda. Apa yang bisa saya bantu hari ini?' }])}
            >
              <span>➕</span> Mulai Chat Baru
            </button>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginTop: '10px' }}>
              Riwayat chat disimpan secara otomatis di sesi browser ini.
            </div>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="ai-main">
        <header className="ai-header">
          <h2>Alveza Smart Workspace</h2>
          <span className="status-indicator">
            <span className="status-dot"></span> Sistem Online via Omni-Gateway
          </span>
        </header>

        <div className="chat-container">
          <div className="messages-list">
            {messages.map((msg, i) => (
              <div key={i} className={`message-wrapper ${msg.role === 'user' ? 'is-user' : 'is-ai'}`}>
                <div className="message-avatar">
                  {msg.role === 'user' ? 'U' : 'AZ'}
                </div>
                <div className="message-bubble">
                  {msg.content}
                </div>
              </div>
            ))}
            {/* Type indicator omitted for streaming, since text appears immediately */}
            <div ref={messagesEndRef} />
          </div>

          <div className="input-area">
            <form onSubmit={handleSubmit} className="chat-form">
              <input 
                type="text" 
                placeholder="Tanya apapun ke Alveza AI..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
              />
              <button type="submit" disabled={isLoading || !input.trim()}>
                Kirim
              </button>
            </form>
            <div className="input-footer">
              Didukung oleh Alveza Omni-Gateway • Anti-Limit API Rotator
            </div>
          </div>
        </div>
      </main>

      {/* 🔴 LEAD MAGNET MODAL / PAYWALL */}
      {showLeadModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.9)', zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', backdropFilter: 'blur(10px)' }}>
          <div style={{ background: 'linear-gradient(135deg, #1e293b, #0f172a)', borderRadius: '24px', width: '100%', maxWidth: '400px', border: '1px solid rgba(255,45,66,0.3)', boxShadow: '0 30px 60px rgba(0,0,0,0.8)', padding: '30px', textAlign: 'center', animation: 'zoomIn 0.3s ease-out' }}>
            <div style={{ fontSize: '50px', marginBottom: '10px' }}>🔒</div>
            <h2 style={{ fontSize: '24px', color: 'white', marginBottom: '15px' }}>Batas Trial Habis</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', marginBottom: '25px', lineHeight: '1.6' }}>
              Anda telah melewati batas 5 interaksi gratis. Masukkan nomor WhatsApp aktif Anda untuk membuka Akses AI Premium selama 7 Hari secara GRATIS.
            </p>
            <form onSubmit={handleLeadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input 
                type="text" 
                required 
                placeholder="Contoh: 08123456789" 
                value={leadPhone}
                onChange={(e) => setLeadPhone(e.target.value)}
                style={{ padding: '15px', borderRadius: '12px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', fontSize: '16px', textAlign: 'center' }}
              />
              <button 
                type="submit" 
                disabled={isSubmittingLead}
                className="btn-primary" 
                style={{ padding: '15px', fontSize: '16px', borderRadius: '12px', background: 'linear-gradient(90deg, #ff2d42, #ff6b2d)' }}
              >
                {isSubmittingLead ? 'Membuka...' : 'Buka Akses Premium 🚀'}
              </button>
            </form>
            <button onClick={() => navigate('/')} style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.4)', marginTop: '20px', cursor: 'pointer', textDecoration: 'underline' }}>
              Kembali ke Beranda
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
