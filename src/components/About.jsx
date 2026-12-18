import useReveal from './useReveal.js'
import { business } from '../data/businessInfo.js'

export default function About() {
  const ref = useReveal()
  const promo = business.promo
  const promoActive = promo && new Date() <= new Date(promo.endsOn + 'T23:59:59')
  return (
    <section className="section" id="about">
      <div className="container about reveal" ref={ref}>
        <div className="about-text">
          <p className="eyebrow">About the shop</p>
          <h2>Tattooing in Las Vegas, Nevada</h2>
          <p>
            {business.name} is a tattoo shop at {business.street} in {business.city}, Nevada. The
            gallery shows a range of work, including black and grey realism, traditional designs,
            colour pieces and fine-line work.
          </p>
          <p>
            Have a look at the photos, then call the shop to talk through your idea. The shop is listed
            as open 24 hours a day; see the opening hours below.
          </p>
          <ul className="tags">
            <li className="clay-sm">Tattoos</li>
            <li className="clay-sm">Open 24 hours</li>
          </ul>
          {promoActive && (
            <p className="promo clay-sm">{business.promo.text} · {business.promo.dates}</p>
          )}
        </div>
        <figure className="about-photo clay">
          <img src="/images/octopus.webp" width="663" height="768" loading="lazy"
               alt="Purple and blue colour octopus tattoo on an arm" />
        </figure>
      </div>
    </section>
  )
}
