import { useState, useEffect } from 'react'

function Hero({ setCurrentPage }) {
  const [activeSlide, setActiveSlide] = useState(0)

  const slides = [
    {
      id: 0,
      image: "src/assets/images/banniere1.jpg",
      phrase:"PIZZA",
      phrase2:"FRIDAY",
      phrase3:"BIG OFFERS 2x1",
      color:"#234698",
      color2:"#ff5718",
    },
    {
      id: 1,
      image: "src/assets/images/banniere2.jpg",
      phrase:"LIVRAISON",
      phrase2:"GRATUITE",
      phrase3:"DÈS 20€ D'ACHAT",
      color:"#D92323",
      color2:"#34793d",   
    },
    {
      id: 2,
      image: "src/assets/images/banniere3.jpg",
      phrase:"TOUTE NOS PRODUITS",
      phrase2:"SONT FAITS MAISON",
      phrase3:" AVEC AMOUR",
      color:"#d6bb23ff",
      color2:"#D92323",
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <section className="hero-carousel" id="home">
      <div className="carousel-indicators">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            className={`indicator ${activeSlide === index ? 'active' : ''}`}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>

      <div className="carousel-container">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`carousel-slide ${activeSlide === index ? 'active' : ''}`}
            style={{ '--bg-image': `url(${slide.image})` }}
          >
            <div className="slide-content">
              <h2 className="slide-phrase" style={{ color: slide.color }}>{slide.phrase}</h2>
              <h2 className="slide-phrase2" style={{ color: slide.color2 }}>{slide.phrase2}</h2>
              <h3 className="slide-phrase3" style={{ color: slide.color }}>{slide.phrase3}</h3>
              <button 
                className="slide-btn"
                onClick={() => setCurrentPage('menu')}
              >
                J'en profite !
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Hero
