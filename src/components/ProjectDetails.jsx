import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight, CheckCircle2, CircleDot, Database, FileText, ShieldCheck, Sparkles } from 'lucide-react'
import { supabase } from '../lib/supabase.js'
import './project-details.css'

const projectDetails = {
  'pdf-studio-pro': {
    number: '01', title: 'PDF Studio Pro', category: 'Windows desktop software', status: 'In Development',
    intro: 'One workspace for the documents you work with every day.',
    description: 'PDF Studio Pro is an ambitious all-in-one desktop PDF solution being developed to bring essential document workflows together in one modern Windows application.',
    icon: FileText, accent: 'pdf',
    overview: 'The goal is to make PDF work feel simple and capable: open documents, make changes, add annotations, organize pages, and move between formats without relying on several separate tools.',
    features: [
      ['PDF viewing & editing', 'A focused document workspace for reading and editing PDF files.'],
      ['Annotations & markup', 'Tools for highlighting, drawing, shapes, text notes, and review workflows.'],
      ['Page management', 'Organize, rotate, reorder, extract, and manage document pages.'],
      ['Document conversion', 'Planned conversion workflows for common office formats and PDF exports.'],
      ['Multilingual typography', 'A broad font and language experience designed for documents used around the world.'],
      ['Automatic updates', 'A built-in update experience is part of the product direction.'],
    ],
    stack: ['Windows Desktop', 'React', 'Vite', 'PDF tooling', 'Multilingual support'],
    note: 'This project is actively being developed. Some capabilities shown here describe the product direction and are not represented as completed features.',
  },
  'pdf-studio-pro-web': {
    number: '02', title: 'PDF Studio Pro — Web', category: 'Web-based PDF software', status: 'Completed',
    intro: 'A complete PDF workspace, available right in your browser.',
    description: 'PDF Studio Pro Web is the browser-based edition developed by SS Solutions. It brings PDF viewing, annotations, page organization, and document conversion workflows together in one responsive web application.',
    icon: FileText, accent: 'pdf',
    overview: 'Built as a separate web project from the Windows desktop edition, PDF Studio Pro Web lets users work with PDF documents through a modern browser-based interface without installing a desktop application.',
    features: [
      ['PDF viewing', 'Open and read PDF documents in a focused browser workspace.'],
      ['Annotations', 'Add highlights, drawings, shapes, and text notes to documents.'],
      ['Page organization', 'Reorder, rotate, and manage pages in a document.'],
      ['Document conversion', 'Use integrated conversion workflows for supported document formats.'],
      ['OCR support', 'Extract text from scanned documents with multilingual OCR workflows.'],
      ['Local-first document handling', 'Work with document files through the web application without presenting it as the Windows desktop edition.'],
    ],
    stack: ['Web Application', 'React', 'Vite', 'PDF.js', 'Conversion Worker', 'OCR'],
    note: 'This is the web application project. The Windows desktop edition is listed separately as its own in-development project.',
  },
  'data-management-utility': {
    number: '02', title: 'Data Management Utility', category: 'Desktop utility', status: 'Personal Project',
    intro: 'A practical tool for keeping everyday data work organized.',
    description: 'A personal software project created to make data handling tasks more manageable through a dedicated utility workflow.',
    icon: Database, accent: 'data',
    overview: 'This project represents the practical side of software development: building focused tools that reduce repetitive work and make information easier to handle.',
    features: [
      ['Data organization', 'A dedicated place to work with and organize information.'],
      ['Utility-first workflow', 'Designed around practical tasks rather than unnecessary complexity.'],
      ['Productivity focus', 'A project built to make routine data work more straightforward.'],
    ],
    stack: ['Desktop Utility', 'Data Workflows', 'Productivity'],
    note: 'This page is an overview of the project. Detailed technical specifications and feature documentation can be added as the project information is finalized.',
  },
  'spin-wheel-app': {
    number: '03', title: 'Spin Wheel App', category: 'Android application', status: 'Personal Project',
    intro: 'A simple, interactive way to make random picks.',
    description: 'A custom spin wheel application designed for quick decisions, random selection, and a fun interactive experience.',
    icon: CircleDot, accent: 'spin',
    overview: 'The app focuses on a clear mobile experience where options can be brought together into a wheel and a spin makes the selection process engaging.',
    features: [
      ['Interactive spin wheel', 'A visual wheel experience for random selection.'],
      ['Custom choices', 'A flexible concept for adding the options you want to choose between.'],
      ['Mobile-first experience', 'Designed as an Android application with a touch-friendly interface.'],
    ],
    stack: ['Android', 'Python', 'Buildozer', 'Mobile UI'],
    note: 'This page is a project overview. More screenshots, implementation details, and confirmed feature information can be added later.',
  },
}

