export default function ProgressBar({ step = 0 }) {
  const labels = ["Seleccionar", "Vuelos", "Pago", "Completado"]
  return (
    <div className="progressbar">
      {labels.map((txt, i) => (
        <div
          key={txt}
          className={'step' + (i <= step ? ' active' : '')}
          data-text={txt}
        >
          {txt[0]}
        </div>
      ))}
    </div>
  )
}
