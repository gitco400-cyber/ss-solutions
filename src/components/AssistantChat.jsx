import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import { siteConfig } from '../config/site.js'
import './assistant-chat.css'

const greeting = `Ayubowan! Hi! 👋 Welcome to SS Solutions.

I can help you learn about our services, software projects and contact information.

Ask me in English or Singlish. What would you like to know?`

const quickQuestions = [
  'What services do you offer?',
  'PDF Studio Pro eken monawada karanna puluwan?',
  'Tell me about your projects',
  'How can I contact SS Solutions?',
]

const contactMessage = `I don't have confirmed information about that question yet.

Please contact SS Solutions directly:
WhatsApp: +${siteConfig.whatsappNumber}
Email: ${siteConfig.contactEmail}

Our team can provide accurate information.`

const answers = [
  {
    keywords: ['hello', 'hi', 'hey', 'ayubowan', 'kohomada', 'hello ss'],
    answer: `Ayubowan! Welcome to SS Solutions. 😊

I can answer questions about our software projects, web development, IT support, PC optimization and other digital services.

What would you like to know?`,
  },
  {
    keywords: ['what is ss solutions', 'about ss solutions', 'who are you', 'ss solutions kiyanne mokakda', 'oyaala kawda'],
    answer: `SS Solutions is a digital solutions and software development brand.

We provide services including web development, software solutions, IT support, PC optimization, UI/UX design, graphic design and digital marketing.

We also develop software projects such as PDF Studio Pro and PDF Studio Pro Web.

Contact us to discuss your requirements:
WhatsApp: +${siteConfig.whatsappNumber}
Email: ${siteConfig.contactEmail}`,
  },
  {
    keywords: ['hosting', 'web hosting', 'website hosting', 'host my website'],
    answer: `I don't currently have confirmed information about SS Solutions hosting packages or hosting availability.

Please contact our team to confirm whether hosting is available for your project:
WhatsApp: +${siteConfig.whatsappNumber}
Email: ${siteConfig.contactEmail}`,
  },
  {
    keywords: ['what services', 'what services do you offer', 'services do you offer', 'monawada karanne', 'mokakda karanne'],
    answer: `SS Solutions provides the following services:

1. Web Development – Responsive websites and web applications.
2. Software Solutions – Purpose-built software for business needs.
3. IT Support – Technical guidance and troubleshooting.
4. PC Optimization – Windows performance, cleanup and gaming optimization.
5. UI/UX Design – User-friendly digital interfaces.
6. Graphic Design – Digital and brand visual assets.
7. Digital Marketing – Online campaigns and digital content.

Contact us to discuss your requirements.`,
  },
  {
    keywords: ['website', 'web development', 'web site', 'site ekak', 'website ekak', 'web ekak'],
    answer: `Yes! SS Solutions offers Web Development services.

We build fast, responsive websites and web applications based on business requirements.

For a project discussion and quotation, contact us:
WhatsApp: +${siteConfig.whatsappNumber}
Email: ${siteConfig.contactEmail}

Pricing depends on the project requirements.`,
  },
  {
    keywords: ['pdf studio pro web', 'pdf studio web', 'browser pdf'],
    answer: `PDF Studio Pro Web is a browser-based PDF workspace developed by SS Solutions.

Its documented capabilities include:
- PDF viewing
- Annotations and markup
- Page organization
- Document conversion workflows
- OCR support for scanned documents
- Local-first document handling

It is a separate web application from the Windows desktop edition.`,
  },
  {
    keywords: ['pdf studio pro', 'pdf software', 'pdf editor', 'pdf convert', 'pdf editing'],
    answer: `PDF Studio Pro is an in-development Windows desktop PDF application.

Its planned product direction includes:
- PDF viewing and editing
- Annotations and markup
- Page management
- Document conversion
- Multilingual document support

Please note that it is still in development, so not every planned feature is necessarily available yet.

We also have a separate browser-based project called PDF Studio Pro Web.`,
  },
  {
    keywords: ['data management', 'data utility', 'data manage', 'data organize'],
    answer: `Data Management Utility is a desktop utility project by SS Solutions.

It focuses on making everyday data handling and organization easier, with a practical workflow designed to reduce repetitive work.

Detailed technical specifications and feature information are still being finalized.`,
  },
  {
    keywords: ['spin wheel', 'spinwheel', 'wheel app', 'random selection', 'random pick'],
    answer: `Spin Wheel App is an Android application project.

It is designed for:
- Interactive spinning wheel experience
- Custom choices
- Random selection
- Quick decisions

It is a personal project by SS Solutions.`,
  },
  {
    keywords: ['project', 'projects', 'portfolio', 'your work', 'software', 'applications', 'apps'],
    answer: `SS Solutions currently showcases these projects:

1. PDF Studio Pro – Windows desktop PDF software (In Development).
2. PDF Studio Pro Web – Browser-based PDF workspace (Completed).
3. Data Management Utility – Desktop utility (Personal Project).
4. Spin Wheel App – Android application (Personal Project).

You can explore the projects in the Our Work section of this website.`,
  },
  {
    keywords: ['price', 'pricing', 'cost', 'charge', 'kiyada', 'ganan', 'fee', 'quotation', 'quote'],
    answer: `Project pricing depends on the features, complexity and requirements.

I don't have a confirmed price list, so I don't want to give you an inaccurate quotation.

Please contact us with your requirements:
WhatsApp: +${siteConfig.whatsappNumber}
Email: ${siteConfig.contactEmail}`,
  },
  {
    keywords: ['contact', 'whatsapp', 'email', 'phone', 'call', 'contact karanne', 'katha karanna'],
    answer: `You can contact SS Solutions through:

WhatsApp: +${siteConfig.whatsappNumber}
Email: ${siteConfig.contactEmail}

We will be happy to hear about your project or requirements.`,
  },
  {
    keywords: ['support', 'it support', 'troubleshoot', 'computer problem', 'pc problem', 'repair'],
    answer: `SS Solutions offers IT Support services, including technical guidance and troubleshooting.

We also offer PC Optimization services covering Windows performance, startup optimization, system cleanup and gaming performance optimization.

Contact us to discuss your specific issue.`,
  },
  {
    keywords: ['custom software', 'software develop', 'software development', 'custom app', 'application develop'],
    answer: `SS Solutions offers Software Solutions focused on practical, purpose-built software.

We can discuss your requirements and determine a suitable solution.

Contact us:
WhatsApp: +${siteConfig.whatsappNumber}
Email: ${siteConfig.contactEmail}

A quotation depends on the project scope.`,
  },
  {
    keywords: ['ui ux', 'design', 'graphic design', 'logo', 'branding'],
    answer: `SS Solutions offers:

- UI/UX Design – Clear, user-friendly digital experiences.
- Graphic Design – Visual assets that help businesses present their brand consistently.

Contact us to discuss your design requirements.`,
  },
  {
    keywords: ['digital marketing', 'marketing', 'social media', 'advertising'],
    answer: `SS Solutions offers Digital Marketing services, including digital campaigns and content designed to connect businesses with their audiences.

Contact us to discuss your goals and requirements.`,
  },
  {
    keywords: ['thank', 'thanks', 'thank you', 'istuthi', 'sthuthi'],
    answer: `You're welcome! 😊

Thank you for your interest in SS Solutions. Feel free to ask another question or contact us directly.`,
  },
]

