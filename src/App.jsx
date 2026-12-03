import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { products as allProducts } from './data/products'
import Icon from './components/Icon'
import SiteHeader from './components/SiteHeader'
import ProductCatalog from './components/ProductCatalog'
import { HeroSection, Newsletter, RadioFeature, RadioPlayer, SearchBar, SiteFooter } from './components/StoreSections'

function CartDrawer({ items, cart, subtotal, checkoutOpen, setCheckoutOpen, orderNumber, onClose, onQuantityChange, onPlaceOrder }) {
  const count = items.reduce((total, item) => total + cart[item.id], 0)
  return <div className="drawer-backdrop" onClick={onClose}><aside className="cart-drawer" aria-label="Tu bolsa" aria-modal="true" role="dialog" aria-labelledby="cart-title" onClick={(event) => event.stopPropagation()}>
    <div className="drawer-heading"><div><p className="eyebrow">{orderNumber ? 'PEDIDO REGISTRADO' : checkoutOpen ? 'DATOS DE ENTREGA' : 'TU SELECCIÓN'}</p><h2 id="cart-title">{orderNumber ? '¡Gracias!' : checkoutOpen ? 'Finalizar compra' : 'Tu bolsa'}{!checkoutOpen && !orderNumber && <span> ({count})</span>}</h2></div><button type="button" className="icon-button" aria-label="Cerrar bolsa" onClick={onClose}><Icon name="close" /></button></div>
    {orderNumber ? <div className="order-confirmation" role="status"><span className="empty-cart-icon"><Icon name="bag" size={28} /></span><h3>Tu pedido está listo.</h3><p>Referencia de demostración: <strong>{orderNumber}</strong></p><p>No se realizó ningún cobro ni se envió información a un servidor.</p><button type="button" className="button button-dark" onClick={onClose}>Seguir explorando <Icon name="arrow" size={17} /></button></div> : !items.length ? <div className="empty-cart"><span className="empty-cart-icon"><Icon name="bag" size={28} /></span><h3>Tu bolsa está esperando.</h3><p>Encuentra algo que te haga sentir la música.</p><button type="button" className="button button-dark" onClick={onClose}>Explorar la tienda <Icon name="arrow" size={17} /></button></div> : checkoutOpen ? <form className="checkout-form" onSubmit={onPlaceOrder}><div className="checkout-items" aria-label="Resumen del pedido">{items.map((item) => <p key={item.id}><span>{item.name} × {cart[item.id]}</span><strong>{item.price * cart[item.id]} €</strong></p>)}<p className="checkout-total"><span>Subtotal</span><strong>{subtotal} €</strong></p></div><label>Nombre completo<input name="fullName" type="text" autoComplete="name" required /></label><label>Correo electrónico<input name="email" type="email" autoComplete="email" required /></label><label>Dirección de entrega<input name="address" type="text" autoComplete="street-address" required /></label><div className="checkout-field-row"><label>Ciudad<input name="city" type="text" autoComplete="address-level2" required /></label><label>Código postal<input name="postalCode" type="text" autoComplete="postal-code" required /></label></div><p className="checkout-demo-note">Prototipo académico: no se procesan pagos ni se envía el pedido.</p><div className="checkout-actions"><button type="button" className="checkout-back" onClick={() => setCheckoutOpen(false)}>Volver a la bolsa</button><button type="submit" className="button button-dark checkout-button">Confirmar pedido <Icon name="arrow" size={17} /></button></div></form> : <><div className="cart-items">{items.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt="" /><div className="cart-item-details"><h3>{item.name}</h3><span>{item.price} €</span><div className="quantity-control"><button type="button" aria-label={`Quitar una unidad de ${item.name}`} onClick={() => onQuantityChange(item.id, -1)}><Icon name="minus" size={14} /></button><span>{cart[item.id]}</span><button type="button" aria-label={`Añadir una unidad de ${item.name}`} onClick={() => onQuantityChange(item.id, 1)}><Icon name="plus" size={14} /></button></div></div><strong>{item.price * cart[item.id]} €</strong></div>)}</div><div className="cart-summary"><p><span>Subtotal</span><strong>{subtotal} €</strong></p><small>Prototipo de compra: no se realizará ningún cobro.</small><button type="button" className="button button-dark checkout-button" onClick={() => setCheckoutOpen(true)}>Continuar <Icon name="arrow" size={17} /></button></div></>}
  </aside></div>
}

