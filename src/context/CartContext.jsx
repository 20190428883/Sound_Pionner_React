// Contexto global do carrinho de compras — o "cérebro" do carrinho.
// Usa a Context API do React para compartilhar o estado do carrinho
// com qualquer componente da aplicação sem precisar passar props manualmente.

import { createContext, useContext, useState, useEffect } from 'react';

// Cria o contexto — um "canal de comunicação" global entre componentes.
const CartContext = createContext();

// Componente Provider — envolve a aplicação e fornece os dados/funções do carrinho.
// { children } são todos os componentes filhos que ficam dentro de <CartProvider>.
export function CartProvider({ children }) {
  // Estado do carrinho: um array de objetos { name, price, image, quantity }.
  // Inicializador lazy (() => ...): lê do localStorage apenas na 1ª renderização,
  // evitando que JSON.parse rode a cada re-render. Se não houver nada salvo, começa como [].
  const [cart, setCart] = useState(
    () => JSON.parse(localStorage.getItem('cart')) || []
  );

  // useEffect com [cart] como dependência: toda vez que o carrinho mudar,
  // salva automaticamente no localStorage. Assim, se o usuário fechar e
  // reabrir o navegador, o carrinho persiste.
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Adiciona um produto ao carrinho.
  // Usa o callback do setState (prev => ...) para sempre trabalhar com o valor mais atualizado.
  function addToCart(name, price, image) {
    setCart(prev => {
      // Verifica se o produto já está no carrinho (busca pelo nome).
      const existing = prev.find(item => item.name === name);
      if (existing) {
        // Se já existe, incrementa a quantidade em 1.
        // map() retorna um array novo (imutabilidade — o React exige isso para detectar mudanças).
        return prev.map(item =>
          item.name === name ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Se não existe, adiciona um novo item no final do array com quantity: 1.
      return [...prev, { name, price: Number(price), image, quantity: 1 }];
    });
  }

  // Altera a quantidade de um item pelo índice.
  // delta = +1 (incrementar) ou -1 (decrementar).
  function changeQuantity(index, delta) {
    setCart(prev => {
      const updated = [...prev]; // Cria cópia do array (imutabilidade)
      updated[index] = { ...updated[index], quantity: updated[index].quantity + delta };
      // Se a quantidade cair para 0 ou menos, remove o item do array.
      if (updated[index].quantity <= 0) updated.splice(index, 1);
      return updated;
    });
  }

  // Remove um item do carrinho pelo índice.
  // filter() retorna um array novo sem o item no índice especificado.
  function removeItem(index) {
    setCart(prev => prev.filter((_, i) => i !== index));
  }

  // Limpa todo o carrinho (usado ao finalizar compra).
  function clearCart() {
    setCart([]);
  }

  // Totalizadores — recalculados automaticamente a cada re-render.
  // reduce() percorre todos os itens acumulando a soma.
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0); // Quantidade total de itens
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0); // Valor total em R$

  // O Provider disponibiliza o estado e as funções para todos os filhos via value={...}.
  return (
    <CartContext.Provider
      value={{ cart, addToCart, changeQuantity, removeItem, clearCart, totalCount, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook — atalho para acessar o contexto do carrinho.
// Em vez de escrever useContext(CartContext) em cada componente,
// basta usar: const { cart, addToCart } = useCart();
export function useCart() {
  return useContext(CartContext);
}
