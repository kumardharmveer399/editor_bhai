
'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  MessageCircle,
  X,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
} from 'lucide-react'
import './enquiry-bot.css'

type Answers = Record<number, string>


const questions = [
  {
    title: 'What are you celebrating?',
    subtitle: 'Tell us what makes your day special.',
    key: 'Event type',
    options: ['Wedding', 'Pre-wedding', 'Engagement', 'Other celebration'],
  },
  {
    title: 'What are you looking for?',
    subtitle: 'Choose the services you are interested in.',
    key: 'Service',
    options: [
      'Photography',
      'Cinematic film',
      'Photography + film',
      'Not sure yet',
    ],
  },
  {
    title: 'When is your event?',
    subtitle: 'A rough timeline is perfectly fine.',
    key: 'Event timeframe',
    options: [
      'Within 3 months',
      '3–6 months',
      '6–12 months',
      'Date not decided',
    ],
  },
  {
    title: 'Do you have a budget in mind?',
    subtitle: 'This helps us suggest the right package.',
    key: 'Budget',
    options: [
      'Under ₹25,000',
      '₹25,000–₹50,000',
      '₹50,000–₹1,00,000',
      '₹1,00,000+',
      'Need guidance',
    ],
  },
]

export default function EnquiryBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [location, setLocation] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsOpen(true), 5000)
    return () => window.clearTimeout(timer)
  }, [])

  const selectAnswer = (value: string) => {
    setAnswers((previous) => ({ ...previous, [step]: value }))
    setError('')
    setStep((previous) => previous + 1)
  }

  const skipQuestion = () => {
    setAnswers((previous) => {
      const next = { ...previous }
      delete next[step]
      return next
    })
    setError('')
    setStep((previous) => previous + 1)
  }

  const goBack = () => {
    setError('')
    setStep((previous) => Math.max(0, previous - 1))
  }

  const submitEnquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    const cleanPhone = phone.trim()
    if (cleanPhone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.')
      return
    }

    // const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
    const accessKey = '24d771f3-203e-4413-944d-d59e1aadfa42'

    if (!accessKey) {
      setError('The enquiry form is not configured yet. Please try again later.')
      return
    }

    setIsSending(true)

    const providedAnswers = questions.reduce<Record<string, string>>(
      (result, question, index) => {
        if (answers[index]) result[question.key] = answers[index]
        return result
      },
      {},
    )

    const enquiryDetails = [
      ...Object.entries(providedAnswers).map(
        ([key, value]) => `${key}: ${value}`,
      ),
      `Name: ${name.trim()}`,
      `Phone / WhatsApp: ${cleanPhone}`,
      ...(email.trim() ? [`Email: ${email.trim()}`] : []),
      ...(location.trim() ? [`Event location: ${location.trim()}`] : []),
      ...(eventDate ? [`Event date: ${eventDate}`] : []),
      ...(message.trim() ? [`Message: ${message.trim()}`] : []),
    ].join('\n')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Editor Bhai enquiry — ${name.trim()}`,
          from_name: 'Editor Bhai Website',
          name: name.trim(),
          phone: cleanPhone,
          ...(email.trim() ? { email: email.trim(), replyto: email.trim() } : {}),
          message: enquiryDetails,
          botcheck: '',
        }),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send your enquiry.')
      }

      setSent(true)
    } catch {
      setError('Something went wrong. Please try again or contact us directly.')
    } finally {
      setIsSending(false)
    }
  }

  const closeBot = () => setIsOpen(false)

  return (
    <div className="eb-bot-root">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            className="eb-bot-panel"
            role="dialog"
            aria-modal="false"
            aria-label="Editor Bhai enquiry form"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3 }}
          >
            <header className="eb-bot-header">
              <div className="eb-bot-brand">
                <span className="eb-bot-brand-icon">
                  <MessageCircle size={19} />
                </span>
                <div>
                  <strong>Editor Bhai</strong>
                  <span>Let's plan your story</span>
                </div>
              </div>

              <button
                type="button"
                className="eb-bot-icon-button"
                onClick={closeBot}
                aria-label="Close enquiry form"
              >
                <X size={20} />
              </button>
            </header>

            {!sent && (
              <div className="eb-bot-progress">
                <div className="eb-bot-progress-label">
                  <span>
                    {step < questions.length
                      ? `Question ${step + 1} of ${questions.length}`
                      : 'Your contact details'}
                  </span>
                  <span>{Math.round((step / questions.length) * 100)}%</span>
                </div>
                <div className="eb-bot-progress-track">
                  <div
                    className="eb-bot-progress-value"
                    style={{
                      width: `${(step / questions.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}

            <div className="eb-bot-content">
              {sent ? (
                <motion.div
                  className="eb-bot-success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <CheckCircle2 size={46} strokeWidth={1.5} />
                  <h3>Thank you, {name.trim()}!</h3>
                  <p>
                    Your enquiry has been sent. We'll be in touch with you
                    soon.
                  </p>
                  <button
                    type="button"
                    className="eb-bot-primary"
                    onClick={closeBot}
                  >
                    Done
                  </button>
                </motion.div>
              ) : (
                <AnimatePresence mode="wait">
                  {step < questions.length ? (
                    <motion.div
                      key={`question-${step}`}
                      className="eb-bot-question"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p className="eb-bot-eyebrow">A FEW QUICK DETAILS</p>
                      <h3>{questions[step].title}</h3>
                      <p className="eb-bot-subtitle">
                        {questions[step].subtitle}
                      </p>

                      <div className="eb-bot-options">
                        {questions[step].options.map((option) => (
                          <button
                            type="button"
                            key={option}
                            className={`eb-bot-option ${
                              answers[step] === option ? 'is-selected' : ''
                            }`}
                            onClick={() => selectAnswer(option)}
                          >
                            <span>{option}</span>
                            <ArrowRight size={16} />
                          </button>
                        ))}
                      </div>

                      <div className="eb-bot-navigation">
                        {step > 0 ? (
                          <button
                            type="button"
                            className="eb-bot-text-button"
                            onClick={goBack}
                          >
                            <ArrowLeft size={15} /> Back
                          </button>
                        ) : (
                          <span />
                        )}

                        <button
                          type="button"
                          className="eb-bot-text-button"
                          onClick={skipQuestion}
                        >
                          Skip this question <ArrowRight size={15} />
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="contact-form"
                      className="eb-bot-form"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={submitEnquiry}
                    >
                      <p className="eb-bot-eyebrow">LET'S CONNECT</p>
                      <h3>Tell us how to reach you.</h3>
                      <p className="eb-bot-subtitle">
                        Just the essentials. You can leave the other details
                        blank.
                      </p>

                      <label className="eb-bot-field">
                        <span>Name *</span>
                        <input
                          name="name"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          maxLength={100}
                          required
                        />
                      </label>

                      <label className="eb-bot-field">
                        <span>Phone / WhatsApp *</span>
                        <input
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Your phone number"
                          maxLength={25}
                          required
                        />
                      </label>

                      <label className="eb-bot-field">
                        <span>Email (optional)</span>
                        <input
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          maxLength={150}
                        />
                      </label>

                      <div className="eb-bot-field-row">
                        <label className="eb-bot-field">
                          <span>Event date</span>
                          <input
                            name="eventDate"
                            type="date"
                            value={eventDate}
                            onChange={(e) => setEventDate(e.target.value)}
                          />
                        </label>
                        <label className="eb-bot-field">
                          <span>Event location</span>
                          <input
                            name="location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="City"
                            maxLength={120}
                          />
                        </label>
                      </div>

                      <label className="eb-bot-field">
                        <span>Anything else? (optional)</span>
                        <textarea
                          name="message"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us a little about your plans..."
                          rows={3}
                          maxLength={1000}
                        />
                      </label>

                      {error && (
                        <p className="eb-bot-error" role="alert">
                          {error}
                        </p>
                      )}

                      <div className="eb-bot-form-actions">
                        <button
                          type="button"
                          className="eb-bot-text-button"
                          onClick={goBack}
                          disabled={isSending}
                        >
                          <ArrowLeft size={15} /> Back
                        </button>
                        <button
                          type="submit"
                          className="eb-bot-primary"
                          disabled={isSending}
                        >
                          {isSending ? (
                            <>
                              <LoaderCircle className="eb-bot-spinner" size={17} />
                              Sending...
                            </>
                          ) : (
                            <>
                              Send enquiry <ArrowRight size={16} />
                            </>
                          )}
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              )}
            </div>

            {!sent && (
              <footer className="eb-bot-footer">
                Thoughtfully captured. Forever remembered.
              </footer>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            className="eb-bot-launcher"
            onClick={() => setIsOpen(true)}
            aria-label="Open enquiry form"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
          >
            <MessageCircle size={21} />
            <span>Plan your event</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
