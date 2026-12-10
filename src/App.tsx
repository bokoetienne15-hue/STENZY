import { ArrowRight, Check, ImagePlus, Menu, MoveUpRight, Printer, ScanLine, ShieldCheck, SlidersHorizontal, Sparkles, X } from 'lucide-react'
import { useState } from 'react'

const plans = [
  { name: 'Hobby', fit: 'A PLACE TO START', price: '$14', quota: '30', description: 'A reliable monthly allowance for exploring ideas and building a steady creative rhythm.', features: ['30 stencil generations per month', 'Essential refinement controls', 'High-resolution exports', 'Personal workspace'] },
  { name: 'Pro', fit: 'FOR REGULAR WORK', price: '$29', quota: '120', description: 'More room for working artists who prepare references throughout the week.', features: ['120 stencil generations per month', 'Advanced refinement controls', 'High-resolution exports', 'Priority generation queue'], featured: true },
  { name: 'Studio', fit: 'FOR BUSY STUDIOS', price: '$69', quota: '300', description: 'A larger monthly capacity for studios handling a consistent flow of designs.', features: ['300 stencil generations per month', 'All advanced refinement controls', 'High-resolution exports', 'Studio-ready workflow tools'] },
]

function Brand() {
  return <a className="brand" href="#" aria-label="STENZY home"><span className="brand-word">STENZY<span className="brand-dot">.</span></span></a>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <a href="#product" onClick={closeMenu}>Product</a>
            <a href="#studio" onClick={closeMenu}>For artists</a>
            <a href="#pricing" onClick={closeMenu}>Pricing</a>
          </nav>
          <div className="header-actions">
            <a className="sign-in" href="#pricing">Sign in</a>
            <a className="button button-small" href="#pricing">Try for free <ArrowRight size={15} /></a>
          </div>
          <button className="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <section className="hero section-shell" id="product">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> A MORE CONSIDERED WAY TO CREATE STENCILS</div>
          <h1>Your reference.<br /><span>A stencil, ready for skin.</span></h1>
          <p className="hero-description">Turn portraits, drawings and tattoo references into clean stencil artwork. Shape the linework, keep the details that matter and prepare your next idea for the studio.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#pricing">Try for free <ArrowRight size={17} /></a>
            <a className="text-link" href="#pricing">Explore plans <MoveUpRight size={16} /></a>
          </div>
          <div className="hero-note"><ShieldCheck size={16} /> Made to support the artist’s eye — never replace it.</div>
          <div className="free-stencils-note"><Sparkles size={17} /><span><strong>2 free stencil creations.</strong> No card. No trial. Start creating first.</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-index"><span>01 / THE TRANSFORMATION</span><span>STENZY WORKSPACE</span></div>
          <div className="transformation-frame">
            <img className="transformation-image" src="/assets/IMG-20261209-WA4973.jpg" alt="Tattoo reference artwork and clean black stencil result" />
            <div className="image-corner-note"><span className="corner-dot" /> STENCIL STUDY / 001</div>
          </div>
          <div className="visual-caption"><span>FROM REFERENCE</span><span className="caption-line" /><span>TO STENCIL</span></div>
        </div>
      </section>

      <section className="statement-band">
        <div className="section-shell statement-inner">
          <p>GOOD STENCIL WORK STARTS WITH <span>GOOD JUDGEMENT.</span></p>
          <span className="statement-side">YOUR ART. YOUR DECISIONS.</span>
        </div>
      </section>

      <section className="editorial-section section-shell" id="studio">
        <div className="editorial-intro">
          <div className="eyebrow"><span className="eyebrow-line" /> BUILT AROUND THE ARTIST</div>
          <h2>The reference is only the beginning.</h2>
          <p>A useful stencil does more than trace an image. It gives you a clearer starting point while leaving the artistic decisions where they belong: in your hands.</p>
        </div>
        <div className="editorial-feature">
          <div className="editorial-image-wrap">
            <img src="/assets/IMG-20261209-WA4973.jpg" alt="Detailed black tattoo stencil artwork on a clean light background" />
            <span className="image-index">FIG. 01 — LINEWORK STUDY</span>
          </div>
          <div className="editorial-copy">
            <span className="section-number">01 — KEEP THE CHARACTER</span>
            <h3>Hold on to what makes the image yours.</h3>
            <p>Facial features, lettering, silhouettes and defining shapes deserve attention. Start from the reference, then review the result with the eye of an artist.</p>
            <div className="editorial-rule" />
            <span className="editorial-foot">A CLEARER STARTING POINT. NOT A SHORTCUT FOR YOUR CRAFT.</span>
          </div>
        </div>
      </section>

      <section className="capabilities-section">
        <div className="section-shell">
          <div className="capabilities-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> MADE FOR THE WORK THAT MATTERS</div><h2>Details first.<br /><span>Always.</span></h2></div>
            <p>From the first upload to the final transfer, keep the process focused on the artwork — not a pile of unnecessary tools.</p>
          </div>
          <div className="capability-list">
            <article className="capability-row"><div className="capability-icon"><ImagePlus size={22} /></div><div className="capability-main"><span>01 / START WITH YOUR IMAGE</span><h3>Bring the reference that inspires you.</h3><p>Portraits, drawings and tattoo concepts can all become a starting point for your stencil direction.</p></div><div className="capability-aside">UPLOAD<br />YOUR SOURCE</div></article>
            <article className="capability-row"><div className="capability-icon"><SlidersHorizontal size={22} /></div><div className="capability-main"><span>02 / FIND THE RIGHT LINE</span><h3>Give the design its own visual language.</h3><p>Move toward fine linework, stronger contours or controlled shading, then inspect the details before you commit.</p></div><div className="capability-aside">SHAPE<br />THE DETAIL</div></article>
            <article className="capability-row"><div className="capability-icon"><Printer size={22} /></div><div className="capability-main"><span>03 / PREPARE YOUR TRANSFER</span><h3>Make the next studio step clearer.</h3><p>Review the artwork and prepare a clean direction for your transfer workflow and print setup.</p></div><div className="capability-aside">REVIEW<br />AND PREPARE</div></article>
          </div>
        </div>
      </section>

      <section className="workflow-strip section-shell">
        <div className="workflow-strip-heading"><span className="eyebrow"><span className="eyebrow-line" /> A SIMPLE WORKFLOW</span><h2>Less busywork.<br />More time for the art.</h2></div>
        <div className="workflow-steps">
          <div><span>01</span><strong>Upload</strong><p>Choose your reference.</p></div>
          <div><span>02</span><strong>Generate</strong><p>Find your stencil direction.</p></div>
          <div><span>03</span><strong>Refine</strong><p>Review the important details.</p></div>
          <div><span>04</span><strong>Prepare</strong><p>Get ready for the studio.</p></div>
        </div>
      </section>

      <section className="pricing-section" id="pricing">
        <div className="section-shell">
          <div className="pricing-heading">
            <div className="eyebrow"><span className="eyebrow-line" /> STRAIGHTFORWARD MONTHLY PLANS</div>
            <h2>Room to create.<br /><span>At your pace.</span></h2>
            <p>Start with two free stencil creations. When you need more, choose the monthly capacity that fits your practice.</p>
          </div>
          <div className="pricing-grid">
            {plans.map((plan, index) => (
              <article className={plan.featured ? 'price-card price-card-featured' : 'price-card'} key={plan.name}>
                {plan.featured && <div className="popular-ribbon">MOST POPULAR</div>}
                <div className="plan-topline"><span className="price-name">{plan.name}</span><span className="plan-fit">{plan.fit}</span></div>
                <p className="price-description">{plan.description}</p>
                <div className="price-amount">{plan.price}<span> / month</span></div>
                <div className="quota-panel"><div><strong>{plan.quota}</strong><span>stencils / month</span></div><span className="quota-caption">MONTHLY<br />GENERATIONS</span></div>
                <ul>{plan.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
                <a className="button price-button" href="#pricing">Choose {plan.name} <ArrowRight size={16} /></a>
                <span className="plan-footnote">Monthly plan · Cancel anytime</span>
              </article>
            ))}
          </div>
          <p className="pricing-footnote"><ShieldCheck size={15} /> 2 free stencil creations to start. No credit card required.</p>
        </div>
      </section>

      <section className="final-cta section-shell">
        <div className="cta-panel">
          <div className="cta-kicker">YOUR NEXT IDEA STARTS HERE</div>
          <h2>Give every reference<br />a better starting point.</h2>
          <p>Explore a more considered way to prepare tattoo stencil artwork.</p>
          <a className="button button-light" href="#pricing">Try for free <ArrowRight size={17} /></a>
          <span className="cta-serial">STENZY / FROM IMAGE TO PERFECT STENCIL</span>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-shell footer-main">
          <div className="footer-brand-block"><Brand /><p>From Image to Perfect Stencil.</p><span>A considered workspace for tattoo artists who care about every line.</span></div>
          <div className="footer-links"><span className="footer-label">EXPLORE</span><a href="#product">Product</a><a href="#studio">For artists</a><a href="#pricing">Pricing</a></div>
          <div className="footer-links"><span className="footer-label">STENZY</span><a href="#pricing">Try for free</a><a href="#pricing">Sign in</a></div>
        </div>
        <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} STENZY. All rights reserved.</span><span>Made for the craft. Guided by the artist.</span></div>
      </footer>
    </main>
  )
}
