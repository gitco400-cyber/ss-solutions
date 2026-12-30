import { useState } from 'react'
import { ArrowUpRight, FileText, Database, CircleDot } from 'lucide-react'
import Reveal from './Reveal.jsx'

function ProjectVisual({ type, title }) {
  const visuals = {
    pdf: { Icon: FileText, label: 'PDF STUDIO PRO', sub: 'DOCUMENT WORKSPACE', code: 'EDIT  ·  CONVERT  ·  ORGANIZE' },
    'pdf-web': { Icon: FileText, label: 'PDF STUDIO PRO WEB', sub: 'BROWSER PDF WORKSPACE', code: 'VIEW  ·  ANNOTATE  ·  CONVERT' },
    data: { Icon: Database, label: 'DATA UTILITY', sub: 'SMART DATA WORKSPACE', code: 'ORGANIZE  ·  MANAGE  ·  EXPORT' },
    spin: { Icon: CircleDot, label: 'SPIN WHEEL', sub: 'MAKE EVERY CHOICE COUNT', code: 'ADD OPTIONS  ·  SPIN  ·  PICK' },
  }
  const item = visuals[type] || { Icon: FileText, label: title.toUpperCase(), sub: 'PROJECT WORKSPACE', code: 'DESIGN  ·  BUILD  ·  IMPROVE' }
  const Icon = item.Icon
  return (
    <div className={`project-visual featured-project-visual ${type}-project-visual`} aria-hidden="true">
      <div className="featured-visual-orb" />
      <div className="featured-visual-window">
        <div className="featured-visual-bar"><span /><span /><span /><i>{item.sub}</i></div>
        <div className="featured-visual-content"><span className="featured-visual-icon"><Icon size={32} strokeWidth={1.4} /></span><b>{item.label}</b><small>{item.code}</small></div>
      </div>
      <span className="featured-visual-index">SS / {title.toUpperCase()}</span>
    </div>
  )
}

function ProjectCard({ id, number, title, category, description, type, tags = [], image_url: imageUrl, project_url: projectUrl, status = 'Project', viewMode = 'grid', index = 0 }) {
  const [imageFailed, setImageFailed] = useState(false)
  const fallbackPreview = type === 'pdf' ? `${import.meta.env.BASE_URL}projects/pdf-studio-pro-preview.svg` : type === 'data' ? `${import.meta.env.BASE_URL}projects/data-management-utility-preview.svg` : type === 'spin' ? `${import.meta.env.BASE_URL}projects/spin-wheel-app-preview.svg` : null
  const previewImage = imageUrl || fallbackPreview
  return (
    <Reveal className={`project-card${viewMode === 'details' ? ' project-card-details' : ''}`} delay={index * 0.08}>
      <a className="project-card-link" href={`#/projects/${id}`} aria-label={`View ${title} project details`}>
        {previewImage && !imageFailed
          ? <div className="project-visual project-image"><img alt={`${title} project preview`} loading="lazy" onError={() => setImageFailed(true)} src={previewImage} /></div>
          : <ProjectVisual type={type} title={title} />}
        <div className="project-meta"><span>{number} / {category}</span><span className={status === 'In Development' ? 'project-status is-progress' : 'project-status'}>{status}</span></div>
        <div className="project-info">
          <div><h3>{title}</h3><p>{description}</p></div>
          <span aria-hidden="true" className="project-link"><ArrowUpRight size={17} /></span>
        </div>
        <div className="project-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <span className="project-card-cta">Explore project <ArrowUpRight size={14} /></span>
      </a>
      {(type === 'pdf-web' || projectUrl) && (projectUrl
        ? <a className="project-card-live-link" href={projectUrl} rel="noopener noreferrer" target="_blank">Open Web App <ArrowUpRight size={14} /></a>
        : <span aria-disabled="true" className="project-card-live-link is-unavailable" title="The web app link will be added after publishing">Open Web App <ArrowUpRight size={14} /></span>
      )}
    </Reveal>
  )
}

export default ProjectCard