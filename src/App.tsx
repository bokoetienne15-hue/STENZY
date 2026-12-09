import { ArrowRight, Download, ImagePlus, Layers3, Menu, MoveUpRight, ScanLine, ShieldCheck, Sparkles, WandSparkles, X } from 'lucide-react'
import { useState } from 'react'

const t = {
    navProduct: 'Platform', navHow: 'How it works', navArtists: 'For artists',
    signIn: 'Sign in', getStarted: 'Try it free',
    eyebrow: 'A MORE THOUGHTFUL TATTOO STENCIL WORKSPACE',
    titleA: 'A stencil', titleB: 'made for the skin.', titleC: '' ,
    description: 'From Image to Perfect Stencil. Turn portraits, drawings and tattoo references into precise stencil drafts, then refine every detail before you print.' ,
    primary: 'Start your free trial', secondary: 'See pricing',
    note: 'Your artwork stays yours. Your eye stays in control.',
    previewLabel: 'FROM REFERENCE TO STENCIL', original: 'Original', result: 'Stencil preview',
    ready: 'READY TO REFINE', precision: 'Your eye is the final tool',
    precisionText: 'Technology should support the artist, never replace their judgement. Review every detail before preparing your stencil.',
    howEyebrow: 'A SIMPLE WORKFLOW', howTitle: 'From image to perfect stencil.',
    howText: 'A focused workflow that keeps the artist in control at every step.',
    step1: 'Upload your image', step1Text: 'Start with a portrait, illustration or tattoo reference.',
    step2: 'Shape your stencil', step2Text: 'Choose a line style and tune the level of detail for your design.',
    step3: 'Refine and print', step3Text: 'Review the result, make adjustments and prepare your print file.',
    featureEyebrow: 'BUILT FOR THE CRAFT', featureTitle: 'More control. Less busywork.',
    feature1: 'Faithful to the reference', feature1Text: 'A workflow designed to preserve important shapes, lettering and facial details.',
    feature2: 'Your lines, your style', feature2Text: 'Explore fine lines, bold contours and controlled shading.',
    feature3: 'Print-ready exports', feature3Text: 'Prepare high-resolution files with practical print dimensions.',
    ctaTitle: 'Make room for better work.',
    ctaText: 'Bring your reference and discover a more considered way to prepare your stencil artwork.',
    ctaButton: 'Explore the workflow',
    footer: 'From Image to Perfect Stencil.', footerNote: 'A focused stencil workspace for professional tattoo artists.',
    privacy: 'Privacy', terms: 'Terms',
  }

function Brand() {
  return <a className="brand" href="#" aria-label="STENZY home"><span className="brand-symbol"><ScanLine size={19} strokeWidth={2.4} /></span><span>stenzy<span className="brand-period">.</span></span></a>
}

