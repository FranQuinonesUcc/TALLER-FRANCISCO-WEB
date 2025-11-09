import { NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="hdr">
      <h1 className="brand">Horizonte Libre Vuelos</h1>
      <nav className="menu">
        <NavLink to="/destinos" className={({isActive})=> isActive ? 'active' : ''}>DESTINOS</NavLink>
        <NavLink to="/ayuda" className={({isActive})=> isActive ? 'active' : ''}>AYUDA</NavLink>
        <NavLink to="/faq" className={({isActive})=> isActive ? 'active' : ''}>FAQ</NavLink>
        <NavLink to="/crear" className={({isActive})=> isActive ? 'active' : ''}>CREAR</NavLink>
        <NavLink to="/" end className={({isActive})=> isActive ? 'active' : ''}>HOME</NavLink>
      </nav>
    </header>
  )
}
