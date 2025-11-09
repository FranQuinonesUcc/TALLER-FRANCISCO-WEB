export default function Home(){
  const ofertas = [
    {
      title: "Córdoba → Madrid",
      img: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=60",
      price: "Promo $999",
    },
    {
      title: "Buenos Aires → Roma",
      img: "https://assets.voxcity.com/uploads/blog_images/What-is-the-first-place-to-visit-when-you-travel-to-Rome_original.jpg",
      price: "Promo $1200",
    },
    {
      title: "Mendoza → Nueva York",
      img: "https://blogimagestc.s3.amazonaws.com/10_locaciones_de_peliculas_y_series_en_Nueva_York.jpeg",
      price: "Promo $1350",
    },
  ]

  return (
    <main className="hero">
      <div className="hero-text">
        <h2>Tu próximo vuelo empieza aquí 🌍</h2>
        <p>Descubrí las mejores ofertas y destinos. Iniciá sesión para guardar tus búsquedas y recibir alertas exclusivas.</p>
        <button onClick={() => alert("✨ Próximamente: explorar destinos")}>Explorar destinos</button>
      </div>

      <div className="login-box">
        <h3>Iniciar sesión</h3>
        <input type="email" placeholder="Correo electrónico" />
        <input type="password" placeholder="Contraseña" />
        <button>Entrar</button>
      </div>

      <section className="offers">
        <h2>Ofertas destacadas</h2>
        <div className="offer-grid">
          {ofertas.map(o => (
            <div key={o.title} className="offer-card">
              <img src={o.img} alt={o.title} />
              <div className="info">
                <h4>{o.title}</h4>
                <p>{o.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
