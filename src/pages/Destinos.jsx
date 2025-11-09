import { useMemo, useState } from 'react'
import ProgressBar from '../components/ProgressBar'
import { destinosData } from '../data/destinos'

export default function Destinos(){
  const [step, setStep] = useState(0)
  const [selectedContinent, setSelectedContinent] = useState('')
  const [selectedCountry, setSelectedCountry] = useState('')

  const continents = [
    { name: "América", img: "https://tse3.mm.bing.net/th/id/OIP.JiOXKiH5ztWa1IZNT_c6kgHaFP?pid=Api&P=0&h=180" },
    { name: "Europa",  img: "https://res.cloudinary.com/worldpackers/image/upload/c_limit,f_auto,q_auto,w_1140/vqgpbpfkrjmeveztgq3z" },
    { name: "Asia",    img: "https://tse4.mm.bing.net/th/id/OIP.Kef6Y5HOjS502G4IhLnZzwHaEK?pid=Api&P=0&h=180" },
    { name: "África",  img: "https://cdn.prod.website-files.com/66c59bb6ecf662630baf4355/66fdc9c2ba1e583f7c75ba31_mejores-paises-para-visitar-en-africa.jpeg" },
    { name: "Oceanía", img: "https://concepto.de/wp-content/uploads/2020/02/oceania-continente-canguro-e1582132944774.jpg" },
  ]

  const countries = selectedContinent ? destinosData[selectedContinent] : []

  const cities = useMemo(() => {
    if (!selectedContinent || !selectedCountry) return []
    const country = destinosData[selectedContinent].find(c => c.name === selectedCountry)
    return country ? country.cities : []
  }, [selectedContinent, selectedCountry])

  function onContinentClick(name){
    setSelectedContinent(name)
    setSelectedCountry('')
    setStep(1)
  }

  function onCountryClick(name){
    setSelectedCountry(name)
    setStep(2)
  }

  function chooseCity(city){
    alert(`✅ Has elegido un vuelo a ${city.name}`)
    setStep(3)
  }

  return (
    <main>
      <ProgressBar step={step} />

      <h2 className="title">Seleccionar continente</h2>
      <div className="grid">
        {continents.map(c => (
          <div key={c.name} className="card" onClick={() => onContinentClick(c.name)}>
            <img src={c.img} alt={c.name} />
            <p>{c.name}</p>
          </div>
        ))}
      </div>

      {selectedContinent && (
        <>
          <h2 className="title">Países en {selectedContinent}</h2>
          <div className="grid">
            {countries.map(country => (
              <div key={country.name} className="card" onClick={() => onCountryClick(country.name)}>
                <img src={country.flag} alt={country.name} />
                <p>{country.name}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {selectedCountry && (
        <>
          <h2 className="title">Ciudades en {selectedCountry}</h2>
          <div className="grid">
            {cities.map(city => (
              <div key={city.name} className="card">
                <div className="city-info">
                  <h3>{city.name}</h3>
                  <p className="price">Vuelo desde ${city.price}</p>
                  <button onClick={() => chooseCity(city)}>Elegir vuelo</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  )
}
