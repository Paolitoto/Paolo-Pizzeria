import About from '../components/layout/About'

function ContactPage() {
  return (
    <div className="contact-page">
      <About />
      <div className="contact-container">
        <h1>Contactez-nous</h1>
        
        <div className="contact-content">
          <div className="contact-info">
            <h2>Nos Informations</h2>
            <div className="info-item">
              <h3>Adresse</h3>
              <p>50 rue Bouffard</p>
              <div className="contact-map" aria-label="Carte Google Maps">
                <iframe
                  title="Plan - 50 rue Bouffard"
                  src="https://www.google.com/maps?q=50%20rue%20Bouffard&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <div className="info-item">
              <h3>Téléphone</h3>
              <p>
                <a className="contact-link" href="tel:+33978456318">09 78 45 63 18</a>
              </p>
            </div>
            <div className="info-item">
              <h3>Horaires</h3>
              <p>Lundi - Dimanche<br/>11h30 - 23h00</p>
            </div>
            <div className="info-item">
              <h3>Email</h3>
              <p>
                <a className="contact-link" href="mailto:Osteriapoalo@gmail.com">Osteriapoalo@gmail.com</a>
              </p>
            </div>
          </div>

          <div className="contact-form">
            <h2>Envoyez-nous un message</h2>
            <form>
              <div className="form-group">
                <label htmlFor="name">Nom</label>
                <input type="text" id="name" name="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" required></textarea>
              </div>
              <button type="submit" className="submit-btn">Envoyer</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
