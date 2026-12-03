import Icon from './Icon'

export function SearchBar({ value, onChange, onClose }) {
  return <form className="search-bar" onSubmit={(event) => event.preventDefault()}><Icon name="search" size={18} /><input autoFocus aria-label="Buscar en la tienda" placeholder="¿Qué estás buscando?" value={value} onChange={(event) => onChange(event.target.value)} /><button type="button" className="search-close" aria-label="Cerrar búsqueda" onClick={onClose}><Icon name="close" size={18} /></button></form>
}

export function HeroSection() {
  return <><section className="hero" id="inicio"><img className="hero-image" src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=2000&q=90" alt="Persona disfrutando de la música con auriculares" /><div className="hero-shade" /><div className="hero-content"><p className="eyebrow hero-eyebrow">OBJETOS PARA ESCUCHAR Y SENTIR</p><h1>La vida suena<br />mejor en estéreo.</h1><p className="hero-copy">Música, objetos bonitos y hallazgos que te acompañan.</p><a className="button button-light" href="#tienda">Explora la tienda <Icon name="arrow" size={18} /></a></div><div className="hero-stamp" aria-label="Curado con amor"><span>CURADO</span><span>CON AMOR</span><span className="stamp-star">✳</span></div><div className="hero-caption">BUEN SONIDO, BUENOS DÍAS — DESDE 2021</div></section><section className="intro-strip" id="nosotros"><p>Un pequeño universo para grandes amantes de la música.</p><span>Descubre tu próximo favorito <span aria-hidden="true">↘</span></span></section></>
}

export function RadioFeature({ isPlaying, onToggle, error }) {
  return <section className="radio-feature" id="radio"><div className="radio-art"><div className="radio-orbit orbit-one" /><div className="radio-orbit orbit-two" /><div className="radio-record"><span className="record-label">SHOPPY<br />RADIO</span></div><span className="radio-spark spark-one">✳</span><span className="radio-spark spark-two">✳</span><span className="radio-art-note">TUNE IN<br />AND SLOW DOWN</span></div><div className="radio-copy"><p className="eyebrow">LA BANDA SONORA DE ONLINE SHOPPY</p><h2>Una radio para<br />quedarte un rato.</h2><p>Selección continua de soul, jazz, indie y esas canciones que aparecen justo cuando las necesitas.</p><button className="button button-dark" type="button" onClick={onToggle}>{isPlaying ? <Icon name="pause" size={18} /> : <Icon name="play" size={18} />}{isPlaying ? 'Pausar Shoppy Radio' : 'Escuchar Shoppy Radio'}</button>{error && <p className="radio-error" role="alert">{error}</p>}<span className="radio-live"><i /> EN DIRECTO · FIP RADIO</span></div></section>
}

export function Newsletter({ onNotice }) {
  return <section className="newsletter"><p className="eyebrow">UNA NOTA DE VEZ EN CUANDO</p><h2>Buenas cosas, en tu bandeja.</h2><p>Novedades, playlists y pequeñas recomendaciones. Sin ruido.</p><form className="newsletter-form" onSubmit={(event) => { event.preventDefault(); onNotice('La suscripción estará disponible muy pronto.'); event.currentTarget.reset() }}><input type="email" placeholder="Tu correo electrónico" required aria-label="Tu correo electrónico" /><button type="submit" aria-label="Suscribirme"><Icon name="arrow" size={20} /></button></form></section>
}

export function SiteFooter() {
  return <footer className="site-footer"><a className="wordmark footer-wordmark" href="#inicio">Online Shoppy<span>®</span></a><span>Hecho para escuchar mejor. © 2026 Online Shoppy.</span><a href="#inicio">Volver arriba ↑</a></footer>
}

export function RadioPlayer({ audioRef, isPlaying, onToggle, volume, onVolumeChange, onError, onPlay, onPause }) {
  return <div className="radio-player" aria-label="Reproductor de radio"><audio ref={audioRef} src="https://icecast.radiofrance.fr/fip-hifi.aac" preload="none" onPlay={onPlay} onPause={onPause} onError={onError} /><button className="player-button" type="button" onClick={onToggle} aria-label={isPlaying ? 'Pausar radio' : 'Reproducir radio'}><Icon name={isPlaying ? 'pause' : 'play'} size={18} /></button><div className="player-info"><strong>SHOPPY RADIO</strong><span>{isPlaying ? 'En directo · FIP Radio' : 'Tu compañía musical'}</span></div><div className={isPlaying ? 'sound-bars playing' : 'sound-bars'} aria-hidden="true"><i /><i /><i /><i /><i /></div><label className="volume-control"><span className="sr-only">Volumen</span><input type="range" min="0" max="100" value={volume} onChange={(event) => onVolumeChange(Number(event.target.value))} /></label><a className="player-link" href="#radio">Sobre la radio <Icon name="arrow" size={15} /></a></div>
}
