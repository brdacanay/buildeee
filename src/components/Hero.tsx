import { asset } from '../lib/asset'

export default function Hero() {
  return (
    <section id="home" className="panel hero" aria-labelledby="hero-title" tabIndex={-1}>
      <img
        className="hero__bg"
        src={asset('images/hero-construction.jpg')}
        alt="Construction workers in hard hats reviewing plans in front of a multi-storey building under construction"
        width={1344}
        height={756}
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero__scrim" aria-hidden="true" />

      <h1 id="hero-title" className="hero__title">
        <span>Bringing Your</span>{' '}
        <span>Vision to Life,</span>{' '}
        <span>All Under One Roof!</span>
      </h1>

      <a className="hero__cta" href="#contact">
        Get in touch
      </a>
    </section>
  )
}
