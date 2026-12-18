// Página Cart — exibe os itens do carrinho de compras, permite alterar
// quantidade, remover itens e finalizar a compra.

import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  // Desestrutura do contexto todas as funções e dados necessários do carrinho.
  const { cart, changeQuantity, removeItem, clearCart, totalPrice } = useCart();
  // useNavigate permite redirecionar o usuário programaticamente.
  const navigate = useNavigate();

  // Função chamada ao clicar em "Finalizar compra".
  function finalizarCompra() {
    if (cart.length === 0) {
      alert('Seu carrinho está vazio!');
      return;
    }
    alert('Compra finalizada com sucesso! Obrigado por comprar na Pioneer Sound.');
    clearCart(); // Limpa todos os itens do carrinho
    setTimeout(() => navigate('/'), 1000); // Redireciona para a home após 1 segundo
  }

  return (
    <main>
      <section className="cart-page">
        <div className="cart-title">
          <span className="subtitle">PIONEER SOUND</span>
          <h1>Meu Carrinho</h1>
          <p>Confira seus produtos antes de finalizar sua compra.</p>
        </div>

        <div className="cart-content">
          <div id="cartList">
            {/* Renderização condicional: se o carrinho está vazio, mostra mensagem;
                senão, renderiza a lista de itens com .map(). */}
            {cart.length === 0 ? (
              <div className="empty-cart">
                <h2>Seu carrinho está vazio</h2>
                <Link to="/produtos">Ver produtos</Link>
              </div>
            ) : (
              cart.map((item, index) => (
                <div key={item.name} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <p>R$ {item.price.toFixed(2).replace('.', ',')}</p>
                    <div className="quantity">
                      {/* changeQuantity(index, -1) diminui a quantidade em 1.
                          Se chegar a 0, o item é removido automaticamente (lógica no CartContext). */}
                      <button onClick={() => changeQuantity(index, -1)}>-</button>
                      <span>{item.quantity}</span>
                      {/* changeQuantity(index, +1) aumenta a quantidade em 1. */}
                      <button onClick={() => changeQuantity(index, 1)}>+</button>
                      {/* removeItem(index) remove o item completamente do carrinho. */}
                      <button onClick={() => removeItem(index)}>
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Resumo lateral (sticky no desktop) com total e botão de finalizar */}
          <div className="cart-summary">
            <h2>Resumo</h2>
            <h3>Total: <span>R$ {totalPrice.toFixed(2).replace('.', ',')}</span></h3>
            <button onClick={finalizarCompra}>Finalizar compra</button>
          </div>
        </div>
      </section>
    </main>
  );
}
