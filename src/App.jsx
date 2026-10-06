import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

const products = [
  {
    id: 1,
    name: 'Tocadiscos Orbit',
    category: 'Audio',
    price: 189,
    label: 'Favorito',
    image:
      'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=900&q=85',
    description: 'Sonido cálido, diseño atemporal.',
  },
  {
    id: 2,
    name: 'Vinilo · Blue Note',
    category: 'Vinilos',
    price: 32,
    label: 'Edición especial',
    image:
      'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=900&q=85',
    description: 'Una joya para escuchar sin prisa.',
  },
  {
    id: 3,
    name: 'Auriculares Studio',
    category: 'Audio',
    price: 95,
    label: '',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
    description: 'Tu rincón favorito, donde estés.',
  },
  {
    id: 4,
    name: 'Altavoz Weekend',
    category: 'Audio',
    price: 68,
    label: 'Nuevo',
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',
    description: 'Pequeño formato, gran personalidad.',
  },
  {
    id: 5,
    name: 'Kit de limpieza',
    category: 'Accesorios',
    price: 24,
    label: '',
    image:
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=900&q=85',
    description: 'Cuida tus discos como se merecen.',
  },
  {
    id: 6,
    name: 'Bolsa para vinilos',
    category: 'Accesorios',
    price: 29,
    label: 'Hecho para durar',
    image:
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85',
    description: 'Lleva tu colección a todas partes.',
  },
]

const categories = ['Todo', 'Audio', 'Vinilos', 'Accesorios']

function Icon({ name, size = 20 }) {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'bag') {
    return (
      <svg {...shared}>
        <path d="M5 8h14l1 12H4L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </svg>
    )
  }
  if (name === 'search') {
    return (
      <svg {...shared}>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4 4" />
      </svg>
    )
  }
  if (name === 'play') {
    return (
      <svg {...shared} fill="currentColor" stroke="none">
        <path d="M8 5.8c0-.8.9-1.3 1.6-.9l9.1 5.5a1.8 1.8 0 0 1 0 3.1l-9.1 5.5a1.1 1.1 0 0 1-1.6-.9V5.8Z" />
      </svg>
    )
  }
  if (name === 'pause') {
    return (
      <svg {...shared} fill="currentColor" stroke="none">
        <rect x="6" y="5" width="4.5" height="14" rx="1" />
        <rect x="13.5" y="5" width="4.5" height="14" rx="1" />
      </svg>
    )
  }
  if (name === 'close') {
    return (
      <svg {...shared}>
        <path d="m18 6-12 12M6 6l12 12" />
      </svg>
    )
  }
  if (name === 'arrow') {
    return (
      <svg {...shared}>
        <path d="M5 12h14m-6-6 6 6-6 6" />
      </svg>
    )
  }
  if (name === 'minus') {
    return (
      <svg {...shared}>
        <path d="M5 12h14" />
      </svg>
    )
  }
  if (name === 'plus') {
    return (
      <svg {...shared}>
        <path d="M12 5v14m-7-7h14" />
      </svg>
    )
  }
  return null
}

