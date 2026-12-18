// Componente BackButton — botão flutuante fixo no canto inferior esquerdo.
// Permite voltar à página anterior (equivalente ao botão "voltar" do navegador).

import { useNavigate } from 'react-router-dom';

export default function BackButton() {
  // useNavigate() é um hook do React Router que dá acesso à navegação programática.
  const navigate = useNavigate();

  // navigate(-1) volta uma página no histórico de navegação.
  // Substitui o antigo window.history.back() de forma integrada com o React Router.
  return (
    <button className="back-button" onClick={() => navigate(-1)} aria-label="Voltar página anterior">
      <i className="fa-solid fa-arrow-left"></i>
    </button>
  );
}
