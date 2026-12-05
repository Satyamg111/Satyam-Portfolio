import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChatAlt2, HiX, HiPaperAirplane, HiDotsHorizontal, HiSparkles } from 'react-icons/hi'
import ReactMarkdown from 'react-markdown'
import config from '../config'
import './Chatbot.css'

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, text: "Namaste! I am Satyam Vadami, your guide to Satyam's career. Ask me anything about his projects, skills, or experience!", sender: 'bot' }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showGreeting, setShowGreeting] = useState(false)
  const scrollRef = useRef(null)
  const abortControllerRef = useRef(null)
  const sessionId = useRef(
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`
  )

  useEffect(() => {
    return () => abortControllerRef.current?.abort()
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setShowGreeting(true)
    }, 1000)

    const hideTimer = setTimeout(() => {
      setShowGreeting(false)
    }, 10000)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  const toggleChat = () => {
    setIsOpen(!isOpen)
    if (!isOpen) setShowGreeting(false)
  }

  const handleSend = async (e) => {
    e.preventDefault()
    const messageText = input.trim()
    if (!messageText) return

    const userMsg = { id: Date.now(), text: messageText, sender: 'user' }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    const botMsgId = Date.now() + 1
    const botMsg = { id: botMsgId, text: '', sender: 'bot' }
    setMessages(prev => [...prev, botMsg])

    abortControllerRef.current?.abort()
    const controller = new AbortController()
    abortControllerRef.current = controller

    try {
      const response = await fetch(`${config.chatbot.baseUrl}/chat/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          agent: config.chatbot.agent,
          message: messageText,
          session_id: sessionId.current
        })
      })

      if (!response.ok) throw new Error('Network response was not ok')

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let accumulatedText = ''
      let buffer = ''

      const processLine = (rawLine) => {
        const line = rawLine.replace(/\r$/, '')
        if (!line.startsWith('data:')) return
        const text = line.startsWith('data: ') ? line.slice(6) : line.slice(5)
        accumulatedText += text
        setMessages(prev => prev.map(msg =>
          msg.id === botMsgId ? { ...msg, text: accumulatedText } : msg
        ))
      }

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() ?? ''
        lines.forEach(processLine)
      }

      if (buffer) {
        processLine(buffer)
      }
    } catch (error) {
      if (error.name === 'AbortError') return
      console.error('Chat error:', error)
      setMessages(prev => prev.map(msg =>
        msg.id === botMsgId
          ? { ...msg, text: "Oops! I couldn't reach the server. Please make sure the chatbot backend is running." }
          : msg
      ))
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <div className="chatbot">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot__window glass-card"
            initial={{ opacity: 0, y: 16, scale: 0.96, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="chatbot__header">
              <div className="chatbot__header-info">
                <div className="chatbot__avatar"><HiSparkles /></div>
                <div>
                  <h4 className="chatbot__title">Satyam Vadami</h4>
                  <span className="chatbot__status">Resume AI · Online</span>
                </div>
              </div>
              <button className="chatbot__close" onClick={toggleChat} aria-label="Close chat">
                <HiX />
              </button>
            </div>

            <div className="chatbot__messages" ref={scrollRef}>
              {messages.map((msg) => (
                (msg.text || msg.sender === 'user') && (
                  <motion.div
                    key={msg.id}
                    className={`chatbot__message chatbot__message--${msg.sender}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="chatbot__message-bubble">
                      <ReactMarkdown>{msg.text}</ReactMarkdown>
                    </div>
                  </motion.div>
                )
              ))}
              {isTyping && (
                <div className="chatbot__message chatbot__message--bot">
                  <div className="chatbot__message-bubble chatbot__message-bubble--typing">
                    <HiDotsHorizontal />
                  </div>
                </div>
              )}
            </div>

            <form className="chatbot__input-area" onSubmit={handleSend}>
              <input
                type="text"
                placeholder="Ask about Satyam's experience..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="chatbot__input"
              />
              <button type="submit" className="chatbot__send-btn" disabled={!input.trim() || isTyping} aria-label="Send message">
                <HiPaperAirplane />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showGreeting && !isOpen && (
          <motion.div
            className="chatbot__greeting"
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            onClick={toggleChat}
          >
            <div className="chatbot__greeting-avatar"><HiSparkles /></div>
            <div className="chatbot__greeting-text">Ask my AI about Satyam's work</div>
            <button
              className="chatbot__greeting-close"
              aria-label="Dismiss greeting"
              onClick={(e) => {
                e.stopPropagation()
                setShowGreeting(false)
              }}
            >
              <HiX size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className={`chatbot__toggle ${isOpen ? 'chatbot__toggle--active' : ''}`}
        onClick={toggleChat}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        id="chatbot-toggle"
        aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
        aria-expanded={isOpen}
      >
        {isOpen ? <HiX size={22} /> : <HiChatAlt2 size={22} />}
      </motion.button>
    </div>
  )
}

export default Chatbot
