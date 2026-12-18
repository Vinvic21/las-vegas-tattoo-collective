import { business, directionsHref } from '../data/businessInfo.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />
      <span className="blob b1" aria-hidden="true" />
      <span className="blob b2" aria-hidden="true" />
      <div className="container hero-inner">
        <p className="pill clay-sm">Tattoo shop · Las Vegas, Nevada</p>
        <h1>
          Las Vegas Tattoo Collective
          <span>LLC at Sick One Tattoo</span>
        </h1>
        <p className="lede">
          A tattoo shop on West Utah Avenue in Las Vegas, Nevada, open 24 hours. Call the shop to ask about your idea
          and availability, or stop by during opening hours.
        </p>
        <div className="actions">
          <a className="btn" href={business.phoneHref}>Call {business.phoneDisplay}</a>
          <a className="btn btn-ghost" href={directionsHref} target="_blank" rel="noopener noreferrer">Get directions</a>
        </div>
      </div>
      <a className="scroll-cue clay-sm" href="#about" aria-label="Scroll to about section">↓</a>
    </section>
  )
}
