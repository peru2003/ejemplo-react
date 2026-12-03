import { categories } from '../data/products'
import Icon from './Icon'

function ProductCard({ product, onAdd }) {
  return <article className="product-card">
    <div className="product-image-wrap"><img src={product.image} alt={product.name} loading="lazy" />{product.label && <span className="product-label">{product.label}</span>}
      <button className="quick-add" type="button" onClick={() => onAdd(product)} aria-label={`Añadir ${product.name} a la bolsa`}><Icon name="plus" size={19} /></button>
    </div>
    <div className="product-info"><div><p className="product-category">{product.category}</p><h3>{product.name}</h3><p className="product-description">{product.description}</p></div><span className="product-price">{product.price} €</span></div>
  </article>
}

export default function ProductCatalog({ category, onCategoryChange, products, search, onSearchClear, onAdd }) {
  return <section className="shop-section" id="tienda">
    <div className="section-heading"><div><p className="eyebrow">NUESTRA SELECCIÓN</p><h2>Pequeños placeres.</h2></div><a href="#radio" className="text-link">Escucha mientras exploras <Icon name="arrow" size={17} /></a></div>
    <div className="shop-toolbar"><div className="category-tabs" role="group" aria-label="Filtrar productos">{categories.map((item) => <button className={category === item ? 'category-tab active' : 'category-tab'} type="button" key={item} onClick={() => onCategoryChange(item)}>{item}</button>)}</div><span className="results-count">{products.length} productos</span></div>
    {products.length ? <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div> : <div className="empty-results"><p>No encontramos productos con “{search}”.</p><button type="button" onClick={onSearchClear}>Ver toda la tienda</button></div>}
  </section>
}
