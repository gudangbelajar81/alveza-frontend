import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import './ChatWidget.css'

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Halo! Saya AI Asisten dari Alveza Digital. Ada yang bisa saya bantu hari ini? ✦' }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [alvezaContext, setAlvezaContext] = useState('')
  const messagesEndRef = useRef(null)

  // Fetch Alveza Digital Context
  useEffect(() => {
    const fetchContext = async () => {
      try {
        // 1. Cari klien bernama "Alveza Digital"
        const clientsRes = await axios.get('http://localhost:3000/api/clients')
        const alvezaClient = clientsRes.data.find(c => c.name.toLowerCase().includes('alveza digital'))
        
        if (alvezaClient) {
          // 2. Ambil knowledge base-nya
          const kbRes = await axios.get(`http://localhost:3000/api/knowledge/client/${alvezaClient.id}`)
          if (kbRes.data && kbRes.data.length > 0) {
            setAlvezaContext(kbRes.data[0].content)
          }
        }
      } catch (error) {
        console.error('Gagal mengambil konteks Alveza:', error)
      }
    }
    fetchContext()
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) scrollToBottom()
  }, [messages, isOpen])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Add empty assistant message for streaming
    setMessages(prev => [...prev, { role: 'assistant', content: '' }])

    try {
      const payload = {
        provider: 'Akvira',
        model: 'kimi-k2.5',
        persona: 'alveza_sales',
        knowledgeContext: alvezaContext,
        messages: [...messages, userMessage].map(m => ({ role: m.role, content: m.content }))
      }

      const response = await fetch('http://localhost:3000/api/gateway/completion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder('utf-8')
      let done = false
      let fullContent = ''

      while (!done) {
        const { value, done: readerDone } = await reader.read()
        done = readerDone
        if (value) {
          const chunk = decoder.decode(value, { stream: true })
          const lines = chunk.split('\n')
          
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const dataStr = line.slice(6)
              if (dataStr === '[DONE]') break
              
              try {
                const parsed = JSON.parse(dataStr)
                if (parsed.choices && parsed.choices[0].delta && parsed.choices[0].delta.content) {
                  fullContent += parsed.choices[0].delta.content
                  setMessages(prev => {
                    const newMsgs = [...prev]
                    newMsgs[newMsgs.length - 1].content = fullContent
                    return newMsgs
                  })
                }
              } catch (e) {
                // Ignore parse errors from partial chunks
              }
            }
          }
        }
      }
    } catch (error) {
      console.error(error)
      setMessages(prev => {
        const newMsgs = [...prev]
        newMsgs[newMsgs.length - 1].content = 'Maaf, saya sedang mengalami gangguan koneksi. Silakan hubungi CS kami via WhatsApp.'
        return newMsgs
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="chat-widget-container">
      {isOpen && (
        <div className="chat-widget-window">
          <div className="chat-widget-header">
            <div className="header-info">
              <div className="widget-avatar">🤖</div>
              <div>
                <h4>Alveza AI Assistant</h4>
                <span>🟢 Online 24/7</span>
              </div>
            </div>
            <button className="close-btn" onClick={() => setIsOpen(false)}>×</button>
          </div>
          
          <div className="chat-widget-body">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-message ${msg.role === 'user' ? 'message-user' : 'message-ai'}`}>
                {msg.content || <span className="typing-indicator">Mikir...</span>}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-widget-input">
            <input 
              type="text" 
              placeholder="Tanya harga, layanan, dll..." 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              disabled={isLoading}
            />
            <button onClick={handleSend} disabled={isLoading || !input.trim()}>
              Kirim
            </button>
          </div>
        </div>
      )}

      {!isOpen && (
        <button className="chat-widget-button" onClick={() => setIsOpen(true)}>
          <span className="bubble-icon">💬</span>
          <span className="bubble-text">Tanya AI</span>
        </button>
      )}
    </div>
  )
}