function normalize(value) {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function findAnswer(question) {
  const query = normalize(question)

  const priorityAnswers = [
    {
      keywords: [
        'what is ss solutions',
        'about ss solutions',
        'who are you',
        'ss solutions kiyanne mokakda',
        'oyaala kawda',
      ],
      answer: `SS Solutions is a digital solutions and software development brand.

We provide web development, software solutions, IT support, PC optimization, UI/UX design, graphic design and digital marketing.

We also develop software projects such as PDF Studio Pro and PDF Studio Pro Web.

Contact us:
WhatsApp: +${siteConfig.whatsappNumber}
Email: ${siteConfig.contactEmail}`,
    },
    {
      keywords: [
        'do you provide hosting',
        'do you offer hosting',
        'website hosting',
        'web hosting',
        'hosting',
        'host my website',
      ],
      answer: `I don't have confirmed information about SS Solutions hosting packages or hosting availability.

Please contact our team to confirm:
WhatsApp: +${siteConfig.whatsappNumber}
Email: ${siteConfig.contactEmail}`,
    },
  ]

  const allAnswers = [
    ...priorityAnswers,
    ...answers,
  ]

  const matches = allAnswers.flatMap((item) =>
    item.keywords
      .map((keyword) => normalize(keyword))
      .filter((keyword) => keyword && query.includes(keyword))
      .map((keyword) => ({
        answer: item.answer,
        score: keyword.length,
      }))
  )

  matches.sort((a, b) => b.score - a.score)

  return matches[0]?.answer ?? contactMessage
}

function AssistantChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: greeting },
  ])
  const [input, setInput] = useState('')
  const listRef = useRef(null)

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages, open])

  function send(text) {
    const content = text.trim().slice(0, 800)
    if (!content) return

    const answer = findAnswer(content)

    setMessages((previous) => [
      ...previous,
      { role: 'user', content },
      { role: 'assistant', content: answer },
    ])

    setInput('')
  }

  return (
    <div className="assistant">
      {open && (
        <section aria-label="SS Solutions Website Assistant" className="assistant-panel">
          <header className="assistant-head">
            <strong>SS Solutions Assistant</strong>
            <button
              aria-label="Close assistant"
              onClick={() => setOpen(false)}
              type="button"
            >
              <X size={18} />
            </button>
          </header>

          <div className="assistant-list" ref={listRef} aria-live="polite">
            {messages.map((message, index) => (
              <p
                className={`assistant-msg ${message.role === "assistant" ? "assistant-bot" : "user"}`}
                key={index}
              >
                {message.content}
              </p>
            ))}

            {messages.length === 1 && (
              <div className="assistant-quick">
                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    onClick={() => send(question)}
                    type="button"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="assistant-form"
            onSubmit={(event) => {
              event.preventDefault()
              send(input)
            }}
          >
            <input
              aria-label="Your message"
              maxLength={800}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type your question..."
              value={input}
            />

            <button
              aria-label="Send"
              disabled={!input.trim()}
              type="submit"
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      )}

      <button
        aria-label={open ? 'Close assistant' : 'Open SS Solutions Assistant'}
        className="assistant-fab"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  )
}

export default AssistantChat