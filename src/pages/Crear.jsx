import { useState } from 'react'

export default function Crear(){
  const [form, setForm] = useState({
    linea: "",
    origen: "",
    destino: "",
    horario: "",
    tipo: "nacional",
    obs: "",
  })
  const [resultado, setResultado] = useState("")

  function update(k, v){
    setForm(f => ({ ...f, [k]: v }))
  }

  function submit(e){
    e.preventDefault()
    setResultado(
      `✈️ Vuelo creado: ${form.linea} — ${form.origen} → ${form.destino} (${form.tipo}) el ${form.horario}${form.obs ? `\n📝 ${form.obs}` : ""}`
    )
  }

  function reset(){
    setForm({ linea:"",origen:"",destino:"",horario:"",tipo:"nacional",obs:"" })
    setResultado("")
  }

  return (
    <main className="card">
      <h3>Nuevo vuelo</h3>
      <form onSubmit={submit}>
        <div className="field">
          <label htmlFor="linea">Línea aérea</label>
          <input id="linea" value={form.linea} onChange={e=>update('linea', e.target.value)} placeholder="Ej: Aerolínea Ejemplo" required />
        </div>

        <div className="inline">
          <div className="col field">
            <label htmlFor="origen">Ciudad de origen</label>
            <input id="origen" value={form.origen} onChange={e=>update('origen', e.target.value)} placeholder="Ej: Buenos Aires" required />
          </div>
          <div className="col field">
            <label htmlFor="destino">Ciudad de destino</label>
            <input id="destino" value={form.destino} onChange={e=>update('destino', e.target.value)} placeholder="Ej: Madrid" required />
          </div>
        </div>

        <div className="inline">
          <div className="col field">
            <label htmlFor="horario">Horario (fecha y hora)</label>
            <input id="horario" type="datetime-local" value={form.horario} onChange={e=>update('horario', e.target.value)} required />
          </div>
          <div className="col field">
            <label htmlFor="tipo">Tipo</label>
            <select id="tipo" value={form.tipo} onChange={e=>update('tipo', e.target.value)}>
              <option value="nacional">Nacional</option>
              <option value="internacional">Internacional</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="obs">Observaciones (opcional)</label>
          <textarea id="obs" value={form.obs} onChange={e=>update('obs', e.target.value)} placeholder="Alguna nota..." />
        </div>

        <div className="actions">
          <button type="submit" className="btn primary">Crear</button>
          <button type="button" className="btn ghost" onClick={reset}>Limpiar</button>
        </div>
      </form>

      {resultado && <pre className="resultado">{resultado}</pre>}
    </main>
  )
}
