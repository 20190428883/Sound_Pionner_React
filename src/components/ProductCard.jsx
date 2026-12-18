// Componente ProductCard — cartão individual de produto (reutilizável).
// Recebe os dados do produto via props e exibe com botão de adicionar ao carrinho.

import { useCart } from '../context/CartContext';

// Desestruturação de props: recebe { name, price, image, description } diretamente.
export default function ProductCard({ name, price, image, description }) {
  // Puxa a função addToCart do contexto do carrinho.
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{description}</p>
      {/* toFixed(2) formata para 2 casas decimais (ex: 899.90).
          replace('.', ',') troca ponto por vírgula  (R$ 899,90). */}
      <strong>R$ {price.toFixed(2).replace('.', ',')}</strong>
      {/* Ao clicar, chama addToCart passando os dados do produto para o contexto global. */}
      <button onClick={() => addToCart(name, price, image)}>
        Adicionar ao carrinho
      </button>
    </article>
  );
}
