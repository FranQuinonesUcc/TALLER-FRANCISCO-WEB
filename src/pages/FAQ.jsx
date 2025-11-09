import { useState } from 'react'

export default function FAQ(){
  const [open, setOpen] = useState(null)
  const items = [
    { q: "¿Cómo puedo cambiar mi vuelo?", a: "Podés cambiar la fecha desde tu cuenta o contactando soporte." },
    { q: "¿Qué métodos de pago aceptan?", a: "Aceptamos tarjetas, transferencias y billeteras virtuales." },
    { q: "¿Qué pasa si pierdo mi vuelo?", a: "Dependerá de la aerolínea. Podés comunicarte con soporte." },
    { q: "¿Cómo solicito un reembolso?", a: "Ingresá a Mis viajes → Detalle → Solicitar reembolso o comunicate con soporte." },
  ]

  return (
    <main className="container">
      <h1>Preguntas frecuentes</h1>
      <div className="faq">
        {items.map((it, i) => (
          <div
            key={it.q}
            className={'faq-item' + (open === i ? ' active' : '')}
            onClick={() => setOpen(open === i ? null : i)}
          >
            <div className="faq-question">
              {it.q}
              <span className="faq-icon">＋</span>
            </div>
            <div className="faq-answer">{it.a}</div>
          </div>
        ))}
      </div>
    </main>
  )
}
