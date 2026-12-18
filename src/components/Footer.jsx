// Componente Footer — rodapé do site (aparece em todas as páginas).
// Componente puramente visual/estático com logo, links, contato e redes sociais.

import { Link } from 'react-router-dom';
import logo from '../assets/logop.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <img src={logo} alt="Pioneer Sound" />
          <p>Som automotivo com tecnologia, potência e qualidade para transformar suas viagens.</p>
        </div>
        <div className="footer-links">
          <h3>Navegação</h3>
          <Link to="/">Início</Link>
          <Link to="/produtos">Produtos</Link>
          <Link to="/historia">História</Link>
          <Link to="/contato">Contato</Link>
        </div>
        <div className="footer-contact">
          <h3>Fale Conosco</h3>
          <p><i className="fa-brands fa-whatsapp"></i> (00) 99999-9999</p>
          <p><i className="fa-regular fa-envelope"></i> contato@pioneersound.com</p>
          <p><i className="fa-solid fa-location-dot"></i> Sua cidade - Brasil</p>
        </div>
        <div className="footer-social">
          <h3>Redes Sociais</h3>
          <div className="social-icons">
            <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook"></i></a>
            <a href="#" aria-label="Youtube"><i className="fa-brands fa-youtube"></i></a>
            <a href="#" aria-label="TikTok"><i className="fa-brands fa-tiktok"></i></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; Aplicação web fictícia, sem fins lucrativos.</p>
        <p>Essa aplicação web foi desenvolvida na disciplina de Desenvolvimento para Cliente Web (DCW). Foco na construção de aplicações em React.</p>
        <p>Objetivo: Demonstrar a evolução do cenário do som automotivo raiz.</p>
      </div>
    </footer>
  );
}
