// Componente raiz da aplicação — define a estrutura "esqueleto" do site.
// Aqui configuramos o roteamento (navegação entre páginas) e o contexto global (carrinho).

import { BrowserRouter, Routes, Route } from 'react-router-dom'; // Sistema de rotas (SPA)
import { CartProvider } from './context/CartContext'; // Provedor do contexto do carrinho
import Navbar from './components/Navbar'; // Barra de navegação (aparece em todas as páginas)
import Footer from './components/Footer'; // Rodapé (aparece em todas as páginas)
import BackButton from './components/BackButton'; // Botão "voltar" flutuante (aparece em todas as páginas)
import Home from './pages/Home'; // Página inicial
import Products from './pages/Products'; // Página de produtos
import History from './pages/History'; // Página "Nossa História"
import Contact from './pages/Contact'; // Página de contato
import Login from './pages/Login'; // Página de login/cadastro
import Cart from './pages/Cart'; // Página do carrinho

export default function App() {
  return (
    // BrowserRouter habilita navegação SPA (troca de página sem recarregar o navegador).
    <BrowserRouter>
      {/* CartProvider envolve TUDO — qualquer componente filho pode acessar o carrinho via useCart(). */}
      <CartProvider>
        {/* Navbar e Footer ficam FORA do <Routes>, então aparecem em TODAS as páginas. */}
        <Navbar />

        {/* Routes decide qual página renderizar com base na URL atual. */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produtos" element={<Products />} />
          <Route path="/historia" element={<History />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/carrinho" element={<Cart />} />
        </Routes>

        <Footer />
        <BackButton />
      </CartProvider>
    </BrowserRouter>
  );
}
