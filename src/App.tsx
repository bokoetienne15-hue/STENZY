import { ArrowLeft, ArrowRight, Check, ImagePlus, Menu, MoveUpRight, Printer, ShieldCheck, SlidersHorizontal, Sparkles, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const galleryImages = ['/assets/IMG-20261209-WA4973.jpg']

const plans = [
  { name: 'Hobby', fit: 'A PLACE TO START', launchPrice: '$7', regularPrice: '$14', promotion: 'First month only', renewal: 'Then $14 / month', quota: '30', description: 'A reliable monthly allowance for exploring ideas and building a steady creative rhythm.', features: ['30 stencil generations per month', 'Essential refinement controls', 'High-resolution exports', 'Personal workspace'] },
  { name: 'Pro', fit: 'FOR REGULAR WORK', launchPrice: '$14.50', regularPrice: '$29', promotion: 'First month only', renewal: 'Then $29 / month', quota: '120', description: 'More room for working artists who prepare references throughout the week.', features: ['120 stencil generations per month', 'Advanced refinement controls', 'High-resolution exports', 'Priority generation queue'], featured: true },
  { name: 'Studio', fit: 'FOR BUSY STUDIOS', launchPrice: '$40', regularPrice: '$69', promotion: 'First 2 months', renewal: 'Then $69 / month', quota: '300', description: 'A larger monthly capacity for studios handling a consistent flow of designs.', features: ['300 stencil generations per month', 'All advanced refinement controls', 'High-resolution exports', 'Studio-ready workflow tools'] },
]

function Brand() {
  return <a className="brand" href="#" aria-label="STENZY home"><span className="brand-word">STENZY<span className="brand-dot">.</span></span></a>
}


function AuthPage() {
  const initialMode = new URLSearchParams(window.location.search).get('mode') === 'login' ? 'login' : 'signup'
  const [mode, setMode] = useState<'signup' | 'login'>(initialMode)
  const [notice, setNotice] = useState('')
  const isSignup = mode === 'signup'
  const changeMode = (next: 'signup' | 'login') => {
    setMode(next)
    setNotice('')
    window.history.replaceState({}, '', '/auth?mode=' + next)
  }
  return (
    <main className="auth-page">
      <header className="auth-header"><a className="auth-back" href="/" aria-label="Back"><ArrowLeft size={20} strokeWidth={2} /></a><a className="brand" href="/"><span className="brand-word">STENZY<span className="brand-dot">.</span></span></a></header>
      <section className="auth-layout">
        <div className="auth-intro"><span className="auth-eyebrow">YOUR CREATIVE WORKSPACE</span><h1>{isSignup ? 'Make room for your next idea.' : 'Welcome back.'}</h1><p>{isSignup ? 'Create your STENZY account and turn your references into stencil-ready artwork.' : 'Sign in to return to your STENZY workspace.'}</p><div className="auth-promise"><span>2 FREE STENCIL CREATIONS</span><span>NO CREDIT CARD REQUIRED</span></div></div>
        <div className="auth-card">
          <div className="auth-tabs"><button className={isSignup ? 'active' : ''} onClick={() => changeMode('signup')}>Create account</button><button className={!isSignup ? 'active' : ''} onClick={() => changeMode('login')}>Sign in</button></div>
          <h2>{isSignup ? 'Create your account' : 'Sign in to STENZY'}</h2><p className="auth-subtitle">{isSignup ? 'Start with two free stencil creations.' : 'Enter your details to continue.'}</p>
          <button className="google-auth" type="button" onClick={() => setNotice('Google sign-in will be available once Firebase Authentication is connected.')}><svg className="google-mark" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.91c-.58 2.96-2.26 5.48-4.73 7.18l7.66 5.94c4.47-4.13 7.14-10.2 7.14-17.59Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.86l-7.66-5.94c-2.13 1.43-4.86 2.28-8.24 2.28-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>Continue with Google</button>
          <div className="auth-divider"><span>OR CONTINUE WITH EMAIL</span></div>
          <form onSubmit={(event) => { event.preventDefault(); setNotice('Your form is ready. Real account creation and sign-in will activate once Firebase Authentication is connected.') }}>
            {isSignup && <label>Full name<input type="text" name="name" placeholder="Your name" autoComplete="name" required /></label>}
            <label>Email address<input type="email" name="email" placeholder="you@example.com" autoComplete="email" required /></label>
            <label>Password<input type="password" name="password" placeholder="At least 8 characters" autoComplete={isSignup ? 'new-password' : 'current-password'} minLength={8} required /></label>
            <button className="button button-primary auth-submit" type="submit">{isSignup ? 'Create account' : 'Sign in'} <ArrowRight size={16} /></button>
          </form>
          {notice && <p className="auth-notice" role="status">{notice}</p>}
          <p className="auth-switch">{isSignup ? 'Already have an account?' : 'New to STENZY?'} <button onClick={() => changeMode(isSignup ? 'login' : 'signup')}>{isSignup ? 'Sign in' : 'Create account'}</button></p>
          <p className="auth-legal">By continuing, you agree to our <a href="/terms">Terms</a> and <a href="/privacy">Privacy Policy</a>.</p>
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeImage, setActiveImage] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const showPreviousImage = () => setActiveImage((current) => (current - 1 + galleryImages.length) % galleryImages.length)
  const showNextImage = () => setActiveImage((current) => (current + 1) % galleryImages.length)
  const closeMenu = () => setMenuOpen(false)
  useEffect(() => {
    if (galleryImages.length < 2) return
    const interval = window.setInterval(() => setActiveImage((current) => (current + 1) % galleryImages.length), 3000)
    return () => window.clearInterval(interval)
  }, [activeImage])
  if (window.location.pathname === '/auth') return <AuthPage />
  const authSignup = '/auth?mode=signup'
  const authLogin = '/auth?mode=login'

  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <a href="#product" onClick={closeMenu}>Product</a>
            <a href="#studio" onClick={closeMenu}>For artists</a>
            <a href="#pricing" onClick={closeMenu}>Pricing</a>
            <a className="mobile-nav-signin" href={authLogin} onClick={closeMenu}>Sign in</a>
            <a className="mobile-nav-try" href={authSignup} onClick={closeMenu}>Try for free <ArrowRight size={15} /></a>
          </nav>
          <div className="header-actions">
            <a className="sign-in" href={authLogin}>Sign in</a>
            <a className="button button-small" href={authSignup}>Try for free <ArrowRight size={15} /></a>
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
            <a className="button button-primary" href={authSignup}>Try for free <ArrowRight size={17} /></a>
            <a className="text-link" href="#pricing">Explore plans <MoveUpRight size={16} /></a>
          </div>
          <div className="hero-note"><ShieldCheck size={16} /> Made to support the artist’s eye — never replace it.</div>
          <div className="free-stencils-note"><Sparkles size={17} /><span><strong>2 free stencil creations.</strong> No card. No trial. Start creating first.</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-index"><span>01 / THE TRANSFORMATION</span><span>STENZY WORKSPACE</span></div>
          <div className="transformation-frame"
            onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null }}
            onTouchEnd={(event) => {
              if (touchStartX.current === null || galleryImages.length < 2) return
              const delta = event.changedTouches[0].clientX - touchStartX.current
              if (Math.abs(delta) > 45) delta < 0 ? showNextImage() : showPreviousImage()
              touchStartX.current = null
            }}>
            <img className="transformation-image" src={galleryImages[activeImage]} alt="Tattoo reference artwork and clean black stencil result" />
            {galleryImages.length > 1 && <>
              <button className="gallery-arrow gallery-arrow-prev" type="button" aria-label="Previous image" onClick={showPreviousImage}><ArrowLeft size={18} /></button>
              <button className="gallery-arrow gallery-arrow-next" type="button" aria-label="Next image" onClick={showNextImage}><ArrowRight size={18} /></button>
              <div className="gallery-dots" aria-label="Choose an image">{galleryImages.map((image, index) => <button key={image} type="button" aria-label={`Show image ${index + 1}`} aria-pressed={index === activeImage} className={index === activeImage ? "active" : ""} onClick={() => setActiveImage(index)} />)}</div>
            </>}
            <div className="image-corner-note"><span className="corner-dot" /> STENCIL STUDY / {String(activeImage + 1).padStart(3, '0')}</div>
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
            {plans.map((plan) => (
              <article className={plan.featured ? 'price-card price-card-featured' : 'price-card'} key={plan.name}>
                {plan.featured && <div className="popular-ribbon">MOST POPULAR</div>}
                <div className="plan-topline"><span className="price-name">{plan.name}</span><span className="plan-fit">{plan.fit}</span></div>
                <p className="price-description">{plan.description}</p>
                <div className="price-pricing"><div className="price-promo-line"><span className="price-amount">{plan.launchPrice}</span><span className="price-regular-small">{plan.regularPrice} / month</span></div><span className="price-promo-duration">{plan.promotion} · introductory price</span><span className="price-renewal">{plan.renewal}</span></div>
                <div className="quota-panel"><div><strong>{plan.quota}</strong><span>stencils / month</span></div><span className="quota-caption">MONTHLY<br />GENERATIONS</span></div>
                <ul>{plan.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
                <a className="button price-button" href="#pricing">Choose {plan.name} <ArrowRight size={16} /></a>
                <span className="plan-footnote">Introductory offer · Renews at the price shown</span>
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
          <a className="button button-light" href={authSignup}>Try for free <ArrowRight size={17} /></a>
          <span className="cta-serial">STENZY / FROM IMAGE TO PERFECT STENCIL</span>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-shell footer-main">
          <div className="footer-brand-block"><Brand /><p>From Image to Perfect Stencil.</p><span>A considered workspace for tattoo artists who care about every line.</span></div>
          <div className="footer-links"><span className="footer-label">EXPLORE</span><a href="#product">Product</a><a href="#studio">For artists</a><a href="#pricing">Pricing</a></div>
          <div className="footer-links"><span className="footer-label">STENZY</span><a href={authSignup}>Try for free</a><a href={authLogin}>Sign in</a></div>
        </div>
        <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} STENZY. All rights reserved.</span><span>Made for the craft. Guided by the artist.</span></div>
      </footer>
    </main>
  )
}