function ProjectDetails({ projectId }) {
  const [savedProject, setSavedProject] = useState(null)
  const loading = Boolean(supabase && savedProject?.id !== projectId)

  useEffect(() => {
    if (!supabase) return undefined
    let active = true
    async function loadProject() {
      try {
        const { data: publishedProjects, error } = await supabase
          .from('projects')
          .select('id, title, category, description, type, tags, image_url, project_url, is_published')
          .eq('is_published', true)
        if (error) throw error
        const slugify = (value = '') => String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
        const data = (publishedProjects ?? []).find((item) =>
          item.id === projectId || slugify(item.title) === projectId
        ) ?? null
        if (active) setSavedProject({ id: projectId, data })
      } catch {
        if (active) setSavedProject({ id: projectId, data: null })
      }
    }
    void loadProject()
    return () => { active = false }
  }, [projectId])

  const template = projectDetails[projectId]
  const currentSavedProject = savedProject?.id === projectId ? savedProject.data : null
  const project = template ? template : currentSavedProject ? {
    number: 'PROJECT',
    title: currentSavedProject.title,
    category: currentSavedProject.category,
    status: 'Project',
    intro: currentSavedProject.description,
    description: currentSavedProject.description,
    icon: FileText,
    accent: 'studio',
    overview: currentSavedProject.description,
    features: (currentSavedProject.tags ?? []).map((tag) => [tag, 'A project area maintained in the SS Solutions admin dashboard.']),
    stack: [],
    note: 'Project information is maintained by SS Solutions.',
    image_url: currentSavedProject.image_url,
  } : null
  if (!project && loading) return <main className="project-detail-page"><p>Loading project…</p></main>
  if (!project) return <main className="project-detail-page"><a className="project-back-link" href={`${import.meta.env.BASE_URL}#work`}><ArrowLeft size={16} /> Back to SS Solutions</a><h1>Project not found</h1><p>This project may be unpublished or may have moved.</p></main>
  const displayProject = currentSavedProject ? {
    ...project,
    title: currentSavedProject.title || project.title,
    category: currentSavedProject.category || project.category,
    description: currentSavedProject.description || project.description,
    intro: currentSavedProject.description || project.intro,
    overview: currentSavedProject.description || project.overview,
    image_url: currentSavedProject.image_url || project.image_url,
    project_url: currentSavedProject.project_url || project.project_url || null,
  } : project
  const Icon = displayProject.icon
  return (
    <main className={`project-detail-page detail-${project.accent}`}>
      <div className="project-detail-topbar">
        <a className="project-detail-brand" href={`${import.meta.env.BASE_URL}#home`}><img className="project-detail-logo" src={`${import.meta.env.BASE_URL}logo.png`} alt="SS Solutions logo" /><span>SS SOLUTIONS<small>SOFTWARE & DIGITAL</small></span></a>
        <a className="project-back-link" href={`${import.meta.env.BASE_URL}#work`}><ArrowLeft size={16} /> All projects</a>
      </div>
      <section className="project-detail-hero">
        <div className="project-detail-copy">
          <span className="project-detail-eyebrow">PROJECT {project.number} <i /> {project.category}</span>
          <span className={`project-detail-status ${project.status === 'In Development' ? 'is-progress' : ''}`}>{displayProject.status}</span>
          <h1>{displayProject.title}</h1>
          <p className="project-detail-intro">{displayProject.intro}</p>
          <p className="project-detail-description">{displayProject.description}</p>
          <div className="project-detail-actions">{(projectId === 'pdf-studio-pro-web' || displayProject.project_url) && (displayProject.project_url
            ? <a className="project-detail-live-button" href={displayProject.project_url} rel="noopener noreferrer" target="_blank">Open Web App <ArrowUpRight size={16} /></a>
            : <span aria-disabled="true" className="project-detail-live-button is-unavailable" title="The web app link will be added after publishing">Open Web App <ArrowUpRight size={16} /></span>
          )}<a className="project-detail-back-button" href={`${import.meta.env.BASE_URL}#work`}><ArrowLeft size={16} /> Back to all projects</a></div>
        </div>
        <div className="project-detail-art" aria-hidden="true">
          <div className="detail-art-glow" />
          {displayProject.image_url
            ? <img className="project-detail-preview-image" src={displayProject.image_url} alt={`${displayProject.title} project preview`} />
            : projectId === 'pdf-studio-pro'
            ? <img className="pdf-studio-detail-image" src={`${import.meta.env.BASE_URL}projects/pdf-studio-pro-preview.svg`} alt="PDF Studio Pro document editing workspace preview" />
            : projectId === 'data-management-utility'
              ? <img className="project-detail-preview-image" src={`${import.meta.env.BASE_URL}projects/data-management-utility-preview.svg`} alt="Data Management Utility data search and file comparison dashboard preview" />
              : projectId === 'spin-wheel-app'
                ? <img className="project-detail-preview-image spin-detail-preview-image" src={`${import.meta.env.BASE_URL}projects/spin-wheel-app-preview.svg`} alt="Spin Wheel App colorful interactive choice wheel preview" />
                : <div className="detail-art-window">
                <div className="detail-art-toolbar"><span /><span /><span /><i>SS / PROJECT WORKSPACE</i></div>
                <div className="detail-art-center"><span><Icon size={62} strokeWidth={1.2} /></span><b>{project.title}</b><small>DESIGN · BUILD · IMPROVE</small></div>
                <div className="detail-art-footer"><span>SS SOLUTIONS</span><span>PROJECT {project.number}</span></div>
              </div>}
        </div>
      </section>
      {projectId === 'data-management-utility' && (
        <section className="project-detail-gallery" aria-label="Data Search Utility interface screenshots">
          <div className="detail-section-heading"><span>01 / INTERFACE GALLERY</span><h2>Two generations. <em>One utility.</em></h2></div>
          <p className="project-gallery-intro">A look at the original desktop interface and the newer modern dark UI direction.</p>
          <div className="project-screenshot-grid">
            <figure><img src={`${import.meta.env.BASE_URL}projects/data-search-utility-classic.svg`} alt="Data Search Utility classic blue desktop interface showing Missing File Search and About dialog" loading="lazy" /><figcaption><strong>Classic desktop UI</strong><span>Data Search Utility 3.42.5 · Modern</span></figcaption></figure>
            <figure><img src={`${import.meta.env.BASE_URL}projects/data-search-utility-modern.svg`} alt="Data Search Utility modern dark interface showing the Settings dashboard" loading="lazy" /><figcaption><strong>Modern dark UI</strong><span>Settings dashboard · PySide6 modern UX</span></figcaption></figure>
          </div>
        </section>
      )}
      <section className="project-detail-content">
        <div className="detail-section-heading"><span>02 / OVERVIEW</span><h2>Built with a clear <em>purpose.</em></h2></div>
        <div className="detail-overview"><p>{displayProject.overview}</p><div className="detail-purpose-card"><Sparkles size={20} /><span>THE IDEA</span><strong>{project.intro}</strong></div></div>
      </section>
      <section className="project-detail-content detail-features-section">
        <div className="detail-section-heading"><span>03 / KEY AREAS</span><h2>What it brings <em>together.</em></h2></div>
        <div className="detail-feature-grid">{displayProject.features.map(([title, description], index) => <article className="detail-feature" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="project-detail-content detail-stack-section">
        <div className="detail-section-heading"><span>04 / PROJECT DETAILS</span><h2>Tools & <em>direction.</em></h2></div>
        <div className="detail-stack-list">{displayProject.stack.map((item) => <span key={item}><CheckCircle2 size={15} />{item}</span>)}</div>
        <p className="detail-project-note"><ShieldCheck size={17} />{displayProject.note}</p>
      </section>
      <footer className="project-detail-footer"><a className="project-detail-brand" href={`${import.meta.env.BASE_URL}#home`}><img className="project-detail-logo" src={`${import.meta.env.BASE_URL}logo.png`} alt="SS Solutions logo" /><span>SS SOLUTIONS<small>SOFTWARE & DIGITAL</small></span></a><a href={`${import.meta.env.BASE_URL}#work`}>Explore other projects <ArrowUpRight size={15} /></a><span>© {new Date().getFullYear()} SS Solutions</span></footer>
    </main>
  )
}

export default ProjectDetails