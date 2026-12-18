// Página Products — exibe todos os produtos disponíveis para compra.
// Cada produto é renderizado pelo componente reutilizável ProductCard.

import ProductCard from '../components/ProductCard';
import multimidia from '../assets/multimidia.png';
import subwoofer from '../assets/subwoofer.png';
import altofalante from '../assets/altofalante.png';
import modulo from '../assets/modulo.png';

// Array com os dados de cada produto.
// Manter os dados separados do JSX facilita adicionar/editar produtos.
const products = [
  {
    name: 'Central Multimídia',
    price: 899.90,
    image: multimidia,
    description: 'Tela, conectividade e tecnologia para seu veículo.',
  },
  {
    name: 'Subwoofer',
    price: 499.90,
    image: subwoofer,
    description: 'Graves potentes para uma experiência mais imersiva.',
  },
  {
    name: 'Alto-falantes',
    price: 299.90,
    image: altofalante,
    description: 'Qualidade sonora e potência para todos os momentos.',
  },
  {
    name: 'Módulo Amplificador',
    price: 699.90,
    image: modulo,
    description: 'Mais potência e controle para seu sistema.',
  },
];

export default function Products() {
  return (
    <main>
      {/* Banner da página de produtos */}
      <section className="products-banner">
        <span className="subtitle">PIONEER SOUND</span>
        <h1>Produtos</h1>
        <p>Tecnologia, potência e qualidade para transformar seu sistema de som automotivo.</p>
      </section>

      <section className="products">
        <h2>Todos os produtos</h2>
        <div className="products-grid">
          {/* .map() renderiza um ProductCard para cada item do array.
              {...p} é o spread operator — equivale a passar name={p.name} price={p.price} etc.
              Envia todas as propriedades do objeto como props de uma vez. */}
          {products.map(p => (
            <ProductCard key={p.name} {...p} />
          ))}
        </div>
      </section>
    </main>
  );
}
