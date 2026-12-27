import { asset } from '../lib/asset'
import { revealDelay } from '../lib/reveal'

const contactItems = [
  {
    key: 'facebook',
    label: 'Buildeee on Facebook: @Buildeee (opens in a new tab)',
    href: 'https://www.facebook.com/Buildeee',
    external: true,
    icon: asset('images/icon-facebook.svg'),
    value: '@Buildeee',
    width: 84,
    height: 84,
  },
  {
    key: 'email',
    label: 'Email Buildeee at inquiry@buildeee.com',
    href: 'mailto:inquiry@buildeee.com',
    external: false,
    icon: asset('images/icon-email.png'),
    value: 'inquiry@buildeee.com',
    width: 800,
    height: 800,
  },
  {
    key: 'phone',
    label: 'Call Buildeee at 09923474372',
    href: 'tel:+639923474372',
    external: false,
    icon: asset('images/icon-phone.png'),
    value: '09923474372',
    width: 800,
    height: 727,
  },
  {
    key: 'website',
    label: 'Visit buildeee.com (opens in a new tab)',
    href: 'https://buildeee.com',
    external: true,
    icon: asset('images/icon-website.png'),
    value: 'buildeee.com',
    width: 800,
    height: 800,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="panel contact" aria-labelledby="contact-title" tabIndex={-1}>
      <figure className="contact__photo" data-reveal>
        <img
          src={asset('images/contact-crane.jpg')}
          alt="A tower crane rising beside a curved glass high-rise building"
          width={2400}
          height={1600}
          loading="lazy"
          decoding="async"
        />
      </figure>

      <div className="contact__panel">
        <h2 id="contact-title" className="contact__title" data-reveal>
          Connect with us!
        </h2>

        <ul className="contact__list">
          {contactItems.map((item, index) => (
            <li
              key={item.key}
              className={`contact__item contact__item--${item.key}`}
              data-reveal
              style={revealDelay(90 + index * 80)}
            >
              <a
                className="contact__link"
                href={item.href}
                aria-label={item.label}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <img
                  className="contact__icon"
                  src={item.icon}
                  alt=""
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  aria-hidden="true"
                />
                <span className={`contact__value contact__value--${item.key}`}>{item.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
