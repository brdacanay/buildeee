import { asset } from '../lib/asset'
import { revealDelay } from '../lib/reveal'

export default function MissionVision() {
  return (
    <section
      id="mission"
      className="panel mission"
      aria-labelledby="mission-title"
      tabIndex={-1}
    >
      <div className="mission__stripe" aria-hidden="true" />

      <figure className="mission__photo" data-reveal>
        <img
          src={asset('images/mission-vision.jpg')}
          alt="A team meeting around a whiteboard in a bright office"
          width={1600}
          height={1075}
          loading="lazy"
          decoding="async"
        />
      </figure>

      <div className="mission__block mission__block--mission">
        <h2 id="mission-title" className="mission__title" data-reveal>
          Our Mission
        </h2>
        <p className="mission__text" data-reveal style={revealDelay(100)}>
          Our mission is to empower the AEC industry with a marketplace for sourcing products and
          services, plus specialized social media and property sales solutions. We strive to boost
          brand visibility, expand market reach, and drive growth for our partners while promoting
          collaboration across the industry.
        </p>
      </div>

      <div className="mission__block mission__block--vision">
        <h2 className="mission__title" data-reveal>
          Our Vision
        </h2>
        <p className="mission__text mission__text--vision" data-reveal style={revealDelay(100)}>
          Buildeee aims to be the leading global platform for the Architecture, Engineering, and
          Construction (AEC) industry, connecting businesses, suppliers, and professionals. We
          promote collaboration, innovation, and growth with advanced technology and integrated
          services, setting new standards for efficiency and accessibility.
        </p>
      </div>
    </section>
  )
}
