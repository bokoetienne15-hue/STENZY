import { ArrowRight, Download, ImagePlus, Layers3, Menu, MoveUpRight, ScanLine, ShieldCheck, Sparkles, WandSparkles, X } from 'lucide-react'
import { useState } from 'react'

const t = {
    navProduct: 'The workspace', navHow: 'How it works', navArtists: 'For artists',
    signIn: 'Sign in', getStarted: 'Try 2 free stencils',
    
    titleA: 'Your reference.', titleB: 'A stencil, ready for skin.', titleC: '' ,
    description: 'Turn portraits, drawings and tattoo references into clean stencil artwork. Choose your line style, refine the details and prepare your design for transfer.' ,
    primary: 'Create your first stencil', secondary: 'Explore plans',
    note: 'Made to support the artist’s eye — never replace it.',
    previewLabel: 'FROM REFERENCE TO STENCIL', original: 'Your reference', result: 'Stencil direction',
    ready: 'READY TO REFINE', precision: 'The artist stays in control.',
    precisionText: 'Keep the shapes, lettering and defining details that matter. Review the result and make the final call before preparing your transfer.' ,
    howEyebrow: 'A CLEAR, THREE-STEP WORKFLOW', howTitle: 'From image to stencil. Without the busywork.',
    howText: 'A focused workflow for turning a visual idea into artwork you can inspect, refine and prepare for the studio.' ,
    step1: 'Add your reference', step1Text: 'Bring in a portrait, drawing or tattoo concept. Your image sets the direction.' ,
    step2: 'Define the lines', step2Text: 'Choose a stencil direction and adjust how much detail your design should keep.' ,
    step3: 'Review and prepare', step3Text: 'Check the important details, make your final refinements and prepare the artwork for transfer.' ,
    featureEyebrow: 'DESIGNED AROUND THE ARTIST', featureTitle: 'Precision is in the details.',
    feature1: 'Keep what makes it yours', feature1Text: 'Preserve the defining shapes, lettering and facial features that give a reference its character.' ,
    feature2: 'Choose the line language', feature2Text: 'Move toward fine linework, stronger contours or controlled areas of shading.' ,
    feature3: 'Prepare for the transfer', feature3Text: 'Shape your artwork for a clear studio workflow, with export quality and print dimensions in mind.' ,
    ctaTitle: 'Give every reference a better starting point.',
    ctaText: 'Try two stencil creations first. When your workload grows, choose the monthly capacity that fits your practice.' ,
    ctaButton: 'See how it works',
    footer: 'From Image to Perfect Stencil.', footerNote: 'A considered workspace for tattoo artists who care about every line.' ,
    privacy: 'Privacy', terms: 'Terms',
  }