function App() {
  const [category, setCategory] = useState('Todo')
  const [search, setSearch] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(75)
  const [radioError, setRadioError] = useState('')
  const [notice, setNotice] = useState('')
  const audioRef = useRef(null)

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100
  }, [volume])

  const visibleProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory =
          category === 'Todo' || product.category === category
        const matchesSearch = product.name
          .toLocaleLowerCase('es')
          .includes(search.trim().toLocaleLowerCase('es'))
        return matchesCategory && matchesSearch
      }),
    [category, search],
  )

  const cartItems = products.filter((product) => cart[product.id])
  const cartCount = cartItems.reduce((total, item) => total + cart[item.id], 0)
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * cart[item.id],
    0,
  )

  function addToCart(product) {
    setCart((current) => ({
      ...current,
      [product.id]: (current[product.id] || 0) + 1,
    }))
    setNotice(`${product.name} se añadió a tu bolsa`)
    window.setTimeout(() => setNotice(''), 2600)
  }

  function changeQuantity(productId, change) {
    setCart((current) => {
      const nextQuantity = (current[productId] || 0) + change
      if (nextQuantity <= 0) {
        const next = { ...current }
        delete next[productId]
        return next
      }
      return { ...current, [productId]: nextQuantity }
    })
  }

  async function toggleRadio() {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      setRadioError('')
      return
    }

    setRadioError('')
    try {
      await audio.play()
      setIsPlaying(true)
    } catch {
      setIsPlaying(false)
      setRadioError('No pudimos conectar. Inténtalo de nuevo en un momento.')
    }
  }

  return (
    <main>
      <div className="announcement">
        <span>Envío gratis en pedidos desde 75 €</span>
        <span className="announcement-note">Música para todos los días ♡</span>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Online Shoppy, inicio">
          Online Shoppy<span>®</span>
        </a>
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#tienda">Tienda</a>
          <a href="#radio">La radio</a>
          <a href="#nosotros">Nuestra historia</a>
        </nav>
        <div className="header-actions">
          <button
            className="icon-button search-toggle"
            type="button"
            aria-label="Buscar productos"
            onClick={() => setSearchOpen((open) => !open)}
          >
            <Icon name="search" />
          </button>
          <button
            className="bag-button"
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Abrir bolsa, ${cartCount} productos`}
          >
            <Icon name="bag" />
            <span>Bolsa</span>
            <span className="bag-count">{cartCount}</span>
          </button>
        </div>
      </header>

      {searchOpen && (
        <form className="search-bar" onSubmit={(event) => event.preventDefault()}>
          <Icon name="search" size={18} />
          <input
            autoFocus
            aria-label="Buscar en la tienda"
            placeholder="¿Qué estás buscando?"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button
            type="button"
            className="search-close"
            aria-label="Cerrar búsqueda"
            onClick={() => {
              setSearchOpen(false)
              setSearch('')
            }}
          >
            <Icon name="close" size={18} />
          </button>
        </form>
      )}

      <section className="hero" id="inicio">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=2000&q=90"
          alt="Persona disfrutando de la música con auriculares"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">OBJETOS PARA ESCUCHAR Y SENTIR</p>
          <h1>La vida suena<br />mejor en estéreo.</h1>
          <p className="hero-copy">
            Música, objetos bonitos y hallazgos que te acompañan.
          </p>
          <a className="button button-light" href="#tienda">
            Explora la tienda <Icon name="arrow" size={18} />
          </a>
        </div>
        <div className="hero-stamp" aria-label="Curado con amor">
          <span>CURADO</span>
          <span>CON AMOR</span>
          <span className="stamp-star">✳</span>
        </div>
        <div className="hero-caption">BUEN SONIDO, BUENOS DÍAS — DESDE 2021</div>
      </section>

      <section className="intro-strip" id="nosotros">
        <p>Un pequeño universo para grandes amantes de la música.</p>
        <span>Descubre tu próximo favorito <span aria-hidden="true">↘</span></span>
      </section>

      <section className="shop-section" id="tienda">
        <div className="section-heading">
          <div>
            <p className="eyebrow">NUESTRA SELECCIÓN</p>
            <h2>Pequeños placeres.</h2>
          </div>
          <a href="#radio" className="text-link">
            Escucha mientras exploras <Icon name="arrow" size={17} />
          </a>
        </div>

        <div className="shop-toolbar">
          <div className="category-tabs" role="group" aria-label="Filtrar productos">
            {categories.map((item) => (
              <button
                className={category === item ? 'category-tab active' : 'category-tab'}
                type="button"
                key={item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <span className="results-count">{visibleProducts.length} productos</span>
        </div>

        {visibleProducts.length > 0 ? (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {product.label && <span className="product-label">{product.label}</span>}
                  <button
                    className="quick-add"
                    type="button"
                    onClick={() => addToCart(product)}
                    aria-label={`Añadir ${product.name} a la bolsa`}
                  >
                    <Icon name="plus" size={19} />
                  </button>
                </div>
                <div className="product-info">
                  <div>
                    <p className="product-category">{product.category}</p>
                    <h3>{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                  </div>
                  <span className="product-price">{product.price} €</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <p>No encontramos productos con “{search}”.</p>
            <button type="button" onClick={() => setSearch('')}>Ver toda la tienda</button>
          </div>
        )}
      </section>

      <section className="radio-feature" id="radio">
        <div className="radio-art">
          <div className="radio-orbit orbit-one" />
          <div className="radio-orbit orbit-two" />
          <div className="radio-record">
            <span className="record-label">SHOPPY<br />RADIO</span>
          </div>
          <span className="radio-spark spark-one">✳</span>
          <span className="radio-spark spark-two">✳</span>
          <span className="radio-art-note">TUNE IN<br />AND SLOW DOWN</span>
        </div>
        <div className="radio-copy">
          <p className="eyebrow">LA BANDA SONORA DE ONLINE SHOPPY</p>
          <h2>Una radio para<br />quedarte un rato.</h2>
          <p>
            Selección continua de soul, jazz, indie y esas canciones que
            aparecen justo cuando las necesitas.
          </p>
          <button className="button button-dark" type="button" onClick={toggleRadio}>
            {isPlaying ? <Icon name="pause" size={18} /> : <Icon name="play" size={18} />}
            {isPlaying ? 'Pausar Shoppy Radio' : 'Escuchar Shoppy Radio'}
          </button>
          {radioError && <p className="radio-error" role="alert">{radioError}</p>}
          <span className="radio-live"><i /> EN DIRECTO · FIP RADIO</span>
        </div>
      </section>

      <section className="newsletter">
        <p className="eyebrow">UNA NOTA DE VEZ EN CUANDO</p>
        <h2>Buenas cosas, en tu bandeja.</h2>
        <p>Novedades, playlists y pequeñas recomendaciones. Sin ruido.</p>
        <form
          className="newsletter-form"
          onSubmit={(event) => {
            event.preventDefault()
            setNotice('La suscripción estará disponible muy pronto.')
            event.currentTarget.reset()
            window.setTimeout(() => setNotice(''), 3000)
          }}
        >
          <input type="email" placeholder="Tu correo electrónico" required aria-label="Tu correo electrónico" />
          <button type="submit" aria-label="Suscribirme">
            <Icon name="arrow" size={20} />
          </button>
        </form>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#inicio">Online Shoppy<span>®</span></a>
        <span>Hecho para escuchar mejor. © 2026 Online Shoppy.</span>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>

      <div className="radio-player" aria-label="Reproductor de radio">
        <audio
          ref={audioRef}
          src="https://icecast.radiofrance.fr/fip-hifi.aac"
          preload="none"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => {
            setIsPlaying(false)
            setRadioError('La emisión no está disponible ahora mismo.')
          }}
        />
        <button
          className="player-button"
          type="button"
          onClick={toggleRadio}
          aria-label={isPlaying ? 'Pausar radio' : 'Reproducir radio'}
        >
          <Icon name={isPlaying ? 'pause' : 'play'} size={18} />
        </button>
        <div className="player-info">
          <strong>SHOPPY RADIO</strong>
          <span>{isPlaying ? 'En directo · FIP Radio' : 'Tu compañía musical'}</span>
        </div>
        <div className={isPlaying ? 'sound-bars playing' : 'sound-bars'} aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>
        <label className="volume-control">
          <span className="sr-only">Volumen</span>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(event) => {
              const nextVolume = Number(event.target.value)
              setVolume(nextVolume)
              if (audioRef.current) audioRef.current.volume = nextVolume / 100
            }}
          />
        </label>
        <a className="player-link" href="#radio">Sobre la radio <Icon name="arrow" size={15} /></a>
      </div>

      {notice && <div className="toast-notice" role="status">{notice}</div>}

      {cartOpen && (
        <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
          <aside
            className="cart-drawer"
            aria-label="Tu bolsa"
            aria-modal="true"
            role="dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-heading">
              <div>
                <p className="eyebrow">TU SELECCIÓN</p>
                <h2>Tu bolsa <span>({cartCount})</span></h2>
              </div>
              <button
                type="button"
                className="icon-button"
                aria-label="Cerrar bolsa"
                onClick={() => setCartOpen(false)}
              >
                <Icon name="close" />
              </button>
            </div>
            {cartItems.length ? (
              <>
                <div className="cart-items">
                  {cartItems.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt="" />
                      <div className="cart-item-details">
                        <h3>{item.name}</h3>
                        <span>{item.price} €</span>
                        <div className="quantity-control">
                          <button
                            type="button"
                            aria-label={`Quitar una unidad de ${item.name}`}
                            onClick={() => changeQuantity(item.id, -1)}
                          >
                            <Icon name="minus" size={14} />
                          </button>
                          <span>{cart[item.id]}</span>
                          <button
                            type="button"
                            aria-label={`Añadir una unidad de ${item.name}`}
                            onClick={() => changeQuantity(item.id, 1)}
                          >
                            <Icon name="plus" size={14} />
                          </button>
                        </div>
                      </div>
                      <strong>{item.price * cart[item.id]} €</strong>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <p><span>Subtotal</span><strong>{subtotal} €</strong></p>
                  <small>Impuestos incluidos. Envío calculado al finalizar.</small>
                  <button
                    type="button"
                    className="button button-dark checkout-button"
                    onClick={() => {
                      setNotice('¡Gracias! El pago estará disponible muy pronto.')
                      setCartOpen(false)
                      window.setTimeout(() => setNotice(''), 3000)
                    }}
                  >
                    Continuar al pago <Icon name="arrow" size={17} />
                  </button>
                </div>
              </>
            ) : (
              <div className="empty-cart">
                <span className="empty-cart-icon"><Icon name="bag" size={28} /></span>
                <h3>Tu bolsa está esperando.</h3>
                <p>Encuentra algo que te haga sentir la música.</p>
                <button
                  type="button"
                  className="button button-dark"
                  onClick={() => setCartOpen(false)}
                >
                  Explorar la tienda <Icon name="arrow" size={17} />
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </main>
  )
}

export default App
