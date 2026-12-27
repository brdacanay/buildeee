import { asset } from '../lib/asset'
import { revealDelay } from '../lib/reveal'

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="panel why" aria-labelledby="why-title" tabIndex={-1}>
      <div className="why__stripe" aria-hidden="true" />

      <h2 id="why-title" className="why__title" data-reveal>
        Why Choose Us?
      </h2>

      <p className="why__text" data-reveal style={revealDelay(80)}>
        <span className="why__lead">Why Choose Us?</span>{' '}
        <br />
        Choose Buildeee because we provide a complete one-stop solution — from sourcing to delivery
        — offering competitive market pricing through our wide supplier network, ensuring reliable
        and transparent transactions, and delivering start-to-end procurement support that saves
        you time and eliminates the hassle of dealing with multiple suppliers.
      </p>

      <div className="why__visual">
        <figure className="why__media" data-reveal style={revealDelay(120)}>
          <img
            src={asset('images/why-choose-us.jpg')}
            alt="A hand placing a wooden block marked with a check mark among blocks marked with crosses"
            width={1600}
            height={1067}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <img
          className="why__emblem"
          src={asset('images/buildeee-emblem.png')}
          alt=""
          width={367}
          height={366}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          data-reveal
          style={revealDelay(240)}
        />
      </div>
    </section>
  )
}
