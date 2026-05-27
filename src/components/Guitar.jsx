export default function Guitar({ guitar, addToCart }) {

  const { name, image, description, price } = guitar

  return (
    <div className="col-md-6 col-lg-4">
      <article className="guitar-card">
        <div className="guitar-image">
          <img src={`/img/${image}.jpg`} alt={name} />
        </div>

        <div className="guitar-info">
          <h3>{name}</h3>
          <p>{description}</p>
          <div className="guitar-actions mt-3">
            <div className="guitar-price">${price}</div>
            <button className="btn btn-dark" onClick={() => addToCart(guitar)}>Agregar</button>
          </div>
        </div>
      </article>
    </div>
  )
}
