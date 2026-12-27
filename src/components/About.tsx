import { revealDelay } from '../lib/reveal'

export default function About() {
  return (
    <section id="about" className="panel about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="about__stripe" aria-hidden="true" />

      <h2 id="about-title" className="about__title" data-reveal>
        About Buildeee
      </h2>

      <p className="about__text about__text--one" data-reveal style={revealDelay(100)}>
        Buildeee emerged onto the scene in 2020 as a dynamic and innovative Business-to-Business
        platform tailored exclusively for the Architecture, Engineering, and Construction (AEC)
        industry. With a mission to revolutionize how construction products and services are
        sourced and connected, we quickly established ourselves as a pivotal player in the sector.
      </p>

      <p className="about__text about__text--two" data-reveal style={revealDelay(180)}>
        Buildeee offers a suite of value-added services designed to elevate our partners&apos;
        growth and market presence. We provide tailored social media management solutions that
        allow businesses to expand their digital footprint, while also offering property sales and
        leasing services. These integrated services are strategically designed to enhance our
        partners’ visibility, foster meaningful industry connections, and support the expansion of
        Buildeee’s reach to a wider audience.
      </p>
    </section>
  )
}
