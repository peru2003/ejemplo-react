import Icon from './Icon'

export default function SiteHeader({ cartCount, onOpenCart, onToggleSearch }) {
  return <>
    <div className="announcement"><span>Envío gratis en pedidos desde 75 €</span><span className="announcement-note">Música para todos los días ♡</span></div>
    <header className="site-header">
      <a className="wordmark" href="#inicio" aria-label="Online Shoppy, inicio">Online Shoppy<span>®</span></a>
      <nav className="main-nav" aria-label="Navegación principal"><a href="#tienda">Tienda</a><a href="#radio">La radio</a><a href="#nosotros">Nuestra historia</a></nav>
      <div className="header-actions">
        <button className="icon-button search-toggle" type="button" aria-label="Buscar productos" onClick={onToggleSearch}><Icon name="search" /></button>
        <button className="bag-button" type="button" onClick={onOpenCart} aria-label={`Abrir bolsa, ${cartCount} productos`}><Icon name="bag" /><span>Bolsa</span><span className="bag-count">{cartCount}</span></button>
      </div>
    </header>
  </>
}
