// Componente Navbar — barra de navegação fixa no topo (aparece em todas as páginas).

import { useState } from 'react';
import { Link } from 'react-router-dom'; // Link faz navegação SPA (sem recarregar a página)
import { useCart } from '../context/CartContext'; // Acessa o contexto do carrinho
import logo from '../assets/logop.png';



export default function Navbar() {
  // Estado para controlar se o menu hambúrguer (mobile) está aberto ou fechado.
  const [menuOpen, setMenuOpen] = useState(false);
  

  // Puxa totalCount do contexto — número total de itens no carrinho (exibido no badge).
  const { totalCount } = useCart();

  

  return (
    <header>
      <nav className="navbar">
        {/* Logo — clicável, leva para a página inicial */}
        <Link to="/" className="logo">
          <img src={logo} alt="Pioneer Sound" />
        </Link>

        {/* Botão hambúrguer — visível apenas em telas pequenas (CSS: .menu-toggle display:none em desktop).
            Alterna menuOpen entre true/false para abrir/fechar o menu mobile. */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu">
          <i className="fa-solid fa-bars"></i>
        </button>

        {/* Menu de navegação — recebe a classe 'active' quando menuOpen é true,
            o que faz o CSS aplicar transform: translateY(0) e mostrar o menu no mobile. */}
        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Início</Link></li>
          <li><Link to="/produtos" onClick={() => setMenuOpen(false)}>Produtos</Link></li>
          <li><Link to="/historia" onClick={() => setMenuOpen(false)}>História</Link></li>
          <li><Link to="/contato" onClick={() => setMenuOpen(false)}>Contato</Link></li>
        </ul>

        {/* Ícones do lado direito: usuário e carrinho */}
        <div className="nav-icons">
          <Link to="/login" aria-label="Área do usuário">
            <i className="fa-regular fa-user"></i>
          </Link>
          <Link to="/carrinho" className="cart-button" aria-label="Abrir carrinho">
            <i className="bi bi-cart"></i>
            {/* Badge com a quantidade total de itens no carrinho */}
            <span>{totalCount}</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
