import { asset } from '../lib/asset'
import { revealDelay } from '../lib/reveal'

const products = [
  {
    title: (
      <>
        Solar Power System{' '}
        <br />
        Solutions
      </>
    ),
    image: asset('images/product-solar.jpg'),
    alt: 'Aerial view of solar panels covering the roof of a large commercial building',
    width: 1600,
    height: 872,
  },
  {
    title: (
      <>
        CCTV Products &amp;{' '}
        <br />
        Services
      </>
    ),
    image: asset('images/product-cctv.jpg'),
    alt: 'Security cameras and sensors set up next to a tablet showing a live CCTV feed',
    width: 1600,
    height: 1067,
  },
]

export default function OtherProducts() {
  return (
    <section
      id="products"
      className="panel products"
      aria-labelledby="products-title"
      tabIndex={-1}
    >
      <h2 id="products-title" className="products__title" data-reveal>
        Other Products
      </h2>

      <div className="products__grid">
        {products.map((product, index) => (
          <article
            key={index}
            className="product-card"
            data-reveal
            style={revealDelay(100 + index * 100)}
          >
            <div className="product-card__media">
              <img
                src={product.image}
                alt={product.alt}
                width={product.width}
                height={product.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <h3 className="product-card__title">{product.title}</h3>
          </article>
        ))}
      </div>
    </section>
  )
}
