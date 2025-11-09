import { useState } from 'react'

export default function Ayuda(){
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [resp, setResp] = useState('')

  function submit(e){
    e.preventDefault()
    setResp(`¡Gracias ${nombre}! Te vamos a responder a ${email}.`)
    setNombre(''); setEmail(''); setMensaje('')
  }

  return (
    <main className="contenedor">
      <h2>Ayuda</h2>
      <h2>Contacto</h2>

      <form onSubmit={submit}>
        <label htmlFor="nombre">Nombre</label>
        <input id="nombre" value={nombre} onChange={e=>setNombre(e.target.value)} placeholder="Tu nombre..." />

        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Tu correo..." />

        <label htmlFor="mensaje">Mensaje</label>
        <textarea id="mensaje" rows={4} value={mensaje} onChange={e=>setMensaje(e.target.value)} placeholder="Escribí tu mensaje aquí..." />

        <button type="submit">Enviar</button>
      </form>

      {resp && <p className="note" style={{ textAlign: 'center' }}>{resp}</p>}

      <div className="support">
        <h2>Soporte</h2>
        <ul className="support-list">
          <Toggle title="Cambios y cancelaciones">Podés modificar o cancelar tu vuelo hasta 48 horas antes de la salida…</Toggle>
          <Toggle title="Reembolsos">Los reembolsos se procesan dentro de los 5 a 10 días hábiles…</Toggle>
          <Toggle title="Cómo pagar">Aceptamos tarjetas Visa, Mastercard y transferencias bancarias…</Toggle>
        </ul>
        <p className="horario">Horario de atención: Lunes a Viernes de 9 a 18 hs (Argentina)</p>
      </div>

      <div className="buttons" style={{ justifyContent: 'center' }}>
        <a
          className="btn-whatsapp"
          href="https://wa.me/5493511234567?text=Hola%20Horizonte%20Libre%2C%20quisiera%20hacer%20una%20consulta."
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>
        <a
          className="btn-email"
          href={"mailto:soporte@horizontelibre.com.ar?subject=Consulta%20de%20soporte&body=Hola%20Horizonte%20Libre%2C%20necesito%20ayuda%20con..."}
        >
          Gmail
        </a>
      </div>
    </main>
  )
}

function Toggle({ title, children }){
  const [open, setOpen] = useState(false)
  return (
    <li onClick={()=>setOpen(o=>!o)}>
      <span className="item-title">{title}</span>
      {open && (
        <div className="info-box">
          <p>{children}</p>
        </div>
      )}
    </li>
  )
}
