// Página History — conta a história da empresa e exibe os valores.

import ValueCard from '../components/ValueCard';
import banner from '../assets/banner.jpeg';

// Array com os valores da empresa — cada um será renderizado pelo componente ValueCard.
const values = [
  {
    icon: 'fa-solid fa-microchip', // Classe CSS do ícone Font Awesome
    title: 'Tecnologia',
    description: 'Equipamentos modernos com inovação e alto desempenho.',
  },
  {
    icon: 'fa-solid fa-volume-high',
    title: 'Qualidade Sonora',
    description: 'Som potente, limpo e desenvolvido para os apaixonados por música.',
  },
  {
    icon: 'fa-solid fa-heart',
    title: 'Paixão',
    description: 'Transformamos tecnologia em experiências inesquecíveis.',
  },
];

export default function History() {
  return (
    <main>
      {/* Banner da página */}
      <section className="history-banner">
        <span className="subtitle">PIONEER SOUND</span>
        <h1>Nossa História</h1>
        <h2>87 anos de som e inovação.</h2>
        <p>Uma paixão por música, tecnologia e experiências únicas dentro do carro.</p>
      </section>

      {/* Seção com imagem + texto lado a lado (grid 2 colunas no CSS) */}
      <section className="history-content">
        <div className="history-image">
          <img src={banner} alt="Pioneer Sound" />
        </div>
        <div className="history-text">
          <h2>O início de uma paixão pelo som</h2>
          <p>A Pioneer Sound nasceu com o objetivo de transformar a experiência sonora automotiva, levando qualidade, potência e inovação para todos os apaixonados por música.</p>
          <p>Com tecnologia avançada e produtos selecionados, buscamos oferecer soluções que unem desempenho, design e a melhor experiência para cada veículo.</p>
          <p>Mais do que equipamentos de som, entregamos emoção, criando momentos únicos em cada viagem.</p>
        </div>
      </section>

      {/* Seção de valores — usa .map() + spread operator para renderizar cada ValueCard */}
      <section className="values">
        <h2>Nossos Valores</h2>
        <div className="values-grid">
          {values.map(v => (
            <ValueCard key={v.title} {...v} />
          ))}
        </div>
      </section>
    </main>
  );
}
