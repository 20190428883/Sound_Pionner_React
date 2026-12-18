// Página Home — página inicial do site.
// Exibe o banner hero com CTAs e uma seção de categorias de produtos.

import { Link } from 'react-router-dom';
import banner from '../assets/banner.jpeg';
import multimidia from '../assets/multimidia.png';
import subwoofer from '../assets/subwoofer.png';
import altofalante from '../assets/altofalante.png';
import modulo from '../assets/modulo.png';

// Array de categorias — os dados ficam separados da renderização,
// facilitando manutenção (adicionar/remover categorias sem mexer no JSX).
const categories = [
  { image: multimidia, alt: 'Multimídias automotivas', title: 'Multimídias' },
  { image: subwoofer, alt: 'Subwoofers automotivos', title: 'Subwoofers' },
  { image: altofalante, alt: 'Alto-falantes automotivos', title: 'Alto-falantes' },
  { image: modulo, alt: 'Módulos amplificadores', title: 'Módulos' },
];

export default function Home() {
  return (
    <main>
      {/* Seção hero — banner principal com título e botões de ação */}
      <section className="hero">
        <div className="hero-content">
          <span className="subtitle">PIONEER SOUND</span>
          <h1>O som que transforma cada viagem.</h1>
          <p>Potência, tecnologia e qualidade para quem busca a melhor experiência em som automotivo.</p>
          <div className="hero-buttons">
            {/* Link do React Router — navega sem recarregar a página (SPA). */}
            <Link to="/produtos" className="btn-primary">Ver Produtos</Link>
            <Link to="/historia" className="btn-secondary">Nossa História</Link>
          </div>
        </div>
        <div className="hero-image">
          <img src={banner} alt="Banner Pioneer Sound" />
        </div>
      </section>

      {/* Seção de categorias — renderiza os cartões dinamicamente com .map() */}
      <section className="categories">
        <h2>Categorias</h2>
        <div className="category-grid">
          {/* .map() percorre o array e cria um <article> para cada categoria.
              key={c.title} é obrigatório no React para listas — permite identificar qual item mudou. */}
          {categories.map(c => (
            <article className="category-card" key={c.title}>
              <img src={c.image} alt={c.alt} />
              <h3>{c.title}</h3>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