function Brand() {
  return <a className="brand" href="#" aria-label="STENZY home"><img className="brand-logo" src="/assets/stenzy-logo.png" alt="STENZY — From Image to Perfect Stencil" /></a>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <div className="ambient-backdrop" aria-hidden="true"><span className="ambient-glow ambient-glow-a" /><span className="ambient-glow ambient-glow-b" /><span className="ambient-grid" /></div>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <a href="#product" onClick={closeMenu}>{t.navProduct}</a>
            <a href="#how-it-works" onClick={closeMenu}>{t.navHow}</a>
            <a href="#artists" onClick={closeMenu}>{t.navArtists}</a>
          </nav>
          <div className="header-actions">
            <a className="sign-in" href="#sign-in">{t.signIn}</a>
            <a className="button button-small" href="#pricing">{t.getStarted}<ArrowRight size={15} /></a>
          </div>
          <button className="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <section className="hero section-shell" id="product">
        <div className="hero-copy">
          
          <h1>{t.titleA}<br /><span>{t.titleB}</span> {t.titleC}</h1>
          <p className="hero-description">{t.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#pricing">{t.primary}<ArrowRight size={17} /></a>
            <a className="text-link" href="#pricing">{t.secondary}<MoveUpRight size={16} /></a>
          </div>
          <div className="hero-note"><ShieldCheck size={16} />{t.note}</div>
          <div className="free-stencils-note"><Sparkles size={17} /><span><strong>2 free stencil creations.</strong> No card. No trial. Start creating first.</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-label">{t.previewLabel}</div>
          <div className="transformation-frame">
            <img className="transformation-image" src="/assets/IMG-20261209-WA4973.jpg" alt="Tattoo reference artwork transformed into a clean black transfer stencil" />
          </div>
          <div className="visual-caption"><span>{t.original}</span><span className="caption-line" /><span>{t.result}</span></div>
        </div>
      </section>

      <section className="precision-band" id="artists">
        <div className="section-shell precision-inner">
          <div className="precision-icon"><ScanLine size={22} /></div>
          <div><h2>{t.precision}</h2><p>{t.precisionText}</p></div>
          <div className="precision-mark">ST / 01</div>
        </div>
      </section>

      <section className="section-shell workflow-section" id="how-it-works">
        <div className="section-heading">
          <div className="eyebrow">{t.howEyebrow}</div><h2>{t.howTitle}</h2><p>{t.howText}</p>
        </div>
        <div className="workflow-grid">
          <article className="workflow-card"><div className="step-top"><span>01</span><ImagePlus size={20} /></div><div className="step-icon"><ImagePlus size={24} /></div><h3>{t.step1}</h3><p>{t.step1Text}</p></article>
          <article className="workflow-card featured-step"><div className="step-top"><span>02</span><WandSparkles size={20} /></div><div className="step-icon"><Layers3 size={24} /></div><h3>{t.step2}</h3><p>{t.step2Text}</p></article>
          <article className="workflow-card"><div className="step-top"><span>03</span><Download size={20} /></div><div className="step-icon"><Download size={24} /></div><h3>{t.step3}</h3><p>{t.step3Text}</p></article>
        </div>
      </section>

      <section className="features-section">
        <div className="section-shell">
          <div className="section-heading feature-heading"><div className="eyebrow">{t.featureEyebrow}</div><h2>{t.featureTitle}</h2></div>
          <div className="features-grid" id="studio">
            <article className="feature-card"><div className="feature-icon"><ShieldCheck size={21} /></div><h3>{t.feature1}</h3><p>{t.feature1Text}</p></article>
            <article className="feature-card"><div className="feature-icon"><ScanLine size={21} /></div><h3>{t.feature2}</h3><p>{t.feature2Text}</p></article>
            <article className="feature-card"><div className="feature-icon"><Download size={21} /></div><h3>{t.feature3}</h3><p>{t.feature3Text}</p></article>
          </div>
        </div>
      </section>

      <section className="section-shell pricing-section" id="pricing">
        <div className="section-heading pricing-heading">
          <div className="eyebrow">SIMPLE MONTHLY CAPACITY</div>
          <h2>Room to create, at your pace.</h2>
          <p>Begin with two free creations. Then choose a monthly allowance that matches the way you work.</p>
        </div>
        <div className="pricing-grid">
          <article className="price-card plan-hobby">
            <div className="plan-topline"><span className="price-name">Hobby</span><span className="plan-fit">A PLACE TO START</span></div>
            <p className="price-description">For artists who want a dependable place to start and room to develop their workflow.</p>
            <div className="price-amount">$14<span> / month</span></div>
            <div className="stencil-quota"><strong>30</strong><span>stencils included<br/>every month</span></div>
            <div className="plan-rule"></div>
            <ul><li>30 stencil generations per month</li><li>Essential refinement controls</li><li>High-resolution exports</li><li>Personal workspace</li></ul>
            <a className="button price-button" href="#sign-up">Choose Hobby <ArrowRight size={16}/></a>
          </article>
          <article className="price-card price-card-featured plan-pro">
            <div className="popular-ribbon">ARTIST FAVORITE</div>
            <div className="plan-topline"><span className="price-name">Pro</span><span className="plan-fit">FOR REGULAR WORK</span></div>
            <p className="price-description">For working artists who prepare references and designs throughout the week.</p>
            <div className="price-amount">$29<span> / month</span></div>
            <div className="stencil-quota"><strong>120</strong><span>stencils included<br/>every month</span></div>
            <div className="plan-rule"></div>
            <ul><li>120 stencil generations per month</li><li>Advanced refinement controls</li><li>High-resolution exports</li><li>Priority generation queue</li></ul>
            <a className="button price-button" href="#sign-up">Choose Pro <ArrowRight size={16}/></a>
          </article>
          <article className="price-card plan-studio">
            <div className="plan-topline"><span className="price-name">Studio</span><span className="plan-fit">FOR BUSY STUDIOS</span></div>
            <p className="price-description">For busy studios that need more room for a steady flow of designs.</p>
            <div className="price-amount">$69<span> / month</span></div>
            <div className="stencil-quota"><strong>300</strong><span>stencils included<br/>every month</span></div>
            <div className="plan-rule"></div>
            <ul><li>300 stencil generations per month</li><li>All advanced refinement controls</li><li>High-resolution exports</li><li>Studio-ready workflow tools</li></ul>
            <a className="button price-button" href="#sign-up">Choose Studio <ArrowRight size={16}/></a>
          </article>
        </div>
        <p className="pricing-footnote"><ShieldCheck size={15}/> Try 2 stencil creations first. No credit card required.</p>
      </section>

      <section className="section-shell final-cta">
        <div className="cta-panel">
          <div className="cta-spark"><Sparkles size={22} /></div>
          <h2>{t.ctaTitle}</h2><p>{t.ctaText}</p>
          <a className="button button-light" href="#how-it-works">{t.ctaButton}<ArrowRight size={17} /></a>
          <div className="cta-decoration cta-decoration-one" /><div className="cta-decoration cta-decoration-two" />
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <div><Brand /><p>{t.footer}</p></div>
          <div className="footer-right"><span>{t.footerNote}</span><a href="#privacy">{t.privacy}</a><a href="#terms">{t.terms}</a><span>© {new Date().getFullYear()} STENZY</span></div>
        </div>
      </footer>
    </main>
  )
}
