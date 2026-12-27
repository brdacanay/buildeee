import { asset } from '../lib/asset'
import { revealDelay } from '../lib/reveal'

const services = [
  {
    title: (
      <>
        Material Canvassing &amp;{' '}
        <br />
        Sourcing
      </>
    ),
    image: asset('images/service-sourcing.jpg'),
    alt: 'Warehouse stocked with steel pipes, lumber and other construction materials',
    width: 1344,
    height: 756,
  },
  {
    title: (
      <>
        End-to-End Procurement{' '}
        <br />
        Support
      </>
    ),
    image: asset('images/service-procurement.jpg'),
    alt: 'Procurement specialist wearing a headset while working on a laptop',
    width: 1600,
    height: 1068,
  },
  {
    title: (
      <>
        Delivery &amp; Logistics{' '}
        <br />
        Coordination
      </>
    ),
    image: asset('images/service-logistics.jpg'),
    alt: 'Autonomous delivery robot carrying a parcel along a city street',
    width: 1600,
    height: 1067,
  },
]

export default function Services() {
  return (
    <section
      id="services"
      className="panel services"
      aria-labelledby="services-title"
      tabIndex={-1}
    >
      <h2 id="services-title" className="services__title" data-reveal>
        Services
      </h2>

      <p className="services__intro" data-reveal style={revealDelay(80)}>
        We specialize in canvassing, sourcing, and supplying construction materials based on our
        clients’ needs. Through our strong supplier network, we provide quality materials
        efficiently from inquiry to delivery. We also help contractors find the right materials
        and streamline the procurement process, making sourcing simple, cost-effective, and
        hassle-free.
      </p>

      <div className="services__grid">
        {services.map((service, index) => (
          <article
            key={index}
            className="service-card"
            data-reveal
            style={revealDelay(120 + index * 90)}
          >
            <div className="service-card__media">
              <img
                src={service.image}
                alt={service.alt}
                width={service.width}
                height={service.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <h3 className="service-card__title">{service.title}</h3>
          </article>
        ))}
      </div>
    </section>
  )
}