function StencilArtwork({ ready }: { ready: string }) {
  return (
    <div className="artwork-stage" aria-label="Illustrative portrait stencil preview">
      <div className="artwork-paper">
        <div className="paper-topline"><span>STENZY / STUDY 024</span><span>01 — 03</span></div>
        <svg className="portrait-svg" viewBox="0 0 360 390" role="img" aria-label="Stylized line-art portrait">
          <path d="M91 164 C78 90 127 35 187 36 C259 36 291 94 273 172 L264 232 C252 295 222 337 177 345 C126 339 95 292 88 230 Z" fill="#f0f2f6" />
          <path d="M90 160 C79 92 118 43 181 35 C244 28 287 75 278 150" fill="none" stroke="#182235" strokeWidth="3.2" strokeLinecap="round"/>
          <path d="M89 147 C107 97 145 83 181 79 C218 77 249 92 274 126" fill="none" stroke="#182235" strokeWidth="2.1"/>
          <path d="M103 159 C104 128 128 111 153 111 M160 108 C188 94 222 105 239 124 M247 132 C261 146 265 165 261 181" fill="none" stroke="#182235" strokeWidth="2"/>
          <path d="M107 165 C95 187 99 217 109 237 C115 259 125 282 141 300 C151 314 164 324 179 329 C197 327 216 312 228 294 C245 269 255 235 258 204" fill="none" stroke="#182235" strokeWidth="2.4" strokeLinecap="round"/>
          <path d="M113 180 C126 166 145 164 159 174 M196 174 C214 161 237 167 248 181" fill="none" stroke="#182235" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M119 187 C131 183 143 185 151 191 M204 190 C216 182 231 184 241 191" fill="none" stroke="#182235" strokeWidth="2.2" strokeLinecap="round"/>
          <path d="M127 197 L150 198 M211 198 L235 198" stroke="#182235" strokeWidth="3" strokeLinecap="round"/>
          <path d="M179 187 C174 214 166 234 166 244 C170 252 181 254 192 249" fill="none" stroke="#182235" strokeWidth="2.1" strokeLinecap="round"/>
          <path d="M151 271 C167 281 194 283 211 268 M158 277 C175 290 195 290 205 280" fill="none" stroke="#182235" strokeWidth="2.4" strokeLinecap="round"/>
          <path d="M140 302 C151 326 165 341 180 344 C199 338 215 320 224 298" fill="none" stroke="#182235" strokeWidth="2"/>
          <path d="M78 388 C85 350 111 326 143 316 M216 315 C253 326 275 351 282 388" fill="none" stroke="#182235" strokeWidth="2.5"/>
          <path d="M99 153 C91 126 101 88 122 68 M256 101 C273 126 279 150 273 171" fill="none" stroke="#182235" strokeWidth="1.3" opacity=".65"/>
          <path d="M119 213 L133 219 M122 225 L138 231 M224 218 L240 211 M220 231 L235 225 M145 246 L155 250 M207 246 L217 241" stroke="#182235" strokeWidth="1.2" opacity=".65"/>
          <path d="M157 302 C171 311 193 311 207 299 M169 319 L193 319" fill="none" stroke="#182235" strokeWidth="1.3" opacity=".75"/>
        </svg>
        <div className="paper-footer"><span>FINE LINE / PORTRAIT</span><span>STENZY STUDIO</span></div>
      </div>
      <div className="floating-chip"><span className="chip-dot" />{ready}</div>
      <div className="artwork-orbit orbit-one" /><div className="artwork-orbit orbit-two" />
    </div>
  )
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
          <div className="eyebrow"><span className="eyebrow-mark"><Sparkles size={13} /></span>{t.eyebrow}</div>
          <h1>{t.titleA}<br /><span>{t.titleB}</span> {t.titleC}</h1>
          <p className="hero-description">{t.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#pricing">{t.primary}<ArrowRight size={17} /></a>
            <a className="text-link" href="#pricing">{t.secondary}<MoveUpRight size={16} /></a>
          </div>
          <div className="hero-note"><ShieldCheck size={16} />{t.note}</div>
        </div>
        <div className="hero-visual">
          <div className="visual-label">{t.previewLabel}</div>
          <StencilArtwork ready={t.ready} />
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
        <div className="section-heading">
          <div className="eyebrow">SIMPLE, STUDIO-READY PLANS</div>
          <h2>Choose the room you need to create.</h2>
          <p>Start with the tools that fit your workflow. Upgrade as your stencil work grows.</p>
        </div>
        <div className="pricing-grid">
          <article className="price-card">
            <span className="price-name">Hobby</span><p className="price-description">For artists exploring a smarter stencil workflow.</p>
            <div className="price-amount">$14<span>/ month</span></div>
            <div className="trial-note">7-day free trial · Card required to start</div>
            <ul><li>AI stencil generation</li><li>Core refinement tools</li><li>High-resolution downloads</li></ul>
            <a className="button button-primary price-button" href="#sign-up">Start 7-day free trial <ArrowRight size={16}/></a>
            <p className="billing-note">After the trial, $14/month. Cancel before the trial ends to avoid being charged. Checkout is not active yet.</p>
          </article>
          <article className="price-card price-card-featured">
            <span className="price-name">Pro</span><p className="price-description">For working tattoo artists who need more control.</p>
            <div className="price-amount">$29<span>/ month</span></div>
            <ul><li>Everything in Hobby</li><li>Advanced stencil controls</li><li>More monthly generations</li><li>Priority processing</li></ul>
            <a className="button button-primary price-button" href="#sign-up">Coming soon</a>
            <p className="billing-note">Plan preview. Subscription checkout is not active yet.</p>
          </article>
          <article className="price-card">
            <span className="price-name">Studio</span><p className="price-description">For studios and high-volume creative workflows.</p>
            <div className="price-amount">$69<span>/ month</span></div>
            <ul><li>Everything in Pro</li><li>Studio workflow tools</li><li>Highest generation allowance</li><li>Team-ready workspace features</li></ul>
            <a className="button button-dark price-button" href="#sign-up">Coming soon</a>
            <p className="billing-note">Plan preview. Subscription checkout is not active yet.</p>
          </article>
        </div>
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