function App() {
  const [category, setCategory] = useState('Todo')
  const [search, setSearch] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(75)
  const [radioError, setRadioError] = useState('')
  const [notice, setNotice] = useState('')
  const audioRef = useRef(null)
  const visibleProducts = useMemo(() => allProducts.filter((product) => (category === 'Todo' || product.category === category) && product.name.toLocaleLowerCase('es').includes(search.trim().toLocaleLowerCase('es'))), [category, search])
  const cartItems = allProducts.filter((product) => cart[product.id])
  const cartCount = cartItems.reduce((total, item) => total + cart[item.id], 0)
  const subtotal = cartItems.reduce((total, item) => total + item.price * cart[item.id], 0)

  useEffect(() => { if (audioRef.current) audioRef.current.volume = volume / 100 }, [volume])
  function showNotice(message) { setNotice(message); window.setTimeout(() => setNotice(''), 2800) }
  function addToCart(product) { setCart((current) => ({ ...current, [product.id]: (current[product.id] || 0) + 1 })); showNotice(`${product.name} se añadió a tu bolsa`) }
  function changeQuantity(id, change) { setCart((current) => { const quantity = (current[id] || 0) + change; if (quantity <= 0) { const next = { ...current }; delete next[id]; return next } return { ...current, [id]: quantity } }) }
  function closeCart() { setCartOpen(false); setCheckoutOpen(false); setOrderNumber('') }
  function placeOrder(event) { event.preventDefault(); setOrderNumber(`OS-${Date.now().toString().slice(-6)}`); setCart({}); setCheckoutOpen(false) }
  async function toggleRadio() { const audio = audioRef.current; if (!audio) return; if (isPlaying) { audio.pause(); setRadioError(''); return } setRadioError(''); try { await audio.play() } catch { setIsPlaying(false); setRadioError('No pudimos conectar. Inténtalo de nuevo en un momento.') } }

  return <main>
    <SiteHeader cartCount={cartCount} onToggleSearch={() => setSearchOpen((open) => !open)} onOpenCart={() => { setOrderNumber(''); setCheckoutOpen(false); setCartOpen(true) }} />
    {searchOpen && <SearchBar value={search} onChange={setSearch} onClose={() => { setSearchOpen(false); setSearch('') }} />}
    <HeroSection />
    <ProductCatalog category={category} onCategoryChange={setCategory} products={visibleProducts} search={search} onSearchClear={() => setSearch('')} onAdd={addToCart} />
    <RadioFeature isPlaying={isPlaying} onToggle={toggleRadio} error={radioError} />
    <Newsletter onNotice={showNotice} />
    <SiteFooter />
    <RadioPlayer audioRef={audioRef} isPlaying={isPlaying} onToggle={toggleRadio} volume={volume} onVolumeChange={(next) => { setVolume(next); if (audioRef.current) audioRef.current.volume = next / 100 }} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onError={() => { setIsPlaying(false); setRadioError('La emisión no está disponible ahora mismo.') }} />
    {notice && <div className="toast-notice" role="status">{notice}</div>}
    {cartOpen && <CartDrawer items={cartItems} cart={cart} subtotal={subtotal} checkoutOpen={checkoutOpen} setCheckoutOpen={setCheckoutOpen} orderNumber={orderNumber} onClose={closeCart} onQuantityChange={changeQuantity} onPlaceOrder={placeOrder} />}
  </main>
}

export default App
