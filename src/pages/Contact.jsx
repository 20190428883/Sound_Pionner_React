// Página Contact — formulário de contato e informações da empresa.
export default function Contact() {
  function formularioEnviado(){
    alert('Formulário enviado!')
  }
  
  return (
    <main>
      {/* Banner da página */}
      <section className="contact-banner">
        <span className="subtitle">PIONEER SOUND</span>
        <h1>Entre em contato</h1>
        <p>Estamos prontos para ajudar você a encontrar o melhor som para seu veículo.</p>
      </section>

      {/* Layout em 2 colunas (CSS grid): info à esquerda, formulário à direita */}
      <section className="contact-section">
        <div className="contact-info">
          <h2>Fale Conosco</h2>
          <p>Tem dúvidas sobre produtos, instalações ou pedidos? Nossa equipe está pronta para atender você.</p>

          <div className="contact-item">
            <i className="fa-brands fa-whatsapp"></i>
            <div>
              <h3>WhatsApp</h3>
              <span>(00) 99999-9999</span>
            </div>
          </div>
          <div className="contact-item">
            <i className="fa-regular fa-envelope"></i>
            <div>
              <h3>E-mail</h3>
              <span>contato@pioneersound.com</span>
            </div>
          </div>
          <div className="contact-item">
            <i className="fa-solid fa-location-dot"></i>
            <div>
              <h3>Endereço</h3>
              <span>Sua cidade - Brasil</span>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h2>Envie uma mensagem</h2>
          {/* e.preventDefault() impede o reload padrão do formulário HTML.
              O formulário não envia dados — é apenas visual/demonstrativo. */}
          <form onSubmit={e => e.preventDefault()}>
            <input type="text" placeholder="Seu nome" required />
            <input type="email" placeholder="Seu e-mail" required />
            <input type="text" placeholder="Assunto" required />
            <textarea placeholder="Sua mensagem" rows="5" required></textarea>
            <button type="submit" onClick={() => formularioEnviado()}>Enviar mensagem</button>
          </form>
        </div>
      </section>

      {/* Seção de redes sociais */}
      <section className="social-contact">
        <h2>Siga nossas redes</h2>
        <div className="social-icons">
          <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
          <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook"></i></a>
          <a href="#" aria-label="Youtube"><i className="fa-brands fa-youtube"></i></a>
          <a href="#" aria-label="TikTok"><i className="fa-brands fa-tiktok"></i></a>
        </div>
      </section>
    </main>
  );
}
